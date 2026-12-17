// The signature mechanic: DRAG THE TIDE. Scrubbing ebb<->flood
// moves every honest thing in BOTH twins — waterline, boats bob,
// buoys rise, sails turn, reflections slide and stretch. A lie is
// painted, not alive: it stays frozen at the tide it was forged
// at, so scrubbing the slider exposes it. That is the whole hunt.
export const FORGED_AT = 0.32;          // tide the forgeries were painted at
export const tideLabel = t => t<0.2?"dead ebb":t<0.42?"ebb turning":t<0.62?"half flood":t<0.85?"flood rising":"high water";
// Honest motion as a function of tide t in [0,1].
export const honest = {
  waterY:  t => 262 - t*16,                       // waterline climbs the shore
  bob:     (t,ph=0) => Math.sin(t*9+ph)*4 - t*7,  // boats ride up and rock
  buoyRise:t => -t*13,                            // buoys climb with the flood
  sailTurn:t => t*2.4,                            // windmill sails turn
  reflSlide:t => (t-FORGED_AT)*46,                // reflections slide sideways
  reflStretch:t => 0.82 + t*0.5,                  // and stretch as water deepens
  sunX:    t => 318 + t*74,                       // sun walks across the sky
  shadow:  t => (t-0.5)*26,                       // shadows swing with it
  flagWave:t => Math.sin(t*14)*3,
};
// A frozen lie evaluates the same functions at FORGED_AT forever,
// so the wider the player scrubs from ebb, the louder it stands out.
export const frozen = Object.fromEntries(
  Object.entries(honest).map(([k,f])=>[k,(...a)=>f(FORGED_AT,...a.slice(1))]));
export const motion = (isLie)=> isLie ? frozen : honest;
