const $=id=>document.getElementById(id);
const PAL=['#ff4f9a','#2fb8ff','#ffc928','#66d12e','#a54de8','#ff7a2f','#19c9b0','#e8384f','#3f5bd9','#a9744f','#2e2e48','#f4a6e8'];
const THEMES={'Pink Candy':[0,'#ffd1e8','#d9c2ff'],'Ocean':[150,'#bff1ff','#8fb8ff'],'Forest':[250,'#e4f9c8','#9fdcb4'],'Galaxy':[400,'#6b4aa8','#24184f']};
const MODES={adv:'Petualangan',time:'Lawan Waktu',relax:'Santai',chal:'Tantangan',daily:'Harian'};
const PRICE={undo:10,hint:25,tube:60,shuffle:40};
const NAMES={undo:'Undo',hint:'Petunjuk',tube:'Tabung',shuffle:'Acak'};
let D={coins:200,level:1,stars:{},themes:['Pink Candy'],theme:'Pink Candy',sound:true,vib:true,items:{undo:5,hint:3,tube:1,shuffle:2},day:0,streak:0,daily:0,best:0,save:null};
try{Object.assign(D,JSON.parse(localStorage.kws||'{}'))}catch(e){}
const store=()=>{try{localStorage.kws=JSON.stringify(D)}catch(e){}};
let G=null,sel=-1,anim=null,rects=[],ac;
const today=()=>{const d=new Date;return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
function beep(f,d=.1,w=0){if(!D.sound)return;ac=ac||new AudioContext;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+w;o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
const buzz=n=>D.vib&&navigator.vibrate&&navigator.vibrate(n);
function theme(){const[,a,b]=THEMES[D.theme];document.body.style.background=`linear-gradient(${a},${b})`}
function show(id){for(const s of document.querySelectorAll('section'))s.hidden=s.id!==id;$('coins').textContent=D.coins}
function toast(m){$('toast').textContent=m;$('toast').hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').hidden=true,2200)}
function btn(box,text,fn,cls=''){const b=document.createElement('button');b.textContent=text;b.className=cls;b.onclick=()=>{beep(520,.05);fn()};$(box).append(b);return b}
function home(){G=null;show('home');$('menu').innerHTML='';
if(D.save)btn('menu','Lanjutkan permainan',resume,'big');
btn('menu','Main level '+Math.min(D.level,1200),()=>start('adv',Math.min(D.level,1200)),'big');
btn('menu','Peta level',()=>map(Math.floor((Math.min(D.level,1200)-1)/20)));
btn('menu','Lawan Waktu',()=>start('time',D.level));btn('menu','Santai',()=>start('relax',D.level));
btn('menu','Tantangan',()=>start('chal',D.level));
btn('menu','Puzzle harian',()=>start('daily',today()));
btn('menu','Hadiah harian',reward);btn('menu','Toko & pengaturan',shop);
$('info').textContent=`Level ${Math.min(D.level,1200)}/1200, ${Object.values(D.stars).reduce((a,b)=>a+b,0)} bintang`}
function map(p){show('list');$('title').textContent='Peta level';const L=$('items');L.innerHTML='';L.className='map';
for(let l=p*20+1;l<=p*20+20;l++){const b=btn('items',l+'\n'+'★'.repeat(D.stars[l]||0),()=>start('adv',l));b.disabled=l>D.level}
if(p>0)btn('items','Sebelum',()=>map(p-1));if(p<59)btn('items','Berikut',()=>map(p+1))}
function shop(){show('list');$('title').textContent='Toko & pengaturan';$('items').innerHTML='';$('items').className='';
for(const k in PRICE)btn('items',`${NAMES[k]} (punya ${D.items[k]}), beli ${PRICE[k]} koin`,()=>{if(D.coins<PRICE[k])return toast('Koin belum cukup');D.coins-=PRICE[k];D.items[k]++;store();shop()});
for(const n in THEMES){const own=D.themes.includes(n);btn('items',`Tema ${n}: ${D.theme===n?'dipakai':own?'pakai':THEMES[n][0]+' koin'}`,()=>{if(!own){if(D.coins<THEMES[n][0])return toast('Koin belum cukup');D.coins-=THEMES[n][0];D.themes.push(n)}D.theme=n;store();theme();shop()})}
for(const[k,n]of[['sound','Suara'],['vib','Getaran']])btn('items',`${n}: ${D[k]?'nyala':'mati'}`,()=>{D[k]=!D[k];store();shop()});
btn('items','Hapus semua data',()=>ask('Hapus semua data?','Hapus',()=>{localStorage.removeItem('kws');location.reload()}))}
function reward(){const t=today();if(t<=D.day)return toast('Hadiah hari ini sudah diambil');D.streak=t===D.day+1?D.streak%7+1:1;D.day=t;const c=D.streak*20;D.coins+=c;if(D.streak===7)D.items.tube++;store();beep(880,.2);toast(`Hari ke-${D.streak}: +${c} koin`);home()}
function ask(text,label,fn){$('mt').textContent=text;$('mb').innerHTML='';$('modal').hidden=false;btn('mb',label,()=>{$('modal').hidden=true;fn()},'big');btn('mb','Menu',()=>{$('modal').hidden=true;home()})}
function start(mode,lv){const n=mode==='daily'?7:colorsFor(Math.min(lv,1200));const p=generate(n,mode==='daily'?lv*7919:mode==='adv'?lv*101:Date.now()|0);
G={mode,lv,tubes:p.tubes,init:JSON.stringify(p.tubes),par:p.par,moves:0,hist:[],time:mode==='time'?40+n*20:0,limit:mode==='chal'?p.par+4:0};play()}
function resume(){G=D.save;play()}
function play(){sel=-1;anim=null;$('modal').hidden=true;show('play');keep();hud()}
function keep(){D.save=G;store()}
function hud(){$('lv').textContent=MODES[G.mode]+(G.mode==='adv'?' '+G.lv:'');
$('stat').textContent=`Langkah ${G.moves}${G.limit?'/'+G.limit:''}${G.mode==='time'?', waktu '+G.time+' dtk':''}, selesai ${G.tubes.filter(t=>t.length===4&&run(t)===4).length}`;
$('coins').textContent=D.coins;for(const k in PRICE)$(k).textContent=`${NAMES[k]} ${D.items[k]}`}
function use(k){if(!G||anim)return;if(!D.items[k])return toast('Stok habis, beli di toko');
if(k==='undo'){const h=G.hist.pop();if(!h)return toast('Belum ada langkah');G.tubes=h;G.moves--}
if(k==='hint'){const s=solve(G.tubes,200000);if(!s||!s.length)return toast('Tidak ada solusi dari posisi ini. Coba Undo atau Ulang');sel=s[0][0];toast(`Tuang tabung ${s[0][0]+1} ke tabung ${s[0][1]+1}`)}
if(k==='tube'){if(G.extra)return toast('Satu tabung tambahan per level');G.extra=true;G.tubes.push([]);G.hist.forEach(h=>h.push([]))}
if(k==='shuffle'){const cells=G.tubes.flat(),n=G.tubes.length,r=rng(Date.now()|0);let t,ok=false;for(let i=0;i<50&&!ok;i++){t=deal(cells.slice(),n,r);ok=!won(t)&&solve(t)}if(!ok)return toast('Gagal mengacak');G.tubes=t;G.hist=[];sel=-1}
D.items[k]--;beep(700);keep();hud()}
function reset(){if(!G||anim)return;G.tubes=JSON.parse(G.init);G.moves=0;G.hist=[];G.extra=false;sel=-1;if(G.mode==='time')G.time=40+(G.tubes.length-2)*20;keep();hud()}
function finish(){const g=G;D.save=null;let s=g.moves<=g.par?3:g.moves<=g.par*1.4?2:1,c=0;
if(g.mode==='adv'){c=Math.max(0,s-(D.stars[g.lv]||0))*10;D.stars[g.lv]=Math.max(s,D.stars[g.lv]||0);D.level=Math.max(D.level,g.lv+1)}
else if(g.mode==='daily'){if(D.daily<g.lv){c=100;D.daily=g.lv}}else if(g.mode!=='relax')c=15;
D.coins+=c;store();[523,659,784,1047].forEach((f,i)=>beep(f,.2,i*.12));buzz([60,40,60]);G=null;
ask(`Kamu menang! ${'★'.repeat(s)} +${c} koin`,g.mode==='adv'&&g.lv<1200?'Level berikutnya':'Main lagi',()=>g.mode==='adv'?start('adv',Math.min(g.lv+1,1200)):start(g.mode,g.lv))}
function lose(m){const g=G;G=null;D.save=null;store();beep(160,.4);ask(m,'Coba lagi',()=>{G=g;reset()||play()})}
const cv=$('cv'),x=cv.getContext('2d');
cv.onpointerdown=e=>{if(!G||anim)return;const b=cv.getBoundingClientRect(),px=e.clientX-b.left,py=e.clientY-b.top;
const i=rects.findIndex(r=>px>=r.x-5&&px<=r.x+r.w+5&&py>=r.y-30&&py<=r.y+r.h);if(i<0)return;
if(sel<0||sel===i){sel=sel===i||!G.tubes[i].length?-1:i;beep(440,.06);return}
if(!can(G.tubes,sel,i)){sel=G.tubes[i].length?i:-1;beep(200);buzz(40);return}
const before=G.tubes.map(t=>t.slice()),c=top(G.tubes[sel]);G.hist.push(before);const n=pour(G.tubes,sel,i);G.moves++;
anim={a:sel,b:i,n,c,before,t:performance.now()};sel=-1;for(let k=0;k<6;k++)beep(300+k*60,.09,.1+k*.06);keep();hud()};
function tube(r,cells,dx,dy,rot,t,amount,hid=0){x.save();x.translate(r.x+r.w/2+dx,r.y+dy);x.rotate(rot);x.translate(-r.w/2,0);
const shape=()=>{x.beginPath();x.roundRect(0,0,r.w,r.h,[4,4,r.w/2,r.w/2])};shape();x.fillStyle='#ffffff55';x.fill();x.save();x.clip();
const u=(r.h-14)/4;let y=r.h;cells.forEach((c,i)=>{let h=u*(amount&&i>=amount.from?amount.f:1);if(!i)h+=0;y-=h;x.fillStyle=i<hid?"#9a8fa6":PAL[c];x.beginPath();x.moveTo(0,y);
for(let q=0;q<=r.w;q+=4)x.lineTo(q,y+(i===cells.length-1?Math.sin(q/7+t/220)*2:0));x.lineTo(r.w,y+h+3);x.lineTo(0,y+h+3);x.fill()});
x.restore();shape();x.strokeStyle='#fff';x.lineWidth=3;x.stroke();x.fillStyle='#ffffff88';x.fillRect(5,9,4,r.h-32);x.restore()}
function draw(t){requestAnimationFrame(draw);if(!G)return;const W=cv.clientWidth,H=cv.clientHeight,d=devicePixelRatio||1;
if(cv.width!==W*d|0||cv.height!==H*d|0){cv.width=W*d;cv.height=H*d}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
const n=G.tubes.length,per=n>5?Math.ceil(n/2):n,rows=Math.ceil(n/per),w=Math.min(48,W/per-12),h=Math.min(180,H/rows-50);
rects=G.tubes.map((_,i)=>{const row=i/per|0,inrow=Math.min(per,n-row*per),gap=W/inrow;return{x:gap*(i%per)+(gap-w)/2,y:row*(h+50)+40,w,h}});
const p=anim?Math.min(1,(t-anim.t)/700):1,f=Math.max(0,Math.min(1,(p-.25)/.5));
rects.forEach((r,i)=>{if(anim&&i===anim.a)return;let cells=G.tubes[i],am;if(anim&&i===anim.b)am={from:cells.length-anim.n,f};tube(r,cells,0,i===sel?-18:0,0,t,am,G.hide?.[i])});
if(anim){const a=rects[anim.a],b=rects[anim.b],dir=a.x<b.x?1:-1,m=p<.25?p*4:p>.75?(1-p)*4:1;
const mx=b.x+b.w/2-dir*w*.6,dx=(mx-(a.x+a.w/2))*m,dy=(b.y-34-a.y)*m,src=anim.before[anim.a];
tube(a,src,dx,dy,dir*1.2*m,t,{from:src.length-anim.n,f:1-f},G.hide?.[anim.a]);
if(f>0&&f<1){x.strokeStyle=PAL[anim.c];x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(mx+dx*0,b.y-30);x.quadraticCurveTo(b.x+b.w/2,b.y-28,b.x+b.w/2,b.y+b.h-6-(G.tubes[anim.b].length-anim.n+anim.n*f)*(h-14)/4);x.stroke()}
if(p===1){anim=null;hud();if(won(G.tubes))finish();else if(G.limit&&G.moves>=G.limit)lose('Batas langkah habis')
else if(!G.tubes.some((_,i)=>G.tubes.some((_,j)=>can(G.tubes,i,j))))toast('Tidak ada langkah. Pakai Undo, Tabung, atau Ulang')}}}
setInterval(()=>{if(G&&G.mode==='time'&&!document.hidden&&$('modal').hidden){G.time--;hud();keep();if(G.time<=0)lose('Waktu habis')}},1000);
for(const k in PRICE)$(k).onclick=()=>use(k);$('reset').onclick=reset;$('back').onclick=$('back2').onclick=home;
theme();home();requestAnimationFrame(draw);
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('service-worker.js');
