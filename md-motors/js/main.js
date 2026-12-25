// Change the WhatsApp number here (country code first, digits only)
const WA='910000000000';
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const bg=$('.burger'),mn=$('#menu'),set=o=>{mn.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.addEventListener('click',()=>set(!mn.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
const tr=$('.track');all('.arw').forEach(b=>b.onclick=()=>tr.scrollBy({left:b.dataset.s*tr.clientWidth,behavior:'smooth'}));
const dl=$('dialog');if(dl){const di=dl.querySelector('img');all('.ph img').forEach(i=>i.parentElement.onclick=()=>{di.src=i.src;di.alt=i.alt;dl.showModal()})}
const pp=$('.pop');if(pp){addEventListener('scroll',()=>{if(pp.isConnected)pp.hidden=scrollY<600},{passive:true});pp.querySelector('button').onclick=()=>pp.remove()}
