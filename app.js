gsap.globalTimeline.timeScale(1.7); // ADRIA: анимации заметно быстрее
/* ADRIA Estates — «Горизонт» */
(()=>{
const {$,$$,reduce,fine}=Kit;
Kit.hold=!reduce;
const fmt=n=>Math.round(n).toLocaleString('ru-RU');

/* ---------- данные ---------- */
const V=[['Ливада','Тиват',1250000,'sale',4,320,'1 200 м²','Вилла на первой линии с причалом и видом на остров Святого Марка.'],
['Мирамаре','Будва',890000,'sale',3,240,'640 м²','Современная вилла над старым городом, бесконечный бассейн.'],
['Каменная гавань','Бока-Которская',2100000,'sale',5,410,'2 000 м²','Отреставрированный каменный дом XVIII века в Перасте.'],
['Олива','Тиват',650,'rent',3,180,'500 м²','Тихая вилла в оливковой роще, 10 минут до Porto Montenegro.'],
['Сеферин','Бока-Которская',980,'rent',4,260,'900 м²','Вилла с собственным пляжем в заливе Рисан.'],
['Белая скала','Будва',1650000,'sale',6,520,'1 500 м²','Резиденция на скале: 6 спален, спа и вертолётная площадка рядом.']];
const IM=['p2','p1','p7','p0','p6','p20'],EX=['p18','p12','p6','p2','p0','p7'];
const ph=(i,v)=>'img/'+(v===0?IM[i]:v===1?EX[i]:EX[(i+2)%6])+'.webp';
const price=v=>'€ '+fmt(v[2])+(v[3]==='rent'?' / ночь':'');
const PL=[['Бока-Которская',150,90,'Пераст, Рисан, Доброта','Каменные дома XVIII века, тишина и горы, которые обрываются прямо в залив. Для тех, кто ищет уединение.'],
['Тиват',215,175,'Porto Montenegro, Луштица','Яхтенная марина, аэропорт в 5 минутах, международная школа. Лучший выбор для жизни круглый год.'],
['Будва',380,305,'Бечичи, Пржно, Свети-Стефан','Пляжи, рестораны и ночная жизнь. Высокий спрос на аренду — отличная доходность.']];

/* ---------- шапка ---------- */
const hd=$('#hd');let y0=0;
addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('off',y>y0&&y>500&&!$('#md:not([hidden])'));y0=y},{passive:true});

/* ---------- коллекция ---------- */
const grid=$('#grid');
grid.innerHTML=V.map((v,i)=>`<article class="vl" data-i="${i}" data-l="${v[1]}" data-m="${v[3]}" data-cur="Смотреть" tabindex="0" role="button" aria-label="${v[0]}, ${v[1]}"><div class="im"><img src="${ph(i,0)}" alt="Вилла «${v[0]}»" loading="lazy"><span class="tag">${v[3]==='sale'?'Продажа':'Аренда'}</span></div><div class="ln"><h3>${v[0]}</h3><span class="pr">${price(v)}</span></div><p class="meta">${v[1]} · ${v[4]} спальни · ${v[5]} м²</p></article>`).join('');
$('#fObj').innerHTML+=V.map(v=>`<option>${v[0]} — ${v[1]}</option>`).join('');
const cards=$$('.vl',grid);
let fl={l:'all',m:'all'};
function filter(anim){
  const show=cards.filter(c=>(fl.l==='all'||c.dataset.l===fl.l)&&(fl.m==='all'||c.dataset.m===fl.m));
  const apply=()=>{cards.forEach(c=>c.classList.toggle('hide',!show.includes(c)));$('#none').hidden=!!show.length;
    $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.l===fl.l));
    if(anim&&!reduce)gsap.fromTo(show,{y:60,opacity:0},{y:0,opacity:1,duration:.9,stagger:.07,ease:'expo.out'});
    ScrollTrigger.refresh()};
  if(anim&&!reduce)gsap.to(cards.filter(c=>!c.classList.contains('hide')),{opacity:0,y:-20,duration:.25,stagger:.03,onComplete:apply});else apply()}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fl.l=b.dataset.l;$('#sLoc').value=fl.l==='all'?'all':fl.l;filter(true)});
