(function(){
  var root=document.documentElement;

  /* menu mobile */
  var burger=document.getElementById('burger'), menu=document.getElementById('menu');
  if(burger&&menu){
    burger.addEventListener('click',function(){
      var open=burger.getAttribute('aria-expanded')==='true';
      burger.setAttribute('aria-expanded',String(!open));
      burger.setAttribute('aria-label',open?'Apri il menu':'Chiudi il menu');
      menu.classList.toggle('open',!open);
    });
    menu.addEventListener('click',function(e){
      if(e.target.closest('a')){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');}
    });
  }

  /* contatore ore nebbia salina */
  var hoursEl=document.getElementById('hours');
  if(hoursEl){
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce){hoursEl.textContent='1.000';}
    else{
      var t0=null,DUR=2200;
      requestAnimationFrame(function step(t){
        if(t0===null)t0=t;
        var k=Math.min((t-t0)/DUR,1), e=1-Math.pow(1-k,3);
        hoursEl.textContent=Math.round(1000*e).toLocaleString('it-IT');
        if(k<1)requestAnimationFrame(step);
      });
    }
  }

  /* configuratore polveri */
  var readout=document.getElementById('readout');
  if(readout){
    var state={use:'Esterno',color:'Alluminio naturale'};
    var USES={
      esterno:{label:'Esterno',noise:'.18',contrast:'.85',bright:'1',sweep:'.35',
        cls:'Poliestere per esterni, classe architettonica',
        fin:'Satinata, 30\u201350 gloss',
        why:'Resistenza ai raggi UV e tenuta del colore nel tempo su facciate e corpi illuminanti da esterno.'},
      marino:{label:'Marino',noise:'.30',contrast:'.72',bright:'.94',sweep:'.20',
        cls:'Superdurabile con primer zincante',
        fin:'Opaca, 10\u201325 gloss',
        why:'Ambienti costieri e salmastri: ciclo a doppio strato con la resistenza in nebbia salina pi\u00f9 alta della gamma.'},
      interni:{label:'Interni',noise:'.10',contrast:'1.05',bright:'1.04',sweep:'.62',
        cls:'Epossipoliestere per interni',
        fin:'Lucida o satinata, fino a 90 gloss',
        why:'Componenti d\u2019arredo a vista: massima resa estetica, durezza superficiale e facilit\u00e0 di pulizia.'},
      tecnico:{label:'Alta temp.',noise:'.52',contrast:'.66',bright:'.90',sweep:'.14',
        cls:'Siliconica resistente al calore',
        fin:'Goffrata o strutturata',
        why:'Corpi illuminanti e componenti che lavorano in temperatura: nessun ingiallimento n\u00e9 distacco del film.'}
    };
    var paint=function(){readout.innerHTML=state.use+' \u00b7 <b>'+state.color+'</b>';};
    document.querySelectorAll('#use .chip').forEach(function(btn){
      btn.addEventListener('click',function(){
        document.querySelectorAll('#use .chip').forEach(function(b){b.setAttribute('aria-pressed','false');});
        btn.setAttribute('aria-pressed','true');
        var u=USES[btn.dataset.use];
        root.style.setProperty('--noise',u.noise);root.style.setProperty('--contrast',u.contrast);
        root.style.setProperty('--bright',u.bright);root.style.setProperty('--sweep',u.sweep);
        var a=document.getElementById('sp-class'),b2=document.getElementById('sp-finish'),c=document.getElementById('sp-why');
        if(a)a.textContent=u.cls; if(b2)b2.textContent=u.fin; if(c)c.textContent=u.why;
        state.use=u.label;paint();
      });
    });
    document.querySelectorAll('#color .dot').forEach(function(btn){
      btn.addEventListener('click',function(){
        document.querySelectorAll('#color .dot').forEach(function(b){b.setAttribute('aria-pressed','false');});
        btn.setAttribute('aria-pressed','true');
        root.style.setProperty('--tint',btn.dataset.color==='none'?'transparent':btn.dataset.color);
        state.color=btn.dataset.name;paint();
      });
    });
  }

  /* form: nessun invio reale nel concept */
  var form=document.getElementById('quote');
  if(form){
    var send=document.getElementById('send');
    send.addEventListener('click',function(){
      var msg=document.getElementById('formmsg');
      msg.textContent='Concept dimostrativo: il modulo non invia dati. Collegare a un endpoint prima della pubblicazione.';
    });
  }

  /* reveal */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){
      en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
    },{threshold:.14});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  }else{
    document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in');});
  }
})();
