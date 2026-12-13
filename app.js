function render(){const v=V.s;$('main').innerHTML=({home,fridge,scan,manual,confirm:confirm_,recipes,recipe,login,onb,shop,more})[v]();
const tab=['home','fridge','recipes','shop','more'].includes(v)?v:v=='recipe'?'recipes':'fridge';
$('nav').innerHTML=['login','onb'].includes(v)?'':[['home','🏠','Pradžia'],['fridge','🧊','Šaldytuvas'],['recipes','🍽️','Receptai'],['shop','🛒','Pirkiniai'],['more','⚙️','Daugiau']].map(([k,i,t])=>`<button data-a="nav" data-s="${k}" ${tab==k?'aria-current="page"':''}><span aria-hidden="true">${i}</span>${t}</button>`).join('');
if(V.msg){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.innerHTML=`<span>${V.msg}</span>${V.undo?'<button data-a="undo">Atšaukti</button>':''}`;document.body.appendChild(t)}
document.querySelectorAll('.toast').forEach((e,i,a)=>{if(i<a.length-1)e.remove()});if(!V.msg)document.querySelectorAll('.toast').forEach(e=>e.remove())}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=+b.dataset.id,it=S.inv.find(x=>x.id==id);
if(a=='nav')go(b.dataset.s);
else if(a=='add')go('scan');
else if(a=='flt'){V.f=b.dataset.c;render()}
else if(a=='use'){const snap=1;toast(it.n+' pažymėta kaip suvartota.',1);S.inv=S.inv.filter(x=>x.id!=id);S.used++;logit('pažymėjo suvartota: '+it.n);render()}
else if(a=='waste'){toast(it.n+' pažymėta kaip išmesta.',1);S.inv=S.inv.filter(x=>x.id!=id);S.wasted++;logit('pažymėjo išmesta: '+it.n);render()}
else if(a=='undo'){S=JSON.parse(V.undo);V.msg=null;V.undo=null;render()}
else if(a=='doscan'){const p=DB[Math.floor(Math.random()*DB.length)];$('sc').disabled=true;$('pb').style.width='100%';$('st').textContent='Atpažįstama…';setTimeout(()=>{V.info=false;go('confirm',{draft:{...p,d:addD(SHELF[p.c])}})},1000)}
else if(a=='manual')go('manual',{draft:null});
else if(a=='tocfm'){const n=$('mn').value.trim(),c=$('mc').value;if(!n){V.err='Įveskite produkto pavadinimą.';render();return}V.info=false;go('confirm',{draft:{n:n[0].toUpperCase()+n.slice(1),e:'🛒',c,d:addD(SHELF[c])}})}
else if(a=='info'){V.info=!V.info;V.draft.c=$('cc').value;V.draft.d=$('dd').value;render()}
else if(a=='save'){const d=$('dd').value;if(!d||dleft(d)<0){V.err='Pasirinkite šiandienos ar vėlesnę datą.';V.draft.d=d;render();return}
toast(V.draft.n+' pridėtas į šaldytuvą.',1);S.inv.push({id:++uid,n:V.draft.n,e:V.draft.e,c:$('cc').value,d});logit('pridėjo: '+V.draft.n);go('fridge',{f:'Visi',draft:null})}
else if(a=='rec')go('recipe',{rec:REC[+b.dataset.i].t});
else if(a=='cook'){const r=recs().find(z=>z.t==V.rec);toast('Panaudoti produktai nurašyti.',1);r.found.forEach(f=>{S.inv=S.inv.filter(x=>x.id!=f.id);S.used++});logit('gamino: '+r.t);go('home')}
else if(a=='login'){const m=$('em').value.trim();V.em=m;ME.n=$('nm').value.trim();if(!ME.n||!/.+@.+\..+/.test(m)||$('pw').value.length<6){V.err='Įveskite vardą, el. paštą ir bent 6 simbolių slaptažodį.';render();return}go('onb',{ob:0})}
else if(a=='forgot'){const m=$('em').value.trim();V.em=m;ME.n=$('nm').value.trim();if(!/.+@.+\..+/.test(m)){V.err='Įveskite el. paštą, kad galėtume išsiųsti nuorodą.';render();return}V.err='';toast('Slaptažodžio atkūrimo nuoroda išsiųsta: '+m)}
else if(a=='onx'){if(V.ob>=2)go('home');else{V.ob++;render()}}
else if(a=='sadd'){const n=$('sn').value.trim();if(!n)return;S.shop.push({id:++uid,n:n[0].toUpperCase()+n.slice(1),x:0});render()}
else if(a=='stog'){const s=S.shop.find(x=>x.id==id);s.x=!s.x;render()}
else if(a=='sclr'){toast('Nupirkti produktai pašalinti iš sąrašo.',1);S.shop=S.shop.filter(x=>!x.x);render()}
else if(a=='r2s'){const r=recs().find(z=>z.t==V.rec);toast('Trūkstami produktai pridėti į pirkinių sąrašą.',1);r.miss.forEach(k=>S.shop.push({id:++uid,n:k,x:0}));render()}
else if(a=='nt'){S.nt.on=!S.nt.on;render()}
else if(a=='av'){ME.av=b.dataset.v;render()}
else if(a=='inv')toast('Kvietimo kodas: SALD-4821. Nusiųskite jį namiškiams.')});
document.addEventListener('input',e=>{const t=e.target;if(t.id=='pn')ME.n=t.value;if(t.id=='pt'){ME.th=t.value;applyTheme()}if(t.id=='pd')ME.diet=t.value;if(t.id=='nd')S.nt.days=+t.value;if(t.id=='na')S.nt.at=t.value;if(t.id=='q'){V.q=t.value;const p=t.selectionStart;render();const q=$('q');q.focus();q.setSelectionRange(p,p)}});
render();