$('#sr').addEventListener('submit',e=>{e.preventDefault();fl={l:$('#sLoc').value,m:$('#sMode').value};Kit.scrollTo('#coll',{offset:-40});setTimeout(()=>filter(true),500)});

/* ---------- модалка виллы ---------- */
const md=$('#md'),mg=$('#mg'),mi=$('#mi');let cur=0,gi=0,gt,lastFocus;
function gal(i){gi=i;const imgs=$$('img',mg);
  imgs.forEach((im,k)=>{if(k===i){gsap.set(im,{zIndex:2});if(!reduce)gsap.fromTo(im,{clipPath:'inset(0 0 0 100%)',scale:1.15},{clipPath:'inset(0 0 0 0%)',scale:1,duration:1.1,ease:'expo.inOut'});else im.style.clipPath='none'}else gsap.set(im,{zIndex:k===gi-1||(gi===0&&k===2)?1:0})});
  $$('.nv button',mg).forEach((b,k)=>b.classList.toggle('on',k===i));
  clearTimeout(gt);gt=setTimeout(()=>gal((gi+1)%3),4500)}
function calc(){const v=V[cur];const c=$('#cc');
  if(v[3]==='sale'){const t=v[2]*1.03+4500;
    c.innerHTML=`<p class="cap">Стоимость покупки</p><div style="display:flex;justify-content:space-between"><span>Цена</span><span>€ ${fmt(v[2])}</span></div><div style="display:flex;justify-content:space-between"><span>Налог на перевод права 3%</span><span>€ ${fmt(v[2]*.03)}</span></div><div style="display:flex;justify-content:space-between"><span>Нотариус и переводчик</span><span>€ 4 500</span></div><div style="display:flex;justify-content:space-between"><span>Наша комиссия</span><span>включена</span></div><div class="tot"><span>Итого</span><span id="ct">€ ${fmt(t)}</span></div>`}
  else{c.innerHTML=`<p class="cap">Расчёт аренды</p><label><span id="nn">7 ночей</span><input type="range" id="nr" min="3" max="30" value="7" aria-label="Количество ночей"></label><div style="display:flex;justify-content:space-between"><span>Финальная уборка</span><span>€ 180</span></div><div class="tot"><span>Итого</span><span id="ct">€ ${fmt(7*v[2]+180)}</span></div>`;
    const o={v:7*v[2]+180};
    $('#nr').addEventListener('input',e=>{const n=+e.target.value;$('#nn').textContent=n+' '+(n%10===1&&n!==11?'ночь':n%10>=2&&n%10<=4&&(n<12||n>14)?'ночи':'ночей');
      gsap.to(o,{v:n*v[2]+180,duration:.4,ease:'power2.out',overwrite:true,onUpdate:()=>$('#ct').textContent='€ '+fmt(o.v)})})}}
function open(i){cur=i;const v=V[i];lastFocus=document.activeElement;
  mg.innerHTML=[0,1,2].map(k=>`<img src="${ph(i,k)}" alt="Вилла «${v[0]}», фото ${k+1}">`).join('')+`<div class="nv">${[0,1,2].map(k=>`<button aria-label="Фото ${k+1}"></button>`).join('')}</div>`;
  mi.innerHTML=`<p class="cap">${v[1]} · ${v[3]==='sale'?'Продажа':'Аренда'}</p><h2 id="mt">${v[0]}</h2><p>${v[7]}</p><div class="spec"><div><span>Спальни</span>${v[4]}</div><div><span>Площадь</span>${v[5]} м²</div><div><span>Участок</span>${v[6]}</div><div><span>До моря</span>${40+i*35} м</div></div><div class="calc" id="cc"></div><button class="bigbtn" id="mreq" type="button">${v[3]==='sale'?'Запросить просмотр':'Запросить даты'} <i>→</i></button>`;
  calc();
  md.hidden=false;Kit.stop();document.body.style.overflow='hidden';
  $$('img',mg).forEach((im,k)=>gsap.set(im,{zIndex:k?0:1,clipPath:'inset(0 0 0 0%)'}));
  $$('.nv button',mg).forEach((b,k)=>b.addEventListener('click',e=>{e.stopPropagation();gal(k)}));
  if(!reduce){gsap.fromTo(md,{opacity:0},{opacity:1,duration:.4});
    gsap.fromTo('.md-in',{y:80,clipPath:'inset(100% 0 0 0)'},{y:0,clipPath:'inset(0% 0 0 0)',duration:1,ease:'expo.out'});
    gsap.from(mi.children,{y:30,opacity:0,duration:.8,stagger:.05,ease:'expo.out',delay:.25})}
  gal(0);$('#mx').focus({preventScroll:true})}
