(function(){
  var root=document.documentElement;
  function setLang(l, remember){
    root.setAttribute('data-lang',l); root.lang=l;
    document.querySelectorAll('[data-set-lang]').forEach(function(b){
      b.setAttribute('aria-pressed', b.getAttribute('data-set-lang')===l ? 'true':'false');
    });
    if(remember){ try{localStorage.setItem('lang',l)}catch(e){} }
  }
  // Spanish is always the default; English only if the visitor chose it before.
  var saved=null; try{saved=localStorage.getItem('lang')}catch(e){}
  setLang(saved==='en'?'en':'es', false);
  document.querySelectorAll('[data-set-lang]').forEach(function(b){
    b.addEventListener('click',function(){setLang(b.getAttribute('data-set-lang'), true)});
  });
  // Header gains a hairline once the page scrolls
  var top=document.getElementById('top');
  function onScroll(){ if(top) top.classList.toggle('solid', window.scrollY>8); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  var yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();
})();
