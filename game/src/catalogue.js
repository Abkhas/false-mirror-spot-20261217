// The False Mirror catalogue: 28 estuaries x 24 tide-states x 18
// hours = 12,096 plates, 14 lies a plate = 169,344 differences.
// Every lie is a named scene object stamped one dishonest way;
// kinds are counted from the anchor table below, never asserted.
export const ESTUARIES = ["Sablemouth","Herongate","Lowcauseway","Mirrorreach","Ebbwater","Floodham","Reedlight","Saltmirror","Causeway End","Gullhollow","Tidepenny","Stillreach","Wrackford","Lantern Ebb","Mudlark","Glasswater","Heron's Elbow","Sluicegate","Amber Reach","Falsebottom","Causeway Nine","Bellbuoy","Smokewater","Twinshore","Low Lantern","Eelgrass","Mirrorford","Last Causeway"];
export const TIDE_STATES = 24, HOURS = 18, LIES_PER_PLATE = 14;
export const PLATES = ESTUARIES.length * TIDE_STATES * HOURS;
export const DIFFERENCES = PLATES * LIES_PER_PLATE;

// id, name, x, y (twin-local 464x402), radius, stamps, lie story
const A = (id,name,x,y,r,stamps,story)=>({id,name,x,y,r,stamps,story});
export const ANCHORS = [
 A("windmill","windmill sails",64,124,34,["frozen","mirror","vanish","repaint","grow"],"the sails froze while the honest mill turned with the tide"),
 A("clock","church clock",150,112,22,["pose","repaint","vanish","frozen"],"the church clock tells an hour the tide never reached"),
 A("beacon","beacon lamp",412,146,24,["frozen","relight","vanish","repaint","grow"],"the beacon lamp stayed lit at noon and its reflection never slid"),
 A("windowA","cottage window",102,206,17,["relight","vanish","repaint","mirror"],"a cottage window lit that should sleep"),
 A("smoke","chimney smoke",198,164,22,["mirror","vanish","pose","repaint"],"the chimney smoke bends against the wind"),
 A("sign","TIDE INN sign",260,206,26,["reletter","repaint","vanish","mirror"],"the inn sign was relettered TIED INN"),
 A("awning","market awning",322,222,24,["repaint","vanish","mirror","grow"],"the market awning stripes changed sides"),
 A("bridgeLamp","bridge lantern",362,236,17,["relight","vanish","repaint","frozen"],"the bridge lantern burns where no lantern hangs"),
 A("boatRed","red boat",92,284,28,["frozen","repaint","vanish","mirror","grow"],"the red boat did not bob when the tide rose"),
 A("sail","teal sail",212,268,28,["repaint","mirror","vanish","pose","grow"],"the teal sail filled against the wind"),
 A("boatYellow","yellow boat",350,292,27,["frozen","repaint","vanish","mirror"],"the yellow boat sat still on moving water"),
 A("buoyA","striped buoy",152,324,19,["frozen","repaint","vanish","grow"],"the striped buoy never rose with the flood"),
 A("buoyB","bell buoy",302,334,19,["frozen","vanish","repaint","mirror"],"the bell buoy kept its ebb height at flood"),
 A("heron","grey heron",50,256,20,["pose","mirror","vanish","repaint"],"the heron struck a pose no heron holds"),
 A("cat","causeway cat",430,260,18,["pose","mirror","vanish","repaint"],"the causeway cat turned its back on the fish"),
 A("gulls","gull flock",252,66,26,["twin","vanish","pose","mirror"],"a gull gained an uninvited twin"),
 A("flag","inn flag",260,176,18,["mirror","repaint","vanish","pose"],"the inn flag flies upwind"),
 A("sunpath","sun path on water",332,352,30,["frozen","vanish","repaint","mirror"],"the sun's path stayed put while the sun slid"),
 A("millRefl","windmill reflection",64,336,30,["frozen","vanish","mirror","repaint"],"the windmill's reflection refused to follow the mill"),
 A("churchRefl","church reflection",150,344,27,["frozen","vanish","repaint","mirror"],"the church reflection kept yesterday's spire"),
 A("reeds","reed clump",26,362,20,["vanish","grow","repaint","mirror"],"a reed clump vanished from the shallows"),
 A("lilies","lily pads",182,370,22,["vanish","twin","repaint","grow"],"the lily pads multiplied overnight"),
 A("oar","rowboat oar",394,354,20,["mirror","vanish","pose","repaint"],"the rowboat oar rows the wrong way"),
 A("fence","shore fence",122,252,20,["vanish","grow","repaint","mirror"],"a fence post went missing from the shore"),
 A("laundry","laundry line",226,190,24,["repaint","mirror","vanish","twin"],"the laundry swapped its colours"),
 A("cart","cart wheel",288,248,18,["pose","vanish","repaint","grow"],"the cart wheel rolled uphill alone"),
 A("ducks","duck pair",240,318,20,["twin","vanish","mirror","pose"],"a third duck joined the pair"),
 A("lanterns","lantern string",344,188,24,["relight","vanish","repaint","twin"],"one lantern in the string went dark"),
 A("appleTree","apple tree",36,198,24,["vanish","repaint","grow","mirror"],"the apple tree lost its apples"),
 A("pump","village pump",172,240,17,["mirror","vanish","repaint","pose"],"the village pump handle points the wrong way"),
];
export const KINDS = ANCHORS.reduce((s,a)=>s+a.stamps.length,0);
export const anchorById = Object.fromEntries(ANCHORS.map(a=>[a.id,a]));

