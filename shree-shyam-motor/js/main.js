// Change the WhatsApp number here (country code first, digits only)
const WA='910000000000';
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const bg=$('.burger'),mn=$('#menu'),set=o=>{mn.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.addEventListener('click',()=>set(!mn.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
const dl=$('dialog');if(dl){const di=dl.querySelector('img');all('.ph img').forEach(i=>i.parentElement.onclick=()=>{di.src=i.src;di.alt=i.alt;dl.showModal()})}
const pp=$('.pop');if(pp){addEventListener('scroll',()=>{if(pp.isConnected)pp.hidden=scrollY<600},{passive:true});pp.querySelector('button').onclick=()=>pp.remove()}

// Auto-rotating carousel: starts by itself, rests while a mouse or finger is on the centre card
all('.track,.gal:not(.full)').forEach(row=>{
  const cards=[...row.children],n=cards.length,half=Math.floor(n/2);
  if(n<3)return;
  row.classList.add('cf');
  // Hidden until reached with the Tab key, so keyboard users can still stop the movement
  const stop=document.createElement('button');stop.type='button';stop.className='btn kb';stop.textContent='Pause rotation';
  row.before(stop);
  let at=0,paused=false,hold=false;
  stop.onclick=()=>{paused=!paused;stop.textContent=paused?'Start rotation':'Pause rotation'};
  const show=i=>{
    at=(i+n)%n;
    cards.forEach((c,k)=>{
      const o=(k-at+n+half)%n-half,far=Math.abs(o)>1;
      c.dataset.pos=far?'far':o;
      c.setAttribute('aria-hidden',o?'true':'false');
      if(c.matches('button'))c.tabIndex=o?-1:0;
    });
  };
  setInterval(()=>{if(!paused&&!hold&&!document.hidden&&!row.querySelector(':focus-visible')&&!document.querySelector('dialog[open]'))show(at+1)},2500);
  row.addEventListener('click',e=>{const k=cards.findIndex(c=>c.contains(e.target));if(k>-1&&k!==at){e.stopPropagation();e.preventDefault();show(k)}},true);
  cards.forEach((c,k)=>{
    c.addEventListener('pointerenter',()=>{if(k===at)hold=true});
    ['pointerleave','pointerup','pointercancel'].forEach(t=>c.addEventListener(t,()=>hold=false));
  });
  row.addEventListener('scroll',()=>{if(row.scrollLeft)row.scrollLeft=0});
  show(0);
});