function close(){if(md.hidden)return;clearTimeout(gt);
  const done=()=>{md.hidden=true;Kit.start();document.body.style.overflow='';lastFocus&&lastFocus.focus({preventScroll:true})};
  if(reduce)return done();
  gsap.to('.md-in',{y:60,opacity:0,duration:.4,ease:'power2.in',onComplete:()=>{gsap.set('.md-in',{opacity:1});done()}});gsap.to(md,{opacity:0,duration:.45})}
grid.addEventListener('click',e=>{const c=e.target.closest('.vl');if(c)open(+c.dataset.i)});
grid.addEventListener('keydown',e=>{const c=e.target.closest('.vl');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(+c.dataset.i)}});
$('#mx').addEventListener('click',close);
md.addEventListener('click',e=>{if(e.target===md)close()});
mg.addEventListener('click',()=>gal((gi+1)%3));
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
mi.addEventListener('click',e=>{if(!e.target.closest('#mreq'))return;$('#fObj').selectedIndex=cur+1;close();setTimeout(()=>Kit.scrollTo('#contact'),450)});

/* ---------- карта ---------- */
const NS='http://www.w3.org/2000/svg',pins=$('#pins'),plist=$('#plist');
pins.innerHTML=PL.map(([n,x,y],i)=>`<g class="pin" data-i="${i}" transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="${n}"><circle class="r" r="10" fill="none" stroke="#B08D57" stroke-width="1"/><circle class="o" r="10" fill="none" stroke="#B08D57" stroke-width="1.5"/><circle class="i" r="5" fill="#E8E2D8"/><text x="${i===2?-18:18}" y="5" text-anchor="${i===2?'end':'start'}">${n.toUpperCase()}</text></g>`).join('');
plist.innerHTML=PL.map(([n,,,pl,t],i)=>{const k=V.filter(v=>v[1]===n).length;return `<button type="button" data-i="${i}"><small>0${i+1} · ${k} ${k===1?'вилла':'виллы'} в коллекции</small><h3>${n}</h3><p>${pl}. ${t}</p></button>`}).join('');
plist.insertAdjacentHTML('afterend','<a class="lnk" id="plgo" href="#coll" style="display:inline-block;margin-top:34px">Смотреть виллы →</a>');
let place=-1;
function sel(i){if(i===place)return;place=i;
  $$('.pin',pins).forEach(p=>p.classList.toggle('on',+p.dataset.i===i));
  $$('button',plist).forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
  $('#plgo').textContent='Смотреть виллы: '+PL[i][0]+' →'}
sel(1);
pins.addEventListener('click',e=>{const p=e.target.closest('.pin');if(p)sel(+p.dataset.i)});
pins.addEventListener('keydown',e=>{const p=e.target.closest('.pin');if(p&&e.key==='Enter')sel(+p.dataset.i)});
plist.addEventListener('click',e=>{const b=e.target.closest('button');if(b)sel(+b.dataset.i)});
$('#plgo').addEventListener('click',()=>{fl={l:PL[place][0],m:'all'};$('#sLoc').value=fl.l;$('#sMode').value='all';setTimeout(()=>filter(true),600)});

/* ---------- форма ---------- */
$('#f').addEventListener('submit',e=>{e.preventDefault();let ok=true;
  e.target.querySelectorAll('[required]').forEach(i=>{const b=!i.value.trim();i.classList.toggle('err',b);if(b)ok=false});
  if(!ok){if(!reduce)gsap.fromTo('#f .err',{x:-8},{x:0,duration:.5,ease:'elastic.out(1,.3)'});return}
  e.target.hidden=true;const o=$('#ok');o.hidden=false;ScrollTrigger.refresh();
  if(!reduce)gsap.from(o.children,{y:40,opacity:0,duration:1,stagger:.1,ease:'expo.out'})});

