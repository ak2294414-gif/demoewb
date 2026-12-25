const q=$('#q'),v=q.elements,link=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
$('#chat').href=link('Hello M.D. Motors, I want to ask about a used car.');
const u=new URLSearchParams(location.search);
for(const [key,el] of [['car',v.car],['service',v.s]]){const x=u.get(key);if([...el.options].some(o=>o.value===x))el.value=x}
v.p.addEventListener('input',()=>{let d=v.p.value.replace(/^\s*\+91/,'').replace(/\D/g,'');if(d.length===12&&d.startsWith('91'))d=d.slice(2);v.p.value=d.slice(0,10)});
q.addEventListener('submit',e=>{e.preventDefault();if(v.web.value)return;
const ref='MD-'+Date.now().toString(36).toUpperCase().slice(-6);
const t=['Enquiry for M.D. Motors','Ref: '+ref,'Name: '+v.n.value.trim(),'Mobile: '+v.p.value,v.car.value&&'Car: '+v.car.value,v.s.value&&'Service: '+v.s.value,v.m.value&&'Message: '+v.m.value].filter(Boolean).join('\n');
open(link(t),'_blank','noopener');$('#again').href=link(t);$('#ref').textContent=ref;q.hidden=true;$('#done').hidden=false;$('#done').focus()});
