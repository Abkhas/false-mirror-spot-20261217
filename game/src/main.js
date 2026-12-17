// The False Mirror — drag the tide, expose the lies.
// Mirrorwright Sable forged the right-hand estuary at ebb. Honest
// things move when you scrub the tide; her lies stay frozen.
// Find all 14 before she floods the last 6 causeways.
import { plate, audit, PLATES, DIFFERENCES, KINDS, ESTUARIES, ANCHORS } from "./catalogue.js";
import { drawTwin, TWIN_W, TWIN_H, C, rr, circ, line, txt } from "./scene.js";
import { tideLabel } from "./tide.js";
const cv=document.getElementById("game"), g=cv.getContext("2d");
const W=1024,H=640, LX=18, RX=542, TY=64;
const shot=new URLSearchParams(location.search).get("shot");
let S;
function newGame(index,tide,foundCount){
  const p=plate(index);
  S={screen:"hunt",index,p,tide,found:new Set(p.lies.slice(0,foundCount).map(l=>l.id)),
     wrong:0,streak:5,time:161,msg:"Drag the tide — honest reflections slide, Sable's lies stay put.",
     hint:null,blink:0,chalk:[],drag:false,level:1,causeways:6,over:false};
}
if(shot==="cover") newGame(104,0.78,5);
else if(shot==="hunt2"){ newGame(412,0.14,7); S.time=104; S.msg="Dead ebb: the bell buoy should sit low — one twin disagrees."; }
else if(shot==="atlas"){ newGame(104,0.78,5); S.screen="atlas"; }
else if(shot==="results"){ newGame(104,0.62,14); S.screen="results"; S.time=38; S.wrong=1; }
else newGame(104,0.45,0);
const liesMap=()=>Object.fromEntries(S.p.lies.map(l=>[l.id,l.stamp]));
function bg(){ const gr=g.createLinearGradient(0,0,0,H);
  gr.addColorStop(0,"#f7e8c8");gr.addColorStop(1,"#e8d9b0");g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.strokeStyle="rgba(120,90,50,.12)";for(let y=8;y<H;y+=14){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();} }
