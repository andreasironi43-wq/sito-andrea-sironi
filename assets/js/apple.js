/* Animazioni delle pagine in stile Apple.
   Due famiglie: oggetti che si animano una volta sola quando entrano in vista, e pochi effetti che seguono
   lo scorrimento (variabile --p da 0 a 1). Lo scorrimento non viene mai bloccato né rallentato.
   Senza JavaScript, o con "riduci movimento" attivo, tutto è già visibile e fermo. */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var main = document.getElementById('main');
  if (!main) return;
  var all = function (sel, el) { return Array.prototype.slice.call((el || main).querySelectorAll(sel)); };
  var doc = document.documentElement;
  doc.classList.add('an', 'fermo'); // 'fermo' spegne le transizioni mentre si prepara la partenza

  // testi e riquadri: salgono piano, i vicini uno dopo l'altro
  var testi = all('.ap-x,.ap-po > li,.ap-k > h2,.ap-i > h2,.ap-w3 > h2,.ap-w3 li,.ap-q > h2,.ap-q .faq,.ap-r > :not(.ap-f):not(ul),.ap-i > div:not(.ap-o) > div,.ap-o,.ap-p > li,.ap-e > :not(h2),.ap-co > li,.ap-fm > h2,.ap-fm .form,.ap-rt');
  testi.forEach(function (el) {
    var n = 0, s = el;
    while ((s = s.previousElementSibling) && n < 5) if (testi.indexOf(s) > -1) n++;
    el.classList.add('sale'); el.style.setProperty('--n', n);
  });
  // oggetti
  var oggetti = all('.ap-fg,.ap-ca,.ap-c,.ap-og:not(.ap-ma),.ap-lap,.ap-mf,.ap-cm,.ap-pd,.ap-mo,.ap-ta .ap-tel,.ap-v2 .ap-tel').filter(function (e) { return !e.closest('.ap-hd'); });
  oggetti.forEach(function (el) { el.classList.add('ogg'); });
  [['.ap-ca', 'img'], ['.ap-mo', 'img'], ['.ap-ig', 'img'], ['.ap-fg', 'p'], ['.ap-cm', 'b,i'], ['.ap-tt', 'li']].forEach(function (x) {
    all(x[0]).forEach(function (el) { all(x[1], el).forEach(function (e, n) { e.style.setProperty('--n', n); }); });
  });

  all('.ap-lu').forEach(function (el) { var s = all('span', el); el.style.setProperty('--c', s.length); s.forEach(function (e, n) { e.style.setProperty('--n', n); }); });

  var poi = function (ms, f) { window.setTimeout(f, ms); };
  // scrive una frase lettera per lettera nel nodo di testo indicato
  function scrivi(nodo, testo, passo, fine) {
    var i = 0;
    (function avanti() {
      nodo.nodeValue = testo.slice(0, ++i);
      if (i < testo.length) poi(passo, avanti); else if (fine) poi(350, fine);
    })();
  }
  var premi = function (u, testo) { u.classList.add('premuto'); poi(200, function () { u.textContent = testo; u.classList.remove('premuto'); u.classList.add('fatto'); }); };

  // testi da scrivere: si svuotano prima di entrare in vista, tenendo lo spazio occupato
  oggetti.forEach(function (el) {
    var p = el.matches('.ap-c,.ap-mf') && el.querySelector('p');
    if (!p) return;
    p.style.minHeight = p.offsetHeight + 'px';
    var nodo = p.firstChild; el._nodo = nodo; el._testo = nodo.nodeValue; nodo.nodeValue = '';
  });
  function parti(el) {
    if (el._nodo) {
      el.classList.add('scrive');
      poi(450, function () { scrivi(el._nodo, el._testo, 48, function () { el.classList.remove('scrive'); el.classList.add('scritto'); if (el.matches('.ap-mf')) premi(el.querySelector('u'), 'Pubblicato'); }); });
    }
    if (el.matches('.ap-ca')) poi(1900, function () { premi(el.querySelector('u'), 'Approvato'); });
  }

  var mostra = function (el, io) { if (el.classList.contains('vis')) return; el.classList.add('vis'); if (io) io.unobserve(el); if (el.classList.contains('ogg')) parti(el); };
  var io1 = new IntersectionObserver(function (es, io) { es.forEach(function (e) { if (e.isIntersecting) mostra(e.target, io); }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  var io2 = new IntersectionObserver(function (es, io) { es.forEach(function (e) { if (e.isIntersecting) mostra(e.target, io); }); }, { threshold: 0.3 });
  void main.offsetHeight;
  requestAnimationFrame(function () { requestAnimationFrame(function () {
    doc.classList.remove('fermo');
    testi.forEach(function (e) { io1.observe(e); });
    oggetti.forEach(function (e) { io2.observe(e); });
  }); });
  // effetti legati allo scorrimento: [elemento, altezza dello schermo a cui parte, a cui finisce]
  var segui = [];
  var aggiungi = function (sel, da, a) { all(sel).forEach(function (el) { segui.push({ el: el, da: da, a: a, v: -1, t: 0 }); }); };
  aggiungi('.ap-ma', 1, .42);   // menu, telefono e biglietto si riuniscono
  aggiungi('.ap-tt ul', .86, .3); // i servizi si accendono uno a uno
  aggiungi('.ap-lu', .82, .12); // il racconto si accende parola per parola
  aggiungi('.ap-f', 1, .25);    // la foto si apre fino ai bordi
  aggiungi('.ap-zo', .95, .3);  // la zona si allarga
  aggiungi('.ap-e h2', 1.05, .6); // la domanda finale cresce
  var testa = main.querySelector('.ap-hd');
  if (testa) segui.push({ el: testa, testa: true, v: -1, t: 0 }); // i telefoni si aprono a ventaglio
  var attivo = false;
  function misura() {
    var h = window.innerHeight;
    segui.forEach(function (x) {
      var p = x.testa ? window.scrollY / (h * .75) : (h * x.da - x.el.getBoundingClientRect().top) / (h * (x.da - x.a));
      x.t = Math.max(0, Math.min(1, p));
    });
  }
  function giro() {
    var ancora = false;
    misura();
    segui.forEach(function (x) {
      var v = x.v < 0 ? x.t : x.v + (x.t - x.v) * .2; // insegue con un filo di morbidezza
      if (Math.abs(x.t - v) < .002) v = x.t; else ancora = true;
      if (v !== x.v) { x.v = v; x.el.style.setProperty('--p', v.toFixed(3)); }
    });
    if (ancora) requestAnimationFrame(giro); else attivo = false;
  }
  var sveglia = function () { if (!attivo) { attivo = true; requestAnimationFrame(giro); } };
  if (segui.length) { window.addEventListener('scroll', sveglia, { passive: true }); window.addEventListener('resize', sveglia); sveglia(); }

  // chi naviga con la tastiera vede subito dove si trova
  main.addEventListener('focusin', function (e) { var s = e.target.closest('.sale'); if (s) mostra(s, io1); });
})();
