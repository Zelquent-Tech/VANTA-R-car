import {BASE_PRICE,POWER,AERO} from './options';
let started=false;
export function start(){
if(started)return;started=true;

const U=(u,w)=>`https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(u)}&w=${w}&q=85`;
const B='https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_';
const SIDE=['062437_2a8444f8-f6f6-4207-8a98-89a8abfe8f20','062536_f2ef62ae-678c-4bbe-8709-72a2b92d65c3','062537_5960ed82-0103-42e9-b21f-70447b19c036','062538_dc38f3f7-adb0-4614-844f-1db89777eb04'].map(s=>B+s+'.png');
const TOP=['062439_5628c6a1-be6d-4042-9ca3-4f1740da7b18','062540_a7c18593-44fc-4826-bdd9-86bdebb7ad04','062541_875bfe39-024f-403d-82c6-c86fe4100f11','062543_baee512f-6629-4405-a392-60c2748f8b08'].map(s=>B+s+'.png');
const INT=['062440_a0501d36-5f4e-4989-a442-0e135e3a190c','062544_3b1ec3d5-5f77-4a44-b066-60c164b2b966','062546_1bcd073a-21dc-4136-8987-3b376b5aa645','062625_5d775aee-fd95-44ed-9bb3-0bcf480e6b33','062627_143b26f2-346a-4e17-8b67-9cfb8f01bcd0'].map(s=>B+s+'.png');
const SHEET=B+'062442_a369c22f-07bd-424c-9224-afc99d191f94.png';
const PAINT=[['Crimson','#b3171d','#1a0809'],['Ember','#5a2a1e','#1c0e08'],['Carbon','#3a3838','#111214'],['Bone','#b2aba3','#27231f']];
const WH=['Aero Spoke','Track Mesh','Turbine'],HUBS=[[477,545],[1343,535],[2200,525]];
const MAT=[['Carbon Fibre','Racing Buckets'],['Leather','Sport Seats'],['Alcantara','Track Package'],['Nappa Leather','Luxury Seats'],['Leather + Alcantara','Performance Trim']];
const TABS=['Power','Aero','Colours','Wheels','Interior','Finish'];
const $=s=>document.querySelector(s),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const outC=t=>1-Math.pow(1-t,3),ioC=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,ioQ=t=>t<.5?8*t**4:1-Math.pow(-2*t+2,4)/2;
const bez=(x1,y1,x2,y2)=>t=>{let a=0,b=1,m,x;for(let i=0;i<24;i++){m=(a+b)/2;x=3*(1-m)**2*m*x1+3*(1-m)*m*m*x2+m**3;x<t?a=m:b=m}m=(a+b)/2;return 3*(1-m)**2*m*y1+3*(1-m)*m*m*y2+m**3};
const tkE=bez(.6,0,.2,1);
const WT=[[0,0],[.03,.03],[.086,.26],[.157,.53],[.229,.68],[.3,.77],[.371,.85],[.443,.895],[.57,.945],[.72,.975],[1,1]];
const wipeE=t=>{for(let i=1;i<WT.length;i++)if(t<=WT[i][0]){const a=WT[i-1],b=WT[i];return a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0])}return 1};
const lerpLog=(T,x)=>{if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0]){const a=T[i-1],b=T[i],f=(x-a[0])/(b[0]-a[0]);return Math.exp(Math.log(Math.max(a[1],.01))*(1-f)+Math.log(Math.max(b[1],.01))*f)}return T[T.length-1][1]};
const tween=(d,fn,ease=t=>t,delay=0)=>new Promise(r=>{let s=null;const st=performance.now()+delay*1000;const f=n=>{if(n<st)return requestAnimationFrame(f);const t=clamp((n-st)/(d*1000),0,1);fn(ease(t),t);t<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)});
const wait=s=>new Promise(r=>setTimeout(r,s*1000));
const loadImg=(src,cors)=>new Promise((res,rej)=>{const i=new Image();if(cors)i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=rej;i.src=src});
const toBlob=(c,t,q)=>new Promise(r=>c.toBlob(b=>r(URL.createObjectURL(b)),t,q));
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const A={side:[],top:[],int:[],wr:[[],[],[]],wc:[[],[],[]],wt:[],sw:[]};
const hdr=(light)=>`<header><div class="brand">VANTA R</div><div class="tabs"><div class="pill"></div>${TABS.map((t,i)=>`<button data-t="${i}" >${t}</button>`).join('')}</div><div class="price">₹3,500,000 </div><button class="next">${light?'Checkout':'Next step'} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16M14 6l6 6-6 6"/></svg></button></header>`;
const money=n=>n?'+ ₹ '+n.toLocaleString('en-IN'):'Included';
const panel=(id,label,items)=>`<div class="panel" id="${id}Panel"><div class="stats" aria-live="polite"></div><div class="opts" role="group" aria-label="${label}">${items.map((o,i)=>`<button class="op" data-k="${id}" data-i="${i}"><h4><em>0${i+1}</em>${o[0]}</h4><p>${o[1]}</p><b>${money(o[2])}</b></button>`).join('')}</div></div>`;
const range=()=>POWER[G.pi].range+AERO[G.ai].range;
function sync(){
 const p=POWER[G.pi],a=AERO[G.ai],total='₹ '+(BASE_PRICE+p.price+a.price).toLocaleString('en-IN');
 document.querySelectorAll('.price').forEach(e=>e.textContent=total);
 document.querySelectorAll('.op').forEach(o=>{const on=+o.dataset.i===(o.dataset.k==='power'?G.pi:G.ai);o.classList.toggle('sel',on);o.setAttribute('aria-pressed',on)});
 const st=(id,rows)=>{$('#'+id+'Panel .stats').innerHTML=rows.map(r=>`<div><label>${r[0]}</label><b>${r[1]}</b></div>`).join('')};
 st('power',[['Output',p.hp+' hp'],['0–100 km/h',p.sprint.toFixed(1)+' s'],['Top speed',p.top+' km/h'],['Range (est.)',range()+' km']]);
 st('aero',[['Downforce at 250 km/h',a.downforce+' kg'],['Range (est.)',range()+' km'],['Package',a.name]]);
}
function panels(){[['power',-2],['aero',-1]].forEach(([id,s])=>$('#'+id+'Panel').classList.toggle('show',G.step===s))}
async function toStage(n){
 G.step=n;pillStart();pillTo(n,.5);panels();const t=$('#ticker'),from=+t.style.opacity,to=n===0?1:0;
 await tween(.5,e=>{t.style.opacity=from+(to-from)*e},outC);
}
function pick(kind,i){if(i<0||i>2)return;if(kind==='power')G.pi=i;else G.ai=i;sync()}
function open3d(){G.v3=true;dispatchEvent(new CustomEvent('vanta:3d',{detail:{colour:G.ci,wheel:G.wi,interior:G.mi,power:G.pi,aero:G.ai,names:{colour:PAINT[G.ci][0],paint:PAINT[G.ci][1],wheel:WH[G.wi],interior:MAT[G.mi].join(' / '),power:POWER[G.pi].name,aero:AERO[G.ai].name}}}))}
async function build(){
 const sides=await Promise.all(SIDE.map(u=>loadImg(U(u,3840),1)));
 for(const im of sides){const c=mk(im.naturalWidth,im.naturalHeight),x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height),p=d.data,L=new Uint8ClampedArray(256);for(let v=0;v<256;v++)L[v]=Math.round((v-10)*255/245);for(let i=0;i<p.length;i+=4){p[i]=L[p[i]];p[i+1]=L[p[i+1]];p[i+2]=L[p[i+2]]}x.putImageData(d,0,0);A.side.push(await toBlob(c,'image/jpeg',.92))}
 A.top=TOP.map(u=>U(u,2000));A.int=INT.map(u=>U(u,2688));
 const sh=await loadImg(U(SHEET,2688),1),ints=await Promise.all(A.int.map(u=>loadImg(u,1)));
 for(let w=0;w<3;w++){const [hx,hy]=HUBS[w],S=680,h=340,c=mk(S,S),x=c.getContext('2d');x.drawImage(sh,hx-h,hy-h,S,S,0,0,S,S);const src=x.getImageData(0,0,S,S).data,red=new Float32Array(S*S);
  for(let i=0;i<S*S;i++){const R=src[i*4],G=src[i*4+1],Bl=src[i*4+2];red[i]=clamp((R-1.5*Math.max(G,Bl)-25)/40,0,1)}
  const g=new Float32Array(S*S);for(let y=0;y<S;y++)for(let xx=0;xx<S;xx++){let m=0;for(let dy=-3;dy<=3;dy++){const yy=y+dy;if(yy<0||yy>=S)continue;for(let dx=-3;dx<=3;dx++){const x2=xx+dx;if(x2<0||x2>=S)continue;const v=red[yy*S+x2]*(1-.12*Math.max(Math.abs(dx),Math.abs(dy)));if(v>m)m=v}}g[y*S+xx]=m}
  const rim=x.createImageData(S,S),cal=x.createImageData(S,S);
  for(let y=0;y<S;y++)for(let xx=0;xx<S;xx++){const i=y*S+xx,o=i*4,al=clamp((330-Math.hypot(xx-h,y-h))/6,0,1),r=g[i];
   rim.data[o]=src[o]*(1-r)+34*r;rim.data[o+1]=src[o+1]*(1-r)+33*r;rim.data[o+2]=src[o+2]*(1-r)+34*r;rim.data[o+3]=al*255;
   cal.data[o]=src[o];cal.data[o+1]=src[o+1];cal.data[o+2]=src[o+2];cal.data[o+3]=al*r*255}
  const oc=mk(S,S);oc.getContext('2d').putImageData(rim,0,0);A.wr[w]=await toBlob(oc,'image/webp',.9);oc.getContext('2d').putImageData(cal,0,0);A.wc[w]=await toBlob(oc,'image/webp',.9);
  const T=780,t=mk(T,T),tx=t.getContext('2d');tx.drawImage(sh,hx-390,hy-390,T,T,0,0,T,T);const td=tx.getImageData(0,0,T,T);for(let y=0;y<T;y++)for(let xx=0;xx<T;xx++)td.data[(y*T+xx)*4+3]=clamp((382-Math.hypot(xx-390,y-390))/4,0,1)*255;tx.putImageData(td,0,0);
  const t3=mk(300,300),c3=t3.getContext('2d');c3.imageSmoothingQuality='high';c3.drawImage(t,0,0,300,300);A.wt.push(await toBlob(t3,'image/webp',.9))}
 for(const im of ints){const k=im.naturalWidth/2688,c=mk(240,240);c.getContext('2d').drawImage(im,380*k,560*k,700*k,700*k,0,0,240,240);A.sw.push(await toBlob(c,'image/jpeg',.9))}
}
const G={step:-2,pi:0,ai:0,v3:false,ci:0,wi:0,mi:0,zoom:0,push:0,tp:0,vw:0,vh:0,k:1,bx:0,by:0,oy:0,ox:0,busy:false,next:null,last:0,fm:0,spin:0,arrow:{x:0,y:0,r:0,v:0,mx:0,my:0,m:1}};
let D,L,world,layers,rimbox,slots=[],tkEls=[],wcs,mcs,shots;
function dom(){
 D=$('#dark');L=$('#light');
 D.innerHTML=hdr(0)+`<div id="world"><div id="layers">${PAINT.map((p,i)=>`<div class="layer" data-i="${i}" style="background:${p[2]};${i?'visibility:hidden':''}"><div class="carbox"><img class="car" alt="" src="${A.side[i]}"></div></div>`).join('')}</div><div class="carbox" id="rimbox">${[0,1].map(()=>`<div class="slot"><div class="dip"></div>${[0,1,2].map(w=>`<div class="rs"><img class="rim" alt="" src="${A.wr[w]}"><img class="cal" alt="" src="${A.wc[w]}"></div>`).join('')}</div>`).join('')}</div></div>
 <div id="ticker"><div id="track">${PAINT.map((p,i)=>`<div class="tk" data-i="${i}"><i>0${i+1}</i><b>${p[0]}</b><u style="background:${p[1]}"></u>${i<3?'<s></s>':''}</div>`).join('')}</div></div>
 <svg id="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h16M14 6l6 6-6 6"/></svg>
 <div id="wheelCards">${WH.map((n,i)=>`<button class="wc" data-i="${i}"><div><h4><em>0${i+1}</em>${n}</h4><p>Forged Aluminium</p></div><img alt="" src="${A.wt[i]}"></button>`).join('')}</div>
 <div id="interior"><div id="frame">${A.int.map((u,i)=>`<img class="shot" alt="" src="${u}" style="${i?'visibility:hidden':''}">`).join('')}</div></div>
 <div id="matCards">${MAT.map((m,i)=>`<button class="mc" data-i="${i}"><h4>0${i+1} ${m[0]}<br>${m[1]}</h4><div class="sw"><span style="background-image:url(${A.sw[i]})"></span><span style="background-image:url(${A.sw[i]})"></span></div></button>`).join('')}</div>
 ${panel('power','Power',POWER.map(p=>[p.name,p.hp+' hp · 0–100 km/h '+p.sprint.toFixed(1)+' s',p.price]))}
 ${panel('aero','Aero',AERO.map(a=>[a.name,a.note+' · '+a.downforce+' kg downforce',a.price]))}
 <button class="v3btn">View in 3D</button>
 <a class="xl" href="/explore">Explore VANTA R</a>`;
 L.innerHTML=hdr(1)+`<div id="topbox">${A.top.map(u=>`<img alt="" src="${u}">`).join('')}</div><div id="specs"></div>`;
 world=$('#world');layers=[...D.querySelectorAll('.layer')];rimbox=$('#rimbox');slots=[...rimbox.querySelectorAll('.slot')];tkEls=[...D.querySelectorAll('.tk')];wcs=[...D.querySelectorAll('.wc')];mcs=[...D.querySelectorAll('.mc')];shots=[...D.querySelectorAll('.shot')];
}
function lay(){
 const vw=G.vw=innerWidth,vh=G.vh=innerHeight,mob=vw<=600,tab=vw<=1100;
 const h=D.querySelector('header').getBoundingClientRect().bottom;G.hdr=h;
 let cw=(mob?.94:tab?.8:.55)*vw;cw=Math.min(cw,(mob?.36:tab?.34:.42)*vh*3296/961);const k=G.k=cw/3296;
 const cy=mob?h+.38*(vh-h):tab?h+.43*(vh-h):.46*vh;G.bx=vw/2-1878*k;G.by=cy-1104*k;G.cy=cy;
 document.querySelectorAll('.carbox').forEach(b=>{b.style.cssText+=`;left:${G.bx}px;top:${G.by}px;width:${3840*k}px;height:${2160*k}px`});
 const R=220*340/322;slots.forEach((s,i)=>{const [hx,hy]=[[903,1333],[2920,1333]][i];s.style.cssText=`left:${(hx-R)/3840*100}%;top:${(hy-R)/2160*100}%;width:${2*R/3840*100}%;height:${2*R/2160*100}%`});
 G.oy=G.by+1601*k;const hubX=G.bx+2920*k,tg=(tab?.5:.36)*vw;G.ox=(2.23*hubX-tg)/1.23;
 const ws=$('#wheelCards').style;if(!tab){ws.left='';ws.right='40px';ws.top=Math.max(h+20,.5*vh-176)+'px'}
 const t=$('#ticker');let top=mob?G.oy+60:tab?G.oy+70:vh*.57+Math.max(0,G.oy-.57*vh)+40;top=Math.min(top,mob?vh-110:vh-130);t.style.top=top+'px';
 G.sp=mob?130:242;
 // summary
 const tb=$('#topbox'),sp=$('#specs');let tw_,cx,cyy;
 if(!tab){tw_=.41*vw/((2476-208)/2688);cx=.305*vw;cyy=.56*vh;sp.style.cssText=`width:${.37*vw}px;right:${.038*vw}px;top:${.56*vh}px;transform:translateY(-50%)`}
 else{const cw2=mob?.86*vw:Math.min(.7*vw,vh-h);tw_=cw2/((2476-208)/2688);cx=vw/2;cyy=h+(mob?.2:.24)*(vh-h)+10;sp.style.cssText=`position:absolute;width:${Math.min(640,vw-32)}px;left:50%;transform:translateX(-50%);top:${cyy+tw_*1131/2000*.4+10}px;right:auto`}
 const th=tw_*1131/2000;G.slide=(tab?.16:.3125)*vw;G.tbBase=[cx-tw_/2,cyy-th/2];tb.style.cssText=`width:${tw_}px;height:${th}px;top:${cyy-th/2}px;left:${cx-tw_/2}px`;
 L.style.overflowY=tab?'auto':'hidden';
 render();
}
function render(){
 const {vw,vh}=G,s=1+1.23*G.zoom+G.push;world.style.transform=`translate(${G.ox}px,${G.oy}px) scale(${s}) translate(${-G.ox}px,${-G.oy}px)`;G.s=s;
 tkEls.forEach((e,i)=>{const d=Math.min(1,Math.abs(i-G.tp));e.style.left=i*G.sp+'px';e.style.opacity=1-.62*d;e.style.transform=`scale(${1-.14*d})`;e.classList.toggle('c',Math.round(G.tp)===i)});
 $('#track').style.transform=`translateX(${vw/2-G.tp*G.sp}px)`;
}
function setTabs(i,d){document.querySelectorAll('.pill').forEach(p=>p.style.left=(i+2)*16.6667+'%');document.querySelectorAll('.tabs button').forEach((b,j)=>b.classList.toggle('on',j===i+2))}
const pillTo=(i,d=.6,dl=0)=>tween(d,t=>{document.querySelectorAll('.pill').forEach(p=>{p.style.left=(G.pf+(i+2-G.pf/16.6667)*16.6667*t)+'%'})},outC,dl).then(()=>{G.pf=(i+2)*16.6667;setTabs(i)});
function pillStart(){const v=parseFloat(D.querySelector('.pill').style.left);G.pf=Number.isNaN(v)?0:v}
function selRim(w,ang,op=1,blur=0,br=1){slots.forEach(s=>{[...s.querySelectorAll('.rs')].forEach((r,j)=>{if(j===w){r.style.opacity=op;const im=r.querySelector('.rim');im.style.transform=`rotate(${ang}deg)`;im.style.filter=blur||br!==1?`blur(${blur}px) brightness(${br})`:'';}else if(op>0&&!G.swap)r.style.opacity=0})})}
function setCards(a){wcs.forEach(c=>c.style.opacity=a);}
const setWC=a=>wcs.forEach(c=>c.style.opacity=a),setMC=a=>mcs.forEach(c=>c.style.opacity=a);
function circ(el,x,y,r){el.style.clipPath=`circle(${r}px at ${x}px ${y}px)`}
const farthest=(x,y)=>Math.max(Math.hypot(x,y),Math.hypot(G.vw-x,y),Math.hypot(x,G.vh-y),Math.hypot(G.vw-x,G.vh-y));
// --- actions
async function colour(n){
 n=clamp(n,0,G.ci===n?n:3);if(n<0||n>3||n===G.ci||G.step!==0)return;const old=G.ci;G.ci=n;
 const nl=layers[n],ol=layers[old],a=G.arrow;
 tween(.55,t=>{a.m=1-.75*Math.sin(Math.PI*t)},t=>t,.05);
 const p0=G.tp;tween(.62,(e)=>{G.tp=p0+(n-p0)*e;render()},tkE);
 await wait(.1);nl.style.visibility='visible';nl.style.zIndex=2;ol.style.zIndex=1;const far=farthest(G.vw/2,G.cy);
 await tween(.53,(e,t)=>{const tt=t*.53,r=tt<.25?15+(64-15)*tt/.25:64+(316-64)*(tt-.25)/.28;circ(nl,G.vw/2,G.cy,r/316*far)},t=>t);
 nl.style.clipPath='';nl.style.zIndex='';ol.style.visibility='hidden';ol.style.zIndex='';
}
const spinRim=async()=>{await wait(0);await tween(3.2,(e,t)=>{const T=t*3.2,a=T<.3?95*T*T/.6:14.25+95*(T-.3)-95*(T-.3)**2/5.8;G.ang=-a;selRim(G.wi,G.ang)},t=>t)};
async function toWheels(){
 G.step=1;pillStart();pillTo(1,.6);tween(.6,t=>{$('#ticker').style.opacity=1-t});
 selRim(G.wi,0);G.ang=0;wcs.forEach((c,i)=>c.classList.toggle('sel',i===G.wi));
 [0,.1,.17].forEach((d,i)=>tween(.5,t=>wcs[i].style.opacity=t,outC,.71+d));
 await tween(1.25,t=>{G.zoom=t;render()},ioQ,.6);
 await wait(.0);spinRim();
}
async function toColours(){
 [.2,.13,0].forEach((d,i)=>tween(.5,t=>wcs[i].style.opacity=1-t,outC,d));
 pillStart();pillTo(0,.6);
 await tween(1.25,t=>{G.zoom=1-t;render()},ioQ,.25);
 slots.forEach(s=>s.querySelectorAll('.rs').forEach(r=>r.style.opacity=0));
 await tween(.6,t=>{$('#ticker').style.opacity=t});G.step=0;
}
async function wheel(n){
 if(n<0||n>2||n===G.wi||G.step!==1)return;const old=G.wi;G.wi=n;G.swap=1;wcs.forEach((c,i)=>c.classList.toggle('sel',i===n));
 const b=G.s*G.k*220/.55/(220*.55)*.55/ (G.s>0?1:1);const bb=(220*G.k*G.s)/.55/220*1;const a0=G.ang||0,bl=bb*3.2*0.55;
 slots.forEach(s=>{const d=s.querySelector('.dip');tween(.36,t=>d.style.opacity=.85*Math.sin(Math.PI*t),t=>t,.05)});
 await wait(.12);
 tween(.22,(e,t)=>{const T=t*.22;slots.forEach(s=>{const r=s.querySelectorAll('.rs')[old];r.querySelector('.rim').style.transform=`rotate(${a0-700*T*T/.22*.22}deg)`;r.querySelector('.rim').style.filter=`blur(${bl*t}px) brightness(${1-.7*t})`;if(t>.6)r.style.opacity=1-(t-.6)/.4})},t=>t);
 await wait(.05);
 await tween(.3,(e,t)=>{const ang=-210*(1-t);slots.forEach(s=>{const r=s.querySelectorAll('.rs')[n];r.style.opacity=Math.min(1,t/.25);const im=r.querySelector('.rim');im.style.transform=`rotate(${ang}deg)`;im.style.filter=`blur(${bl*(1-t)}px) brightness(${.3+.7*t})`})},t=>t);
 slots.forEach(s=>{const r=s.querySelectorAll('.rs');r.forEach((x,j)=>x.style.opacity=j===n?1:0);const im=r[n].querySelector('.rim');im.style.transform='';im.style.filter=''});G.ang=0;G.swap=0;
}
const discT=[[0,9],[.07,14],[.15,19],[.22,25],[.28,29],[.37,38],[.43,62],[.52,110],[.58,200],[.65,330]];
const hubPos=()=>{const s=G.s;return[G.ox+(G.bx+2920*G.k-G.ox)*s,G.oy+(G.by+1333*G.k-G.oy)*s,220*G.k*s]};
async function toInterior(){
 G.step=2;pillStart();pillTo(2,.6,.1);[0,.13,.2].forEach((d,i)=>tween(.5,t=>wcs[i].style.opacity=1-t,outC,d));
 const I=$('#interior');shots.forEach((s,i)=>{s.style.visibility=i===G.mi?'visible':'hidden'});frameShot(0);
 tween(1.3,t=>{G.push=.22*t;render()},outC);
 await wait(.42);
 const T=1.0;await tween(T,(e,t)=>{const [x,y,rr]=hubPos(),tt=t*.65,val=lerpLog(discT,tt);let r=Math.min(val/25*rr,1.2*Math.hypot(G.vw,G.vh));if(t>=.999)r=1.2*Math.hypot(G.vw,G.vh);circ(I,x,y,r);const f=$('#frame');f.style.transformOrigin=`${x}px ${y}px`;f.style.transform=`scale(${Math.pow(Math.max(1,330/val),.45)})`},t=>t,0);
 I.style.clipPath='none';I.style.pointerEvents='auto';
 [0,1,2,3,4].forEach(i=>tween(.2,t=>mcs[i].style.opacity=t,t=>t,.0+i*.075));
 tween(.2,t=>{$('#frame').style.transform=`scale(${1.02-.02*t})`},outC);await wait(.45);
}
async function fromInterior(){
 const I=$('#interior');[4,3,2,1,0].forEach((m,i)=>tween(.2,t=>mcs[m].style.opacity=1-t,t=>t,i*.075));
 [0,.1,.17].forEach((d,i)=>tween(.5,t=>wcs[i].style.opacity=t,outC,.5+d));pillStart();pillTo(1,.6);
 tween(1.1,t=>{G.push=.22*(1-t);render()},ioC,.3);
 const T=1.0;I.style.clipPath='';await tween(T,(e,t)=>{const [x,y,rr]=hubPos(),tt=(1-t)*.65,val=lerpLog(discT,tt);let r=Math.min(val/25*rr,1.2*Math.hypot(G.vw,G.vh));if(t>.85)r*=(1-(t-.85)/.15);circ(I,x,y,r);$('#frame').style.transformOrigin=`${x}px ${y}px`;$('#frame').style.transform=`scale(${Math.pow(Math.max(1,330/val),.45)})`},t=>t);
 I.style.clipPath='circle(0px at 50% 50%)';I.style.pointerEvents='none';await wait(.3);G.step=1;selRim(G.wi,0);
}
const FR=[[1,50,50],[1.55,28,38],[1.45,72,62]];
function frameShot(n){const f=FR[n];shots.forEach(s=>{s.style.transformOrigin=`${f[1]}% ${f[2]}%`;s.style.transform=`scale(${f[0]})`})}
const matT=[[0,2.6],[.15,5],[.22,9],[.3,14],[.39,21],[.45,28],[.54,40],[.62,57],[.69,80],[.77,130],[.84,190],[.92,260],[.99,350]];
async function mat(n){
 if(n<0||n>4||n===G.mi||G.step!==2)return;const old=G.mi;G.mi=n;mcs.forEach((c,i)=>c.classList.toggle('sel',i===n));
 await wait(.13);G.fm=G.fm%2+1;shots.forEach(s=>{s.style.transformOrigin=`${FR[G.fm][1]}% ${FR[G.fm][2]}%`;s.style.transform=`scale(${FR[G.fm][0]})`});
 const ns=shots[n];ns.style.visibility='visible';ns.style.zIndex=2;circ(ns,G.vw/2,G.vh/2,0);const hd=Math.hypot(G.vw,G.vh)/2;
 await wait(.23);await tween(.99,(e,t)=>{circ(ns,G.vw/2,G.vh/2,lerpLog(matT,t)/316*hd)},t=>t);
 ns.style.clipPath='';ns.style.zIndex='';shots.forEach((s,i)=>s.style.visibility=i===n?'visible':'hidden');
}
function summary(){
 const m=MAT[G.mi];$('#specs').innerHTML=`<div class="sp"><div><label>Power</label><div>${POWER[G.pi].name}<small>${POWER[G.pi].hp} hp / ${POWER[G.pi].sprint.toFixed(1)} s</small></div></div></div>
 <div class="sp"><div><label>Aero</label><div>${AERO[G.ai].name}<small>${AERO[G.ai].downforce} kg downforce</small></div></div></div>
 <div class="sp"><div><label>Range</label><div>${range()} km <span style="font-size:12px;font-weight:300;color:#a89e9b">(est.)</span></div></div></div>
 <div class="sp"><div><label>Upgrades</label><div>Track Handling Package<small>+15 hp / −20 kg</small></div></div></div>
 <div class="sp"><div><label>Colour</label><div>${PAINT[G.ci][0]}<span class="dot" style="background:${PAINT[G.ci][1]}"></span></div></div></div>
 <div class="sp"><div><label>Wheels</label><div>${WH[G.wi]}</div></div><img class="th" alt="" src="${A.wt[G.wi]}"></div>
 <div class="sp w2"><div><label>Interior</label><div>${m[0]} / ${m[1]}</div></div><div class="sw2"><span style="background-image:url(${A.sw[G.mi]})"></span><span style="background-image:url(${A.sw[G.mi]})"></span></div></div>
 <button class="v3go w2" disabled style="cursor:not-allowed !important">View your build in 3D</button>`;
 [...$('#topbox').children].forEach((im,i)=>im.style.opacity=i===G.ci?1:0);
}
const darkEls=()=>[world,$('#ticker'),$('#wheelCards'),$('#interior'),$('#matCards')];
async function toFinish(){
 G.step=3;panels();summary();pillStart();pillTo(3,.6,.05);
 const [bx,by]=G.tbBase,tb=$('#topbox');
 L.style.visibility='visible';tween(1.8,t=>{tb.style.left=bx-G.slide*(1-t)+'px'},outC);
 tween(.3,t=>L.querySelectorAll('.dot,.th,.sw2').forEach(e=>e.style.opacity=t),t=>t,.45);
 await tween(1.4,(e)=>{L.style.clipPath=`inset(0 0 0 ${100*(1-e)}%)`},wipeE);L.style.clipPath='inset(0 0 0 0)';L.style.pointerEvents='auto';
}
async function fromFinish(target){
 // set dark scene to target state
 G.zoom=target>=1?1:0;G.push=target===2?.22:0;render();$('#ticker').style.opacity=target===0?1:0;
 wcs.forEach(c=>c.style.opacity=target===1?1:0);mcs.forEach(c=>c.style.opacity=target===2?1:0);
 const I=$('#interior');if(target===2){I.style.clipPath='none';I.style.pointerEvents='auto';$('#frame').style.transform='none'}else{I.style.clipPath='circle(0px at 50% 50%)';I.style.pointerEvents='none'}
 if(target>=1){selRim(G.wi,0)}else slots.forEach(s=>s.querySelectorAll('.rs').forEach(r=>r.style.opacity=0));
 wcs.forEach((c,i)=>c.classList.toggle('sel',i===G.wi));mcs.forEach((c,i)=>c.classList.toggle('sel',i===G.mi));
 shots.forEach((s,i)=>s.style.visibility=i===G.mi?'visible':'hidden');
 G.step=target;panels();pillStart();pillTo(target,.6,.05);L.style.pointerEvents='none';
 const sl=G.slide;darkEls().forEach(e=>e.style.translate=`${sl}px 0`);
 tween(1.8,t=>darkEls().forEach(e=>e.style.translate=`${sl*(1-t)}px 0`),outC);
 await tween(1.4,e=>{L.style.clipPath=`inset(0 ${100*e}% 0 0)`},wipeE);L.style.clipPath='inset(0 0 0 100%)';darkEls().forEach(e=>e.style.translate='');
}
async function goStep(t){
 let c=G.step;if(t===c)return;
 if(c===3){await fromFinish(t);return}
 if(t===3){await toFinish();return}
 while(G.step!==t){const c=G.step;if(c<0||(c===0&&t<0)){await toStage(c+Math.sign(t-c))}else if(t>c){if(c===0)await toWheels();else if(c===1)await toInterior()}else{if(c===1)await toColours();else if(c===2)await fromInterior()}}
}
function req(fn){if(G.busy){G.next=fn;return}G.busy=1;fn().catch(console.error).then(()=>{G.busy=0;if(G.next){const f=G.next;G.next=null;req(f)}})}
const stepOpt=d=>{if(G.step===-2)pick('power',G.pi+d);else if(G.step===-1)pick('aero',G.ai+d);else if(G.step===0)req(()=>colour(G.ci+d));else if(G.step===1)req(()=>wheel(G.wi+d));else if(G.step===2)req(()=>mat(G.mi+d))};
function bind(){
 addEventListener('vanta:3d-close',()=>{G.v3=false});
 document.addEventListener('click',e=>{
  if(G.v3)return;
  if(e.target.closest('.v3btn,.v3go')){open3d();return}
  const o=e.target.closest('.op');if(o){pick(o.dataset.k,+o.dataset.i);return}
  const t=e.target.closest('.tabs button');if(t){req(()=>goStep(+t.dataset.t-2));return}
  if(e.target.closest('.next')){req(()=>goStep(Math.min(3,G.step+1)));return}
  const w=e.target.closest('.wc');if(w){req(()=>wheel(+w.dataset.i));return}
  const m=e.target.closest('.mc');if(m){req(()=>mat(+m.dataset.i));return}
  const k=e.target.closest('.tk');if(k&&G.step===0){req(()=>colour(+k.dataset.i));return}
  if(G.step===0&&e.target.closest('#dark')&&!e.target.closest('header,#ticker,button,a'))stepOpt(e.clientX<G.vw/2?-1:1);
 });
 addEventListener('keydown',e=>{if(G.v3)return;const k=e.key;if(k===' '&&e.target.closest?.('button,a'))return;if(k==='ArrowDown'||k==='PageDown'||k===' '){e.preventDefault();stepOpt(1)}else if(k==='ArrowUp'||k==='PageUp'){e.preventDefault();stepOpt(-1)}else if(G.step===0&&k==='ArrowLeft')stepOpt(-1);else if(G.step===0&&k==='ArrowRight')stepOpt(1)});
 let lt=0,ld=0,ls=0,gs=0,lastStep=0,pend=0;
 const fire=d=>{const n=performance.now();if(n-lastStep<1100){pend=d;clearTimeout(fire.t);fire.t=setTimeout(()=>{lastStep=performance.now();stepOpt(pend)},1100-(n-lastStep));return}lastStep=n;stepOpt(d)};
 addEventListener('wheel',e=>{if(G.v3)return;if(G.step===3&&G.vw<=1100)return;e.preventDefault();const n=performance.now(),d=Math.sign(e.deltaY),a=Math.abs(e.deltaY);if(!d)return;
  const nw=n-lt>180||d!==ld||(a>=12&&a>1.6*ls&&n-gs>=250);lt=n;ld=d;ls=a;if(nw){gs=n;fire(d)}},{passive:false});
 let ty=0,tx=0;addEventListener('touchstart',e=>{ty=e.touches[0].clientY;tx=e.touches[0].clientX},{passive:true});
 addEventListener('touchend',e=>{if(G.v3||G.step===3&&G.vw<=1100)return;const dy=ty-e.changedTouches[0].clientY,dx=tx-e.changedTouches[0].clientX;if(Math.abs(dy)>=50&&Math.abs(dy)>1.2*Math.abs(dx))fire(dy>0?1:-1)},{passive:true});
 const a=G.arrow,ar=$('#arrow');addEventListener('pointermove',e=>{a.mx=e.clientX;a.my=e.clientY});
 (function f(){if(D.dataset.step!==String(G.step))D.dataset.step=G.step;a.x+=(a.mx+16-a.x)*.22;a.y+=(a.my+14-a.y)*.22;a.r+=((a.mx<G.vw/2?180:0)-a.r)*.18;a.v+=((G.step===0?1:0)-a.v)*.12;ar.style.transform=`translate(${a.x}px,${a.y}px) rotate(${a.r}deg)`;ar.style.opacity=a.v*a.m;requestAnimationFrame(f)})();
 addEventListener('resize',lay);
}
async function boot(){
 await Promise.all([document.fonts.ready,build()]);dom();bind();lay();G.pf=0;setTabs(-2);$('#ticker').style.opacity=0;sync();panels();
 wcs.forEach((c,i)=>c.classList.toggle('sel',i===G.wi));mcs.forEach((c,i)=>c.classList.toggle('sel',i===G.mi));
 await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
 $('#app').classList.add('ready');
}
boot().catch(err=>{console.error(err);const a=$('#app');a.innerHTML='<p class="fail">The car images could not be loaded. Check your connection and refresh.</p>';a.classList.add('ready')});
}
