// mega.js - simple mega menu behavior
window.initMegaMenu = function(){
  const menu = document.querySelector('.main-menu');
  if(!menu) return;
  // add basic hover/focus behavior (accessible)
  const links = menu.querySelectorAll('a');
  links.forEach(a=>{
    a.addEventListener('mouseenter', ()=> a.classList.add('bg-blue-700'));
    a.addEventListener('mouseleave', ()=> a.classList.remove('bg-blue-700'));
    a.addEventListener('focus', ()=> a.classList.add('bg-blue-700'));
    a.addEventListener('blur', ()=> a.classList.remove('bg-blue-700'));
  });
};
