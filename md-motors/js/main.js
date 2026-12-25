// Change the WhatsApp number here (country code first, digits only)
const WA='910000000000';
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const bg=$('.burger'),mn=$('#menu'),set=o=>{mn.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.addEventListener('click',()=>set(!mn.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
const dl=$('dialog');if(dl){const di=dl.querySelector('img');all('.ph img').forEach(i=>i.parentElement.onclick=()=>{di.src=i.src;di.alt=i.alt;dl.showModal()})}
const pp=$('.pop');if(pp){addEventListener('scroll',()=>{if(pp.isConnected)pp.hidden=scrollY<600},{passive:true});pp.querySelector('button').onclick=()=>pp.remove()}

// Auto-rotating carousel for reviews and gallery
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
all('.track,.gal').forEach(row=>{
  const cards=[...row.children],n=cards.length,half=Math.floor(n/2);
  if(n<3)return;
  row.classList.add('cf');
  const bar=document.createElement('div');bar.className='slide-ctl';
  const make=(cls,text,label,to)=>{const x=document.createElement('button');x.type='button';x.className=cls;x.textContent=text;x.setAttribute('aria-label',label);to.append(x);return x};
  const prev=make('arw','‹','Previous',bar),play=make('arw','','',bar),next=make('arw','›','Next',bar);
  const dots=document.createElement('div');dots.className='dots';
  const dot=cards.map((c,k)=>make('dot','','Show item '+(k+1),dots));
  row.after(bar,dots);
  let at=0,paused=calm,hover=false,timer;
  const show=i=>{
    at=(i+n)%n;
    cards.forEach((c,k)=>{
      const o=(k-at+n+half)%n-half,far=Math.abs(o),btn=c.matches('button')?c:null;
      c.dataset.pos=far>1?'far':o;
      c.setAttribute('aria-hidden',far?'true':'false');
      if(btn)btn.tabIndex=far?-1:0;
    });
    dot.forEach((d,k)=>d.setAttribute('aria-current',k===at));
  };
  const restart=()=>{clearInterval(timer);timer=setInterval(()=>{
    if(!paused&&!hover&&!document.hidden&&!row.querySelector(':focus-visible')&&!document.querySelector('dialog[open]'))show(at+1)},3000)};
  const go=i=>{show(i);restart()};
  const label=()=>{play.textContent=paused?'▶':'❚❚';play.setAttribute('aria-label',paused?'Start auto rotation':'Pause auto rotation')};
  prev.onclick=()=>go(at-1);next.onclick=()=>go(at+1);
  play.onclick=()=>{paused=!paused;label()};
  dot.forEach((d,k)=>d.onclick=()=>go(k));
  // A click on a side card brings it to the centre
  row.addEventListener('click',e=>{const k=cards.findIndex(c=>c.contains(e.target));if(k>-1&&k!==at){e.stopPropagation();e.preventDefault();go(k)}},true);
  cards.forEach((c,k)=>{c.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&k===at)hover=true});c.addEventListener('pointerleave',()=>hover=false)});
  label();show(0);restart();
});
