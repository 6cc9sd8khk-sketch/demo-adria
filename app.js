/* ADRIA Estates — лоция: скролл ведёт лодку вдоль берега от Пераста до Свети-Стефана. */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' €';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const C=window.CHART,{W,H,B}=C;
const X=lon=>(lon-B.lon0)/(B.lon1-B.lon0)*W,Y=lat=>(B.lat1-lat)/(B.lat1-B.lat0)*H;

/* ---------- виллы ---------- */
const V=[
 {id:'zm',n:'Дом капитана Змаевича',w:'Пераст, Бока-Которская',r:'boka',m:'sale',p:1480000,b:4,s:290,sea:'10 м',img:'blue',at:[42.4875,18.6985],lx:16,ly:-12,
  d:'Каменный дом XVIII века на набережной Пераста, напротив острова Госпа-од-Шкрпьела. Синие ставни, сводчатый подвал, лодочный спуск прямо из сада.',
  a:[['Право собственности','лист непокретности, без обременений'],['Статус памятника','охраняется, фасад менять нельзя','w'],['Напор воды','2,8 бар, бойлер 200 л'],['Интернет','оптика, 100 Мбит/с'],['До моря','10 м, 14 шагов'],['Солнце на террасе летом','до 19:10 — гора закрывает раньше','w'],['Ночью','32 дБ, слышно только воду'],['До аэропорта Тиват','25 минут']],
  no:'Летом по набережной гуляют экскурсии, с 10 до 17 под окнами людно. Вечером — тишина.'},
 {id:'ds',n:'Терраса в Доброте',w:'Доброта, Которский залив',r:'boka',m:'rent',p:640,b:3,s:180,sea:'25 м',img:'terrace',at:[42.4452,18.7668],lx:16,ly:6,
  d:'Верхний этаж старого дома с крытой террасой над заливом. Утром кофе с видом на Котор, вечером ужин под навесом.',
  a:[['Договор аренды','с владельцем напрямую, с регистрацией гостей'],['Напор воды','3,1 бар'],['Интернет','оптика, 300 Мбит/с'],['Кондиционеры','во всех комнатах'],['До моря','25 м, через дорогу'],['Парковка','своя, на 2 машины'],['До Котора','8 минут на машине'],['Минимальный срок','7 ночей']],
  no:'Между домом и морем — набережная дорога. Окна с шумоизоляцией, но на террасе машины слышно.'},
 {id:'lv',n:'Ливада',w:'Тиват, Порто-Монтенегро',r:'tivat',m:'sale',p:1250000,b:4,s:320,sea:'40 м',img:'residence',at:[42.4335,18.6935],lx:16,ly:16,
  d:'Резиденция у марины: светлый камень, сад с кипарисами, причал в трёх минутах пешком. Продаётся с мебелью и местом для яхты до 15 метров.',
  a:[['Право собственности','лист непокретности, без обременений'],['Разрешение на строительство','2019, акт ввода есть'],['Напор воды','3,2 бар, резервный бак 2 м³'],['Электричество','3 фазы, 17 кВт'],['Интернет','оптика, 500 Мбит/с'],['До моря','40 м, 52 шага'],['Солнце на террасе летом','до 20:40'],['До аэропорта Тиват','7 минут']],
  no:'Рядом марина: в августе по вечерам музыка из баров до полуночи.'},
 {id:'kg',n:'Каменная гавань',w:'Розе, полуостров Луштица',r:'tivat',m:'sale',p:2100000,b:5,s:410,sea:'15 м',img:'villa',at:[42.4283,18.5663],lx:16,ly:-12,
  d:'Капитанский дом на набережной Розе. Отреставрирован в 2022 году: зелёные ставни, бугенвиллея и собственный понтон.',
  a:[['Право собственности','лист непокретности, без обременений'],['Реставрация','2022, все разрешения'],['Напор воды','2,6 бар, насос и бак 5 м³'],['Электричество','3 фазы, 22 кВт'],['Интернет','Starlink и 4G — оптики в Розе нет','w'],['До моря','15 м, свой понтон'],['Солнце на террасе летом','до 20:55, закат над заливом'],['До аэропорта Тиват','35 минут, или 15 на лодке']],
  no:'Зимой в Розе закрыты почти все рестораны — за продуктами ездить в Тиват, 30 минут.'},
 {id:'ol',n:'Оливковая',w:'Радовичи, Луштица',r:'tivat',m:'sale',p:640000,b:3,s:180,sea:'900 м',img:'haze',at:[42.4045,18.6625],lx:16,ly:24,
  d:'Новый дом на склоне среди олив, с видом на Тиватский залив и горы. Сорок старых деревьев на участке дают масло на весь год.',
  a:[['Право собственности','лист непокретности, без обременений'],['Разрешение на строительство','2023, акт ввода есть'],['Напор воды','3,5 бар'],['Электричество','3 фазы, 17 кВт, солнечные панели 6 кВт'],['Интернет','оптика, 300 Мбит/с'],['До моря','900 м, 4 минуты на машине','w'],['Солнце на террасе летом','до 21:00'],['До аэропорта Тиват','12 минут']],
  no:'До пляжа пешком не дойти — нужна машина. Зато вид и тишина.'},
 {id:'mm',n:'Мирамаре',w:'Пржно, Будва',r:'budva',m:'sale',p:890000,b:3,s:240,sea:'120 м',img:'przno',at:[42.2655,18.8715],lx:16,ly:5,
  d:'Дом над бухтой Пржно, где рыбацкая деревня осталась почти нетронутой. Терраса на крыше смотрит прямо на лодки.',
  a:[['Право собственности','лист непокретности, без обременений'],['Разрешение на строительство','2016, акт ввода есть'],['Напор воды','3,0 бар'],['Электричество','3 фазы, 14 кВт'],['Интернет','оптика, 300 Мбит/с'],['До моря','120 м, 160 шагов вниз'],['Солнце на террасе летом','до 20:30'],['Доходность аренды','5,1 % в год за прошлый сезон']],
  no:'К дому ведёт узкая лестница: тяжёлые вещи носить руками, машина остаётся наверху.'},
 {id:'sf',n:'Сеферин',w:'Милочер, Свети-Стефан',r:'budva',m:'rent',p:980,b:4,s:260,sea:'30 м',img:'cove',at:[42.2595,18.8835],lx:16,ly:18,
  d:'Вилла в сосновом лесу над бухтой Милочер. К воде ведёт своя тропа, утром на пляже никого, кроме вас.',
  a:[['Договор аренды','с управляющей компанией, с регистрацией гостей'],['Напор воды','3,3 бар'],['Интернет','оптика, 500 Мбит/с'],['Бассейн','подогрев с мая по октябрь'],['До моря','30 м, своя тропа'],['Уборка','2 раза в неделю, включена'],['Шеф-повар','по запросу'],['Минимальный срок','5 ночей']],
  no:'В июле и августе нужно бронировать за 3–4 месяца — свободных недель почти нет.'},
 {id:'kr',n:'Край',w:'Бечичи, Будва',r:'budva',m:'sale',p:1650000,b:4,s:350,sea:'200 м',img:'edge',at:[42.2815,18.8635],lx:16,ly:-12,
  d:'Современная вилла на мысу с бассейном без бортика: кажется, что вода переходит прямо в море. Вид на острова Свети-Никола.',
  a:[['Право собственности','лист непокретности, без обременений'],['Разрешение на строительство','2021, акт ввода есть'],['Напор воды','3,4 бар, резерв 10 м³'],['Электричество','3 фазы, 30 кВт'],['Интернет','оптика, 1 Гбит/с'],['До моря','200 м по лестнице','w'],['Солнце на террасе летом','до 21:05'],['Доходность аренды','4,6 % в год']],
  no:'Соседний участок продан под застройку: через пару лет справа может появиться дом.'}];
