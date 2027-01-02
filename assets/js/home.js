/* Home: video d'apertura, sequenza legata allo scorrimento, frase che si accende. */
(function () {
  var fermo = matchMedia('(prefers-reduced-motion: reduce)').matches, conn = navigator.connection || {}, risparmio = !!conn.saveData;
  var v = document.querySelector('.ap-a');
  if (v && !fermo && !risparmio && 'IntersectionObserver' in window) {
    v.muted = true;
    new IntersectionObserver(function (e) { if (e[0].isIntersecting) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); }).observe(v);
  }
  var s = document.querySelector('[data-seq]');
  if (s) (function () {
    var cv = s.querySelector('canvas'), g = cv.getContext('2d'), t = [].slice.call(s.querySelectorAll('.ap-t span')), N = 40, base = '/assets/media/home/', im = [], k = '', ult = -1, chiesto = false;
    function lato() { return innerWidth >= 900 ? 'l' : 'v'; }
    function disegna(i) { // se il fotogramma non è ancora arrivato usa il più vicino già pronto
      for (var d = 0; d < N; d++) { var a = im[i - d], b = im[i + d], q = a && a.complete && a.naturalWidth ? a : b && b.complete && b.naturalWidth ? b : null; if (q) { g.drawImage(q, 0, 0, cv.width, cv.height); return; } }
    }
    function carica() {
      var n = lato(); if (n === k) return; k = n; im = []; ult = -1; cv.width = n === 'l' ? 1440 : 720; cv.height = n === 'l' ? 810 : 900;
      var ord = fermo || risparmio ? [N - 1] : [0, 39, 20, 10, 30]; if (!(fermo || risparmio)) for (var i = 0; i < N; i++) if (ord.indexOf(i) < 0) ord.push(i);
      ord.forEach(function (i) { var x = new Image(); x.decoding = 'async'; x.onload = function () { ult = -1; chiedi(); }; x.src = base + n + (i < 10 ? '0' : '') + i + '.webp'; im[i] = x; });
    }
    function agg() {
      chiesto = false; if (!k) return;
      if (fermo || risparmio) { disegna(N - 1); return; }
      var r = s.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight))), i = Math.round(Math.max(0, Math.min(1, (p - .06) / .74)) * (N - 1));
      if (i !== ult) { disegna(i); ult = i; }
      var f = p < .3 ? 0 : p < .66 ? 1 : 2; t.forEach(function (e, j) { e.classList.toggle('on', j === f); });
    }
    function chiedi() { if (!chiesto) { chiesto = true; requestAnimationFrame(agg); } }
    if (fermo || risparmio) { s.classList.add('ferma'); t.forEach(function (e) { e.classList.add('on'); }); } else t[0].classList.add('on');
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); carica(); chiedi(); } }, { rootMargin: '120% 0px' }); io.observe(s); } else carica();
    addEventListener('scroll', chiedi, { passive: true }); addEventListener('resize', function () { if (k) carica(); ult = -1; chiedi(); });
  })();
  var l = document.querySelector('[data-luce]');
  if (l && !fermo) (function () {
    var w = [].slice.call(l.children), att = false;
    function f() { att = false; var r = l.getBoundingClientRect(), p = (innerHeight * .82 - r.top) / (r.height + innerHeight * .3), n = Math.round(p * w.length); w.forEach(function (e, i) { e.classList.toggle('on', i < n); }); }
    addEventListener('scroll', function () { if (!att) { att = true; requestAnimationFrame(f); } }, { passive: true }); f();
  })();
})();
