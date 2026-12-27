// Some tablet browsers expose desktop WebGL and gzip streams but lack
// relative indexing. Lake rings are read before the first map progress event.
{
 function relativeAt(index){
   const length=this.length,i=Math.trunc(+index)||0;
   const pos=i<0?length+i:i;
   if(pos>=0&&pos<length)return this[pos]
 }
 for(const proto of [Array.prototype,String.prototype,Object.getPrototypeOf(Uint8Array.prototype)]){
   if(typeof proto.at!=='function')Object.defineProperty(proto,'at',{value:relativeAt,writable:true,configurable:true})
 }
 // The street signs and map use a single radius or four numeric corners.
 const pen=globalThis.CanvasRenderingContext2D?.prototype;
 if(pen&&typeof pen.roundRect!=='function'){
   Object.defineProperty(pen,'roundRect',{writable:true,configurable:true,value:function(x,y,w,h,r=0){
     const [a,b=a,c=a,d=b]=Array.isArray(r)?r:[r];
     const scale=Math.min(1,w/Math.max(a+b,c+d),h/Math.max(a+d,b+c))||0;
     this.moveTo(x+a*scale,y);
     this.arcTo(x+w,y,x+w,y+h,b*scale);
     this.arcTo(x+w,y+h,x,y+h,c*scale);
     this.arcTo(x,y+h,x,y,d*scale);
     this.arcTo(x,y,x+w,y,a*scale);
     this.closePath()
   }})
 }
}
if(typeof Object.hasOwn!=='function')Object.defineProperty(Object,'hasOwn',{value:(o,k)=>Object.prototype.hasOwnProperty.call(o,k),configurable:true,writable:true});
