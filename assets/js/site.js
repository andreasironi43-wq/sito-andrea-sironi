/* Andrea Sironi — script condiviso. Nessuna libreria esterna. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (motion) doc.classList.add('motion');

  /* ---------- eventi di conversione ----------
     Registra solo azioni, mai dati personali. Funziona solo se uno strumento
     di analisi senza cookie è stato attivato (vedi docs/growth-roadmap.md). */
  function track(name, props) {
    try {
      if (typeof window.va === 'function') window.va('event', { name: name, data: props || {} });
      if (typeof window.plausible === 'function') window.plausible(name, { props: props || {} });
    } catch (e) { /* lo strumento non è presente: nessuna azione */ }
  }
  window.asTrack = track;

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var where = a.getAttribute('data-where') || location.pathname;
    if (href.indexOf('mailto:') === 0) track('click_email', { where: where });
    else if (href.indexOf('https://wa.me/') === 0) track('click_whatsapp', { where: where });
    else if (href.indexOf('tel:') === 0) track('click_phone', { where: where });
    else if (/^\/lavori\/[^/]+\/$/.test(href)) track('open_case', { slug: href.split('/')[2] });
    else if (/^\/servizi\//.test(href)) track('open_service', { path: href });
  });

  /* ---------- navigazione ---------- */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  var burger = document.querySelector('.burger');
  var sheet = document.getElementById('menu-mobile');
  if (burger && sheet) {
    var setOpen = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
      sheet.classList.toggle('open', open);
      sheet.toggleAttribute('inert', !open);
      document.body.classList.toggle('menu-open', open);
      if (open) { var first = sheet.querySelector('a'); if (first) first.focus(); }
    };
    sheet.setAttribute('inert', '');
    burger.addEventListener('click', function () { setOpen(burger.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setOpen(false); burger.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 900) setOpen(false); });
  }

  /* ---------- reveal ---------- */
  var rv = document.querySelectorAll('[data-rv]');
  var systems = document.querySelectorAll('.system');
  if ('IntersectionObserver' in window && motion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('lit'); io2.unobserve(en.target); }
      });
    }, { threshold: 0.3 });
    systems.forEach(function (s) { io2.observe(s); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
    systems.forEach(function (s) { s.classList.add('lit'); });
  }

  /* ---------- gallerie ---------- */
  document.querySelectorAll('[data-gal]').forEach(function (block) {
    var track_ = block.querySelector('.gal');
    var prev = block.querySelector('[data-prev]');
    var next = block.querySelector('[data-next]');
    if (!track_ || !prev || !next) return;
    var step = function () { var f = track_.querySelector('figure'); return f ? f.offsetWidth + 12 : 300; };
    var sync = function () {
      prev.disabled = track_.scrollLeft < 8;
      next.disabled = track_.scrollLeft > track_.scrollWidth - track_.clientWidth - 8;
    };
    var beh = motion ? 'smooth' : 'auto';
    prev.addEventListener('click', function () { track_.scrollBy({ left: -step(), behavior: beh }); });
    next.addEventListener('click', function () { track_.scrollBy({ left: step(), behavior: beh }); });
    track_.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  });

  /* ---------- parallasse ----------
     [data-px="v"]       spostamento verticale: v × metà altezza schermo, in base alla posizione
     [data-px-x="v"]     spostamento orizzontale (stessa scala): gli elementi scivolano dai lati
     [data-px-r="gradi"] rotazione leggera
     [data-px-o="v"]     dissolvenza mentre l'elemento sale oltre il centro
     [data-px-s="v"]     l'elemento cresce fino alla sua misura piena al centro dello schermo
     [data-px-img]       l'immagine scorre dentro la sua cornice (±9%)
     [data-marquee="d"]  riga di testo che scorre in orizzontale, d = direzione
     Si misura sempre il genitore, che non viene trasformato. Un solo ciclo rAF,
     solo per gli elementi visibili; niente di tutto questo con movimento ridotto. */
  if (motion) {
    var items = [];
    document.querySelectorAll('[data-px],[data-px-x],[data-px-s],[data-px-img],[data-marquee]').forEach(function (el) {
      var num = function (a) { return parseFloat(el.getAttribute(a)) || 0; };
      items.push({
        el: el, ref: el.parentElement, on: false,
        img: el.hasAttribute('data-px-img'), mq: el.hasAttribute('data-marquee') ? num('data-marquee') : null,
        y: num('data-px'), x: num('data-px-x'), r: num('data-px-r'), o: num('data-px-o'), s: num('data-px-s')
      });
    });
    var k = 1;
    var setK = function () { k = window.innerWidth < 640 ? 0.75 : 1; };
    // altezza dello schermo "ferma": si aggiorna solo se cambia la larghezza (rotazione)
    // o se l'altezza cambia molto, non quando la barra di Safari si allarga o si stringe
    var stableVh = window.innerHeight, lastW = window.innerWidth;
    var syncVh = function () {
      if (window.innerWidth !== lastW || Math.abs(window.innerHeight - stableVh) > 160) { stableVh = window.innerHeight; lastW = window.innerWidth; }
    };
    setK();
    var ticking = false;
    var render = function () {
      ticking = false;
      var vh = stableVh, half = vh / 2;
      // 1) prima tutte le misure (una sola rilettura del layout)...
      var rects = new Map(), i, it;
      for (i = 0; i < items.length; i++) {
        it = items[i];
        if (it.on && !rects.has(it.ref)) rects.set(it.ref, it.ref.getBoundingClientRect());
      }
      // 2) ...poi tutte le scritture: niente ricalcoli forzati del layout a ogni elemento
      for (i = 0; i < items.length; i++) {
        it = items[i];
        if (!it.on) continue;
        var r = rects.get(it.ref);
        // -1 quando il riferimento entra dal basso, 0 al centro, 1 quando esce dall'alto
        var p = (half - (r.top + r.height / 2)) / (half + r.height / 2);
        p = Math.max(-1, Math.min(1, p));
        var t;
        if (it.img) t = 'translate3d(0,' + (p * r.height * 0.09).toFixed(1) + 'px,0)';
        else if (it.mq !== null) t = 'translate3d(' + (it.mq * p * 14 - 14).toFixed(2) + '%,0,0)';
        else {
          t = 'translate3d(' + (p * it.x * half * k).toFixed(1) + 'px,' + (-p * it.y * half * k).toFixed(1) + 'px,0)';
          if (it.r) t += ' rotate(' + (p * it.r).toFixed(2) + 'deg)';
          if (it.s) t += ' scale(' + (1 - Math.abs(p) * it.s).toFixed(4) + ')';
          if (it.o) it.el.style.opacity = Math.max(0, 1 - Math.max(0, p) * it.o).toFixed(3);
        }
        if (it.last !== t) { it.el.style.transform = t; it.last = t; }
      }
    };
    var request = function () { if (!ticking) { ticking = true; requestAnimationFrame(render); } };
    if ('IntersectionObserver' in window) {
      var byRef = new Map();
      items.forEach(function (it) { if (!byRef.has(it.ref)) byRef.set(it.ref, []); byRef.get(it.ref).push(it); });
      var io4 = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { (byRef.get(en.target) || []).forEach(function (it) { it.on = en.isIntersecting; }); });
        request();
      }, { rootMargin: '30% 0px 30% 0px' });
      byRef.forEach(function (_, ref) { io4.observe(ref); });
    } else {
      items.forEach(function (it) { it.on = true; });
    }
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', function () {
      syncVh(); setK();
      request();
    });
    request();

    // barra di lettura
    var bar = document.querySelector('.read-progress i');
    if (bar) {
      var syncBar = function () {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4) + ')';
      };
      window.addEventListener('scroll', function () { requestAnimationFrame(syncBar); }, { passive: true });
      syncBar();
    }
  } else {

  }

  /* ---------- il cursore in 3D ----------
     Una piccola scena WebGL scritta a mano: 1.564 triangoli (assets/media/cursore.bin, da _src/render3d)
     illuminati da un'immagine (matcap). Nessuna libreria. Senza WebGL si disegna la sagoma piatta. */
  var D2R = Math.PI / 180, TIP = [-0.95, 1.82, 0], FIT = 1 / 2.55, CAM = 9, cur3d = [];
  function rot(y, p, r) { // Ry · Rx · Rz, in colonne
    var cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p), cr = Math.cos(r), sr = Math.sin(r);
    return [cy * cr + sy * sp * sr, cp * sr, -sy * cr + cy * sp * sr, -cy * sr + sy * sp * cr, cp * cr, sy * sr + cy * sp * cr, sy * cp, -sp, cy * cp];
  }
  function project(m, v) {
    var x = m[0] * v[0] + m[3] * v[1] + m[6] * v[2], y = m[1] * v[0] + m[4] * v[1] + m[7] * v[2], z = m[2] * v[0] + m[5] * v[1] + m[8] * v[2];
    var s = CAM / (CAM - z) * FIT; return [x * s, y * s];
  }
  function Cursor3D(cv, skin) {
    var size = 0, gl = null, pr, n = 0, ready = false, self = this, tex = {};
    this.cv = cv; this.pose = [0.5, -0.42, 0.06]; this.last = '';
    this.tip = function (pose) { var t = project(rot.apply(null, pose), TIP), c = cv.clientWidth; return [(t[0] * 0.5 + 0.5) * c, (0.5 - t[1] * 0.5) * c]; };
    this.draw = function (pose) {
      this.pose = pose;
      var c = cv.clientWidth, px = Math.round(c * Math.min(2, window.devicePixelRatio || 1));
      if (!px) return;
      if (px !== size) { size = cv.width = cv.height = px; this.last = ''; }
      var key = pose[0].toFixed(3) + pose[1].toFixed(3) + pose[2].toFixed(3) + ready; if (key === this.last) return; this.last = key;
      var m = rot.apply(null, pose);
      if (gl) {
        if (!ready) return;
        gl.viewport(0, 0, px, px); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniformMatrix3fv(pr.m, false, m); gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, 0);
      } else {
        var g = cv.getContext('2d'); if (!g) return;
        g.clearRect(0, 0, px, px); g.beginPath();
        [[0, 0], [0, -17], [3.9, -13.3], [6.5, -19.3], [9.3, -18.1], [6.75, -12.2], [12.1, -12.2]].forEach(function (p, i) {
          var q = project(m, [(p[0] - 5) * 0.2, (p[1] + 9.5) * 0.2, 0]); g[i ? 'lineTo' : 'moveTo']((q[0] * 0.5 + 0.5) * px, (0.5 - q[1] * 0.5) * px);
        });
        g.closePath(); g.lineJoin = 'round'; g.lineWidth = px * 0.03; g.fillStyle = g.strokeStyle = skin === 'bianco' ? '#fff' : '#1230FF'; g.fill(); g.stroke();
      }
    };
    this.skin = function (name) { // cambia la luce del cursore: blu o bianco
      if (name === skin) return; skin = name; self.last = '';
      if (gl && ready) { if (tex[name]) gl.bindTexture(gl.TEXTURE_2D, tex[name]); else load(name).then(function (img) { upload(name, img); self.last = ''; }); }
    };
    var load = function (name) { return new Promise(function (ok, no) { var img = new Image(); img.onload = function () { ok(img); }; img.onerror = no; img.src = '/assets/media/cursore-' + name + '.webp'; }); };
    var upload = function (name, img) {
      tex[name] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex[name]); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); });
      if (skin !== name && tex[skin]) gl.bindTexture(gl.TEXTURE_2D, tex[skin]);
    };
    try { gl = window.fetch && cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' }); } catch (e) { gl = null; }
    if (!gl) return;
    var sh = function (t, src) { var s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    var setup = function () {
      var p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec3 p,n;uniform mat3 m;varying vec3 N,P;void main(){vec3 q=m*(p*2.4);N=m*n;P=q;float w=(' + CAM.toFixed(1) + '-q.z)/' + CAM.toFixed(1) + ';gl_Position=vec4(q.xy*' + FIT.toFixed(5) + ',-q.z*.2*w,w);}'));
      gl.attachShader(p, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec3 N,P;uniform sampler2D t;void main(){vec3 n=normalize(normalize(N)+vec3(P.xy*.27,0.));gl_FragColor=vec4(texture2D(t,n.xy*.49+.5).rgb,1.);}'));
      gl.linkProgram(p); gl.useProgram(p); pr = { m: gl.getUniformLocation(p, 'm') };
      gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.clearColor(0, 0, 0, 0);
      tex = {}; var first = skin;
      Promise.all([
        fetch('/assets/media/cursore.bin').then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }),
        load(first)
      ]).then(function (a) {
        var h = new Uint32Array(a[0], 0, 2), nv = h[0], vb = new Int16Array(a[0], 8, nv * 6), ib = new Uint16Array(a[0], 8 + nv * 12, h[1]); n = h[1];
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, vb, gl.STATIC_DRAW);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ib, gl.STATIC_DRAW);
        [['p', 0], ['n', 6]].forEach(function (q) { var l = gl.getAttribLocation(p, q[0]); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.SHORT, true, 12, q[1]); });
        upload(first, a[1]);
        ready = true; self.last = ''; self.draw(self.pose); cv.classList.add('ok');
      }).catch(function () { cv.classList.add('ko'); });
    };
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); ready = false; });
    cv.addEventListener('webglcontextrestored', setup);
    setup();
  }
  // verso dove guarda chi visita: puntatore su computer, dito e scorrimento su telefono
  var lookAt = { x: 0, y: 0, s: 0 }, lastY = window.scrollY;
  window.addEventListener('pointermove', function (e) { lookAt.x = e.clientX / window.innerWidth * 2 - 1; lookAt.y = e.clientY / window.innerHeight * 2 - 1; }, { passive: true });
  window.addEventListener('scroll', function () { lookAt.s = Math.max(-1, Math.min(1, lookAt.s + (window.scrollY - lastY) * 0.006)); lastY = window.scrollY; }, { passive: true });
  function whileVisible(el, fn) { // fn(ms) a ogni fotogramma, solo se el è sullo schermo
    var on = false, id = 0, loop = function (t) { if (!on) return; fn(t); id = requestAnimationFrame(loop); };
    new IntersectionObserver(function (en) { var v = en[en.length - 1].isIntersecting; if (v === on) return; on = v; cancelAnimationFrame(id); if (on) id = requestAnimationFrame(loop); }, { rootMargin: '10% 0px' }).observe(el);
  }

  /* La testata (e la barra del browser su iPhone) prende il colore della fascia che ha sotto */
  var bands = [].slice.call(document.querySelectorAll('main > .blu, main > .nero, body > .foot')), head = document.querySelector('.nav'), theme = document.querySelector('meta[name="theme-color"]'), tone = '';
  function syncTone() {
    var y = head ? head.offsetHeight / 2 : 30, t = 'chiaro';
    bands.forEach(function (b) { var r = b.getBoundingClientRect(); if (r.top <= y && r.bottom > y) t = b.classList.contains('blu') ? 'blu' : b.classList.contains('nero') ? 'nero' : 'chiaro'; });
    if (t === tone || !head) return;
    head.classList.remove('blu', 'nero', 'chiaro'); head.classList.add(t); tone = t;
    if (theme) theme.content = { blu: '#1230FF', nero: '#0B0B0D', chiaro: '#F6F6F4' }[t];
  }
  var toneWait = false, askTone = function () { if (!toneWait) { toneWait = true; requestAnimationFrame(function () { toneWait = false; syncTone(); }); } };
  window.addEventListener('scroll', askTone, { passive: true }); window.addEventListener('resize', askTone); syncTone();

  /* Apertura: "direzione" è storta, il cursore la prende e la raddrizza. Un tocco sulla parola la storta di nuovo. */
  var cz = document.querySelector('[data-cz]');
  if (cz) (function () {
    var inn = cz.querySelector('.cz-in'), h1 = cz.querySelector('.cz-h'), box = cz.querySelector('.cz-box'), stem = cz.querySelector('.cz-stem'), deg = cz.querySelector('.cz-deg'), tag = cz.querySelector('.cz-tag');
    var c3 = new Cursor3D(cz.querySelector('.cz-cur'), cz.classList.contains('blu') ? 'bianco' : 'blu'), REST = [0.5, -0.42, 0.06], START = 9;
    var ang = START, pos = null, pv = null, pose = REST.slice(), seg = [], t0 = 0, lastDeg = '', drop = null;
    function handle(a) { // punta della maniglia, con la parola ruotata di a gradi attorno al bordo sinistro
      var ox = h1.offsetLeft + box.offsetLeft, oy = h1.offsetTop + box.offsetTop, h = box.offsetHeight, x = stem.offsetLeft, y = h / 2 + stem.offsetHeight, r = a * D2R;
      return [ox + x * Math.cos(r) - y * Math.sin(r), oy + h / 2 + x * Math.sin(r) + y * Math.cos(r)];
    }
    function setAng(a) {
      ang = a; box.style.transform = 'rotate(' + a.toFixed(2) + 'deg)';
      var d = Math.abs(Math.round(a)) + '°'; if (d !== lastDeg) { deg.textContent = lastDeg = d; }
    }
    function place(p, ps) {
      var t = c3.tip(ps); c3.draw(ps);
      c3.cv.style.transform = 'translate3d(' + (p[0] - t[0]).toFixed(1) + 'px,' + (p[1] - t[1]).toFixed(1) + 'px,0)';
      var w = c3.cv.clientWidth; tag.style.transform = 'translate3d(' + (p[0] + w * 0.58).toFixed(1) + 'px,' + (p[1] + w * 0.66).toFixed(1) + 'px,0)';
    }
    if (!motion || !('IntersectionObserver' in window)) {
      setAng(0); cz.classList.add('pick', 'done'); var st = function () { place(handle(0), REST); }; st();
      window.addEventListener('resize', st); if (document.fonts && document.fonts.ready) document.fonts.ready.then(st); return;
    }
    var out = function (k) { return 1 - Math.pow(1 - k, 3); }, io_ = function (k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
    var back = function (k) { var q = k - 1; return 1 + 2.1 * q * q * q + 1.1 * q * q; };
    function fix(from) { // arriva, afferra, raddrizza
      seg.push([from ? 900 : 420, function (k) { var a = from || drop, b = handle(ang), e = out(k); pos = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e]; if (k > 0.75) cz.classList.add('pick'); }]);
      seg.push([240, function () { pos = handle(ang); }]);
      var a0; seg.push([950, function (k) { if (a0 === undefined) a0 = ang; setAng(a0 * (1 - back(io_(k)))); pos = handle(ang); if (k === 1) { setAng(0); cz.classList.add('done'); } }]);
    }
    setAng(START);
    seg.push([350, function () { pos = null; }]); 
    fix([window.innerWidth * 1.15, window.innerHeight * 0.95]);
    box.addEventListener('click', function () {
      if (seg.length) return;
      cz.classList.remove('done', 'pick');
      var tones = ['blu', 'nero', 'chiaro'], now = tones.findIndex(function (n) { return cz.classList.contains(n); }), nx = tones[(now + 1) % 3]; // a ogni tocco cambia anche lo sfondo
      cz.classList.remove(tones[now]); cz.classList.add(nx); c3.skin(nx === 'blu' ? 'bianco' : 'blu'); syncTone();
      var to = (Math.random() < 0.35 ? -1 : 1) * (6 + Math.random() * 6), p0 = pos.slice();
      seg.push([420, function (k) { setAng(to * back(k)); var e = out(k); pos = drop = [p0[0] + 46 * e, p0[1] + 54 * e]; }]);
      seg.push([260, function () { pos = drop; }]);
      fix(null);
    });
    whileVisible(cz, function (t) {
      if (!t0) t0 = t;
      while (seg.length) { var k = Math.min(1, (t - t0) / seg[0][0]); seg[0][1](k); if (k < 1) break; t0 = t; seg.shift(); }
      if (!seg.length) { t0 = t; pos = handle(ang); }
      if (!pos) return;
      c3.cv.classList.add('go'); tag.classList.add('go');
      var vx = pv ? pos[0] - pv[0] : 0, vy = pv ? pos[1] - pv[1] : 0; pv = pos.slice(); lookAt.s *= 0.93;
      var lim = function (v) { return Math.max(-0.55, Math.min(0.55, v)); };
      var goal = [REST[0] + lookAt.x * 0.34 + lim(vx * 0.03) + Math.sin(t / 1700) * 0.07, REST[1] + lookAt.y * 0.24 + lim(vy * 0.03) + lookAt.s * 0.5 + Math.cos(t / 2100) * 0.05, REST[2] - ang * D2R * 0.9];
      for (var i = 0; i < 3; i++) pose[i] += (goal[i] - pose[i]) * 0.11;
      place(pos, pose);
    });
  })();

  /* Contatti: lo stesso cursore, bianco, guarda verso di te */
  document.querySelectorAll('.cta-cur').forEach(function (cv) {
    var c = new Cursor3D(cv, 'bianco'), base = [-0.5, -0.3, 0.02], pose = base.slice();
    if (!motion || !('IntersectionObserver' in window)) { c.draw(base); window.addEventListener('resize', function () { c.draw(base); }); return; }
    whileVisible(cv, function (t) {
      var r = cv.getBoundingClientRect(), p = (r.top + r.height / 2) / window.innerHeight - 0.5;
      var goal = [base[0] + lookAt.x * 0.3 + p * 1.3 + Math.sin(t / 1600) * 0.08, base[1] + lookAt.y * 0.15 - p * 0.7, base[2] + Math.sin(t / 2300) * 0.04];
      for (var i = 0; i < 3; i++) pose[i] += (goal[i] - pose[i]) * 0.08;
      c.draw(pose);
    });
  });

  /* ---------- parole che si accendono ---------- */
  var says = [].slice.call(document.querySelectorAll('[data-scrub]'));
  if (says.length && motion) (function () {
    var wait = false;
    function paint() {
      wait = false; var vh = window.innerHeight;
      says.forEach(function (el) {
        var r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
        var ws = el.querySelectorAll('.w'), p = (vh * 0.86 - r.top) / (vh * 0.34 + r.height * 0.5);
        ws.forEach(function (w, n) { w.classList.toggle('lit', p * ws.length > n + 0.5); });
      });
    }
    var ask = function () { if (!wait) { wait = true; requestAnimationFrame(paint); } };
    window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask); paint();
  })();

  /* ---------- Metodo: cinque fasi in una schermata ----------
     Avanza da solo una volta quando è in vista; un tocco, uno scorrimento laterale o "Pausa" lo ferma. */
  document.querySelectorAll('[data-method] .mt').forEach(function (mt) {
    var pics = mt.querySelectorAll('.mt-art .art'), tabs = mt.querySelectorAll('.mt-nav button'), steps = mt.querySelectorAll('.mt-step');
    var play = mt.querySelector('.mt-play'), next = mt.querySelector('.mt-next'), N = steps.length, cur = 0;
    function go(i) {
      cur = (i + N) % N;
      pics.forEach(function (p, n) { p.loading = 'eager'; p.classList.toggle('on', n === cur); });
      steps.forEach(function (s, n) { s.classList.toggle('on', n === cur); });
      tabs.forEach(function (t, n) {
        t.classList.toggle('done', n < cur);
        if (n === cur) t.setAttribute('aria-current', 'step'); else t.removeAttribute('aria-current');
      });
      mt.style.setProperty('--c', steps[cur].getAttribute('data-c'));
      next.firstChild.nodeValue = cur === N - 1 ? 'Ricomincia ' : 'Avanti ';
    }
    function stop() { mt.classList.remove('auto', 'hold'); play.hidden = true; }
    function pick(i) { stop(); go(i); }
    go(0);
    tabs.forEach(function (t, n) { t.addEventListener('click', function () { pick(n); }); });
    next.addEventListener('click', function () { pick(cur + 1); });
    var x0 = null, y0 = 0;
    mt.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    mt.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (dx < 0 && cur < N - 1) pick(cur + 1); else if (dx > 0 && cur > 0) pick(cur - 1);
    }, { passive: true });
    if (!motion || !('IntersectionObserver' in window)) { stop(); return; }
    var paused = false, seen = false;
    var sync = function () { mt.classList.toggle('hold', paused || !seen); };
    mt.classList.add('auto'); sync();
    // il passo successivo parte quando la barra della fase è piena
    mt.querySelector('.mt-nav').addEventListener('animationend', function () {
      if (!mt.classList.contains('auto')) return;
      if (cur < N - 1) go(cur + 1); else stop();
    });
    play.addEventListener('click', function () { paused = !paused; play.textContent = paused ? 'Riprendi' : 'Pausa'; sync(); });
    new IntersectionObserver(function (en) { seen = en[0].isIntersecting; sync(); }, { threshold: 0.45 }).observe(mt);
  });

  /* "Perché nel tempo": i pallini si accendono in sequenza quando la lista entra nello schermo */
  document.querySelectorAll('[data-dots]').forEach(function (list) {
    if (!motion || !('IntersectionObserver' in window)) { list.classList.add('play'); return; }
    var io5 = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { list.classList.add('play'); io5.disconnect(); }
    }, { threshold: 0.35 });
    io5.observe(list);
  });

  /* luce che segue il cursore sulle card (solo mouse) */
  if (window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.glass,.card');
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ---------- caroselli su telefono ----------
     Su schermi stretti alcune griglie scorrono in orizzontale (vedi .rail nel CSS).
     Qui aggiungo l'indicatore di posizione e rendo il carosello raggiungibile da tastiera. */
  var narrow = window.matchMedia('(max-width: 639px)');
  document.querySelectorAll('[data-rail]').forEach(function (rail) {
    var items = rail.children;
    if (items.length < 2) return;
    var dots = document.createElement('div');
    dots.className = 'rail-dots';
    dots.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < items.length; i++) dots.appendChild(document.createElement('i'));
    rail.parentNode.insertBefore(dots, rail.nextSibling);
    var current = -1;
    var sync = function () {
      var w = items[0].offsetWidth + 12;
      var idx = Math.min(items.length - 1, Math.round(rail.scrollLeft / w));
      if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) idx = items.length - 1;
      if (idx === current) return;
      current = idx;
      for (var j = 0; j < dots.children.length; j++) dots.children[j].classList.toggle('on', j === idx);
    };
    var setMode = function () {
      if (narrow.matches) { rail.setAttribute('tabindex', '0'); rail.setAttribute('role', 'region'); }
      else { rail.removeAttribute('tabindex'); rail.removeAttribute('role'); }
      current = -1; sync();
    };
    rail.addEventListener('scroll', sync, { passive: true });
    if (narrow.addEventListener) narrow.addEventListener('change', setMode);
    setMode();
  });

  /* ---------- barra contatto fissa (telefono) ----------
     Compare dopo la prima schermata, sparisce quando sono già visibili i contatti o il footer. */
  var dock = document.getElementById('dock');
  if (dock && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.contact-cta, .foot, .hero .actions, .page-hero .actions, .mt');
    var visible = new Set();
    var pastHero = false;
    var update = function () {
      var on = pastHero && visible.size === 0;
      dock.classList.toggle('on', on);
      dock.setAttribute('aria-hidden', on ? 'false' : 'true');
      dock.querySelectorAll('a').forEach(function (a) { a.tabIndex = on ? 0 : -1; });
    };
    var io3 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) visible.add(en.target); else visible.delete(en.target); });
      update();
    });
    targets.forEach(function (t) { io3.observe(t); });
    window.addEventListener('scroll', function () {
      var p = window.scrollY > window.innerHeight * 0.6;
      if (p !== pastHero) { pastHero = p; update(); }
    }, { passive: true });
  }

  /* ---------- modulo di contatto ----------
     1. Prova l'invio al server (/api/contact).
     2. Se il servizio di invio non è configurato o non risponde, NON mostra un falso successo:
        prepara l'email (o il messaggio WhatsApp) già compilata e lo dice chiaramente. */
  var form = document.getElementById('contact-form');
  if (form) {
    var started = Date.now();
    var status = document.getElementById('form-status');
    var submit = form.querySelector('button[type="submit"]');
    var EMAIL = form.getAttribute('data-email');
    var WA = form.getAttribute('data-wa');

    var fields = {
      name: { el: form.elements.name, msg: 'Scrivi il tuo nome.' },
      email: { el: form.elements.email, msg: 'Controlla l\'indirizzo email: sembra incompleto.' },
      type: { el: form.elements.type, msg: 'Scegli il tipo di progetto, anche "Non lo so ancora".' },
      message: { el: form.elements.message, msg: 'Raccontami in qualche riga di cosa hai bisogno (almeno 20 caratteri).' },
      privacy: { el: form.elements.privacy, msg: 'Serve il consenso al trattamento dei dati per poterti rispondere.' }
    };
    var valid = function (k) {
      var el = fields[k].el;
      if (k === 'privacy') return el.checked;
      var v = (el.value || '').trim();
      if (k === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if (k === 'message') return v.length >= 20;
      return v.length > 0;
    };
    var show = function (k, ok) {
      var el = fields[k].el;
      var err = document.getElementById('err-' + k);
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (err) err.textContent = ok ? '' : fields[k].msg;
    };
    Object.keys(fields).forEach(function (k) {
      var el = fields[k].el;
      el.addEventListener(k === 'privacy' || k === 'type' ? 'change' : 'blur', function () {
        if (el.getAttribute('aria-invalid') === 'true' || (el.value && k !== 'privacy')) show(k, valid(k));
      });
      // l'errore sparisce mentre si scrive: niente spostamenti di layout al cambio di campo
      el.addEventListener('input', function () {
        if (el.getAttribute('aria-invalid') === 'true' && valid(k)) show(k, true);
      });
    });

    var setStatus = function (kind, html) {
      status.setAttribute('data-kind', kind);
      status.innerHTML = html;
      status.focus();
    };
    var compose = function (d) {
      var lines = [
        'Ciao Andrea,', '',
        d.message, '',
        '— ' + d.name + (d.company ? ' (' + d.company + ')' : ''),
        'Tipo di progetto: ' + d.type,
        d.budget ? 'Investimento indicativo: ' + d.budget : '',
        'Email: ' + d.email
      ].filter(function (l, i, a) { return !(l === '' && a[i - 1] === ''); });
      return lines.join('\n');
    };
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var fallback = function (d) {
      var body = compose(d);
      var subject = 'Nuovo progetto — ' + d.type + (d.company ? ' — ' + d.company : '');
      var mailto = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var wa = WA + '?text=' + encodeURIComponent(body);
      setStatus('info',
        '<b>Il messaggio non è ancora stato inviato.</b> L\'invio automatico non è disponibile in questo momento: ' +
        'ho preparato il testo, ti basta un tocco per mandarlo da email o da WhatsApp.' +
        '<div class="actions"><a class="btn btn-primary" data-where="form-fallback" href="' + esc(mailto) + '">Invia via email</a>' +
        '<a class="btn btn-ghost" data-where="form-fallback" target="_blank" rel="noopener" href="' + esc(wa) + '">Invia su WhatsApp</a></div>');
      track('contact_fallback', { type: d.type });
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(fields).forEach(function (k) {
        var ok = valid(k); show(k, ok);
        if (!ok && !firstBad) firstBad = fields[k].el;
      });
      if (firstBad) {
        setStatus('error', 'Ci sono alcuni campi da sistemare: li ho evidenziati qui sopra.');
        firstBad.focus();
        return;
      }
      var d = {
        name: form.elements.name.value.trim(),
        company: form.elements.company.value.trim(),
        email: form.elements.email.value.trim(),
        type: form.elements.type.value,
        budget: form.elements.budget.value,
        message: form.elements.message.value.trim(),
        website: form.elements.website.value, // campo trappola per i bot
        elapsed: Date.now() - started
      };
      submit.setAttribute('aria-busy', 'true');
      submit.textContent = 'Invio in corso…';
      status.removeAttribute('data-kind'); status.innerHTML = '';

      var ctrl = 'AbortController' in window ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 12000);
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(d),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j }; });
      }).then(function (res) {
        if (res.status === 200 && res.j.ok) {
          form.reset();
          setStatus('ok', '<b>Messaggio inviato.</b> L\'ho ricevuto e ti rispondo all\'indirizzo ' + esc(d.email) + '. Se è urgente, scrivimi anche su WhatsApp.');
          track('contact_sent', { type: d.type });
        } else if (res.status === 400 && res.j.field && fields[res.j.field]) {
          show(res.j.field, false);
          setStatus('error', res.j.message || 'Controlla i campi evidenziati.');
        } else {
          fallback(d);
        }
      }).catch(function () {
        fallback(d);
      }).then(function () {
        clearTimeout(timer);
        submit.removeAttribute('aria-busy');
        submit.textContent = 'Invia la richiesta';
      });
    });
  }
  /* ---------- modulo check-up (pagine delle campagne) ----------
     Niente cookie: l'origine dell'annuncio (parametri UTM, fbclid) si legge
     dall'indirizzo, resta in sessionStorage durante la visita e parte con la richiesta.
     Se l'invio automatico non è disponibile: messaggio WhatsApp già compilato, nessun falso successo. */
  var ck = document.getElementById('checkup-form');
  if (ck) {
    var ckStarted = Date.now();
    var SRC_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
    var src = {};
    try { src = JSON.parse(sessionStorage.getItem('as_src') || '{}') || {}; } catch (e) { src = {}; }
    var qs = new URLSearchParams(location.search);
    SRC_KEYS.forEach(function (k) { var v = qs.get(k); if (v) src[k] = v.slice(0, 200); });
    if (Object.keys(src).length && !src.landed) src.landed = String(Date.now());
    try { sessionStorage.setItem('as_src', JSON.stringify(src)); } catch (e) { /* storage non disponibile */ }

    var ckStatus = document.getElementById('form-status');
    var ckSubmit = ck.querySelector('button[type="submit"]');
    var ckLabel = ckSubmit.textContent;
    var ckFields = {
      name: { el: ck.elements.name, msg: 'Scrivi il tuo nome.' },
      venue: { el: ck.elements.venue, msg: 'Scrivi il nome del locale e la città.' },
      phone: { el: ck.elements.phone, msg: 'Controlla il numero: servono almeno 8 cifre.' },
      privacy: { el: ck.elements.privacy, msg: 'Serve il consenso per poterti mandare il check-up.' }
    };
    var ckValid = function (k) {
      var el = ckFields[k].el;
      if (k === 'privacy') return el.checked;
      var v = (el.value || '').trim();
      if (k === 'phone') return /^\+?[\d\s.\-()\/]{8,24}$/.test(v) && v.replace(/\D/g, '').length >= 8;
      return v.length >= 2;
    };
    var ckShow = function (k, ok) {
      var el = ckFields[k].el;
      var err = document.getElementById('err-c-' + k);
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (err) err.textContent = ok ? '' : ckFields[k].msg;
    };
    Object.keys(ckFields).forEach(function (k) {
      var el = ckFields[k].el;
      el.addEventListener(k === 'privacy' ? 'change' : 'blur', function () {
        if (el.getAttribute('aria-invalid') === 'true' || (el.value && k !== 'privacy')) ckShow(k, ckValid(k));
      });
      el.addEventListener('input', function () {
        if (el.getAttribute('aria-invalid') === 'true' && ckValid(k)) ckShow(k, true);
      });
    });
    var ckEsc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var ckSet = function (kind, html) { ckStatus.setAttribute('data-kind', kind); ckStatus.innerHTML = html; ckStatus.focus(); };
    var ckFallback = function (d) {
      var text = 'Ciao Andrea, vorrei il check-up gratuito per il mio locale.\n\n' +
        'Locale: ' + d.venue + '\n' + (d.link ? 'Instagram/sito: ' + d.link + '\n' : '') + 'Nome: ' + d.name + '\nCellulare: ' + d.phone;
      var wa = ck.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
      var mail = 'mailto:' + ck.getAttribute('data-email') + '?subject=' + encodeURIComponent('Check-up — ' + d.venue) + '&body=' + encodeURIComponent(text);
      ckSet('info', '<b>La richiesta non è ancora partita.</b> L\'invio automatico non è disponibile in questo momento: ' +
        'ho preparato il messaggio, ti basta un tocco per mandarlo.' +
        '<div class="actions"><a class="btn btn-primary" data-where="ck-fallback" target="_blank" rel="noopener" href="' + ckEsc(wa) + '">Invia su WhatsApp</a>' +
        '<a class="btn btn-ghost" data-where="ck-fallback" href="' + ckEsc(mail) + '">Invia via email</a></div>');
      track('checkup_fallback', { source: src.utm_source || 'diretto' });
    };
    ck.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      Object.keys(ckFields).forEach(function (k) { var ok = ckValid(k); ckShow(k, ok); if (!ok && !bad) bad = ckFields[k].el; });
      if (bad) { ckSet('error', 'Ci sono alcuni campi da sistemare: li ho evidenziati qui sopra.'); bad.focus(); return; }
      var d = {
        form: 'checkup',
        name: ck.elements.name.value.trim(),
        venue: ck.elements.venue.value.trim(),
        phone: ck.elements.phone.value.trim(),
        link: ck.elements.link.value.trim(),
        website: ck.elements.website.value,
        elapsed: Date.now() - ckStarted,
        page: location.pathname,
        src: src
      };
      ckSubmit.setAttribute('aria-busy', 'true');
      ckSubmit.textContent = 'Invio in corso…';
      ckStatus.removeAttribute('data-kind'); ckStatus.innerHTML = '';
      var ctrl = 'AbortController' in window ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 12000);
      fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(d), signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j }; });
      }).then(function (res) {
        if (res.status === 200 && res.j.ok) {
          track('checkup_sent', { source: src.utm_source || 'diretto' });
          location.assign(ck.getAttribute('data-thanks'));
          return;
        } else if (res.status === 400 && res.j.field && ckFields[res.j.field]) {
          ckShow(res.j.field, false);
          ckSet('error', res.j.message || 'Controlla i campi evidenziati.');
        } else {
          ckFallback(d);
        }
      }).catch(function () { ckFallback(d); }).then(function () {
        clearTimeout(timer);
        ckSubmit.removeAttribute('aria-busy');
        ckSubmit.textContent = ckLabel;
      });
    });
  }
})();
