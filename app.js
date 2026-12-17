/* ADRIA Estates — «Горизонт» */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=n=>Math.round(n).toLocaleString('ru-RU');
gsap.registerPlugin(ScrollTrigger);

/* плавный скролл */
let lenis=null;
if(!reduce){
  lenis=new Lenis({lerp:.11});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
const go=(t)=>{const el=typeof t==='string'?$(t):t;if(!el)return;lenis?lenis.scrollTo(el,{offset:-60,duration:1.4}):el.scrollIntoView({behavior:reduce?'auto':'smooth'})};
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const h=a.getAttribute('href');if(h.length<2)return;e.preventDefault();h==='#top'?(lenis?lenis.scrollTo(0,{duration:1.4}):scrollTo(0,0)):go(h)}));

/* шапка */
const nav=$('#nav'),hero=$('#hero');
const navState=()=>nav.classList.toggle('sc',scrollY>hero.offsetHeight-innerHeight*.9);
addEventListener('scroll',navState,{passive:true});navState();

/* данные */
const V=[
 {n:'Ливада',w:'Тиват, Порто-Монтенегро',m:'sale',p:1250000,b:4,s:320,lot:'1 200 м²',sea:'40 м',img:'residence',
  d:'Резиденция у марины: светлый камень, сад с кипарисами, причал в трёх минутах пешком. Продаётся с мебелью и местом для яхты до 15 метров.'},
 {n:'Мирамаре',w:'Будва, Пржно',m:'sale',p:890000,b:3,s:240,lot:'640 м²',sea:'120 м',img:'przno',
  d:'Дом над бухтой Пржно, где рыбацкая деревня осталась почти нетронутой. Терраса на крыше смотрит прямо на лодки.'},
 {n:'Каменная гавань',w:'Луштица, Розе',m:'sale',p:2100000,b:5,s:410,lot:'2 000 м²',sea:'15 м',img:'villa',
  d:'Капитанский дом XVIII века на набережной Розе. Отреставрирован в 2022 году: зелёные ставни, бугенвиллея и собственный понтон.'},
 {n:'Сеферин',w:'Свети-Стефан, Милочер',m:'rent',p:980,b:4,s:260,lot:'900 м²',sea:'30 м',img:'cove',
  d:'Вилла в сосновом лесу над бухтой Милочер. К воде ведёт своя тропа, утром на пляже никого, кроме вас.'}
];
const price=v=>'€ '+fmt(v.p)+(v.m==='rent'?' за ночь':'');
const bed=n=>n+' '+(n===1?'спальня':n<5?'спальни':'спален');
const grid=$('#grid');
grid.innerHTML=V.map((v,i)=>`<button class="vl" type="button" data-i="${i}" data-m="${v.m}" aria-haspopup="dialog">
  <figure><img src="img/${v.img}.webp" alt="Вилла «${v.n}», ${v.w}" loading="lazy"></figure>
  <span class="vl-l"><span class="t">${v.n}</span><span class="pr">${price(v)}</span></span>
  <span class="mt"><b>${v.m==='sale'?'Продажа':'Аренда'}</b>, ${v.w}. ${bed(v.b)}, ${v.s} м²</span></button>`).join('');
$('#fv').innerHTML+=V.map((v,i)=>`<option value="${i}">${v.n}, ${v.w}</option>`).join('');

