'use strict';
// Pixel landscape. Fixed pixel grid gives each module a reproducible view.
function draw(canvas, chapter=0){
 const cw=canvas.clientWidth,ch=canvas.clientHeight;if(!cw||!ch)return;const ref=chapter+'-'+cw+'-'+ch;if(canvas.dataset.scene===ref)return;let ctx;try{ctx=canvas.getContext('2d',{willReadFrequently:true,alpha:false})}catch(e){return}if(!ctx)return;canvas.dataset.scene=ref
 const W=528,H=104
 canvas.width=W;canvas.height=H
 let seed=68+chapter*739
 const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)
 function rect(color,x,y,w=1,h=1){ctx.fillStyle=color;ctx.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
 function line(c,x,y,u,v,size=1){const n=Math.max(Math.abs(x-u),Math.abs(y-v),1);for(let i=0;i<=n;i++)rect(c,x+(u-x)*i/n,y+(v-y)*i/n,size,size)}
 function grad(c,x,y,u,v){let a=ctx.createLinearGradient(x,y,u,v);c.forEach(([p,t])=>a.addColorStop(p,t));return a}
 const X=381+chapter*3,Y=49-chapter*2
 let sky=grad([[0,'#302440'],[.11,'#5e345a'],[.28,'#b24d60'],[.435,'#fb7350'],[.58,'#ffb457'],[.76,'#ffc460'],[1,'#481c40']],0,0,0,H)
 rect(sky,0,0,W,H)
 let light=ctx.createRadialGradient(X,Y,0,X,Y,105)
 light.addColorStop(0,'#ffea80');light.addColorStop(.24,'#ff9b3885');light.addColorStop(1,'#ff672000')
 rect(light,0,0,W,H)
 for(let i=0;i<115;i++){
   let x=Math.floor(rand()*W),y=Math.floor(rand()*32)
   if(Math.abs(x-X)<37&&y>20)continue
   rect(['#fff9d6a0','#fff2c05c','#fffacf70','#fff8ddb2'][i%4],x,y)
   if(i%18===0){rect('#ffe7c951',x-1,y,3,1);rect('#ffeab455',x,y-1,1,3)}
 }
 function cloud(x,y,w,h,tint,edge){
   let points=Array.from({length:Math.floor(w/4)},()=>rand())
   for(let i=0;i<w;i++){
    const p=i/w, q=Math.min(points.length-1,Math.floor(i/4))
    const depth=Math.floor((Math.sin(p*Math.PI)*.74+points[q]*.26)*h)
    const b=Math.floor(Math.sin(p*8)*h*.16)
    rect(tint,x+i,y-depth+b,1,depth+1)
    if(rand()>.16&&p>.36)rect(edge,x+i,y+b+1)
   }
   for(let i=0;i<8;i++)rect(edge,x+rand()*w-7,y+rand()*5+2,rand()*w*.18+1)
 }
 for(let i=0;i<38;i++){
    const x=rand()*W,y=14+rand()*42
    if(Math.abs(x-X)<60)continue
    cloud(x,y,10+Math.floor(rand()*56),rand()*6,y>32?'#e4655844':'#78396054','#ff956849')
 }
 cloud(262,26,68,6,'#ac4d60','#ee735c')
 cloud(301,32,49,3,'#da5856','#ff875b')
 cloud(184,13,91,9,'#493153','#ab5362')
 cloud(420,20,76,6,'#7c3d58','#db615c')
 cloud(465,13,70,7,'#513053','#a44159')
 for(let j=0;j<20;j++)rect('#ffd17d55',288+rand()*178,40+rand()*22,rand()*25)
 const sx=Math.max(.65,Math.min(1.45,(canvas.clientHeight||H)*W/(canvas.clientWidth||W)/H))
 const sun=grad([[0,'#fffed4'],[.5,'#fff7ad'],[1,'#ffbd50']],0,Y-21,0,Y+21)
 for(let j=-20;j<=20;j++){
   const d=Math.round(Math.sqrt(420-j*j)*sx)
   rect(sun,X-d,Y+j,d*2+1)
 }
 for(const [x,y,w] of [[-36,4,22],[-52,6,36],[6,9,38],[12,10,26],[-27,14,39],[-21,16,47],[4,-3,26]])rect('#ffbb6585',X+x,Y+y,w)
 function height(points,x){
   let i=1
   while(i<points.length-1&&x>points[i][0])i++
   const [ax,ay]=points[i-1],[bx,by]=points[i]
   return ay+(by-ay)*(x-ax)/(bx-ax)
 }
 function ridge(points,tint,jitter,shadow,highlight){
   let arr=[],delta=0
   for(let x=0;x<W;x++){
     delta=delta*.72+(rand()-.5)*jitter
     let y=arr[x]=Math.floor(height(points,x)+delta)
     rect(tint,x,y,1,H-y)
     if(shadow&&rand()>.4){
       let towards=x<X?-1:1,n=3+rand()*10
       for(let j=1;j<n;j++)if(rand()>.26)rect(shadow,x+towards*Math.floor(j*.65),y+j,1,2)
     }
     if(highlight&&rand()>.58)rect(highlight,x,y,1,1+rand()*2)
   }
   return arr
 }
 ridge([[0,37],[218,52],[249,41],[287,52],[304,46],[318,53],[337,43],[352,51],[361,52],[379,62],[391,60],[411,46],[420,50],[440,38],[459,52],[485,38],[528,53]],'#cb5252',2,'#ac435045','#f9815c88')
 ridge([[0,75],[202,42],[240,60],[270,40],[282,47],[293,46],[315,60],[327,55],[348,65],[362,63],[385,71],[409,57],[421,58],[433,46],[473,68],[510,33],[528,48]],'#943854',2,'#692d4a84','#bd4a50')
 ridge([[0,75],[232,53],[281,61],[299,54],[316,62],[336,70],[350,68],[380,77],[413,63],[427,64],[452,56],[472,52],[503,55],[528,45]],'#612d4a',2,'#5b2249','#7c354b')
 const tree=(x,y,n,c)=>{
   let r=n*.17
   rect(c,x,y-n,1,n+1)
   for(let k=2;k<n*.9;k++){
    let w=Math.max(0,Math.floor((k/n*r)*(1-(k%Math.max(3,Math.floor(n/5)))/n*2)+rand()*.85))
    rect(c,x-w,y-n+k,2*w+1)
    if(rand()>.64)rect(c,x-w-1,y-n+k+1,1+rand()*2)
    if(rand()>.5)rect(c,x+w,y-n+k+1,1+rand())
   }
 }
 const far=ridge([[0,40],[200,63],[270,65],[301,72],[336,74],[350,78],[372,79],[389,80],[435,72],[474,66],[528,56]],'#3c223b',1.2)
 for(let x=214;x<W;x+=1+Math.floor(rand()*3))tree(x,far[x]+1,3+rand()*9*Math.min(1,Math.abs(X-x)*.01),'#3c223b')
 rect(grad([[0,'#e96556'],[.35,'#9b3c58'],[1,'#34213f']],0,80,0,H),0,80,W,H-80)
 for(let i=0;i<440;i++){
   let x=282+rand()*174,y=80+rand()*24
   rect(Math.abs(x-X)<(rand()*19+4)?(rand()>.5?'#ffcd72':'#ff964b'):(rand()>.55?'#3f234254':'#e5555555'),x,y,1+rand()*10)
 }
 const bank=ridge([[0,55],[181,75],[235,61],[267,69],[288,71],[313,81],[346,84],[359,90],[368,101],[375,109],[390,106],[403,93],[425,87],[438,76],[455,72],[473,71],[491,67],[528,63]],'#211a32',1.5)
 for(let x=185;x<W;x+=2+Math.floor(rand()*4)){
  if((x>345&&x<425)||(x>445&&x<479))continue
  tree(x,bank[x]+3,5+Math.floor(rand()*(Math.abs(x-X)*.13)),'#211a32')
 }
 const ink='#110f20',rim='#522339'
 // Timber lookout with lit windows, balcony, ladder and aerial
 const T=459
 for(let x of [-10,8])rect(ink,T+x,44,3,32)
 for(let y=47;y<70;y+=11){
   line(ink,T-9,y,T+9,y+10,1.7);line(ink,T+9,y,T-9,y+10,1.7)
   rect(ink,T-10,y+10,21)
 }
 for(let i=0;i<2;i++){
  const y=49+i*12,x=i===0?T+13:T-14,u=i===0?T-13:T+13
  line(ink,x,y,u,y+12,1.6);line(ink,x,y-3,u,y+9)
  for(let n=0;n<27;n+=4)rect(ink,Math.floor(x+(u-x)*n/27),y+n*12/27-3,1,4)
 }
 rect(ink,T-16,43,33,3)
 rect(ink,T-11,32,22,12)
 rect(rim,T-10,32,1,10)
 rect('#c95536',T-10,34,20,5)
 for(let i=0;i<4;i++){
   rect(i===3?'#fb7936':'#ffb645',T-10+i*5,34,4,4)
   rect('#ffdc78',T-10+i*5,36,3,2)
   rect(ink,T-6+i*5,33,1,6)
 }
 rect(ink,T-14,31,29,2)
 for(let i=0;i<=6;i++)rect(ink,T-13+i*2,31-i,27-i*4)
 rect('#452139',T-8,28,8)
 rect(ink,T-16,39,33)
 for(let i=-16;i<=16;i+=4)rect(ink,T+i,39,1,5)
 rect(ink,T-6,13,1,18);rect(ink,T+7,20,1,11)
 rect(ink,T-8,18,5);rect(ink,T-10,22,8)
 rect('#ff6445',T-6,12,2,2);rect('#ffe284',T-6,12)
 rect(ink,T+5,23,4,1)
 for(let x=472;x<W;x++){
  const u=(x-472)/66
  let y=37+13*u+Math.sin(u*Math.PI)*6
  rect(ink,x,y);rect(ink,x,y+3)
 }
 for(let i=0;i<5;i++){
  let x=338+Math.floor(rand()*25),y=18+Math.floor(rand()*17)
  rect('#402235',x,y,2);rect('#402235',x+2,y+1);rect('#402235',x+3,y,2)
 }
 const near=ridge([[0,88],[170,75],[225,81],[258,78],[308,90],[338,97],[368,109],[403,106],[422,95],[446,88],[472,81],[491,78],[528,65]],ink,1.7)
 for(let x=205;x<W;x+=2+Math.floor(rand()*6)){
   if(x>338&&x<422)continue
   tree(x,near[x]+5,Math.round(6+rand()*13),ink)
 }
 for(const [x,h] of [[212,53],[227,36],[255,41],[265,18],[273,27],[285,21],[296,34],[310,15],[324,20],[341,12],[424,17],[437,23],[477,18],[485,30],[497,43],[506,32],[513,60],[523,50],[527,39]])tree(x,near[x]+3,h,ink)
 // Keep copy on the left legible.
 rect(grad([[0,'#191821'],[.245,'#191821'],[.34,'#191821fa'],[.42,'#191821db'],[.5,'#19182185'],[.59,'#19182124'],[.68,'#19182100']],0,0,W,0),0,0,W,H)
 for(let i=0;i<45;i++)rect('#ffddd948',164+rand()*127,rand()*72)
}

;window.pulseLoaded++;