if(reduce){$('#pl').remove();$('#hwin').style.clipPath='none';return}

/* ---------- прелоадер: линия горизонта ---------- */
const hs=$$('#ht span').map(s=>new SplitText(s,{type:'chars'}));
const hch=hs.flatMap(s=>s.chars);
gsap.set(hch,{yPercent:110,opacity:0});
gsap.set(['#hd','#hcap','#hhint'],{opacity:0,y:-20});
gsap.set('#hwin',{yPercent:60});
Kit.stop();
gsap.timeline()
 .from('.pl-t',{opacity:0,letterSpacing:'.8em',duration:.6,ease:'power3.out'})
 .to('#plh',{scaleX:1,duration:.7,ease:'expo.inOut'},.1)
 .to('.pl-t',{opacity:0,y:-20,duration:.3},'+=.05')
 .to('#pla',{yPercent:-100,duration:.8,ease:'expo.inOut'},'<.05')
 .to('#plb',{yPercent:100,duration:.8,ease:'expo.inOut'},'<')
 .to('#plh',{opacity:0,duration:.5},'<.4')
 .add(()=>{Kit.start();Kit.release();intro()},'-=.75')
 .add(()=>$('#pl').remove());

function intro(){
  gsap.timeline()
   .to('#hwin',{yPercent:0,duration:1.1,ease:'expo.out'})
   .from('#hwin img',{scale:1.4,duration:1.4,ease:'expo.out'},0)
   .to(hch,{yPercent:0,opacity:1,duration:.75,stagger:.008,ease:'expo.out'},.12)
   .to(['#hd','#hcap','#hhint'],{opacity:1,y:0,duration:.7,stagger:.06,ease:'expo.out'},.35);
}

Kit.ready(()=>{
/* ---------- герой: окно → горизонт, день → закат ---------- */
const mob=innerWidth<=1000;
const startClip=mob?'inset(22% 18% 14% 18% round 40vw 40vw 0vw 0vw)':'inset(20% 36% 10% 36% round 24vw 24vw 0vw 0vw)';
const htl=gsap.timeline({scrollTrigger:{trigger:'#hpin',start:'top top',end:()=>'+='+innerHeight*1.1,pin:true,scrub:.4,refreshPriority:1,invalidateOnRefresh:true}});
gsap.set('#hwin img',{filter:'saturate(1) brightness(1)'});
htl.fromTo('#hwin',{clipPath:startClip},{clipPath:'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)',duration:.55,ease:'power2.inOut',immediateRender:false},0)
   .fromTo('#hwin img',{scale:1},{scale:1.12,duration:1,ease:'none',immediateRender:false},0)
   .to('#ht .w1',{xPercent:-35,yPercent:-120,duration:.6,ease:'power1.in'},0)
   .to('#ht .w3',{xPercent:35,yPercent:120,duration:.6,ease:'power1.in'},0)
   .to('#ht .w2',{scale:1.25,duration:.6,ease:'power1.in'},0)
   .to('#ht',{opacity:0,duration:.2},.42)
   .to(['#hcap','#hhint'],{opacity:0,duration:.15},0)
   .to('#hwin',{'--dusk':.95,'--shade':1,duration:.6,ease:'none'},.35)
   .to('#hwin img',{filter:'saturate(1.25) brightness(.85)',duration:.6,ease:'none'},.35)
   .fromTo('#hsun',{opacity:0,y:0},{opacity:1,y:()=>innerHeight*.36,duration:.62,ease:'none',immediateRender:false},.38);

/* ---------- коллекция: карточки раскрываются ---------- */
ScrollTrigger.batch('.vl',{start:'top 88%',once:true,onEnter:b=>{
  gsap.fromTo(b.map(c=>c.querySelector('.im')),{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.3,stagger:.12,ease:'expo.inOut'});
  gsap.fromTo(b.map(c=>c.querySelector('img')),{scale:1.4},{scale:1,duration:1.8,stagger:.12,ease:'expo.out'});
  gsap.from(b.flatMap(c=>[c.querySelector('.ln'),c.querySelector('.meta')]),{y:24,opacity:0,duration:1,stagger:.05,delay:.4,ease:'expo.out'})}});
gsap.from('#tabs button',{y:20,opacity:0,duration:.8,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:'#tabs',start:'top 90%'}});
gsap.from('#sr',{y:60,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'#sr',start:'top 98%'}});

