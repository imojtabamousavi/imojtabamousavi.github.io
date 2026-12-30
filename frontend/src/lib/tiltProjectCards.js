// Project covers react to the cursor, or to scrolling on touch screens.
// Sets --tx and --ty (-1..1) and --on (0..1) on each .tilt-card. Off when "reduce motion" is on.
export function tiltProjectCards(root){
if(!root)return;
const calm=window.matchMedia("(prefers-reduced-motion: reduce)"),touch=window.matchMedia("(hover: none)"),clamp=v=>Math.max(-1,Math.min(1,v)),cards=Array.from(root.children).map((el,i)=>({el,side:i%2?-1:1,x:0,y:0,on:0,tx:0,ty:0,ton:0}));
let frame=0,last=0;
const step=now=>{
const k=1-Math.exp(-Math.min(now-last,50)/110);
last=now;
let moving=!1;
for(const c of cards){
c.x+=(c.tx-c.x)*k;
c.y+=(c.ty-c.y)*k;
c.on+=(c.ton-c.on)*k;
if(Math.abs(c.tx-c.x)+Math.abs(c.ty-c.y)+Math.abs(c.ton-c.on)>.002)moving=!0;
else{
c.x=c.tx;
c.y=c.ty;
c.on=c.ton}c.el.style.setProperty("--tx",c.x.toFixed(4));
c.el.style.setProperty("--ty",c.y.toFixed(4));
c.el.style.setProperty("--on",c.on.toFixed(4));
if(c.on||c.x||c.y)c.el.setAttribute("data-tilt","");
else c.el.removeAttribute("data-tilt")}frame=moving?requestAnimationFrame(step):0},
wake=()=>{
frame||(last=performance.now(),frame=requestAnimationFrame(step))},
offs=[],listen=(target,type,fn)=>{target.addEventListener(type,fn,{passive:!0});
offs.push(()=>target.removeEventListener(type,fn))};
for(const c of cards){
listen(c.el,"pointermove",ev=>{
if(ev.pointerType==="touch"||calm.matches)return;
const r=c.el.getBoundingClientRect();
c.tx=clamp((ev.clientX-r.left)/r.width*2-1);
c.ty=clamp((ev.clientY-r.top)/r.height*2-1);
c.ton=1;
wake()});
listen(c.el,"pointerleave",ev=>{
if(ev.pointerType==="touch")return;
c.tx=c.ty=c.ton=0;
wake()})}const onScroll=()=>{
if(!touch.matches||calm.matches)return;
const vh=window.innerHeight;
for(const c of cards){
const r=c.el.getBoundingClientRect(),p=clamp((r.top+r.height/2-vh/2)/(vh*.6));
c.ty=p;
c.tx=p*.7*c.side;
c.ton=1}wake()};
listen(window,"scroll",onScroll);
listen(window,"resize",onScroll);
const onCalm=()=>{
for(const c of cards)c.tx=c.ty=c.ton=0;
wake();onScroll()};
listen(calm,"change",onCalm);onScroll();
return()=>{cancelAnimationFrame(frame);
offs.forEach(off=>off())}}
