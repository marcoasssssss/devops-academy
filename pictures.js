'use strict';
Object.assign(paths,{
 home:'<path d="M3 10 12 3 21 10V21H15V14H9V21H3Z"/>',
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 left:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 next:'<path d="m9 6 6 6-6 6"/>',
 edit:'<path d="m4 16 12-12a2.8 2.8 0 0 1 4 4L8 20l-5 1zm10-10 4 4M13 21h8"/>',
 mark:'<path d="M6 3H18a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z"/>',
 stack:'<path d="m12 3 10 5-10 5L2 8ZM2 12l10 5 10-5M2 16l10 5 10-5"/>'
})
const pictures=(()=>{
 const art=[
 ['Лиса','#3c3246','#ff803a','#ffb58c',pixel],
 ['Кот','#383450','#aaa2fc','#fad0d3',[
 '................','..OO........OO..','..OOO......OOO..','..OYOO....OOYO..','..OYYOOOOOOYYO..','..OOOOOOOOOOOO..','.OOOOOOOOOOOOOO.','.OOBBOOOOOOBBOO.','.OOBBOOYYOOBBOO.','.OOOOWWBBWWOOOO.','..OOWWWWWWWWOO..','...OOWWWWWWOO...','....OOOWWOOO....','...OOOOOOOOOO...','..OOOOWWW WOOOO..'.replace(' ',''),'..OOOOWWWWOOOO..']],
 ['Лягушка','#183d3a','#67d795','#fa9d8e',[
 '................','................','...OOO....OOO...','..OWWWO..OWWWO..','..OWBWO..OWBWO..','.OOWBWOOOO WBWOO.'.replace(' ',''),'.OOOOOOOOOOOOOO.','OOOOOOOOOOOOOOOO','OOYYOOOOOOOOYYOO','OOOOOBBBBBBOOOOO','.OOOWWWWWWWWOOO.','..OWWWWWWWWWWO..','....OOOOOOOO....','...OOOWWWWOOO...','..OOOWWWWWWOOO..','..OOOWWWWWWOOO..']],
 ['Пингвин','#2b495e','#141829','#ffb03d',[
 '................','......OOOO......','....OOOOOOOO....','...OOOOOOOOOO...','..OOOWWOOWWOOO..','..OOWWWWWWWWOO..','..OOWBBWWBBWOO..','..OOWBBWWBBWOO..','..OOWWYYYYWWOO..','..OOWWWYYWWWOO..','..OOWWWWWWWWOO..','..OOOWWWWWWOOO..','.OOOOWWWWWWOOOO.','.OOOWWWWWWWWOOO.','OOOOWWWWWWWWOOOO','OOOOWWWWWWWWOOOO']],
 ['Робот','#22324a','#4caffc','#ffd777',[
 '.......YY.......','.......YY.......','.......OO.......','...OOOOOOOOOO...','..OOOOOOOOOOOO..','..OBBBBBBBBBBO..','.YOBBWWBBWWBBOY.','.YOBBWWBBWWBBOY.','.YOBBBBBBBBBBOY.','..OOOOOOOOOOOO..','..OOOOOBBOOOOO..','...OOOOOOOOOO...','......BBBB......','...OOOOOOOOOO...','..OOOOWWOOOOOO..','..OOOOWWOOOOOO..']],
 ['Медведь','#513539','#ce8666','#ffd5a1',[
 '................','..OOO......OOO..','.OYYYO....OYYYO.','.OYYOOOOOOOOYYO.','.OOOOOOOOOOOOOO.','..OOOOOOOOOOOO..','.OOOOOOOOOOOOOO.','.OOOBBOOOOBBOOO.','.OOOBBYYYYBBOOO.','.OOOOYYBBYYOOOO.','..OOOYYYYYYOOO..','...OOOOOOOOOO...','....OOOOOOOO....','...OOOYYYYOOO...','..OOOYYYYYYOOO..','..OOOYYYYYYOOO..']]
 ]
 function face(index){
  if(!index)return avatar
  const [,bg,main,accent,map]=art[index],colors={O:main,Y:accent,W:'#fff2d6',B:'#191728'}
  let paths={O:'',Y:'',W:'',B:''}
  map.forEach((row,y)=>[...row].forEach((letter,x)=>{if(colors[letter])paths[letter]+='M'+x+' '+y+'h1v1h-1Z'}))
  return '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" style="background:'+bg+'">'+Object.keys(paths).map(k=>'<path d="'+paths[k]+'" fill="'+colors[k]+'"/>').join('')+'</svg>'
 }
 // Six original sprites, each drawn on a small integer grid.
 function sprite(i){
  const [ink,shade,mid,light,hi]=[
   ['#191725','#904927','#fa9146','#ffc56f','#fff2c2'],
   ['#141e38','#1c5792','#2b9bdf','#58dafe','#b1ffff'],
   ['#241a25','#92363b','#f45240','#ff8664','#ffcb91'],
   ['#0f1b33','#1958b7','#2387f1','#58c5ff','#bafafa'],
   ['#272038','#ac3c30','#ff642e','#ffad45','#ffe390'],
   ['#191731','#493bad','#716df3','#aaa3ff','#e1e2ff']
  ][i]
  let out=''
  function box(x,y,w,h,c){out+=`<path fill="${c}" d="M${x} ${y}h${w}v${h}h-${w}Z"/>`}
  function line(x,y,x2,y2,c,t=1){
    const steps=Math.max(1,Math.abs(x2-x),Math.abs(y2-y))
    for(let n=0;n<=steps;n++)box(Math.round(x+(x2-x)*n/steps),Math.round(y+(y2-y)*n/steps),t,t,c)
  }
  function gem(x,y,r){
    box(x-r,y-r+1,r*2+1,r*2-1,shade);box(x-r+1,y-r,r*2-1,r*2+1,mid)
    box(x-r+1,y-r+1,2*r-1,r*2-1,light);box(x-r+2,y-r+2,2*r-3,r*2-3,ink)
    box(x-1,y-1,2,2,hi)
  }
  out+='<g opacity=".65">'
  for(const [x,y,t] of [[6,17,1],[9,9,3],[7,32,1],[37,5,1],[44,12,1],[43,28,3],[38,34,1],[14,4,1],[3,23,1]]){box(x,y,t,1,light);if(t>1)box(x+1,y-1,1,3,light)}
  out+='</g>'
  if(i===0){
   box(21,27,9,6,shade);box(23,29,6,3,mid);box(16,32,19,2,light);box(14,34,23,1,shade)
   box(11,10,29,17,shade);box(12,9,27,19,mid);box(11,8,28,18,light);box(12,7,26,2,hi);box(13,10,24,14,ink)
   for(let j=12;j<24;j+=2)box(14,j,22,1,'#2d2429')
   line(17,13,20,16,mid,2);line(20,16,17,19,mid,2);box(24,19,7,2,hi);box(34,25,3,1,ink)
  }else if(i===1){
   for(let y=-13;y<=13;y++){
    let w=Math.round(Math.sqrt(169-y*y)),v=Math.round(w*.48)
    box(25-w,20+y,w*2+1,1,ink)
    ;[-w,w,-v,v].forEach(x=>box(25+x,20+y,2,1,x>0?mid:light))
    if([0,-7,7,-13,13].includes(y))box(25-w,20+y,w*2+1,1,light)
   }
   line(9,27,34,9,hi);line(34,9,40,9,hi);line(40,9,41,12,hi)
   line(41,12,17,30,light);line(17,30,9,30,light);box(9,27,1,3,hi)
   gem(36,9,3);gem(13,29,3)
  }else if(i===2){
   box(16,8,3,23,mid);box(17,8,1,23,light)
   line(19,24,34,15,shade,3);line(19,23,34,14,mid,2);box(34,9,3,7,mid)
   gem(17,9,4);gem(17,30,4);gem(35,10,4)
  }else if(i===3){
   for(const [x,y] of [[22,6],[12,13],[22,13],[32,13],[12,20],[22,20],[32,20]]){
    box(x,y,9,6,mid);box(x,y,9,1,light);for(let n=1;n<9;n+=2)box(x+n,y+2,1,4,shade)
   }
   box(8,27,36,2,hi);box(10,29,32,2,mid);box(13,31,26,2,shade);box(19,33,12,1,shade);box(16,29,3,1,hi)
  }else if(i===4){
   for(let y=0;y<21;y++){
    const r=Math.min(6,Math.floor((y+1)*.65))
    box(25-r,4+y,r*2+1,1,y<7?mid:'#ffe3c3')
    box(25+Math.floor(r*.5),4+y,Math.ceil(r*.5)+1,1,y<7?shade:'#c68973')
    if(y>=14){box(19-(y-14),4+y,y-13,1,mid);box(31,4+y,y-13,1,shade)}
   }
   box(19,25,13,2,shade);box(21,27,9,2,mid);box(22,29,7,2,light);box(24,31,3,3,hi);box(25,34,1,2,hi)
   gem(25,15,3);box(24,14,3,3,'#63dcff')
  }else{
   const ring=[[25,7],[37,14],[37,26],[25,33],[13,26],[13,14]]
   ring.forEach(([x,y],j)=>{line(x,y,...ring[(j+1)%6],light);line(x,y,25,20,mid,2)})
   ring.forEach(([x,y])=>gem(x,y,3));gem(25,20,5);box(24,19,3,3,light)
  }
  return `<svg aria-hidden="true" class="sprite" viewBox="0 0 50 40" shape-rendering="crispEdges">${out}</svg>`
 }
 return {face,art,sprites:modules.map((m,i)=>sprite(i))}
})()

;window.pulseLoaded++;