V.forEach(v=>{const q=C.pts[v.id];v.x=q?q[0]:X(v.at[1]);v.y=q?q[1]:Y(v.at[0]);});
const RG={boka:'Бока-Которская',tivat:'Тиват и Луштица',budva:'Будва'};
const priceT=v=>v.m==='rent'?`${eur(v.p)} за ночь`:eur(v.p);

/* ---------- карта ---------- */
const svg=$('#chart');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
function cr(pts){let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
  d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0]} ${p2[1]}`;}return d}
const TN=[['Херцег-Нови','hn',12,-8],['Пераст','pe',-12,-10],['Рисан','ri',10,4],['Котор','ko',10,6],['Тиват','ti',12,-6],['Розе','ro',10,22],['Радовичи','ra',12,-9],['Будва','bu',-12,-6],['Свети-Стефан','ss',12,18],['Петровац','pv',10,4]];
svg.innerHTML=`<defs><clipPath id="sc"><path d="${C.land}" clip-rule="evenodd"/></clipPath>
  <mask id="rm" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><path id="rmP" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/></mask></defs>
  <rect width="${W}" height="${H}" style="fill:var(--c-land)"/>
  <path d="${C.land}" style="fill:var(--c-sea)" fill-rule="evenodd"/>
  <path d="${C.land}" fill="none" style="stroke:var(--c-shoal)" stroke-width="26" clip-path="url(#sc)"/>
  ${C.iso.map((d,i)=>`<path class="c-iso i${i+1}" d="${d}"/>`).join('')}
  <path class="c-coast" d="${C.land}"/>
  <g>${C.snd.map(([x,y,v])=>`<text class="c-snd" x="${x}" y="${y}">${v}</text>`).join('')}</g>
  <text class="c-wn" x="${X(18.56)}" y="${Y(42.25)}" transform="rotate(-27 ${X(18.56)} ${Y(42.25)})" style="--fs:30px">Адриатическое море</text>
  <text class="c-wn" x="${X(18.615)}" y="${Y(42.452)}" style="--fs:15px">Тиватский залив</text>
  <text class="c-wn" x="${X(18.735)}" y="${Y(42.497)}" style="--fs:13px" transform="rotate(-60 ${X(18.735)} ${Y(42.497)})">Которский залив</text>
  <text class="c-wn" x="${X(18.47)}" y="${Y(42.425)}" style="--fs:13px">Херцегновский залив</text>
  <g>${TN.map(([n,k,dx,dy])=>`<g class="sc" data-x="${C.pts[k][0]}" data-y="${C.pts[k][1]}"><circle r="3.5" class="c-tn-d"/><text class="c-tn" x="${dx}" y="${dy}" text-anchor="${dx<0?'end':'start'}" style="font-size:14px">${n}</text></g>`).join('')}</g>
  <g class="sc" data-x="${C.pts.ap[0]}" data-y="${C.pts.ap[1]}"><path class="c-ap" d="M-9 0h18M0-9v18M-5-4l5-5 5 5"/><text class="c-tn" x="12" y="16" style="font-size:12px">Аэропорт Тиват</text></g>
  <g class="c-rose" transform="translate(${X(18.5)} ${Y(42.27)})"><circle r="46"/><circle r="38" stroke-dasharray="2 4"/><line x1="0" y1="-58" x2="0" y2="58"/><line x1="-58" y1="0" x2="58" y2="0"/><path d="M0-56 7 0 0 56-7 0Z" style="fill:var(--c-mark)" stroke="none"/><text x="0" y="-64" text-anchor="middle">N</text></g>
  <path id="route" class="c-route" d="${cr(C.route)}" mask="url(#rm)"/>
  <g id="boat" class="c-boat"><path d="M-9 6 0-11 9 6Z"/></g>
  <g id="vms">${V.map(v=>`<g class="c-vm" data-id="${v.id}" transform="translate(${v.x.toFixed(1)} ${v.y.toFixed(1)})"><circle r="9"/><circle class="dot" r="3.4"/><text x="${v.lx}" y="${v.ly}" text-anchor="${v.anc||'start'}" style="font-size:15px">${v.n.replace('Дом капитана ','')}</text></g>`).join('')}</g>`;
$('#rmP').setAttribute('d',cr(C.route));
const VM=$$('.c-vm').map(g=>[g,V.find(v=>v.id===g.dataset.id)]),SC=$$('g.sc',svg).map(g=>[g,g.dataset.x,g.dataset.y]);
const route=$('#route'),RL=route.getTotalLength(),rmP=$('#rmP'),boat=$('#boat');
rmP.style.strokeDasharray=RL;rmP.style.strokeDashoffset=RL;
// доли пути у точек маршрута (по ломаной)
const seg=[0];for(let i=1;i<C.route.length;i++)seg.push(seg[i-1]+Math.hypot(C.route[i][0]-C.route[i-1][0],C.route[i][1]-C.route[i-1][1]));
const RF=i=>seg[i]/seg[seg.length-1];
$('#vms').addEventListener('click',e=>{const g=e.target.closest('.c-vm');if(g)openV(g.dataset.id);});

/* ---------- стоянки ---------- */
const STOP=[
 {box:[18.44,42.18,18.98,42.54],f:[0,0]},
 {box:[18.665,42.405,18.80,42.525],f:[0,RF(1)],k:'Стоянка 1 из 3',h:'Бока-Которская',pl:'Пераст, Рисан, Доброта',t:'Каменные дома XVIII века и горы, которые уходят прямо в залив. Здесь глубина у берега — тридцать метров, а в Перасте всего триста жителей. Для тех, кто ищет тишину.',v:['zm','ds']},
 {box:[18.53,42.385,18.735,42.462],f:[RF(3),RF(5)],k:'Стоянка 2 из 3',h:'Тиват и Луштица',pl:'Порто-Монтенегро, Розе, Радовичи',t:'Яхтенная марина, аэропорт в пяти минутах, международная школа. Самый удобный берег для жизни круглый год — и самый тихий на Луштице.',v:['lv','kg','ol']},
 {box:[18.81,42.245,18.905,42.295],f:[RF(11),RF(13)],k:'Стоянка 3 из 3',h:'Будва',pl:'Бечичи, Пржно, Милочер',t:'Пляжи и рестораны. Самый высокий спрос на аренду летом — и самая понятная доходность: 4–5 % в год.',v:['kr','mm','sf']},
 {box:[18.50,42.23,18.935,42.53],f:[1,1],k:'Весь маршрут',h:'Сто километров, три берега',pl:'От Пераста до Свети-Стефана',t:'Все дома на этой карте мы видели своими глазами: открывали краны, мерили шаги до воды, сидели на террасах вечером. Остальные шестнадцать покажем по запросу.',fin:1}];
// [p начала, p конца, из стоянки, в стоянку]; между ними — удержание
const TL=[[0,.06,0,0],[.06,.16,0,1],[.16,.32,1,1],[.32,.42,1,2],[.42,.58,2,2],[.58,.68,2,3],[.68,.84,3,3],[.84,.92,3,4],[.92,1,4,4]];
const map=$('#map'),cart=$('#cart'),note=$('#note'),legR=$('#legR');
legR.innerHTML=['Пераст','Тиват','Розе','Будва','Свети-Стефан'].map((n,i)=>`${i?'<i></i>':''}<span>${n}</span>`).join('');
const LEGF=[0,RF(3),RF(5),RF(11),RF(13)];
let vw=0,vh=0,views=[];
function fit(bx,full){
  const mob=vw<=860,x0=X(bx[0]),x1=X(bx[2]),y0=Y(bx[3]),y1=Y(bx[1]);
  const A=full?[0,0,vw,vh]:mob?[14,70,vw-14,vh*.5]:[40,80,vw-Math.min(420,vw*.36)-80,vh-70];
  const cover=Math.max(vw/W,vh/H);
  let s=Math.min((A[2]-A[0])/(x1-x0),(A[3]-A[1])/(y1-y0));if(full)s=cover;s=Math.max(s,cover);
  return {cx:(x0+x1)/2,cy:(y0+y1)/2,ax:(A[0]+A[2])/2,ay:(A[1]+A[3])/2,s};
}
function layout(){vw=innerWidth;vh=innerHeight;views=STOP.map((s,i)=>fit(s.box,i===0));}
function apply(v){
  const cover=Math.max(vw/W,vh/H),s=Math.max(v.s,cover);
  let tx=v.ax-s*v.cx,ty=v.ay-s*v.cy;tx=clamp(tx,vw-s*W,0);ty=clamp(ty,vh-s*H,0);
  svg.setAttribute('viewBox',`${(-tx/s).toFixed(2)} ${(-ty/s).toFixed(2)} ${(vw/s).toFixed(2)} ${(vh/s).toFixed(2)}`);
  const k=1/s;svg.style.setProperty('--k',k.toFixed(3));svg.style.setProperty('--k2',Math.pow(k,.75).toFixed(3));
  const ks=Math.min(1.3,k).toFixed(3);VM.forEach(([g,v])=>g.setAttribute('transform',`translate(${v.x.toFixed(1)} ${v.y.toFixed(1)}) scale(${ks})`));
  SC.forEach(([g,x,y])=>g.setAttribute('transform',`translate(${x} ${y}) scale(${ks})`));
  // масштабная линейка
  const kmpx=s*W/(B.lon1-B.lon0)/(111.32*Math.cos(42.36*Math.PI/180));let km=[1,2,5,10,20].find(q=>q*kmpx>=60)||20;
  $('.scale i').style.setProperty('--sw',(km*kmpx).toFixed(0)+'px');$('.scale span').textContent=`${km} км`;
}
let curStop=-1,lastP=-1;
function noteHTML(st){
  if(st.fin)return `<p class="k">${st.k}</p><h2>${st.h}</h2><p class="pl">${st.pl}</p><p class="t">${st.t}</p><a class="btn" href="#villas">Все виллы</a>`;
  return `<p class="k">${st.k}</p><h2>${st.h}</h2><p class="pl">${st.pl}</p><p class="t">${st.t}</p><ul>${st.v.map(id=>{const v=V.find(q=>q.id===id);return `<li><button type="button" data-v="${v.id}"><img src="img/${v.img}.webp" alt="" width="64" height="48" loading="lazy"><span><b>${esc(v.n)}</b><small>${v.m==='rent'?'Аренда':'Продажа'}, ${v.b} спальни, ${v.s} м²</small></span><em>${priceT(v)}</em></button></li>`}).join('')}</ul>`;
}
note.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)openV(b.dataset.v);});
function chUpdate(){
  const sec=$('#top'),r=sec.getBoundingClientRect(),tot=sec.offsetHeight-vh,p=clamp(-r.top/tot,0,1);
  if(Math.abs(p-lastP)<.0005&&curStop!==-1)return;lastP=p;
  const seg=TL.find(t=>p>=t[0]&&p<=t[1])||TL[TL.length-1],t=(p-seg[0])/(seg[1]-seg[0]||1),A=views[seg[2]],Bv=views[seg[3]];
  let v,f;
  if(seg[2]===seg[3]){v=A;const st=STOP[seg[2]];f=lerp(st.f[0],st.f[1],t);}
  else{const e=ease(t);v={cx:lerp(A.cx,Bv.cx,e),cy:lerp(A.cy,Bv.cy,e),ax:lerp(A.ax,Bv.ax,e),ay:lerp(A.ay,Bv.ay,e),s:Math.exp(lerp(Math.log(A.s),Math.log(Bv.s),e))};f=lerp(STOP[seg[2]].f[1],STOP[seg[3]].f[0],e);}
  apply(v);
  rmP.style.strokeDashoffset=(RL*(1-f)).toFixed(1);
  const L=Math.max(.5,RL*f),pt=route.getPointAtLength(L),pt2=route.getPointAtLength(Math.min(RL,L+4)),ang=Math.atan2(pt2.y-pt.y,pt2.x-pt.x)*180/Math.PI+90;
  boat.setAttribute('transform',`translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${(1/Math.max(v.s,.3)).toFixed(3)})`);
  boat.style.opacity=p<.06?0:1;
  cart.classList.toggle('off',p>.05);cart.inert=p>.05;
  const hold=seg[2]===seg[3]&&seg[2]>0?seg[2]:-1;
  if(hold!==curStop){curStop=hold;if(hold>0){note.innerHTML=noteHTML(STOP[hold]);note.classList.add('on');note.inert=false;}else{note.classList.remove('on');note.inert=true;}
    $$('.c-vm').forEach(g=>g.classList.toggle('on',hold>0&&(STOP[hold].v||[]).includes(g.dataset.id)));}
  let li=0;LEGF.forEach((q,i)=>{if(f>=q-.001)li=i;});$$('span',legR).forEach((s,i)=>s.classList.toggle('on',p>=.06&&i===li));
}
note.inert=true;

/* ---------- каталог ---------- */
let fm='all',fr='all';
$('#rg').innerHTML=[['all','Все берега'],...Object.entries(RG)].map(([k,n])=>`<button type="button" data-r="${k}" aria-pressed="${k===fr}">${n}</button>`).join('');
const vcard=v=>`<button type="button" class="vc" data-v="${v.id}"><div class="im"><img src="img/${v.img}.webp" alt="" loading="lazy" decoding="async"><span class="tag">${v.m==='rent'?'Аренда':'Продажа'}</span></div><h3>${esc(v.n)}</h3><span class="w">${esc(v.w)}</span><span class="f"><span>${v.b} спальни</span><span>${v.s} м²</span><span>до моря ${v.sea}</span></span><span class="p">${priceT(v)}</span><span class="chk">Акт осмотра — ${v.a.length} пунктов</span></button>`;
function drawV(){const L=V.filter(v=>(fm==='all'||v.m===fm)&&(fr==='all'||v.r===fr));$('#vgrid').innerHTML=L.length?L.map(vcard).join(''):'<p class="empty">Здесь сейчас ничего нет в открытом доступе. Напишите нам — покажем дома, которых нет на сайте.</p>';}
$('.seg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fm=b.dataset.m;$$('.seg button').forEach(x=>x.setAttribute('aria-checked',String(x===b)));drawV();});
$('#rg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fr=b.dataset.r;$$('#rg button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));drawV();});
$('#vgrid').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)openV(b.dataset.v);});
drawV();

/* ---------- карточка виллы ---------- */
const md=$('#md'),mdIn=$('#mdIn');
function openV(id){
  const v=V.find(q=>q.id===id);if(!v)return;
  mdIn.innerHTML=`<div class="md-im"><img src="img/${v.img}.webp" alt="${esc(v.n)}"></div><div class="md-b"><button type="button" class="md-x" aria-label="Закрыть">×</button>
   <p class="w">${esc(v.w)}</p><h2 id="mdH">${esc(v.n)}</h2><p class="p">${priceT(v)}</p><p class="d">${esc(v.d)}</p>
   <table class="act"><caption>Акт осмотра: что мы проверили сами</caption><tbody>${v.a.map(([k,t,w])=>`<tr><th scope="row">${k}</th><td${w?' class="w"':''}>${t}</td></tr>`).join('')}</tbody></table>
   <p class="no"><b>Что нам не понравилось.</b> ${esc(v.no)}</p>
   <button type="button" class="btn" data-book="${v.id}">${v.m==='rent'?'Спросить свободные даты':'Записаться на просмотр'}</button></div>`;
  md.showModal();$('.md-x',md).focus();
}
md.addEventListener('click',e=>{if(e.target===md||e.target.closest('.md-x'))md.close();const b=e.target.closest('[data-book]');
  if(b){const v=V.find(q=>q.id===b.dataset.book);md.close();$('#fv').value=v.n;$('#fb').value=v.m==='rent'?'Аренда на сезон':v.p<700000?'до 700 000 €':v.p<=1500000?'700 000 – 1 500 000 €':'больше 1 500 000 €';
    $('#form').scrollIntoView({behavior:RM?'auto':'smooth'});setTimeout(()=>$('#fn').focus({preventScroll:true}),RM?0:700);}});

/* ---------- форма ---------- */
const fmEl=$('#fm'),ok=$('#ok');
fmEl.addEventListener('submit',e=>{
  e.preventDefault();const n=fmEl.elements.n,c=fmEl.elements.c,er=$('#fe');
  n.classList.toggle('bad',!n.value.trim());c.classList.toggle('bad',c.value.trim().length<5);
  if(!n.value.trim()){er.textContent='Напишите, как к вам обращаться.';n.focus();return;}
  if(c.value.trim().length<5){er.textContent='Оставьте телефон, WhatsApp или Telegram — иначе не сможем ответить.';c.focus();return;}
  er.textContent='';const name=n.value.trim().split(/\s+/)[0],f=fmEl.elements.f.value,vv=fmEl.elements.v.value.trim();
  $('#okH').textContent=`Спасибо, ${name}!`;
  $('#okT').textContent=`Ответим в течение дня. ${f==='лично'?'Если удобно — встретим в аэропорту Тивата и покажем дома за один день.':'Пришлём видео-прогулки по трём домам: с открытыми кранами, террасой вечером и дорогой до воды.'}${vv?` Начнём с «${vv.replace(/[«»"]/g,'')}».`:''}`;
  fmEl.hidden=true;ok.hidden=false;ok.focus();
});
$('#okR').addEventListener('click',()=>{fmEl.reset();ok.hidden=true;fmEl.hidden=false;$('#fn').focus();});

/* ---------- скролл ---------- */
const hd=$('#hd');let tk=false;
function onScroll(){hd.classList.toggle('sc',scrollY>8);chUpdate();}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{tk=false;onScroll();});}},{passive:true});
addEventListener('resize',()=>{layout();lastP=-1;curStop=-2;onScroll();});
layout();onScroll();
})();
