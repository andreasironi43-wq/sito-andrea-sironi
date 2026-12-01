/**
 * AL.SIL. — invio del modulo "Richiedi un preventivo"
 * Serverless Function su Vercel (runtime Node.js, nessuna dipendenza).
 *
 * Destinatario: amministrazione@alsil.it
 *
 * Variabili d'ambiente richieste (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY   chiave API di Resend (resend.com)
 *   MAIL_TO          facoltativa, default amministrazione@alsil.it
 *   MAIL_FROM        facoltativa, default "AL.SIL. sito <no-reply@alsil.it>"
 *                    il dominio deve essere verificato in Resend
 */

const MAIL_TO = process.env.MAIL_TO || 'amministrazione@alsil.it';
const MAIL_FROM = process.env.MAIL_FROM || 'AL.SIL. sito <no-reply@alsil.it>';
const MIN_SECONDI = 3;

function pulisci(v, max = 500) {
  return String(v ?? '')
    .replace(/[\r\n\0]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function esc(s) {
  return String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
}

async function leggiCorpo(req) {
  // Vercel popola req.body per JSON e form-urlencoded; multipart va letto a mano
  const tipo = String(req.headers['content-type'] || '');

  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body;
  }

  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks);

  if (tipo.includes('application/json')) {
    try { return JSON.parse(raw.toString('utf8')); } catch { return {}; }
  }

  if (tipo.includes('application/x-www-form-urlencoded')) {
    return Object.fromEntries(new URLSearchParams(raw.toString('utf8')));
  }

  if (tipo.includes('multipart/form-data')) {
    const m = tipo.match(/boundary=(?:"([^"]+)"|([^;]+))/);
    if (!m) return {};
    const boundary = '--' + (m[1] || m[2]).trim();
    const out = {};
    for (const parte of raw.toString('binary').split(boundary)) {
      const nome = parte.match(/name="([^"]+)"/);
      if (!nome) continue;
      const i = parte.indexOf('\r\n\r\n');
      if (i === -1) continue;
      const valore = parte.slice(i + 4).replace(/\r\n$/, '');
      out[nome[1]] = Buffer.from(valore, 'binary').toString('utf8');
    }
    return out;
  }

  return {};
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Metodo non consentito.' });
  }

  const d = await leggiCorpo(req);

  // antispam 1: honeypot
  if (pulisci(d.website) !== '') return res.status(200).json({ ok: true });

  // antispam 2: tempo minimo di compilazione
  const ts = Number(d.ts || 0);
  if (ts > 0 && Date.now() - ts < MIN_SECONDI * 1000) {
    return res.status(200).json({ ok: true });
  }

  const azienda = pulisci(d.azienda, 120);
  const nome = pulisci(d.nome, 120);
  const email = pulisci(d.email, 160);
  const telefono = pulisci(d.telefono, 40);
  const uso = pulisci(d.uso, 60);
  const privacy = d.privacy === 'on' || d.privacy === true || d.privacy === 'true';
  const messaggio = String(d.messaggio ?? '').replace(/\0/g, '').trim().slice(0, 4000);

  const errori = [];
  if (!azienda) errori.push('azienda');
  if (!nome) errori.push('referente');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errori.push('email');
  if (!messaggio) errori.push('descrizione del pezzo');
  if (!privacy) errori.push('consenso privacy');

  if (errori.length) {
    return res.status(422).json({ ok: false, error: `Controllate questi campi: ${errori.join(', ')}.` });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('[alsil-form] RESEND_API_KEY non configurata');
    return res.status(500).json({
      ok: false,
      error: `Invio non riuscito. Scriveteci a ${MAIL_TO} o chiamate lo 035 901915.`,
    });
  }

  const data = new Date().toLocaleString('it-IT', { timeZone: 'Europe/Rome' });
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || 'n/d';

  const testo =
    `Nuova richiesta di preventivo dal sito alsil.it\n` +
    `${'-'.repeat(52)}\n\n` +
    `Azienda:       ${azienda}\n` +
    `Referente:     ${nome}\n` +
    `Email:         ${email}\n` +
    `Telefono:      ${telefono || 'non indicato'}\n` +
    `Destinazione:  ${uso || 'non indicata'}\n\n` +
    `Il pezzo:\n${messaggio}\n\n` +
    `${'-'.repeat(52)}\n` +
    `Inviata il ${data} — IP ${ip}\n` +
    `Consenso privacy: prestato al momento dell'invio.\n`;

  const html =
    `<h2 style="font:600 18px system-ui">Nuova richiesta di preventivo</h2>` +
    `<table style="font:14px/1.6 system-ui;border-collapse:collapse">` +
    [['Azienda', azienda], ['Referente', nome], ['Email', email],
     ['Telefono', telefono || 'non indicato'], ['Destinazione', uso || 'non indicata']]
      .map(([k, v]) => `<tr><td style="padding:3px 14px 3px 0;color:#666">${k}</td><td><b>${esc(v)}</b></td></tr>`)
      .join('') +
    `</table><p style="font:14px/1.6 system-ui"><b>Il pezzo</b><br>${esc(messaggio).replace(/\n/g, '<br>')}</p>` +
    `<hr style="border:0;border-top:1px solid #ddd"><p style="font:12px system-ui;color:#888">Inviata il ${data} — IP ${ip}. Consenso privacy prestato al momento dell'invio.</p>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: MAIL_FROM,
        to: [MAIL_TO],
        reply_to: `${nome} <${email}>`,
        subject: `[Sito] Richiesta preventivo — ${azienda}`,
        text: testo,
        html,
      }),
    });

    if (!r.ok) {
      console.error('[alsil-form] Resend', r.status, await r.text());
      throw new Error('resend');
    }

    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('[alsil-form]', e);
    return res.status(500).json({
      ok: false,
      error: `Invio non riuscito. Scriveteci a ${MAIL_TO} o chiamate lo 035 901915.`,
    });
  }
}