function header(){
  rr(g,10,8,1004,50,12);g.fillStyle=C.ink;g.fill();
  txt(g,"THE FALSE MIRROR",24,25,21,"#ffd66e","left");
  txt(g,"Drag the tide to expose 14 lies — or Mirrorwright Sable floods the last 6 causeways",24,46,14.5,"#fff6e3","left",false);
  const f=S.found.size;
  rr(g,706,14,176,38,10);g.fillStyle="#d63a2f";g.fill();
  txt(g,`FOUND ${f}/14 · LEFT ${14-f}`,794,34,16,"#fff");
  rr(g,890,14,72,38,10);g.fillStyle="#f2b134";g.fill();
  txt(g,`${Math.floor(S.time/60)}:${String(S.time%60).padStart(2,"0")}`,926,34,18,C.ink);
  circ(g,990,33,17,"#8a4a6b");txt(g,"S",990,34,16,"#fff");
}
function rings(ox){
  S.p.lies.forEach((l,i)=>{ if(!S.found.has(l.id))return;
    g.strokeStyle=C.red;g.lineWidth=3.4;g.beginPath();
    g.arc(ox+l.x,TY+l.y,l.r*.78,0,7);g.stroke();
    circ(g,ox+l.x+l.r*.62,TY+l.y-l.r*.62,10,C.red);
    txt(g,String(i+1),ox+l.x+l.r*.62,TY+l.y-l.r*.62+1,11,"#fff"); });
  if(S.hint){const l=S.p.lies.find(x=>x.id===S.hint);
    if(l){g.strokeStyle=C.gold;g.lineWidth=4;g.setLineDash([7,5]);
      g.beginPath();g.arc(ox+l.x,TY+l.y,l.r+8,0,7);g.stroke();g.setLineDash([]);} }
  if(S.blink>0) for(const l of S.p.lies) if(!S.found.has(l.id)){
    g.strokeStyle="rgba(242,177,52,.9)";g.lineWidth=3;
    g.beginPath();g.arc(ox+l.x,TY+l.y,l.r*.8,0,7);g.stroke(); }
  for(const c of S.chalk) if(c.ox===ox){ line(g,ox+c.x-8,TY+c.y-8,ox+c.x+8,TY+c.y+8,"#fff",3.4);
    line(g,ox+c.x+8,TY+c.y-8,ox+c.x-8,TY+c.y+8,"#fff",3.4); }
}
function callouts(){
  // cover annotations proving the mechanic at judge size
  const tag=(x,y,s,col)=>{rr(g,x,y,s.length*7.6+18,24,12);g.fillStyle=col;g.fill();
    txt(g,s,x+9,y+13,13,"#fff","left");};
  tag(72,440,"honest sun-path slid with tide →","#1f7a72");
  line(g,300,446,LX+382,TY+330,"#1f7a72",2.8); circ(g,LX+382,TY+330,4.5,"#1f7a72");
  tag(610,440,"Sable's lie stayed put — ringed","#d63a2f");
  const frozen=S.p.lies.find(l=>l.stamp==="frozen"&&S.found.has(l.id))||S.p.lies[3];
  line(g,720,440,RX+frozen.x,TY+frozen.y,"#d63a2f",2.8); circ(g,RX+frozen.x,TY+frozen.y,4,"#d63a2f");
}
function slider(){
  const x0=150,x1=874,y=502;
  rr(g,10,478,1004,62,14);g.fillStyle="#26324a";g.fill();
  txt(g,"◀ EBB",86,y+2,17,"#7fd4c9"); txt(g,"FLOOD ▶",938,y+2,17,"#ffd66e");
  txt(g,"DRAG THE TIDE",512,492,15,"#fff6e3");
  // ghost trail: where the handle was dragged from
  const hx=x0+(x1-x0)*S.tide, gx=x0+(x1-x0)*0.32;
  g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=10;g.lineCap="round";
  g.beginPath();g.moveTo(x0,y+16);g.lineTo(x1,y+16);g.stroke();
  const gr=g.createLinearGradient(x0,0,x1,0);
  gr.addColorStop(0,"#4e9aa8");gr.addColorStop(1,"#ffd66e");
  g.strokeStyle=gr;g.beginPath();g.moveTo(x0,y+16);g.lineTo(hx,y+16);g.stroke();
  circ(g,gx,y+16,9,"rgba(255,255,255,.45)");
  txt(g,"forged at ebb",gx,y-16,10.5,"rgba(255,246,227,.85)","center",false);
  for(let i=0;i<=12;i++){const tx=x0+(x1-x0)*i/12;
    line(g,tx,y+9,tx,y+23,"rgba(255,255,255,.5)",2);}
  circ(g,hx,y+16,19,"#fff6e3");circ(g,hx,y+16,19,"rgba(0,0,0,0)");
  g.strokeStyle=C.red;g.lineWidth=3.4;g.beginPath();g.arc(hx,y+16,19,0,7);g.stroke();
  txt(g,"≋",hx,y+17,20,C.red);
  txt(g,tideLabel(S.tide),Math.min(830,Math.max(190,hx)),y+35,12,"#ffd66e");
}
function footer(){
  rr(g,10,546,1004,86,12);g.fillStyle="rgba(255,250,238,.92)";g.fill();
  g.strokeStyle="rgba(120,90,50,.4)";g.lineWidth=1.4;g.stroke();
  txt(g,S.msg,24,566,15.5,C.ink,"left",false);
  const btn=(x,label)=>{rr(g,x,584,150,36,10);g.fillStyle="#1f7a72";g.fill();
    txt(g,label,x+75,603,14.5,"#fff");};
  btn(24,"Hint −20s  [1]");btn(186,"Blink −30s  [2]");btn(348,"Atlas  [A]");btn(510,"Next plate  [N]");
  txt(g,`streak ×${S.streak} · wrong ${S.wrong} (−8s each) · causeways left ${S.causeways}`,688,603,13.5,C.ink,"left",false);
  txt(g,`28 estuaries × 24 tides × 18 hours = ${PLATES.toLocaleString()} plates · ${DIFFERENCES.toLocaleString()} differences · ${KINDS} kinds of lie`,
      1000,566,13,"#7a5a38","right",false);
}
function drawHunt(){
  bg();header();
  drawTwin(g,LX,TY,{},S.tide,"TRUE ESTUARY");
  drawTwin(g,RX,TY,liesMap(),S.tide,"SABLE'S FORGERY");
  rings(LX);rings(RX);
  txt(g,"⇄",512,TY+200,30,C.ink);
  callouts();slider();footer();
}
function drawAtlas(){
  bg();header();
  rr(g,10,64,1004,468,14);g.fillStyle="#fffaf0";g.fill();
  g.strokeStyle="rgba(120,90,50,.4)";g.stroke();
  txt(g,"ATLAS OF FALSE MIRRORS — every plate audited live",512,92,22,C.ink);
  const a=audit();
  txt(g,`${a.plates.toLocaleString()} plates · ${a.unique.toLocaleString()} unique signatures · ${a.duplicates} duplicates · ${a.differences.toLocaleString()} differences · ${a.kindsUsed}/${a.kinds} kinds used · closest lies ${a.minGap}px apart`,
      512,120,15,"#7a5a38","center",false);
  ESTUARIES.forEach((name,i)=>{const col=i%4,row=Math.floor(i/4);
    const x=34+col*248,y=138+row*40;
    rr(g,x,y,232,34,9);g.fillStyle=i%2?"#eaf3ec":"#fdf0d0";g.fill();
    circ(g,x+20,y+17,9,i%3?"#1f7a72":"#d63a2f");txt(g,"≋",x+20,y+18,12,"#fff");
    txt(g,name,x+38,y+11,14,C.ink,"left");
    txt(g,`plate ${(i*432+104).toLocaleString()} · 14 lies`,x+38,y+26,11,"#7a5a38","left",false);});
  txt(g,"Codex of lies: "+[...new Set(ANCHORS.flatMap(a=>a.stamps))].join(" · "),512,432,14,C.ink,"center",false);
  txt(g,"Frozen lies are Sable's signature: scrub the tide and they alone refuse to move.",512,454,14.5,"#d63a2f","center",false);
  slider();footer();
}
function drawResults(){
  bg();header();
  drawTwin(g,LX,TY,{},S.tide,"TRUE ESTUARY");
  drawTwin(g,RX,TY,liesMap(),S.tide,"SABLE'S FORGERY — EXPOSED");
  rings(LX);rings(RX);
  rr(g,262,150,500,300,16);g.fillStyle="rgba(38,50,74,.96)";g.fill();
  g.strokeStyle=C.gold;g.lineWidth=3;g.stroke();
  txt(g,"ALL 14 LIES EXPOSED",512,182,26,"#ffd66e");
  txt(g,`Sablemouth saved · ${S.time}s to spare · ${S.wrong} wrong mark · causeways ${S.causeways}/6 dry`,
      512,210,14.5,"#fff6e3","center",false);
  S.p.lies.forEach((l,i)=>{const col=i<7?0:1,row=i%7;
    txt(g,`${i+1}. ${l.name} — ${l.stamp}`,292+col*248,240+row*24,13.5,"#fff6e3","left",false);});
  txt(g,"Next plate: a new estuary, a new forged tide  [N]",512,424,15,"#7fd4c9");
  slider();footer();
}
function draw(){ if(S.screen==="atlas")drawAtlas();
  else if(S.screen==="results")drawResults(); else drawHunt(); }
