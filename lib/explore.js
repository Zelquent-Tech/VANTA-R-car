export function start(IMG){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#yr').textContent=new Date().getFullYear();
const hd=$('#hd');const onS=()=>hd.classList.toggle('solid',scrollY>40);addEventListener('scroll',onS,{passive:true});onS();
const mb=$('#mb'),nv=$('#nv');mb.addEventListener('click',()=>{const o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')});
nv.addEventListener('click',e=>{if(e.target.tagName==='A'){nv.classList.remove('open');mb.setAttribute('aria-expanded',false)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nv.classList.contains('open')){nv.classList.remove('open');mb.setAttribute('aria-expanded',false);mb.focus()}});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(e=>io.observe(e));
if(!red){const ps=$$('[data-par]');addEventListener('scroll',()=>{ps.forEach(p=>{const r=p.parentElement.getBoundingClientRect(),f=(r.top+r.height/2-innerHeight/2)/innerHeight;p.style.transform=`translateY(${-4+f*-4}%)`})},{passive:true})}
// gallery
const I=IMG,N=['Crimson','Ember','Carbon','Bone'],M=['Carbon Fibre / Racing Buckets','Leather / Sport Seats','Alcantara / Track Package','Nappa Leather / Luxury Seats','Leather + Alcantara / Performance Trim'];
const items=[...I.side.map((s,i)=>({c:'Exterior',t:'Side profile — '+N[i],s,a:'VANTA R side profile in '+N[i]})),...I.top.map((s,i)=>({c:'Details',t:'Top-down — '+N[i],s,a:'Top-down view of the VANTA R in '+N[i]})),{c:'Wheels',t:'Wheel sheet — Aero Spoke, Track Mesh, Turbine',s:I.sheet,a:'Three VANTA R wheel designs: Aero Spoke, Track Mesh and Turbine'},...I.int.map((s,i)=>({c:'Interior',t:M[i],s,a:'VANTA R cabin — '+M[i]}))];
let cur=[],idx=0,inv=null;const gal=$('#gal'),lb=$('#lb');
function draw(c){cur=items.filter(x=>c==='all'||x.c===c);gal.innerHTML=cur.map((x,i)=>`<button data-i="${i}" aria-label="Open ${x.t}"><img loading="lazy" src="${x.s}" alt="${x.a}" width="1600" height="900"><span>${x.c.toUpperCase()}</span></button>`).join('')}
draw('all');
$$('.tabs button').forEach(b=>b.addEventListener('click',()=>{$$('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.dataset.c)}));
function show(i){idx=(i+cur.length)%cur.length;const x=cur[idx];$('#li').src=x.s;$('#li').alt=x.a;$('#lc').textContent=`${x.c} — ${x.t} (${idx+1}/${cur.length})`}
gal.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;inv=b;show(+b.dataset.i);lb.showModal();$('#lx').focus()});
$('#lx').onclick=()=>lb.close();$('#lp').onclick=()=>show(idx-1);$('#ln').onclick=()=>show(idx+1);
lb.addEventListener('close',()=>{inv&&inv.isConnected&&inv.focus()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(idx+(d<0?1:-1))},{passive:true});
// form
const fm=$('#fm');const set=(id,m)=>{$('#'+id+'-e').textContent=m;const f=$('#'+id);f&&f.setAttribute('aria-invalid',!!m);f&&(m?f.setAttribute('aria-describedby',id+'-e'):f.removeAttribute('aria-describedby'));return !m};
fm.addEventListener('submit',e=>{e.preventDefault();const v=id=>$('#'+id).value.trim();let first=null;
 const chk=[['n',v('n')?'':'Enter your full name.'],['e',!v('e')?'Enter your email address.':/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('e'))?'':'Enter a valid email address, for example name@example.com.'],['r',v('r')?'':'Enter your country or region.'],['g',v('g')?'':'Enter a message.'],['c',$('#c').checked?'':'Confirm that you are submitting an enquiry.']];
 chk.forEach(([id,m])=>{if(!set(id,m)&&!first)first=id});
 if(first){$('#'+first).focus();return}
 fm.hidden=true;const ok=$('#ok');ok.hidden=false;ok.focus()});
}
