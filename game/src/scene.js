// Twin estuary painting: Sablemouth at golden hour, drawn twice.
// Left twin is true; right twin carries the lies. Backdrop (hills,
// cottages, reeds, sparkle) is identical by construction — every
// visible difference is a clickable lie. Honest motion comes from
// tide.js; a frozen lie evaluates it at the forged tide forever.
import { honest, frozen } from "./tide.js";
import { rng } from "./catalogue.js";
export const TWIN_W=464, TWIN_H=402;
const C={ink:"#26324a",paper:"#fff6e3",red:"#d63a2f",gold:"#f2b134",teal:"#1f7a72",
 cream:"#fdf3d8",roof:"#b5533c",roof2:"#8a4a6b",leaf:"#4e7d46",leaf2:"#6da354"};
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r);}
function circ(g,x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();}
function poly(g,pts,col){g.fillStyle=col;g.beginPath();g.moveTo(pts[0],pts[1]);
 for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fill();}
function line(g,x1,y1,x2,y2,col,w=2){g.strokeStyle=col;g.lineWidth=w;g.lineCap="round";
 g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();}
function txt(g,s,x,y,size,col,align="center",bold=true){g.fillStyle=col;
 g.font=`${bold?800:600} ${size}px Georgia,serif`;g.textAlign=align;g.textBaseline="middle";g.fillText(s,x,y);}

