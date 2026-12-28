document.getElementById('year').textContent=new Date().getFullYear();
const menu=document.querySelector('.menu'),links=document.querySelector('.links');
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰'});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
const stage=document.getElementById('heroStage');
if(stage&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;const img=stage.querySelector('.mascot');img.style.transform='translate3d('+(-x*17)+'px,'+(-y*13)+'px,65px) rotateY('+(x*9)+'deg) rotateX('+(-y*7)+'deg)'});stage.addEventListener('pointerleave',()=>{stage.querySelector('.mascot').style.transform=''})}
