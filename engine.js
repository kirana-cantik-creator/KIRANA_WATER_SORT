const CAP=4;
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}}
const top=t=>t[t.length-1];
function run(t){let n=0;while(n<t.length&&t[t.length-1-n]===top(t))n++;return n}
let LOCK=null;const shut=(s,i)=>LOCK&&LOCK.i===i&&s.filter(t=>t.length===CAP&&run(t)===CAP).length<LOCK.need;
const can=(s,a,b)=>a!==b&&!shut(s,a)&&!shut(s,b)&&s[a].length>0&&s[b].length<CAP&&(!s[b].length||top(s[b])===top(s[a]));
function pour(s,a,b){let n=Math.min(run(s[a]),CAP-s[b].length);for(let i=0;i<n;i++)s[b].push(s[a].pop());return n}
const won=s=>s.every(t=>!t.length||(t.length===CAP&&run(t)===CAP));
function solve(start,limit=40000){const seen=new Set,path=[];let n=0;
function go(s){if(won(s))return true;const k=s.map(t=>t.join('.')).sort().join('|');if(seen.has(k)||++n>limit)return false;seen.add(k);
const m=[];for(let a=0;a<s.length;a++){if(!s[a].length||(s[a].length===CAP&&run(s[a])===CAP))continue;let e=false;
for(let b=0;b<s.length;b++){if(!can(s,a,b))continue;if(!s[b].length){if(e||run(s[a])===s[a].length)continue;e=true}
m.push([a,b,s[b].length?run(s[b])+1:0])}}
m.sort((x,y)=>y[2]-x[2]);
for(const[a,b]of m){const c=s.map(t=>t.slice());pour(c,a,b);path.push([a,b]);if(go(c))return true;path.pop()}return false}
return go(start)?path:null}
function deal(cells,count,r){for(let i=cells.length-1;i>0;i--){const j=r()*(i+1)|0;[cells[i],cells[j]]=[cells[j],cells[i]]}
return Array.from({length:count},(_,i)=>cells.slice(i*CAP,i*CAP+CAP))}
const colorsFor=l=>Math.min(l>700?12:10,2+Math.floor(Math.sqrt((l-1)/6)));
function generate(colors,seed){const r=rng(seed);for(;;){const cells=[];for(let c=0;c<colors;c++)cells.push(c,c,c,c);
const t=deal(cells,colors,r);t.push([],[]);if(won(t))continue;const sol=solve(t);if(sol)return{tubes:t,par:sol.length}}}
