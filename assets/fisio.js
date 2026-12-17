// problemi: fisarmonica, una sola riga aperta, chat che si riproduce all'apertura
(function(){
  var rows=[].slice.call(document.querySelectorAll('.arow')); if(!rows.length) return;
  var timers=[], ready=false; setTimeout(function(){ready=true;},400);
  function play(r){
    timers.forEach(clearTimeout); timers=[];
    var items=[].slice.call(r.querySelectorAll('.chat > *')), d=300;
    items.forEach(function(m){m.classList.remove('show','gone');});
    r.classList.remove('go'); void r.offsetWidth; r.classList.add('go');
    items.forEach(function(m){
      if(m.classList.contains('typing')){timers.push(setTimeout(function(){m.classList.add('show');},d));d+=1300;timers.push(setTimeout(function(){m.classList.add('gone');},d));}
      else{timers.push(setTimeout(function(){m.classList.add('show');},d));d+=700;}
    });
  }
  rows.forEach(function(r){
    r.addEventListener('toggle',function(){
      if(!r.open){r.classList.remove('go');return;}
      rows.forEach(function(o){if(o!==r&&o.open)o.open=false;});
      if(!ready) return;
      play(r); history.replaceState(null,'','#'+r.id);
      var top=r.getBoundingClientRect().top; if(top<70||top>innerHeight*.6) r.scrollIntoView({behavior:'smooth',block:'start'});
    });
  });
  function fromHash(){var r=document.getElementById(location.hash.slice(1));if(r&&r.classList.contains('arow')){r.open=true;play(r);r.scrollIntoView({behavior:'smooth',block:'start'});return true;}return false;}
  window.addEventListener('hashchange',fromHash);
  if(!fromHash()){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){var o=rows.filter(function(r){return r.open;})[0];if(o)play(o);io.disconnect();}},{threshold:.2});io.observe(rows[0]);}
})();
