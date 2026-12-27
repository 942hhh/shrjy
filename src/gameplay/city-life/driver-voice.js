// Only the passing street trike uses a local voice. Taxi rides are silent.
const TrikeVoice=(()=>{
 function ready(){
   return typeof soundOn!=='undefined'&&soundOn&&playSoundNow()&&ac?.state==='running'
 }
 function stop(q){
   if(!q.speech)return;
   q.speech=null;
   try{window.speechSynthesis.cancel()}catch{}
 }
 function speak(q){
   if(!ready())return;
   try{
     const s=window.speechSynthesis,en=english();
     if(!s||s.speaking||s.pending||s.paused||!window.SpeechSynthesisUtterance)return;
     const lang=en?/^en(?:[-_]|$)/i:/^(?:zh(?:[-_](?:CN|Hans))?|cmn(?:[-_](?:CN|Hans))?)$/i;
     const local=s.getVoices().find(v=>v.localService&&lang.test(v.lang));
     if(!local)return;
     const u=new window.SpeechSynthesisUtterance(q.line.text);
     u.voice=local;u.lang=local.lang;u.rate=en?1.12:1.04;
     u.volume=clamp(initVolume*1.75*(1-sqrt(spotDistance(q.c,vehicle||player))/32));
     u.onend=u.onerror=()=>{if(q.speech===u)q.speech=null};
     q.speech=u;s.speak(u)
   }catch{q.speech=null}
 }
 return {stop,speak}
})();
