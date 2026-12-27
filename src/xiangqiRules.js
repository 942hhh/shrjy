// Shared by the street table and the room. Squares run from black's back rank
// to red's, left to right from red's seat. Positive pieces belong to red.
const XiangqiRules=(()=>{
 const names=['','帅仕相马车炮兵','将士象马车炮卒'];
 const abs=Math.abs,sign=p=>p>0?1:-1,row=i=>(i/9)|0;
 const glyph=p=>p?names[p>0?1:2][abs(p)-1]:'';
 const back=[5,4,3,2,1,2,3,4,5],initial=Array(90).fill(0);
 for(let x=0;x<9;x++){
   initial[x]=-back[x];initial[81+x]=back[x];
   if(!(x%2)){initial[27+x]=-7;initial[54+x]=7}
   if(x===1||x===7){initial[18+x]=-6;initial[63+x]=6}
 }
 function create(){
   return {board:initial.slice(),turn:0,ply:0,check:false,last:null,result:null,history:[]}
 }

 // Precompute rays, jump destinations, blocking squares and reverse attacks.
 // A general never leaves its own palace, beyond the enemy guards and elephants.
 const squares=fn=>Array.from({length:90},(_,i)=>fn(i));
 const inside=(x,y)=>x>=0&&x<=8&&y>=0&&y<=9;
 const orth=[[0,1],[0,-1],[1,0],[-1,0]];
 const rays=squares(i=>orth.map(([dx,dy])=>{
   const a=[];
   for(let x=i%9+dx,y=row(i)+dy;inside(x,y);x+=dx,y+=dy)a.push(y*9+x);
   return a
 }));
 const threats=[squares(()=>[]),squares(()=>[])];
 const jumps=[1,-1].map((side,color)=>squares(i=>{
   const x=i%9,y=row(i),a=Array.from({length:8},()=>[]);
   const home=r=>side===1?r>=5:r<=4;
   const palace=(c,r)=>c>=3&&c<=5&&(side===1?r>=7:r<=2);
   function step(type,dx,dy,block=-1){
     const c=x+dx,r=y+dy,to=r*9+c;
     if(!inside(c,r)||type<=2&&!palace(c,r)||type===3&&!home(r))return;
     a[type].push({to,block});
     if(type===4||type===7)threats[1-color][to].push({from:i,piece:type*side,block})
   }
   for(const [dx,dy] of orth){
     step(1,dx,dy);
     const leg=i+dx+9*dy;
     step(4,dx*2+dy,dy*2+dx,leg);step(4,dx*2-dy,dy*2-dx,leg)
   }
   for(const dx of [-1,1])for(const dy of [-1,1]){
     step(2,dx,dy);step(3,2*dx,2*dy,i+dx+9*dy)
   }
   step(7,0,-side);
   if(!home(y)){step(7,1,0);step(7,-1,0)}
   return a
 }));
 function checked(b,side,king){
   if(king<0)return true;
   const lines=rays[king];
   for(let d=0;d<4;d++){
     let screen=false;
     for(const at of lines[d]){
       const p=b[at];if(!p)continue;
       if(screen){if(p===-side*6)return true;break}
       if(p===-side*5||d<2&&p===-side)return true;
       screen=true
     }
   }
   for(const t of threats[side===1?0:1][king]){
     if(b[t.from]===t.piece&&(t.block<0||!b[t.block]))return true
   }
   return false
 }
 // Each move is packed as from * 100 + to inside the generator and search.
 function generate(b,from,out,takes=false){
   const p=b[from],type=abs(p),base=from*100;
   if(type===5||type===6){
     for(const line of rays[from]){
       let screen=false;
       for(const to of line){
         const q=b[to];
         if(!q){if(!screen&&!takes)out.push(base+to);continue}
         if(type===6&&!screen){screen=true;continue}
         if(q*p<0&&abs(q)!==1)out.push(base+to);
         break
       }
     }
   }else{
     for(const jump of jumps[p>0?0:1][from][type]){
       const q=b[jump.to];
       if((q?p*q<0&&abs(q)!==1:!takes)&&(jump.block<0||!b[jump.block]))out.push(base+jump.to)
     }
   }
 }
 function safe(b,side,king,m){
   const from=(m/100)|0,to=m%100,p=b[from],q=b[to];
   b[to]=p;b[from]=0;
   const ok=!checked(b,side,king===from?to:king);
   b[from]=p;b[to]=q;return ok
 }
 function canMove(b,side){
   const king=b.indexOf(side),list=[];
   for(let i=0;i<90;i++)if(b[i]*side>0){
     list.length=0;generate(b,i,list);
     for(const m of list)if(safe(b,side,king,m))return true
   }
   return false
 }
 function legal(s,from){
   const side=s.turn?-1:1;
   if(s.result||!Number.isInteger(from)||from<0||from>89||s.board[from]*side<=0)return [];
   const b=s.board.slice(),king=b.indexOf(side),list=[];
   generate(b,from,list);
   return list.filter(m=>safe(b,side,king,m)).map(m=>m%100)
 }

 function notation(last){
   if(!last)return '';
   const {from,to,piece:p,prefix}=last,dx=to%9-from%9,dy=row(from)-row(to);
   const digit=n=>(p>0?'零一二三四五六七八九':'0123456789')[n];
   const file=i=>digit(p>0?9-i%9:i%9+1);
   return (prefix||glyph(p)+file(from))+(!dy?'平':dy*p>0?'进':'退')+(dx?file(to):digit(abs(dy)))
 }
 function disambiguate(b,from,p){
   if(abs(p)<4)return '';
   const same=[];
   for(let i=from%9;i<90;i+=9)if(b[i]===p)same.push(i);
   if(same.length<2)return '';
   if(p<0)same.reverse();
   const pos=same.indexOf(from);
   const label=!pos?'前':pos===same.length-1?'后':same.length===3?'中':'一二三四五'[pos];
   return label+glyph(p)
 }
 // Store only positions since the last capture, with the side to move and
 // check flag. Three appearances draw unless one side gave every check.
 function position(b,turn,inCheck){
   return (turn?'b':'r')+(inCheck?'+':'-')+b.map(p=>'pcrnbak.KABNRCP'[p+7]).join('')
 }
 function adjudicate(history,key){
   const prev=history.lastIndexOf(key),start=prev>0?history.lastIndexOf(key,prev-1):-1;
   if(start>=0){
     const forcing=[true,true];
     for(let i=start;i<history.length;i++)if(history[i][1]!=='+')forcing[history[i][0]==='r'?1:0]=false;
     return forcing[0]!==forcing[1]?{winner:forcing[0]?1:0,reason:'perpetual'}:{winner:-1,reason:'repeat'}
   }
   return history.length>=120?{winner:-1,reason:'quiet'}:null
 }
 function play(s,from,to){
   if(!Number.isInteger(to)||!legal(s,from).includes(to))return false;
   const b=s.board,piece=b[from],captured=b[to],prefix=disambiguate(b,from,piece);
   if(captured||!s.history)s.history=[];
   if(!captured)s.history.push(position(b,s.turn,s.check));
   s.last={from,to,piece,captured};if(prefix)s.last.prefix=prefix;
   b[from]=0;b[to]=piece;s.ply++;s.turn=1-s.turn;
   const side=s.turn?-1:1;
   s.check=checked(b,side,b.indexOf(side));
   if(!canMove(b,side))s.result={winner:1-s.turn,reason:s.check?'mate':'stalemate'};
   else if(!b.some(p=>abs(p)>=4))s.result={winner:-1,reason:'material'};
   else s.result=adjudicate(s.history,position(b,s.turn,s.check));
   return true
 }

 // Positive scores favour the side to move. Tables include material, pawn
 // crossings, development and a preference for central files and active ranks.
 const worth=[0,0,200,215,425,930,460,95];
 const points=Array.from({length:15},(_,k)=>squares(i=>{
   const type=abs(k-7),r=k>7?9-row(i):row(i),edge=abs(4-i%9);
   let v=worth[type];
   if(type===1)v-=14*r+9*edge;
   if(type===2||type===3)v+=edge?0:9;
   if(type===4)v+=14-6*edge-16*(!r)-12*(edge===4)+4*Math.min(5,r);
   if(type===5)v+=4*Math.min(7,r)-3*edge+14*(r===8);
   if(type===6)v+=18-4*edge-4*abs(3-r)+12*(!edge);
   if(type===7)v+=(r>=5?82+17*(4-edge):7*(r-3))+(r===7||r===8?36:0)-35*(r===9);
   return v
 }));
 const gain=(p,q,from,to)=>points[p+7][to]-points[p+7][from]+points[q+7][to];
 const now=()=>typeof performance!=='undefined'?performance.now():Date.now();
 const mate=30000;
 const unpack=m=>({from:(m/100)|0,to:m%100});
 const opening=[7067,6467,7067,6467,8265,8869,5647,6051,8367,8767];
 // Develop the horses, clear the chariots and keep a central cannon in play.
 // The preference is worth less than a pawn and only applies before exchanges.
 function openingBonus(p,from,to){
   const a=p>0?from:89-from,b=p>0?to:89-to;
   if(abs(p)===4&&row(a)===9&&(b===65||b===69))return 32;
   if(abs(p)===5&&row(a)===9&&(b===82||b===88))return 25;
   if(abs(p)===6)return (b===67?24:0)-(a===67?28:0);
   return 0
 }
 const high=(a,b)=>b-a;
 function choose(s,{ms=8,depth=4,random=Math.random,stats}={}){
   if(s.result)return null;
   const until=now()+Math.min(100,Math.max(0,Number(ms)||0)),side=s.turn?-1:1,b=s.board.slice();
   if(stats){stats.nodes=0;stats.depth=0}
   if(!s.ply&&!s.turn&&initial.every((p,i)=>b[i]===p)){
     return unpack(opening[Math.floor(random()*opening.length)%opening.length])
   }
   const king=b.indexOf(side),enemy=b.indexOf(-side),moves=[],roots=[],killers=[];
   let score=0,nodes=0,expired=false,stuck=null;
   for(let i=0;i<90;i++){
     const p=b[i];if(!p)continue;
     score+=sign(p)*side*points[p+7][i];
     if(p*side>0)generate(b,i,moves)
   }
   // Inspect immediate wins even on the shortest budget. The original board
   // and repetition log are never mutated by a search or a timeout.
   const early=s.ply<8&&b.filter(Boolean).length===32;
   const history=s.history?.length>=3?[...s.history,position(b,s.turn,s.check)]:null;
   for(const m of moves){
     const from=(m/100)|0,to=m%100,p=b[from],q=b[to];
     b[from]=0;b[to]=p;
     if(!checked(b,side,king===from?to:king)){
       const check=checked(b,-side,enemy);
       if(!canMove(b,-side)){
         if(check)return unpack(m);
         stuck=m
       }
       let penalty=0,end=null;
       if(!q&&history){
         const key=position(b,1-s.turn,check);
         if(history.includes(key))penalty=55;
         const result=adjudicate(history,key);
         if(result)end=result.winner<0?0:result.winner===s.turn?mate-1:1-mate
       }
       const delta=gain(p,q,from,to);
       const bonus=random()*6-penalty+(early?openingBonus(p,from,to):0);
       roots.push({m,delta,end,bonus,rank:end??(delta+bonus+(check?100:0))})
     }
     b[from]=p;b[to]=q
   }
   if(stuck!==null)return unpack(stuck);
   if(!roots.length)return null;
   roots.sort((a,b)=>b.rank-a.rank);
   // If the browser stalls before even depth one finishes, avoid exchanging
   // a chariot or cannon for a less valuable piece purely on capture value.
   let best=roots[0].m,fallback=-Infinity;
   for(const q of roots){
     const rank=q.rank-(b[q.m%100]?worth[abs(b[(q.m/100)|0])]:0);
     if(rank>fallback){best=q.m;fallback=rank}
   }
   // Iterative deepening, negamax with alpha-beta bounds. At the horizon
   // search exchanges and all evasions, so a defended sacrifice costs a piece.
   function search(side,remaining,ply,alpha,beta,value){
     if((++nodes&31)===0&&now()>=until){expired=true;return 0}
     const k=b.indexOf(side),inCheck=checked(b,side,k),takes=remaining<=0&&!inCheck;
     if(takes){
       if(value>=beta||remaining<=-5)return value;
       alpha=Math.max(alpha,value)
     }else if(remaining<=-6)return value;
     const list=[];
     for(let i=0;i<90;i++)if(b[i]*side>0)generate(b,i,list,takes);
     // Prefer valuable captures with cheap attackers, then quiet moves that
     // cut off another branch at the same ply. The low four digits hold m.
     for(let i=0;i<list.length;i++){
       const m=list[i],from=(m/100)|0,to=m%100,p=b[from],q=b[to];
       const priority=q?1800+5*worth[abs(q)]-worth[abs(p)]:killers[ply]===m?600:gain(p,q,from,to);
       list[i]+=(priority+300)*10000
     }
     list.sort(high);
     let any=false;
     for(const code of list){
       const m=code%10000,from=(m/100)|0,to=m%100,p=b[from],q=b[to];
       b[from]=0;b[to]=p;
       if(!checked(b,side,k===from?to:k)){
         any=true;
         const v=-search(-side,remaining-1,ply+1,-beta,-alpha,-value-gain(p,q,from,to));
         b[from]=p;b[to]=q;
         if(expired)return 0;
         if(v>=beta){if(!q)killers[ply]=m;return v}
         if(v>alpha)alpha=v
       }else{b[from]=p;b[to]=q}
     }
     return any||takes?alpha:ply-mate
   }
   for(let d=1;d<=Math.min(depth,8);d++){
     let top=-Infinity,pick=best;
     for(const root of roots){
       if(now()>=until){expired=true;break}
       const {m,delta,bonus,end}=root,from=(m/100)|0,to=m%100,p=b[from],q=b[to];
       b[from]=0;b[to]=p;
       const v=end??(-search(-side,d-1,1,-Infinity,bonus-top,-score-delta)+bonus);
       b[from]=p;b[to]=q;
       if(expired)break;
       root.rank=v;
       if(v>top){top=v;pick=m}
     }
     if(expired)break;
     best=pick;
     if(stats)stats.depth=d;
     if(top>mate-100)break;
     roots.sort((a,b)=>b.rank-a.rank)
   }
   if(stats)stats.nodes=nodes;
   return unpack(best)
 }
 return {create,glyph,notation,legal,play,choose}
})();
