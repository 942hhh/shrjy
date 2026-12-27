// Jiangfeng's three-seat house game. Only the host rolls the fifteen dice.
// A bid names a minimum, so equality favours the bidder. Bidding ones
// switches off wild ones for the rest of the hand, even after a raise.
const Bluff=(()=>{
 const a=.437,u=-6.36,v=-3.1;
 const site={x:1098.7+u*Math.cos(a)-v*Math.sin(a),y:.84,z:-11039+u*Math.sin(a)+v*Math.cos(a),a};
 const table='jiangfeng',wing='a15737';
 const seats=[0,1,2],faces=[1,2,3,4,5,6];
 const match=(n,f,wild)=>n===f||wild&&n===1;
 const count=(hand,f,wild)=>hand.filter(n=>match(n,f,wild)).length;
 function deal(random,first=0){
   return {phase:'roll',turn:first,serial:0,bid:null,prior:null,wild:true,shaken:[false,false,false],
     hands:seats.map(()=>Array.from({length:5},()=>1+Math.floor(random()*6)))}
 }
 function legal(s,n,f){
   return s.phase==='call'&&Number.isInteger(n)&&n>=3&&n<=15&&faces.includes(f)&&
     (!s.bid||n>s.bid.n||n===s.bid.n&&f>s.bid.f)
 }
 const minimum=(s,f)=>s.bid?s.bid.n+Number(f<=s.bid.f):3;
 function play(s,i,op,n,f){
   if(!seats.includes(i)||s.phase==='end')return false;
   if(s.phase==='roll'){
     if(op!=='shake'||s.shaken[i])return false;
     s.shaken[i]=true;
     if(s.shaken.every(Boolean))s.phase='call'
   }else if(i!==s.turn)return false;
   else if(op==='bid'&&legal(s,n,f)){
     s.prior=s.bid;s.bid={i,n,f};s.wild=s.wild&&f!==1;s.turn=(i+1)%3
   }else if(op==='open'&&s.bid){
     const b=s.bid;
     s.total=s.hands.reduce((sum,h)=>sum+count(h,b.f,s.wild),0);
     s.loser=s.total<b.n?b.i:i;s.phase='end'
   }else return false;
   s.serial++;return true
 }
 // The bot receives one private hand and public calls. Score the chance of
 // the other ten dice filling the gap, leaving room for a deliberate bluff.
 function odds(held,n,f,wild){
   const need=n-count(held,f,wild);
   if(need<=0)return 1;
   const p=wild&&f!==1?1/3:1/6;
   let q=(1-p)**10,r=0;
   for(let k=0;k<=10;k++){
     if(k>=need)r+=q;
     q*=((10-k)/(k+1))*(p/(1-p))
   }
   return r
 }
 function decide({bid,wild},held,random=Math.random){
   let choice={op:'open'},best=-1;
   if(bid&&odds(held,bid.n,bid.f,wild)<.11+.37*random())return choice;
   for(const f of faces){
     const n=minimum({bid},f);
     if(n>15)continue;
     const score=odds(held,n,f,wild&&f!==1)+.39*random();
     if(score>best){best=score;choice={op:'bid',n,f}}
   }
   if(bid&&best<.37&&random()<.7)return {op:'open'};
   if(choice.op==='bid'&&choice.n<15&&random()<.12)choice.n++;
   return choice
 }
 // Rotate private views, never the server's canonical turn or seat numbers.
 function view(s,i){
   const local=j=>(j+3-i)%3;
   const rotate=b=>b&&{...b,i:local(b.i)};
   return {phase:s.phase,turn:local(s.turn),serial:s.serial,wild:s.wild,
     bid:rotate(s.bid),prior:rotate(s.prior),shaken:seats.map(k=>s.shaken[(k+i)%3]),
     hands:seats.map(k=>s.phase==='end'||!k?s.hands[(k+i)%3].slice():null),
     ...(s.phase==='end'?{total:s.total,loser:local(s.loser)}:{})}
 }
 return {site,wing,table,seats,faces,match,count,deal,legal,minimum,play,decide,view}
})();