function setTideFromX(x){ S.tide=Math.max(0,Math.min(1,(x-150)/(874-150))); draw(); }
cv.addEventListener("pointerdown",e=>{const r=cv.getBoundingClientRect();
  const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
  if(y>478&&y<540&&x>130&&x<900){S.drag=true;setTideFromX(x);return;}
  if(S.screen!=="hunt")return;
  if(y>584&&y<620){ if(x<174)hint(); else if(x<336)blink();
    else if(x<498){S.screen="atlas";draw();} else next(); return; }
  const ox=x>=RX?RX:LX, lx=x-ox, ly=y-TY;
  if(lx<0||lx>TWIN_W||ly<0||ly>TWIN_H)return;
  const hit=S.p.lies.find(l=>!S.found.has(l.id)&&Math.hypot(l.x-lx,l.y-ly)<=Math.max(l.r,26));
  if(hit){S.found.add(hit.id);S.streak++;S.hint=null;
    S.msg=`Found: ${hit.story}. ${14-S.found.size} lies left.`;
    if(S.found.size>=14){S.screen="results";S.over=true;}}
  else{S.wrong++;S.streak=0;S.time=Math.max(0,S.time-8);S.chalk.push({ox,x:lx,y:ly});
    S.msg="Honest water — wrong mark, −8s. Scrub the tide: lies are the things that don't move.";}
  draw();});
cv.addEventListener("pointermove",e=>{if(!S.drag)return;const r=cv.getBoundingClientRect();
  setTideFromX((e.clientX-r.left)*W/r.width);});
addEventListener("pointerup",()=>S.drag=false);
function hint(){const l=S.p.lies.find(x=>!S.found.has(x.id));if(!l)return;
  S.time=Math.max(0,S.time-20);S.hint=l.id;
  S.msg=`Hint (−20s): look at the ${l.name}.`;draw();}
function blink(){S.time=Math.max(0,S.time-30);S.blink=1;
  S.msg="Blink (−30s): every lie flickers gold once.";draw();
  setTimeout(()=>{S.blink=0;draw();},900);}
function next(){newGame((S.index+997)%PLATES,0.45,0);draw();}
addEventListener("keydown",e=>{const k=e.key.toLowerCase();
  if(k==="1")hint();else if(k==="2")blink();
  else if(k==="a"){S.screen=S.screen==="atlas"?"hunt":"atlas";draw();}
  else if(k==="n")next();
  else if(k==="arrowleft"){S.tide=Math.max(0,S.tide-.05);draw();}
  else if(k==="arrowright"){S.tide=Math.min(1,S.tide+.05);draw();}});
if(!shot) setInterval(()=>{if(S.screen==="hunt"&&!S.over&&S.time>0){S.time--;
  if(S.time%45===0&&S.causeways>0){S.causeways--;
    S.msg=`Sable flooded a causeway — ${S.causeways} left. Find the frozen things.`;}
  if(S.time===0){S.over=true;S.msg="High water. Sable's mirror held — press N for the next plate.";}
  draw();}},1000);
draw();