/* фильтр */
const cards=$$('.vl',grid);
$$('.flt button').forEach(b=>b.addEventListener('click',()=>{
  const m=b.dataset.m;
  $$('.flt button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
  const apply=()=>{cards.forEach(c=>c.classList.toggle('hide',m!=='all'&&c.dataset.m!==m));grid.classList.toggle('solo',m!=='all');ScrollTrigger.refresh();
    if(!reduce)gsap.fromTo(cards.filter(c=>!c.classList.contains('hide')),{opacity:0},{opacity:1,duration:.6,stagger:.06,ease:'power2.out'})};
  reduce?apply():gsap.to(grid,{opacity:0,duration:.2,onComplete:()=>{gsap.set(grid,{opacity:1});apply()}});
}));

/* карточка виллы */
const dr=$('#dr'),drp=$('#drp'),drc=$('#drc');let cur=0,last=null;
function calc(){const v=V[cur],c=$('#calc');
  if(v.m==='sale'){
    const tax=v.p*.03,tot=v.p+tax+4500;
    c.innerHTML=`<div class="r"><span>Цена</span><span>€ ${fmt(v.p)}</span></div><div class="r"><span>Налог на перевод права, 3%</span><span>€ ${fmt(tax)}</span></div><div class="r"><span>Нотариус и переводчик</span><span>€ 4 500</span></div><div class="r"><span>Наша комиссия</span><span>оплачивает продавец</span></div><div class="r tot"><span>Итого</span><span>€ ${fmt(tot)}</span></div>`;
  }else{
    const nn=n=>n+' '+(n%10===1&&n%100!==11?'ночь':n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'ночи':'ночей');
    c.innerHTML=`<label><span class="r"><span>Срок</span><span id="nn">7 ночей</span></span><input type="range" id="nr" min="3" max="30" value="7" aria-label="Количество ночей"></label><div class="r"><span>Финальная уборка</span><span>€ 180</span></div><div class="r tot"><span>Итого</span><span id="ct">€ ${fmt(7*v.p+180)}</span></div>`;
    $('#nr').addEventListener('input',e=>{const n=+e.target.value;$('#nn').textContent=nn(n);$('#ct').textContent='€ '+fmt(n*v.p+180)});
  }}
function open(i){cur=i;const v=V[i];last=document.activeElement;
  drc.innerHTML=`<div class="dr-im"><img src="img/${v.img}.webp" alt="Вилла «${v.n}»"></div>
  <div class="dr-b"><p class="dr-k">${v.m==='sale'?'Продажа':'Аренда'}, ${v.w}</p><h2 id="drt">${v.n}</h2><p>${v.d}</p>
  <dl class="dr-s"><div><dt>Спальни</dt><dd>${v.b}</dd></div><div><dt>Дом</dt><dd>${v.s} м²</dd></div><div><dt>Участок</dt><dd>${v.lot}</dd></div><div><dt>До моря</dt><dd>${v.sea}</dd></div></dl>
  <div class="calc" id="calc"></div>
  <button class="btn" type="button" id="req">${v.m==='sale'?'Запросить просмотр':'Запросить даты'}</button></div>`;
  calc();dr.hidden=false;lenis&&lenis.stop();document.documentElement.style.overflow='hidden';
  if(!reduce){gsap.fromTo('#drbg',{opacity:0},{opacity:1,duration:.5});gsap.fromTo(drp,{xPercent:100},{xPercent:0,duration:.8,ease:'expo.out'})}
  drp.scrollTop=0;$('#drx').focus({preventScroll:true});
  $('#req').addEventListener('click',()=>{$('#fv').value=String(cur);close();setTimeout(()=>{go('#contact');setTimeout(()=>$('#form input').focus({preventScroll:true}),1300)},reduce?0:450)});
}
function close(){if(dr.hidden)return;
  const done=()=>{dr.hidden=true;lenis&&lenis.start();document.documentElement.style.overflow='';last&&last.focus({preventScroll:true})};
  if(reduce)return done();
  gsap.to('#drbg',{opacity:0,duration:.4});gsap.to(drp,{xPercent:100,duration:.45,ease:'power2.in',onComplete:done});
}
grid.addEventListener('click',e=>{const c=e.target.closest('.vl');if(c)open(+c.dataset.i)});
$('#drx').addEventListener('click',close);$('#drbg').addEventListener('click',close);
addEventListener('keydown',e=>{
  if(dr.hidden)return;
  if(e.key==='Escape')close();
  if(e.key==='Tab'){const f=$$('button,input,a[href]',drp);const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});

/* форма */
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,m=$('#fm');
  const bad=[...f.querySelectorAll('[required]')].filter(x=>!x.value.trim());
  $$('.fl',f).forEach(l=>l.classList.remove('err'));bad.forEach(x=>x.closest('.fl').classList.add('err'));
  if(bad.length){m.className='fm err';m.textContent=bad.length>1?'Укажите имя и телефон — без них мы не сможем ответить.':(bad[0].name==='n'?'Укажите, как к вам обращаться.':'Укажите телефон или WhatsApp для ответа.');bad[0].focus();return}
  m.className='fm';const v=f.v.value;m.textContent='Запрос отправлен. Менеджер ответит в течение рабочего дня'+(v?` и пришлёт материалы по вилле «${V[v].n}».`:'.');f.reset();
});

if(reduce)return;

/* герой: вход + горизонт расходится */
const intro=gsap.timeline({defaults:{ease:'expo.out'}});
intro.fromTo('#hline',{scaleX:0},{scaleX:1,duration:1.6,ease:'power3.inOut'})
     .from('#hin>*',{y:40,opacity:0,duration:1.4,stagger:.12},'-=.7')
     .from('#nav',{opacity:0,duration:1},'<');
const st=gsap.timeline({scrollTrigger:{trigger:hero,start:'top top',end:'bottom bottom',scrub:.6}});
st.to('#hzt',{yPercent:-58,ease:'power2.in',duration:1},0)
  .to('#hzb',{yPercent:46,ease:'power2.in',duration:1},0)
  .to('#hin',{opacity:0,duration:.35},.1)
  .to('#hline',{scaleX:0,transformOrigin:'50% 50%',ease:'power2.in',duration:.3},.25)
  .to('.gap-t',{opacity:1,duration:.3},.55)
  .to({},{duration:.35});

/* отзыв: лёгкий параллакс */
gsap.fromTo('#qimg',{yPercent:-8},{yPercent:-16,ease:'none',scrollTrigger:{trigger:'.quote',start:'top bottom',end:'bottom top',scrub:true}});
})();
