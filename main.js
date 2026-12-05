(function(){
var nav=document.querySelector('.sitenav'),btn=document.querySelector('.menubtn');
if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');btn.textContent=o?'✕':'☰';document.documentElement.style.overflow=o&&window.innerWidth<=900?'hidden':'';});
window.addEventListener('resize',function(){if(window.innerWidth>900){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.textContent='☰';document.documentElement.style.overflow='';}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){btn.click();btn.focus();}});}
var fab=document.querySelector('.fab'),ft=document.querySelector('footer');
if(fab&&ft&&'IntersectionObserver' in window){new IntersectionObserver(function(en){fab.classList.toggle('hide',en[0].isIntersecting);}).observe(ft);}
})();