export function drawTwin(g,ox,oy,lies,tide,label){
 const L=id=>lies[id]||null;               // stamp or null
 const M=id=>L(id)==="frozen"?frozen:honest;
 g.save(); g.translate(ox,oy);
 g.beginPath(); g.rect(0,0,TWIN_W,TWIN_H); g.clip();
 // sky: layered dawn bands + sun that walks with the tide
 const sky=g.createLinearGradient(0,0,0,270);
 sky.addColorStop(0,"#7fb6d9");sky.addColorStop(.55,"#cfe3d8");sky.addColorStop(1,"#ffe3ae");
 g.fillStyle=sky; g.fillRect(0,0,TWIN_W,272);
 const sunX=honest.sunX(tide);
 circ(g,sunX,58,34,"rgba(255,214,120,.45)"); circ(g,sunX,58,23,"#ffd66e");
 circ(g,sunX,58,23,"rgba(255,255,255,.25)");
 const r=rng(77);
 for(let i=0;i<7;i++){const cx=30+r()*410,cy=16+r()*56,s=10+r()*15;   // clouds
   g.fillStyle="rgba(255,252,244,.78)";
   for(const[dx,dy,rad]of[[0,0,s],[s*.8,3,s*.7],[-s*.8,4,s*.65],[s*.3,-s*.35,s*.6]])
     {g.beginPath();g.arc(cx+dx,cy+dy,rad,0,7);g.fill();}}
 // gulls (anchor): honest flock drifts with tide; lie adds a twin
 const gullLie=L("gulls"), gx=(gullLie==="mirror"?206:252)+honest.shadow(tide)*.6;
 const gull=(x,y,s,col)=>{g.strokeStyle=col;g.lineWidth=2.4;g.beginPath();
   g.arc(x-s,y,s*.8,Math.PI*1.15,Math.PI*1.85);g.stroke();
   g.beginPath();g.arc(x+s,y,s*.8,Math.PI*1.15,Math.PI*1.85);g.stroke();};
 if(gullLie!=="vanish"){const n=gullLie==="twin"?6:5;
   for(let i=0;i<n;i++)gull(gx-44+i*21,(gullLie==="pose"?86:58)+((i*17)%26),7,i===2&&gullLie==="repaint"?"#d63a2f":"#3d5875");}
 // hills: three ridges, field stripes, tree speckle (dense, identical)
 const ridge=(base,amp,col,seed)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,base);
   const q=rng(seed);for(let x=0;x<=464;x+=32)g.lineTo(x,base-amp*Math.sin(x/90+seed)-q()*14);
   g.lineTo(464,272);g.lineTo(0,272);g.closePath();g.fill();};
 ridge(168,42,"#8fb573",3); ridge(196,34,"#6f9a58",7); ridge(224,24,"#557f47",11);
 g.save();g.globalAlpha=.16;g.strokeStyle="#fff6d8";g.lineWidth=5;
 for(let i=-4;i<12;i++){g.beginPath();g.moveTo(i*52,150);g.lineTo(i*52+70,238);g.stroke();}g.restore();
 const tr=rng(31);
 for(let i=0;i<110;i++){const x=tr()*464,y=132+tr()*96,s=3+tr()*6;
   circ(g,x,y,s,i%3?"#476f3d":"#7fae5f"); circ(g,x-s*.3,y-s*.3,s*.55,"rgba(255,240,190,.5)");}
 // apple tree (anchor)
 if(L("appleTree")!=="vanish"){line(g,36,224,36,198,"#6b4a2f",6);
   const ag=L("appleTree")==="grow"?1.35:1;circ(g,36,186,24*ag,C.leaf);circ(g,20,198,15*ag,C.leaf2);circ(g,52,198,15*ag,C.leaf2);
   if(L("appleTree")!=="repaint"&&L("appleTree")!=="vanish")
     for(const[dx,dy]of[[-12,-6],[8,-14],[14,4],[-4,8],[0,-2]])circ(g,36+dx,190+dy,3.4,"#d63a2f");}
 // windmill on the left knoll; sails turn honestly, freeze if lied
 const millLie=L("windmill");
 poly(g,[46,214,82,214,74,140,54,140],millLie==="repaint"?"#c9a0c0":"#f3e6c8");
 g.strokeStyle="rgba(120,90,60,.35)";g.lineWidth=1;
 for(let y=150;y<212;y+=9){g.beginPath();g.moveTo(50,y);g.lineTo(78,y);g.stroke();}
 poly(g,[50,142,78,142,64,124],C.roof);
 if(millLie!=="vanish"){const a=M("windmill").sailTurn(tide)+(millLie==="mirror"?1.2:0);
   const sc=millLie==="grow"?1.3:1;
   for(let k=0;k<4;k++){const ang=a+k*Math.PI/2,x2=64+Math.cos(ang)*40*sc,y2=124+Math.sin(ang)*40*sc;
     line(g,64,124,x2,y2,"#7a5a38",4);
     poly(g,[x2,y2,x2+Math.cos(ang+1.35)*15,y2+Math.sin(ang+1.35)*15,
             x2+Math.cos(ang+1.35)*15-Math.cos(ang)*13,y2+Math.sin(ang+1.35)*15-Math.sin(ang)*13],
             "rgba(253,243,216,.95)");}
   circ(g,64,124,5,C.ink);}
 rr(g,58,188,12,20,5);g.fillStyle="#7a4a30";g.fill();
 // church + clock (anchor)
 poly(g,[128,222,176,222,176,168,128,168],"#e8dcc0");
 poly(g,[122,170,182,170,152,146],C.roof2);
 poly(g,[140,150,164,150,160,104,144,104],"#e8dcc0");
 poly(g,[138,106,166,106,152,74],"#54677f"); line(g,152,74,152,62,C.ink,2);
 circ(g,152,58,3.4,C.gold);
 const clockLie=L("clock");
 if(clockLie!=="vanish"){circ(g,152,124,13,clockLie==="repaint"?"#f2b134":"#fffaf0");
   g.strokeStyle=C.ink;g.lineWidth=2;g.beginPath();g.arc(152,124,13,0,7);g.stroke();
   const hr=clockLie==="pose"||clockLie==="frozen"?2.6:-0.7+tide*1.4;
   line(g,152,124,152+Math.cos(hr)*8,124+Math.sin(hr)*8,C.ink,2.6);
   line(g,152,124,152+Math.cos(hr*3)*10,124+Math.sin(hr*3)*10,C.ink,1.8);}
 for(const wx of[138,160]){rr(g,wx,186,10,18,5);g.fillStyle="#ffe9a8";g.fill();
   g.strokeStyle="#8a6a44";g.lineWidth=1.4;g.stroke();}
 // cottage row: nine houses, roofs, windows, doors, stone speckle
 const houses=[[84,206,44,34,"#f7e3bc",C.roof],[176,200,40,38,"#f3d9c8","#7a6a9a"],
  [222,208,38,30,"#e9efc8",C.roof],[286,202,42,36,"#f7e3bc","#4e7d8a"],
  [332,210,36,28,"#f3d9c8",C.roof2],[372,204,40,34,"#e9efc8",C.roof]];
 const hr2=rng(53);
 for(const[hx,hy,hw,hh,wall,roof]of houses){
   g.fillStyle=wall;g.fillRect(hx,hy,hw,hh);
   g.fillStyle="rgba(140,110,80,.25)";
   for(let i=0;i<14;i++)g.fillRect(hx+hr2()*hw,hy+hr2()*hh,3,2);
   poly(g,[hx-4,hy,hx+hw+4,hy,hx+hw/2,hy-17],roof);
   g.strokeStyle="rgba(0,0,0,.18)";g.lineWidth=1;
   for(let i=1;i<4;i++){g.beginPath();g.moveTo(hx-4+i*3,hy-i*4.4);g.lineTo(hx+hw+4-i*3,hy-i*4.4);g.stroke();}
   for(let wx=hx+6;wx<hx+hw-8;wx+=15){rr(g,wx,hy+8,9,11,2);
     g.fillStyle="#ffe9a8";g.fill();g.strokeStyle="#8a6a44";g.stroke();
     line(g,wx+4.5,hy+8,wx+4.5,hy+19,"#8a6a44",1);}
   rr(g,hx+hw/2-5,hy+hh-15,10,15,4);g.fillStyle="#7a4a30";g.fill();}
 // cottage window A (anchor) + chimney smoke (anchor)
 const winLie=L("windowA");
 rr(g,winLie==="mirror"?112:96,212,13,15,2);g.fillStyle=winLie==="relight"?"#3d5875":winLie==="repaint"?"#d63a2f":"#ffe9a8";g.fill();
 g.strokeStyle="#8a6a44";g.lineWidth=1.6;g.stroke();
 g.fillStyle="#9a7a5a";g.fillRect(192,182,10,20);
 const smokeLie=L("smoke");
 if(smokeLie!=="vanish"){const dir=smokeLie==="mirror"?-1:1;
   for(let i=0;i<5;i++){const sx=197+(smokeLie==="pose"?0:dir*(i*7+honest.flagWave(tide))),sy=176-i*8;
     circ(g,sx,sy,4+i*1.7,smokeLie==="repaint"?"rgba(90,90,120,.55)":"rgba(255,252,246,.8)");}}
 // laundry line (anchor)
 const laLie=L("laundry");
 if(laLie!=="vanish"){line(g,208,186,248,182,"#6b4a2f",1.6);
   const cols=laLie==="repaint"||laLie==="mirror"?["#d63a2f","#f2b134","#1f7a72","#fff6e3"]:["#fff6e3","#1f7a72","#f2b134","#d63a2f"];
   const n=laLie==="twin"?5:4;
   for(let i=0;i<n;i++){const lx=211+i*9;g.fillStyle=cols[i%4];
     g.fillRect(lx,184+Math.sin(i)*1.5,7,10);}}
 // inn + sign (anchor) + flag (anchor)
 g.fillStyle="#fdf0d0";g.fillRect(240,196,44,42);
 poly(g,[236,198,288,198,262,178],C.roof);
 const signLie=L("sign");
 if(signLie!=="vanish"){rr(g,238,200,48,17,3);
   g.fillStyle=signLie==="repaint"?"#d63a2f":"#26324a";g.fill();
   if(signLie==="mirror"){g.save();g.translate(524,0);g.scale(-1,1);txt(g,"TIDE INN",262,209,10.5,"#fff6e3");g.restore();}else txt(g,signLie==="reletter"?"TIED INN":"TIDE INN",262,209,10.5,"#fff6e3");}
 line(g,262,178,262,158,C.ink,2.4);
 const flagLie=L("flag");
 if(flagLie!=="vanish"){const fd=flagLie==="mirror"?-1:1,wv=honest.flagWave(tide);
   poly(g,[262,158,262+fd*22,flagLie==="pose"?176:162+wv,262,170],flagLie==="repaint"?"#1f7a72":"#d63a2f");}
 // market awning (anchor)
 const awLie=L("awning");
 if(awLie!=="vanish"){for(let i=0;i<6;i++){g.fillStyle=(i%2===0)!==(awLie==="repaint"||awLie==="mirror")?"#d63a2f":"#fff6e3";
     const ah=awLie==="grow"?22:14;poly(g,[300+i*8,228-ah,308+i*8,228-ah,306+i*8,228,298+i*8,228],g.fillStyle);}
   g.fillStyle="#8a5a38";g.fillRect(300,228,48,12);
   for(let i=0;i<8;i++)circ(g,305+i*6,231,3.2,["#f2b134","#d63a2f","#6da354"][i%3]);}
 // lantern string (anchor)
 const lsLie=L("lanterns");
 if(lsLie!=="vanish"){g.strokeStyle="#6b4a2f";g.lineWidth=1.4;g.beginPath();
   g.moveTo(318,182);g.quadraticCurveTo(344,196,372,180);g.stroke();
   for(let i=0;i<6;i++){const lx=322+i*9.4,ly=186+Math.sin(i/5*Math.PI)*7;
     const dark=lsLie==="relight"&&i===3; const lc=lsLie==="repaint"?"#7fd4c9":i%2?"#f2b134":"#ff8a5c";
     circ(g,lx,ly,lsLie==="twin"&&i===2?7:4.4,dark?"#5a6472":lc);
     if(!dark)circ(g,lx,ly,7.5,"rgba(255,190,90,.28)");}}
 // village pump (anchor), cart (anchor), fence (anchor)
 const pumpLie=L("pump");
 if(pumpLie!=="vanish"){g.fillStyle=pumpLie==="repaint"?"#d63a2f":"#3d6a72";g.fillRect(168,232,8,20);
   const pd=pumpLie==="mirror"?-1:1;
   line(g,172,234,172+pd*14,pumpLie==="pose"?242:226,C.ink,3);line(g,172,238,172-pd*10,244,C.ink,3);}
 const cartLie=L("cart");
 if(cartLie!=="vanish"){g.fillStyle=cartLie==="repaint"?"#1f7a72":"#a8703f";g.fillRect(272,cartLie==="pose"?224:232,34,11);
   for(const wx of[280,298]){circ(g,wx,248,cartLie==="grow"&&wx===298?10:7,"#6b4a2f");
     circ(g,wx,248,2.6,C.gold);}
   circ(g,282,228,6,"#f2b134");circ(g,294,226,7,"#e08a3c");}
 const fenceLie=L("fence");
 for(let i=0;i<7;i++){if(fenceLie==="vanish"&&i===3)continue;
   g.fillStyle=fenceLie==="repaint"?"#d63a2f":"#8a6a44";g.save();g.translate(98+i*9,252);if(fenceLie==="mirror")g.rotate(.28);g.fillRect(0,fenceLie==="grow"?-16:-8,4,fenceLie==="grow"?23:15);g.restore();}
 line(g,96,250,158,250,"#8a6a44",2.4);
 // stone bridge + lantern (anchor)
 g.strokeStyle="#b8a888";g.lineWidth=9;g.beginPath();
 g.arc(386,262,44,Math.PI*1.08,Math.PI*1.92);g.stroke();
 g.strokeStyle="rgba(90,75,55,.4)";g.lineWidth=1.4;
 for(let i=0;i<7;i++){const a=Math.PI*(1.14+i*.12);
   line(g,386+Math.cos(a)*38,262+Math.sin(a)*38,386+Math.cos(a)*50,262+Math.sin(a)*50,"rgba(90,75,55,.4)",1.4);}
 line(g,362,236,362,222,C.ink,2.6);
 const blLie=L("bridgeLamp");
 if(blLie!=="vanish"){circ(g,362,218,6,blLie==="relight"||blLie==="frozen"?"#5a6472":blLie==="repaint"?"#7fd4c9":"#ffd66e");
   if(blLie!=="relight"&&blLie!=="frozen")circ(g,362,218,11,"rgba(255,200,90,.3)");}
 // beacon (anchor)
 poly(g,[400,252,424,252,418,168,406,168],"#f7efe0");
 for(let i=0;i<4;i++){g.fillStyle=i%2?"#d63a2f":"#f7efe0";
   const y0=176+i*19;g.fillRect(405-i*.6,y0,14+i*1.2,10);}
 const bcLie=L("beacon");
 rr(g,403,150,18,18,3);g.fillStyle=C.ink;g.fill();
 if(bcLie!=="vanish")circ(g,412,159,bcLie==="grow"?9.5:6.4,bcLie==="relight"?"#5a6472":bcLie==="repaint"?"#7fd4c9":"#ffd66e");
 if(bcLie!=="vanish"&&bcLie!=="relight")circ(g,412,159,13,"rgba(255,200,90,.32)");
 poly(g,[400,151,424,151,412,138],C.roof);
 // swinging shadows: honest shade slides with the sun/tide
 g.save();g.globalAlpha=.22;g.fillStyle="#26324a";
 for(const[hx,hy,hw]of houses){g.beginPath();
   g.ellipse(hx+hw/2+honest.shadow(tide),hy+40,hw*.62,5,0,0,7);g.fill();}
 g.beginPath();g.ellipse(64+honest.shadow(tide),216,30,5,0,0,7);g.fill();
 g.beginPath();g.ellipse(412+honest.shadow(tide),254,20,4.4,0,0,7);g.fill();g.restore();
 // distant birds + hill path switchbacks (density)
 const bd=rng(67);g.strokeStyle="rgba(61,88,117,.7)";g.lineWidth=1.8;
 for(let i=0;i<16;i++){const bx=20+bd()*424,by=26+bd()*90;
   g.beginPath();g.arc(bx-4,by,4,Math.PI*1.15,Math.PI*1.85);g.stroke();
   g.beginPath();g.arc(bx+4,by,4,Math.PI*1.15,Math.PI*1.85);g.stroke();}
 g.strokeStyle="rgba(255,246,216,.55)";g.lineWidth=3;g.beginPath();
 g.moveTo(6,238);g.quadraticCurveTo(120,196,210,222);g.quadraticCurveTo(310,248,458,206);g.stroke();
 // shore path, stones, flowers, grass tufts
 g.fillStyle="#e6d3a3";g.beginPath();g.moveTo(0,252);
 for(let x=0;x<=464;x+=40)g.lineTo(x,252+Math.sin(x/60)*3);
 g.lineTo(464,272);g.lineTo(0,272);g.closePath();g.fill();
 const fl=rng(91);
 for(let i=0;i<90;i++){const x=fl()*464,y=238+fl()*26;
   line(g,x,y,x+2,y-6,"#557f47",1.4);
   if(i%4===0)circ(g,x,y-7,2,["#ff8a5c","#f2b134","#e87aa0","#fff6e3"][i%4]);}
 // heron (anchor) + cat (anchor)
 const heronLie=L("heron");
 if(heronLie!=="vanish"){const hd=heronLie==="mirror"||heronLie==="pose"?-1:1;
   g.fillStyle=heronLie==="repaint"?"#e87aa0":"#8fa8bc";
   g.beginPath();g.ellipse(50,250,13,7,hd*.2,0,7);g.fill();
   line(g,50+hd*10,246,50+hd*16,232,"#8fa8bc",4);
   circ(g,50+hd*17,231,4.4,"#8fa8bc");
   line(g,50+hd*20,231,50+hd*30,234,"#f2b134",2.4);
   line(g,48,256,48,266,C.ink,1.8);line(g,54,256,56,266,C.ink,1.8);}
 g.fillStyle="#6b4a2f";g.fillRect(426,252,7,20);
 const catLie=L("cat");
 if(catLie!=="vanish"){const cd=catLie==="mirror"||catLie==="pose"?-1:1;
   circ(g,430,244,8,catLie==="repaint"?"#f2b134":"#3d3d4a");
   circ(g,430+cd*6,236,5.6,catLie==="repaint"?"#f2b134":"#3d3d4a");
   poly(g,[430+cd*2,232,430+cd*5,226,430+cd*7,232],"#3d3d4a");
   g.strokeStyle="#3d3d4a";g.lineWidth=3;g.beginPath();
   g.arc(430-cd*9,240,7,0,Math.PI*1.2);g.stroke();}
 // ===== WATER: the false mirror =====
 const wy=honest.waterY(tide);
 const wat=g.createLinearGradient(0,wy,0,TWIN_H);
 wat.addColorStop(0,"#7fc4bd");wat.addColorStop(.4,"#4e9aa8");wat.addColorStop(1,"#2e6a86");
 g.fillStyle=wat;g.fillRect(0,wy,TWIN_W,TWIN_H-wy);
 // reflections: honest slide+stretch with tide; frozen lies do not
 const refl=(id,draw)=>{const m=M(id);g.save();
   g.translate(m.reflSlide(tide)*.55*(lies[id]==="mirror"?-1.6:1),0);g.globalAlpha=.55;draw(m);g.restore();};
 refl("millRefl",m=>{if(L("millRefl")==="vanish")return;
   poly(g,[46,wy+58,82,wy+58,74,wy+6,54,wy+6],L("millRefl")==="repaint"?"#e87aa0":"#f3e6c8");
   const a=m.sailTurn(tide);
   for(let k=0;k<4;k++){const ang=a+k*Math.PI/2;
     line(g,64,wy+34,64+Math.cos(ang)*30,wy+34-Math.sin(ang)*22,"#fff6e3",3.4);}});
 refl("churchRefl",()=>{if(L("churchRefl")==="vanish")return;
   poly(g,[128,wy+44,176,wy+44,176,wy+8,128,wy+8],L("churchRefl")==="repaint"?"#7fd4c9":"#e8dcc0");
   poly(g,[140,wy+10,164,wy+10,152,wy+52],"#54677f");});
 refl("beacon",()=>{poly(g,[400,wy+62,424,wy+62,418,wy+4,406,wy+4],"#f7efe0");
   circ(g,412,wy+70,6,"#ffd66e");});
 g.save();g.globalAlpha=.42;                    // cottage row reflection
 for(const[hx,hy,hw,hh,wall]of houses){g.fillStyle=wall;
   g.fillRect(hx+honest.reflSlide(tide)*.4,wy+4,hw,hh*1.15);
   poly(g,[hx+honest.reflSlide(tide)*.4,wy+4+hh*1.15,hx+hw+honest.reflSlide(tide)*.4,wy+4+hh*1.15,hx+hw/2+honest.reflSlide(tide)*.4,wy+22+hh*1.15],"#b5533c");}g.restore();
 // sun path (anchor): glitter column under the walking sun
 const spLie=L("sunpath"), spM=M("sunpath");
 if(spLie!=="vanish"){const sx=honest.sunX(spLie==="frozen"?0.32:tide)+(spLie==="mirror"?-64:0);
   const sr=rng(17);
   g.save();g.globalAlpha=.28;g.fillStyle="#ffd66e";
   poly(g,[sx-13,wy+4,sx+13,wy+4,sx+34,TWIN_H,sx-34,TWIN_H],"#ffd66e");g.restore();
   for(let i=0;i<70;i++){const yy=wy+8+sr()*124,xx=sx+(sr()-.5)*(16+(yy-wy)*.55);
     line(g,xx-9,yy,xx+9,yy,spLie==="repaint"?"rgba(127,212,201,.9)":"rgba(255,224,140,.95)",3.2);}}
 g.save();g.globalAlpha=.18;g.strokeStyle="#ffffff";g.lineWidth=2;
 for(let yy=wy+10;yy<TWIN_H-6;yy+=11){g.beginPath();
   for(let x=0;x<=464;x+=24)g.lineTo(x,yy+Math.sin(x/34+yy)*2.2);g.stroke();}g.restore();
 // water sparkle + wavelets (identical seed both twins)
 const sp=rng(23);
 for(let i=0;i<130;i++){const x=sp()*464,y=wy+6+sp()*(TWIN_H-wy-12),w=4+sp()*11;
   line(g,x,y,x+w,y,i%3?"rgba(255,255,255,.4)":"rgba(20,70,90,.35)",1.8);}
 // boats: honest bob+rise; frozen lie sits at forged height
 const boat=(id,x,y,hull,sailCol)=>{const lie=L(id);if(lie==="vanish")return;
   const m=M(id),by=y+m.bob(tide,x);
   g.save();g.translate(x,by);if(lie==="mirror")g.scale(-1,1);if(lie==="pose")g.rotate(.16);
   const sc=lie==="grow"?1.25:1;g.scale(sc,sc);
   poly(g,[-26,0,26,0,17,13,-17,13],lie==="repaint"?"#8a4a6b":hull);
   g.fillStyle="rgba(255,255,255,.75)";g.fillRect(-26,-3,52,4);
   line(g,0,0,0,-34,"#6b4a2f",3);
   poly(g,[2,-33,2,-4,20,-4],sailCol);
   poly(g,[-2,-30,-2,-4,-15,-4],"rgba(253,243,216,.95)");
   circ(g,-8,-8,4,"#26324a");g.restore();
   g.save();g.globalAlpha=.3;poly(g,[x-24,by+18,x+24,by+18,x+15,by+27,x-15,by+27],hull);g.restore();};
 boat("boatRed",92,284,"#c0392b","#fff6e3");
 boat("sail",212,272,"#1f7a72",L("sail")==="repaint"?"#d63a2f":"#7fd4c9");
 boat("boatYellow",350,292,"#e8a13c","#fff6e3");
 // buoys rise honestly; frozen buoy keeps ebb height
 const buoy=(id,x,y,c1,c2)=>{const lie=L(id);if(lie==="vanish")return;
   const by=y+M(id).buoyRise(tide)+Math.sin(tide*9+x)*2;
   const bs=lie==="grow"?1.45:1;poly(g,[x-9*bs,by+8,x+9*bs,by+8,x+5*bs,by-10*bs,x-5*bs,by-10*bs],lie==="repaint"?"#8a4a6b":c1);
   g.fillStyle=c2;g.fillRect(x-7,by-3,14,5);circ(g,x+(lie==="mirror"?7:0),by-13,3.6,C.gold);
   g.save();g.globalAlpha=.35;g.fillStyle=c1;
   g.beginPath();g.ellipse(x,by+14,12,3.4,0,0,7);g.fill();g.restore();};
 buoy("buoyA",152,324,"#d63a2f","#fff6e3");
 buoy("buoyB",302,334,"#26324a","#f2b134");
 // ducks (anchor)
 const duckLie=L("ducks");
 if(duckLie!=="vanish"){const n=duckLie==="twin"?3:2,dy=honest.bob(tide,9)*.5;
   for(let i=0;i<n;i++){const dx=228+i*22,dxx=duckLie==="mirror"?264-i*22:dx;
     g.fillStyle="#fffaf0";g.beginPath();g.ellipse(dxx,318+dy,9,5.4,0,0,7);g.fill();
     circ(g,dxx+7,(duckLie==="pose"?320:313)+dy,3.8,"#fffaf0");
     poly(g,[dxx+10,313+dy,dxx+15,314+dy,dxx+10,316+dy],"#f2b134");}}
 // lily pads (anchor), reeds (anchor), oar (anchor)
 const lilyLie=L("lilies");
 if(lilyLie!=="vanish"){const n=lilyLie==="twin"?7:4;
   for(let i=0;i<n;i++){const lx=164+(i*17)%44,ly=366+((i*13)%18);
     g.fillStyle=lilyLie==="repaint"?"#e87aa0":"#4e8a52";
     g.beginPath();g.ellipse(lx,ly,lilyLie==="grow"?13:8,3.6,0,0,7);g.fill();}
   circ(g,182,364,3.6,"#ffb7c9");}
 const reedLie=L("reeds");
 if(reedLie!=="vanish"){const rr3=rng(41),n=reedLie==="grow"?26:16;
   for(let i=0;i<n;i++){const x=8+rr3()*40,h=26+rr3()*30;
     line(g,x,398,x+(reedLie==="mirror"?12:(rr3()-.5)*8),398-h,reedLie==="repaint"?"#b5533c":"#4e7d46",2.2);
     if(i%3===0)circ(g,x,398-h,2.6,"#8a5a38");}}
 const fr=rng(43);                                // foreground reeds right
 for(let i=0;i<20;i++){const x=428+fr()*34,h=22+fr()*34;
   line(g,x,400,x+(fr()-.5)*8,400-h,"#3f6d3c",2.2);}
 const oarLie=L("oar");
 if(oarLie!=="vanish"){const oy=354+honest.bob(tide,4)*.6,od=oarLie==="mirror"?-1:1;
   poly(g,[372,oy,418,oy,408,oy+10,380,oy+10],oarLie==="repaint"?"#1f7a72":"#8a5a38");
   line(g,394,oy,394+od*22,oarLie==="pose"?oy-16:oy+14,"#6b4a2f",3.4);
   poly(g,[394+od*22,oarLie==="pose"?oy-16:oy+14,394+od*30,oarLie==="pose"?oy-20:oy+18,394+od*24,oarLie==="pose"?oy-8:oy+8],"#a8703f");}
 // foreground causeway stones framing the mirror
 const cs=rng(101);
 for(let i=0;i<26;i++){const x=cs()*464,y=388+cs()*12;
   g.fillStyle=i%2?"rgba(90,75,55,.5)":"rgba(255,246,216,.45)";
   g.beginPath();g.ellipse(x,y,7+cs()*9,3,0,0,7);g.fill();}
 // vignette + label tab
 g.strokeStyle="rgba(38,50,74,.55)";g.lineWidth=3;g.strokeRect(1.5,1.5,TWIN_W-3,TWIN_H-3);
 rr(g,10,10,label.length*8.4+22,26,13);g.fillStyle="rgba(38,50,74,.88)";g.fill();
 txt(g,label,21,24,13.5,"#fff6e3","left");
 g.restore();
}
export { C, rr, circ, line, txt, poly };
