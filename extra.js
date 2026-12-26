Object.assign(THEMES,{Rainbow:[200,'#ffd6d6','#cfe6ff'],Sakura:[250,'#fff0f5','#ffb7cf'],Dessert:[300,'#fff1c9','#f7b7a3'],Fantasy:[350,'#e6ccff','#ffc6ec'],Winter:[400,'#f4fcff','#b9d8f2'],Neon:[500,'#39f3d0','#b44cff']});
Object.assign(MODES,{classic:'Klasik',endless:'Tanpa Akhir'});
PRICE.remove=80;NAMES.remove='Hapus warna';D.items.remove??=1;
D.st??={wins:0,moves:0,items:0,liquid:0};D.ach??=[];D.classic??=1;D.endless??=1;D.music??=true;D.miss??={};
const rm=document.createElement('button');rm.id='remove';document.querySelector('.tools').append(rm);
document.querySelector('.tools').style.gridTemplateColumns='repeat(5,1fr)';
const METRIC={'Kemenangan':[()=>D.st.wins,[1,10,50,100,500]],'Langkah':[()=>D.st.moves,[50,500,2000,5000,10000]],'Bintang':[()=>Object.values(D.stars).reduce((a,b)=>a+b,0),[3,30,150,600,1500]],'Level terbuka':[()=>D.level,[5,25,100,250,500]],'Item dipakai':[()=>D.st.items,[1,10,25,50,100]],'Cairan tersortir':[()=>D.st.liquid,[20,200,1000,3000,8000]]};
function check(){for(const[n,[get,list]]of Object.entries(METRIC))list.forEach((v,i)=>{const id=n+v;if(get()>=v&&!D.ach.includes(id)){D.ach.push(id);D.coins+=(i+1)*20;toast(`Pencapaian: ${n} ${v}, +${(i+1)*20} koin`)}});store()}
function page(t){show('list');$('title').textContent=t;$('items').innerHTML='';$('items').className=''}
function achievements(){check();page(`Pencapaian ${D.ach.length}/30`);
for(const[n,[get,list]]of Object.entries(METRIC))for(const v of list)btn('items',`${D.ach.includes(n+v)?'✅':'🔒'} ${n}: ${Math.min(get(),v)}/${v}`,()=>{});
btn('items',`Rekor Klasik: ${D.classic-1} puzzle. Rekor waktu: ${D.st.fast??'-'} dtk`,()=>{})}
const MISS=[['d1','Harian: menang 3 kali','wins',3,50],['d2','Harian: 60 langkah','moves',60,30],['d3','Harian: pakai 2 item','items',2,30],['w1','Mingguan: menang 20 kali','wins',20,200],['w2','Mingguan: sortir 400 cairan','liquid',400,200]];
function period(){for(const[k,p]of[['d',today()],['w',Math.floor((today()+3)/7)]])if(!D.miss[k]||p>D.miss[k].p)D.miss[k]={p,base:{...D.st},got:[]};store()}
function missions(){period();page('Misi');for(const[id,n,key,goal,c]of MISS){const m=D.miss[id[0]],v=Math.min(goal,D.st[key]-m.base[key]),got=m.got.includes(id);
btn('items',`${n} (${v}/${goal}) ${got?'sudah diklaim':'+'+c+' koin'}`,()=>{if(got||v<goal)return toast(got?'Sudah diklaim':'Misi belum selesai');m.got.push(id);D.coins+=c;store();missions()})}}
const home0=home;home=()=>{period();home0();
btn('menu','Klasik',()=>start('classic',D.classic*12));btn('menu','Tanpa Akhir',()=>start('endless',D.endless*12));
btn('menu','Misi',missions);btn('menu','Pencapaian',achievements)};
const finish0=finish;finish=()=>{const g=G;period();D.st.wins++;D.st.moves+=g.moves;D.st.liquid+=g.tubes.flat().length;
if(g.mode==='time'){const used=40+(JSON.parse(g.init).length-2)*20-g.time;D.st.fast=Math.min(used,D.st.fast??used)}
if(g.mode==='classic'||g.mode==='endless'){D[g.mode]++;g.lv=D[g.mode]*12}
finish0();check()};
const use0=use;use=k=>{period();const before=D.items[k];
if(k!=='remove')use0(k);else{if(!G||anim)return;if(!before)return toast('Stok habis, beli di toko');if(sel<0||!G.tubes[sel].length)return toast('Pilih dulu tabung berisi warna yang mau dihapus');
const c=top(G.tubes[sel]),next=G.tubes.map(t=>t.filter(v=>v!==c));if(!solve(next,200000))return toast('Warna ini tidak bisa dihapus sekarang');
G.tubes=next;G.hist=[];sel=-1;D.items.remove--;keep();hud();if(won(next))return (D.st.items++,finish())}
if(D.items[k]<before){D.st.items++;check()}};
rm.onclick=()=>use('remove');
const shop0=shop;shop=()=>{shop0();btn('items',`Musik: ${D.music?'nyala':'mati'}`,()=>{D.music=!D.music;store();shop()})};
const TUNE=[523,659,784,659,587,740,880,740,494,587,784,587,523,659,1047,784];let step=0;
addEventListener('pointerdown',()=>{ac=ac||new AudioContext;ac.resume()});
setInterval(()=>{if(!D.music||!ac||document.hidden)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.value=TUNE[step++%16]/2;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.36)},380);
$('back').onclick=$('back2').onclick=()=>home();home();
