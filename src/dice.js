// The rules and private projections are shared with the street server.
const Dice=(()=>{
 const B=Bluff,L=(cn,en)=>window.parkLanguage?.en?en:cn;
 const rise=(t,start,length)=>{const v=clamp((t-start)/length);return v*v*(3-2*v)};
 /* @include gameplay/dice-stage.js */
 /* @include gameplay/dice-hand.js */
 return {install,open,key,step,remote,unseat}
})();
