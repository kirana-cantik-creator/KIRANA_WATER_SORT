const play0=play;play=()=>{LOCK=G.lock||null;play0()};
const kind=l=>l%25===0?'bos':l>=20&&l%10===0?'gembok':l>=15&&l%10===5?'misteri':'';
const LABEL={bos:'Bos: langkah terbatas, bonus 100 koin',gembok:'Gembok: selesaikan 1 warna untuk membuka',misteri:'Misteri: warna bawah tersembunyi'};
const start0=start;start=(mode,lv)=>{LOCK=null;start0(mode,lv);const k=mode==='adv'?kind(lv):'';if(!k)return;G.kind=k;
if(k==='bos')G.limit=G.par+8;
if(k==='misteri')G.hide=G.tubes.map(t=>Math.max(0,t.length-run(t)));
if(k==='gembok'){const n=G.tubes.length-2;for(let extra=0;;extra++){for(let i=0;i<n;i++){LOCK={i,need:1};const s=solve(G.tubes,8000);if(s){G.lock=LOCK;G.par=s.length;break}}
if(G.lock)break;LOCK=null;const p=generate(n,lv*101+(extra+1)*9973);G.tubes=p.tubes;G.init=JSON.stringify(p.tubes)}}
play();toast(LABEL[k])};
const hud0=hud;hud=()=>{hud0();if(G.kind)$('lv').textContent+=' ('+G.kind+')'};
const reset0=reset;reset=()=>{if(!G||anim)return;reset0();if(G.hide){G.hide=G.tubes.map(t=>Math.max(0,t.length-run(t)))}};$('reset').onclick=()=>reset();
const use1=use;use=k=>{const b=D.items[k];use1(k);if(k==='shuffle'&&G?.hide&&D.items[k]<b)G.hide=G.tubes.map(t=>Math.max(0,t.length-run(t)))};
const finish1=finish;finish=()=>{if(G.kind==='bos'&&!D.stars[G.lv]){D.coins+=100}LOCK=null;finish1()};
(function mark(t){requestAnimationFrame(mark);if(!G)return;if(G.hide)G.hide=G.hide.map((h,i)=>Math.max(0,Math.min(h,G.tubes[i].length-run(G.tubes[i]))));
if(G.lock&&rects[G.lock.i]&&shut(G.tubes,G.lock.i)){const r=rects[G.lock.i];x.font='24px sans-serif';x.textAlign='center';x.fillText('🔒',r.x+r.w/2,r.y+r.h/2)}})();
