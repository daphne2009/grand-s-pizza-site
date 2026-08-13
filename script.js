const toggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('#menu-principal');
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav?.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}});
document.querySelector('#year').textContent=new Date().getFullYear();
const status=document.querySelector('#open-status');
if(status){const parts=new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());const h=Number(parts.find(x=>x.type==='hour')?.value);const m=Number(parts.find(x=>x.type==='minute')?.value);const now=h*60+m;const open=(now>=660&&now<900)||(now>=1080&&now<1380);status.textContent=open?'● Ouvert actuellement':'○ Fermé actuellement';status.classList.toggle('closed',!open)}