/* ---------- карта: берег прорисовывается ---------- */
const cs=$('#coast'),CL=cs.getTotalLength();gsap.set(cs,{strokeDasharray:CL,strokeDashoffset:CL});
gsap.to(cs,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'#places',start:'top 80%',end:'center 50%',scrub:true}});
/* пунктирный маршрут рисуется через маску */
const rt=$('#route'),RL=rt.getTotalLength(),svg=rt.ownerSVGElement;
svg.insertAdjacentHTML('afterbegin',`<defs><mask id="rm" maskUnits="userSpaceOnUse" x="0" y="0" width="500" height="420"><path id="rmp" d="${rt.getAttribute('d')}" fill="none" stroke="#fff" stroke-width="8"/></mask></defs>`);
rt.setAttribute('mask','url(#rm)');const rm=$('#rmp');
gsap.set(rm,{strokeDasharray:RL,strokeDashoffset:RL});
gsap.to(rm,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'#places',start:'top 60%',end:'center 40%',scrub:true}});
gsap.from('.pin',{scale:0,transformOrigin:'center',duration:1,stagger:.2,ease:'back.out(3)',scrollTrigger:{trigger:'#places',start:'top 50%'}});
gsap.to('.pin .r',{attr:{r:28},opacity:0,duration:2.2,repeat:-1,ease:'power2.out',stagger:.7});
gsap.to('.waves path',{x:-40,duration:5,repeat:-1,yoyo:true,ease:'sine.inOut',stagger:.6});
gsap.from('#plist button>*',{x:60,opacity:0,duration:1.1,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'#plist',start:'top 85%'}});
/* на мобильном и при прокрутке — локация выбирается по ходу чтения */
ScrollTrigger.create({trigger:'#places',start:'top 40%',end:'bottom 60%',onUpdate:s=>{if(!fine)sel(Math.min(2,Math.floor(s.progress*3)))}});

/* ---------- сервис ---------- */
gsap.from('.sv-g article',{y:80,opacity:0,duration:1.2,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'.sv-g',start:'top 85%'}});
gsap.from('.sv-g b',{yPercent:60,opacity:0,rotateX:-90,duration:1.3,stagger:.12,ease:'expo.out',delay:.15,scrollTrigger:{trigger:'.sv-g',start:'top 85%'}});
if(fine)$$('.sv-g article').forEach(a=>{a.addEventListener('mouseenter',()=>gsap.to(a,{y:-10,duration:.5,ease:'expo.out'}));a.addEventListener('mouseleave',()=>gsap.to(a,{y:0,duration:.6,ease:'expo.out'}))});

/* ---------- контакт ---------- */
gsap.fromTo('.ct-l img',{scale:1.3},{scale:1,ease:'none',scrollTrigger:{trigger:'.contact',start:'top bottom',end:'bottom top',scrub:true}});
gsap.from('#f .fl, #f .bigbtn',{y:40,opacity:0,duration:1,stagger:.07,ease:'expo.out',scrollTrigger:{trigger:'#f',start:'top 85%'}});

/* ---------- подвал: горизонт под названием ---------- */
const fs=new SplitText('.ft-big span',{type:'chars'});
gsap.from(fs.chars,{yPercent:100,opacity:0,duration:1.4,stagger:.07,ease:'expo.out',scrollTrigger:{trigger:'.ft',start:'top 88%'}});
gsap.fromTo('.ft-line',{scaleX:0},{scaleX:1,duration:1.8,ease:'expo.inOut',scrollTrigger:{trigger:'.ft',start:'top 88%'}});

ScrollTrigger.sort();ScrollTrigger.refresh();
});
})();
