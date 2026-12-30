// A recovered frame stays in this projection only. The five keepsakes
// can be read at one's own pace, even if a cue was missed on the walk.
const memories=[
 ['两只茶碗，一只还盖着。茶铺老板摆摆手，“给看电影没赶上的那个人。”','Two cups. One still covered. “For the one who missed the film,” says the owner.'],
 ['车把上落了雨，片盒却是干的。放映员用自己的蓑衣裹住了它。','Rain beads on the bars. The film tin is dry, wrapped in the projectionist’s rain cape.'],
 ['旧邮票下压着一行铅笔字，“看了好多回，你咋就没坐下看过一回？”','A note in pencil beneath the stamp. “We’ve seen it so many times. When will you get a turn?”'],
 ['嬢嬢把椅子搬到第一排，又看了看后面。刚好，谁也挡不到。','Auntie moves the chair to the front row and checks the view behind. Perfect. Everyone can see.'],
 ['最后一格上，一双手把放映机调好，轻轻拍了拍机身，像跟老朋友打招呼。','In the last frame, two hands adjust the projector and pat its side, like greeting an old friend.']
];
function ticket(i){
 const object=[
   '<ellipse cx="220" cy="151" rx="97" ry="12" fill="#ffc574"/><path fill="#e2e9d2" d="M141 83q5 66 79 66t79-66z"/><path fill="#4b91a3" d="M142 95h156l-4 9H146z"/><ellipse cx="220" cy="81" rx="80" ry="7" fill="#7fb9bd"/><path fill="#ffdca7" d="M153 78q65-42 134 0z"/><path fill="#5c9cac" d="M210 58v-8h20v8z"/>',
   '<g stroke="#ffdf99" fill="none" stroke-width="7"><circle cx="150" cy="126" r="36"/><circle cx="287" cy="126" r="36"/><path d="m150 126 50-54h69l-54 54h-65m68 0-29-75m98 75-27-75h25"/></g><path fill="#e38150" d="M171 44h31v11h-31zM125 67h52v22h-52z"/>',
   '<path fill="#59bd99" d="M175 57h90v97h-90z"/><path fill="#398677" d="M163 44h114v19H163zm7 105h100v12H170z"/><path fill="#122f48" d="M183 75h74v11h-74z"/><path fill="#ffdf95" d="M196 81h48l6 36h-48z"/><path stroke="#ab6537" stroke-width="3" fill="none" d="m197 83 28 18 20-18"/>',
   '<g stroke="#ffb658" stroke-width="10" fill="none"><path d="m172 51 10 103m83-104-10 103m-69-44-18 52m87-52 16 52M176 60h86M176 79h86"/><path stroke="#fbe2a1" d="M161 108h118m-104-10h90"/></g>',
   '<path fill="#ffde9e" d="M126 44h188v102H126z"/><path fill="#427781" d="M132 50h176v90H132z"/><circle cx="248" cy="79" r="17" fill="#ffd88c"/><path fill="#143e47" d="M132 113l57-22 31 9 42-15 46 27v28H132z"/><path fill="#8abeb7" d="M132 121h176v19H132z"/><path fill="#efaa55" d="M144 146h9v18h-9zm143 0h9v18h-9z"/>'
 ];
 const viewer='<g fill="#0b2430"><path d="M111 191v-20q3-12 17-12h38q14 0 16 12v20m25 0v-20q4-15 17-15h37q17 0 19 16v19m16 0v-18q0-10 11-10h28v28"/><circle cx="145" cy="148" r="17"/><circle cx="321" cy="149" r="15"/></g>'+
   '<g class="rlVisitor"><circle cx="242" cy="137" r="17" fill="#b07641"/><path fill="#e7a651" d="M223 129q4-19 25-14 11 3 13 16l-29-2zM215 174q3-23 28-23t28 23z"/><path fill="#563f38" d="M214 165h58v26h-58z"/></g>';
 return '<svg viewBox="0 0 440 210" aria-hidden="true" focusable="false"><path fill="#0d2938" d="M0 0h440v210H0z"/>'+
   '<path fill="#20505e" d="M95 20h248v169H95z"/><path stroke="#7f9c93" stroke-dasharray="9 9" stroke-width="12" d="M60 8v186M380 8v186"/>'+
   object[i==null?4:i]+(i==null?viewer:'')+'</svg>'
}
