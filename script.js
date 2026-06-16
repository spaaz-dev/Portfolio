
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('[data-page]').forEach(a=>{
  if(a.getAttribute('href')===path) a.classList.add('active');
});
const toggle=document.querySelector('.mobile-toggle');
const links=document.querySelector('.nav-links');
if(toggle&&links){toggle.addEventListener('click',()=>links.classList.toggle('open'));}
