const menu=document.querySelector('.menu'),nav=document.querySelector('#mobile-nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');
nav.classList.remove('open')}menu.addEventListener('click',()=>{let open=menu.getAttribute('aria-expanded')==='true';
menu.setAttribute('aria-expanded',String(!open));
nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

