// Change the WhatsApp number here (country code first, digits only)
const WA='910000000000';
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const bg=$('.burger'),mn=$('#menu'),set=o=>{mn.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.addEventListener('click',()=>set(!mn.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
const dl=$('dialog');if(dl){const di=dl.querySelector('img');all('.ph img').forEach(i=>i.parentElement.onclick=()=>{di.src=i.src;di.alt=i.alt;dl.showModal()})}
const pp=$('.pop');if(pp){addEventListener('scroll',()=>{if(pp.isConnected)pp.hidden=scrollY<600},{passive:true});pp.querySelector('button').onclick=()=>pp.remove()}

// Auto-sliding cards for reviews and gallery
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
all('.track,.gal').forEach(row=>{
  const bar=document.createElement('div');bar.className='slide-ctl';
  const make=(text,label)=>{const x=document.createElement('button');x.type='button';x.className='arw';x.textContent=text;x.setAttribute('aria-label',label);bar.append(x);return x};
  const prev=make('‹','Previous'),play=make('',''),next=make('›','Next');
  row.after(bar);
  let paused=calm,hover=false,busy=false,timer;
  const step=()=>row.children[0].getBoundingClientRect().width+parseFloat(getComputedStyle(row).columnGap);
  const move=dir=>{
    if(busy||row.children.length<2)return;busy=true;row.scrollLeft=0;
    const d=step(),ms=calm?0:600;
    if(dir<0)row.prepend(row.lastElementChild);
    const from=dir<0?-d:0,to=dir<0?0:-d;
    Promise.all([...row.children].map(c=>c.animate([{transform:`translateX(${from}px)`},{transform:`translateX(${to}px)`}],{duration:ms,easing:'ease-in-out'}).finished)).then(()=>{
      if(dir>0)row.append(row.firstElementChild);busy=false});
  };
  const restart=()=>{clearInterval(timer);timer=setInterval(()=>{
    if(!paused&&!hover&&!document.hidden&&!row.querySelector(':focus-visible')&&!document.querySelector('dialog[open]'))move(1)},3500)};
  const label=()=>{play.textContent=paused?'▶':'❚❚';play.setAttribute('aria-label',paused?'Start auto sliding':'Pause auto sliding')};
  prev.onclick=()=>{move(-1);restart()};next.onclick=()=>{move(1);restart()};
  play.onclick=()=>{paused=!paused;label()};
  row.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});
  row.addEventListener('pointerleave',()=>hover=false);
  label();restart();
});
