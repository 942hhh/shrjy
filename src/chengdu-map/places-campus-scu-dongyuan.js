// The lane still runs through the centre. The west stair has a landing
// at each end and a return aisle beside the open well on every floor.
function dongyuan(){
 const {wall,bar,label}=frame(114,34),rise=3.19,base=.119,top=base+rise*6;
 const stucco=0xd7d2c6,parapet=0xb3a99e,shadow=0x766b60,frameCol=0x4d5558;
 const width=3.8,cloth=[0x51789a,0xffefd3,0xbb593b,0x51616d,0xdfad45,0x83a699];
 const deck=(x,z,w,d,y)=>wall(x,z,w,d,y-.195,y,0xc1b8a9,paver);
 deck(0,0,85.2,14,base);
 deck(0,0,85.6,14.4,top);
 for(const f of [-1,1]){
   wall(f*42.49,0,.22,14,base,top,stucco);
   wall(0,f*6.94,85,.19,top,top+.52,parapet);
   bar(0,f*6.94,85.18,.264,top+.52,top+.59,ivory)
 }
 wall(0,-6.86,85,.28,3.05,top,stucco,lattice);
 for(const f of [-1,1])wall(f*22.93,-6.86,39.08,.28,base,3.05,stucco,lattice);
 wall(0,7.77,8.12,2.31,2.79,3.08,shadow);
 bar(0,8.84,8.15,.24,2.68,3.18,0x754138);
 label('东园学生宿舍',0,8.99,6.32,2.94,.472,0xffebbd);
 for(let level=0;level<6;level++){
   const y=base+level*rise,H=y+rise-.195;
   if(level){
     deck(-24.3,0,36.6,14,y);deck(19.3,0,46.6,14,y);
     deck(-5,-5.9,2,2.2,y);deck(-5,4.1,2,5.8,y);
     wall(-4, -1.8,.096,6,y,y+1.02,frameCol);
     wall(-6, -1.8,.096,6,y,y+1.02,frameCol);
     wall(0,6.84,6.82,.27,y,H,0xb3b0a6,lattice)
   }
   if(level<5){
     for(let j=0;j<17;j++){
       const h=y+(j+1)*rise/17;
       wall(-5,-4.8+(j+.5)*6/17,1.97,6/17+.002,h-.21,h,j%2?0xb5afa5:0xa5a098)
     }
   }
   for(const f of [-1,1]){
     wall(f*5.805,6.84,4.77,.29,y,H,stucco,lattice);
     wall(f*3.51,5.37,.26,2.98,y,H,stucco);
     wall(f*25.3,-2.7,34.18,.18,y,H,0xb9ab92,lattice);
     bar(f*24,-1.36,35,.31,H-.068,H-.014,0xffebc4,whiteLight)
   }
   // A central doorway leads straight through the room to a second
   // doorway. The front wall returns 1.86 m behind the parapet.
   for(let j=0;j<18;j++){
     const sign=j<9?-1:1,i=j%9,x=sign*(10.1+i*width);
     const side=(i%2?1:-1)*sign,k=(j*7+level*5)%13;
     const u=x+.57*side;
     wall(x-sign*1.9,3.38,.18,7.24,y,H,stucco);
     for(const r of [-1,1]){
       wall(x+1.253*r,-.134,1.16,.18,y,H,0xb19e83);
       wall(x+1.237*r,5.03,1.104,.167,y,y+.94,stucco);
       wall(x+1.237*r,5.03,1.104,.109,y+.94,H,0x49606a,pane)
     }
     bar(x,-.134,1.42,.22,y+2.31,H,0x907662);
     bar(x,5.015,1.39,.19,y+2.31,H,shadow);
     // Pairs of square openings, with continuous solid returns and
     // narrow downpipes in the gap between adjacent bays.
     wall(u,6.882,2.06,.226,y,y+1.03,parapet);
     wall(x-1.024*side,6.882,1.73,.226,y,H,stucco);
     wall(x+1.747*side,6.882,.297,.226,y,H,stucco);
     bar(u,6.882,2.074,.226,y+2.61,H,stucco);
     bar(u,6.891,2.08,.283,y+1.03,y+1.081,frameCol);
     fine(()=>{
       const ac=u-.45*side;
       bar(ac,7.208,.868,.409,y+.216,y+.897,0xe8e6d8);
       bar(ac+.105,7.422,.518,.028,y+.303,y+.814,0x656566);
       for(let q=0;q<5;q++)bar(ac+.105,7.45,.547,.033,y+.335+q*.1,y+.355+q*.1,0xb3b4aa);
       if(i%2===0){
         bar(x-1.62*sign,7.074,.106,.113,y-.2,H,0xf2ebda);
         bar(x-1.62*sign,7.089,.171,.144,y+.62,y+.703,shadow)
       }
       bar(u,6.36,2.13,.039,y+2.348,y+2.39,0x3a4045);
       for(let h=0;h<(k%4===0?1:3);h++){
         const b=u-.72+h*.534;
         bar(b,6.36,.021,.028,y+2.15,y+2.35,iron);
         bar(b,6.36,.426,.122,y+2.03,y+2.19,cloth[(k+h)%6]);
         bar(b,6.36,.341,.117,y+1.385+.112*((k+h)%4),y+2.05,cloth[(k+h)%6])
       }
       for(const r of [-1,1]){
         bar(x+.664*r,4.94,.065,.124,y,y+2.41,frameCol);
         bar(x+1.182*r,5.121,.039,.042,y+.919,H,ivory)
       }
       if(k%3===0)bar(x,2.4,.81,.22,H-.081,H-.035,0xffedbb,whiteLight);
     });
     for(const r of [-1,1]){
       const bed=x+r*1.375;
       wall(bed,1.44,.81,2.03,y,y+.49,0x9c7b5c);
       wall(bed,1.44,.81,2.03,y+1.65,y+1.79,0x887562);
       wall(bed,3.67,.84,1.26,y,y+.77,0xab855f);
       fine(()=>{
         for(const z of [.49,2.39])bar(bed+.35*r,z,.06,.06,y+.49,y+2.03,frameCol);
         for(const h of [.49,1.79]){
           bar(bed,1.45,.78,2.01,y+h,y+h+.097,0xe5e7dd);
           bar(bed,2.15,.56,.38,y+h+.097,y+h+.203,cloth[k%6])
         }
         for(let n=0;n<3;n++)bar(bed,3.32+n*.134,.35,.114,y+.77,y+1.057+.06*n,cloth[(k+n)%6])
       })
     }
   }
 }
}
