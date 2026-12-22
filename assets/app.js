const menuButton=document.querySelector('#menuToggle');
const navigation=document.querySelector('#nav');
if(menuButton&&navigation){
  menuButton.addEventListener('click',()=>{
    const open=menuButton.getAttribute('aria-expanded')==='true';
    menuButton.setAttribute('aria-expanded',String(!open));
    menuButton.setAttribute('aria-label',open?'Abrir menú':'Cerrar menú');
    navigation.classList.toggle('open',!open);
  });
  navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    menuButton.setAttribute('aria-expanded','false');
    menuButton.setAttribute('aria-label','Abrir menú');
    navigation.classList.remove('open');
  }));
}
const year=document.querySelector('#year');
if(year)year.textContent=new Date().getFullYear();
if('IntersectionObserver'in window){
  const observer=new IntersectionObserver((entries,current)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');current.unobserve(entry.target);}
    });
  },{threshold:.12});
  document.querySelectorAll('.product,.roadmap-list article,.capability-list article,.steps article').forEach(el=>{
    el.classList.add('will-reveal');observer.observe(el);
  });
}