export function rng(seed){ let s=seed>>>0||1; return ()=>{ s^=s<<13; s^=s>>>17; s^=s<<5; s>>>=0; return s/4294967296; }; }

// One plate: 14 distinct anchors, one stamp each, centres kept
// apart so every lie is fairly clickable at judge size.
export function plate(index){
  const r = rng(0x9e3779b9 ^ Math.imul(index+1,2654435761));
  const pool=[...ANCHORS], lies=[];
  while(lies.length<LIES_PER_PLATE && pool.length){
    const a=pool.splice(Math.floor(r()*pool.length),1)[0];
    if(lies.some(l=>Math.hypot(l.x-a.x,l.y-a.y)<44)) continue;
    lies.push({...a, stamp:a.stamps[Math.floor(r()*a.stamps.length)]});
  }
  // deterministic top-up if spacing starved the plate (rare)
  for(const a of ANCHORS){ if(lies.length>=LIES_PER_PLATE) break;
    if(!lies.some(l=>l.id===a.id)) lies.push({...a,stamp:a.stamps[0]}); }
  const estuary=ESTUARIES[Math.floor(index/(TIDE_STATES*HOURS))%ESTUARIES.length];
  return {index, estuary, tideState:index%TIDE_STATES, hour:Math.floor(index/TIDE_STATES)%HOURS, lies,
    signature:lies.map(l=>l.id+":"+l.stamp).sort().join("|")};
}
export function audit(){
  const seen=new Set(), kinds=new Set(); let minGap=1e9, dup=0;
  for(let i=0;i<PLATES;i++){ const p=plate(i);
    if(seen.has(p.signature)) dup++; seen.add(p.signature);
    for(const l of p.lies) kinds.add(l.id+":"+l.stamp);
    for(let a=0;a<p.lies.length;a++) for(let b=a+1;b<p.lies.length;b++)
      minGap=Math.min(minGap,Math.hypot(p.lies[a].x-p.lies[b].x,p.lies[a].y-p.lies[b].y));
  }
  return {plates:PLATES, unique:seen.size, duplicates:dup, differences:DIFFERENCES,
    kindsUsed:kinds.size, kinds:KINDS, minGap:Math.round(minGap)};
}
