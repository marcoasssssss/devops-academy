'use strict';

const lab=document.createElement('div')
lab.id='lab';lab.hidden=true;lab.innerHTML=window.pulseView;document.body.appendChild(lab)
const $=q=>document.querySelector(q),$$=q=>Array.from(document.querySelectorAll(q))
const escape=str=>String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const rich=str=>escape(str).replace(/~([^~]+)~/g,'<code>$1</code>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
const cmd=$('#command'), term=$('#console'),modal=$('#modal'),body=$('#modalBody')
const PREFIX='pulse-academy-v1.'
let ephemeral={},storage=true
function readSaved(key,def){
 try{return JSON.parse(localStorage.getItem(PREFIX+key)??'null')??def}catch{storage=false;return ephemeral[key]??def}
}
function save(key,value){
 ephemeral[key]=value
 try{localStorage.setItem(PREFIX+key,JSON.stringify(value))}
 catch{if(storage)toast('Хранилище браузера недоступно. Прогресс останется только до перезагрузки.');storage=false}
}
let current=readSaved('current',0)
if(!Number.isInteger(current)||!lessons[current])current=0
let lesson,session,tab,showHints=false,refGroup=0,historyIndex=0,pending='',expanded=new Set([lessons[current].group]),toastTimer
const saved=readSaved('completed',[]);let solved=new Set(Array.isArray(saved)?saved.filter(v=>Number.isInteger(v)&&lessons[v]):[])
const totalXP=()=>lessons.reduce((t,l)=>t+(solved.has(l.id)?l.xp:0),0)
const totalIn=n=>lessons.filter(l=>l.group===n&&solved.has(l.id)).length
function toast(text){
 const t=$('#toast');t.hidden=false;t.textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3200)
}
function keep(){
 session.entries=session.entries.slice(-45)
 session.draft=cmd.value
 save('task.'+current,session)
}
function focusInput(){cmd.focus({preventScroll:true});term.scrollTop=term.scrollHeight}
function centerCurrent(){
 const list=$('.sidebody'),active=$('.lesson.active')
 if(!active)return
 const {top,bottom}=active.getBoundingClientRect(),box=list.getBoundingClientRect()
 if(top<box.top||bottom>box.bottom)list.scrollTop+=top-box.top-list.clientHeight*.35
}
function menu(flag){
 document.body.classList.toggle('menu-open',flag)
 $('#mobileMenu').setAttribute('aria-expanded',String(flag))
 if(flag){centerCurrent();$('#closeNav').focus({preventScroll:true})}
}
function stats(){
 const n=solved.size,pct=Math.round(n*100/lessons.length)
 $('#counter').textContent=n+' из 30 заданий'
 $('#pct').textContent=pct+'%'
 $('#progress').style.width=pct+'%'
 $('#xpNum').textContent=totalXP()+' XP'
 $('#course').innerHTML=modules.map((m,i)=>{
  const count=totalIn(i),open=expanded.has(i)
  return '<div class="module"><button data-module="'+i+'" class="modulehead" aria-controls="group'+i+'" aria-expanded="'+open+'">'+tech(i)+escape(m)+'<span class="count '+(count===5?'full':'')+'">'+count+'/5</span>'+icon('down',17)+'</button><div class="lessons" id="group'+i+'" '+(open?'':'hidden')+'>'+
    lessons.filter(l=>l.group===i).map(l=>{
      const active=l.id===current,passed=solved.has(l.id)
      return '<button class="lesson '+(active?'active':'')+'" data-lesson="'+l.id+'" '+(active?'aria-current="step"':'')+'><i aria-label="'+(passed?'Выполнено':'')+'" class="node '+(passed?'passed':'')+'">'+(passed?icon('check',12):'')+'</i>'+l.title+'</button>'
    }).join('')+'</div></div>'
 }).join('')
}
function head(){
 $('#modName').textContent=modules[lesson.group]
 $('#lessonNum').textContent='Задание '+(current%5+1)+' из 5'
 $('#title').textContent=lesson.title
 const lev=lesson.level
 $('#meta').innerHTML='<span><i class="bars '+['easy','medium','hard'][lev]+'"><b></b><b></b><b></b></i>'+levels[lev]+'</span><span>'+icon('time',17)+lesson.min+' мин</span><span class="reward">'+icon('bolt',17)+'+'+lesson.xp+' XP</span>'+(solved.has(current)?'<span class="finished">'+icon('checkcircle',16)+'Пройдено</span>':'')
 document.title=lesson.title+' · DevOps Academy'
}
function selectTab(name){
 tab=name
 for(const el of $$('#tabs button')){
  const active=el.id===name
  el.classList.toggle('on',active);el.setAttribute('aria-selected',active);el.tabIndex=active?0:-1
 }
 $('#description').setAttribute('aria-labelledby',name)
 $('#description').innerHTML=rich(lesson[name])+(name==='theory'?'<a class="readMore" href="#theory/'+(current+1)+'">'+icon('book',17)+'Читать полный разбор'+icon('arrow',17)+'</a>':'')
}
function hint(open){
 showHints=open
 $('#tip').hidden=!open
 $('#hint').setAttribute('aria-expanded',open)
 if(open)$('#tip').innerHTML='<div class="tipTitle">С чего начать</div>'+rich(lesson.hint)+'<details><summary>Показать решение</summary>'+
 lesson.answer.split('\n').map((c,i)=>'<div class="step"><code>'+escape(c)+'</code><button data-step="'+i+'">Вставить</button></div>').join('')+'</details>'
}
function symbol(path){
 return '<span class="userhost">student@devops</span><span>:</span><span class="path">'+escape(path)+'</span><span class="dollar">$&nbsp;</span>'
}
function printEntry(v){
 let html=escape(v.out)
 if(v.cmd.startsWith('ls'))html=html.replace(/(\S+\.log|\.gitlab-ci\.yml|[^ ]+\.json|Dockerfile|compose\.yaml|reports)(?=\s|$)/g,'<span class="fname">$1</span>')
 return '<div class="entry"><div class="echo">'+symbol(v.p)+escape(v.cmd)+'</div>'+(v.out?'<div class="out '+(v.error?'err':'')+'">'+html+'</div>':'')+(v.notice?'<div class="outputnote">'+escape(v.notice)+'</div>':'')+'</div>'
}
function terminal(){
 $('#output').innerHTML=session.entries.map(printEntry).join('')
 $('#prompt').innerHTML=symbol(prompt(session.s))
 historyIndex=session.s.history.length
 pending=''
 term.scrollTop=term.scrollHeight
}
function actionLabel(){
 const done=session.s.done
 $('#check').innerHTML=done?(solved.size===30?icon('cup')+'Итоги курса':'Следующее задание'):icon('checkcircle',20)+'Проверить'
}
function result(message='',success=false,newXP=0){
 const box=$('#feedback')
 box.hidden=!message
 box.className=success?'ok':''
 box.innerHTML=message?(icon(success?'checkcircle':'info',20)+'<div>'+(success?'<b>Задание выполнено'+(newXP?' · +'+newXP+' XP':'')+'</b>':'')+escape(message)+'</div>'):''
}
function openLesson(n,reset=false,first=false){
 if(!first&&!reset&&session)keep()
 current=n;lesson=lessons[n]
 session=reset?initialSession(n):readSaved('task.'+n,null)||initialSession(n)
 if(!session.s||session.s.id!==n||!Array.isArray(session.s.history)||!Array.isArray(session.entries)||!session.entries.every(item=>item&&typeof item.cmd==='string'&&typeof item.out==='string'))session=initialSession(n)
 expanded=new Set([lesson.group])
 menu(false)
 save('current',n);stats();head();draw($('#vista'),lesson.group)
 selectTab('task');hint(false)
 cmd.value=session.draft||''
 terminal();actionLabel();result(session.s.done?lesson.why:'',true)
 if(reset)keep()
 if(!first)window.scrollTo(0,0)
 if(window.matchMedia && window.matchMedia('(pointer:fine)').matches)focusInput()
 requestAnimationFrame(()=>{centerCurrent();term.scrollTop=term.scrollHeight})
}
function execute(){
 const raw=cmd.value.trim()
 if(!raw){focusInput();return}
 const p=prompt(session.s)
 const r=run(session.s,raw)
 if(r.clear)session.entries=[]
 else session.entries.push({p,cmd:raw,...r})
 cmd.value=''
 if(!session.s.done)result()
 keep();terminal();focusInput()
}
function check(){
 if(document.body.classList.contains('expanded'))zoom(false)
 if(session.s.done){
   if(solved.size===30){popup('awards');return}
   const next=lessons.find(l=>l.id>current&&!solved.has(l.id))||lessons.find(l=>!solved.has(l.id))
   academy.go('practice/'+(next.id+1));return
 }
 if(cmd.value.trim())execute()
 const msg=verify(session.s)
 if(msg){result(msg);focusInput()}
 else{
   const award=solved.has(current)?0:lesson.xp
   session.s.done=true
   solved.add(current);save('completed',[...solved]);keep()
   stats();head();actionLabel();hint(false);result(lesson.why,true,award)
   if(totalIn(lesson.group)===5&&award)toast('Достижение получено · '+trophies[lesson.group])
 }
 $('#actions').scrollIntoView({block:'nearest',behavior:'instant'})
}
function clear(){
 session.entries=[];terminal();keep();focusInput()
}
function insert(text){
 if(modal.open)modal.close()
 if($('#shell').hidden)academy.go('practice/'+(current+1))
 cmd.value=text
 $('#line').scrollIntoView({block:'nearest'})
 focusInput();cmd.setSelectionRange(text.length,text.length)
 keep()
}
function complete(){
 const before=cmd.value.slice(0,cmd.selectionStart),after=cmd.value.slice(cmd.selectionEnd),frag=before.split(/\s/).pop()
 if(!frag)return
 const files=[...Object.keys(session.s.files),...session.s.dirs].filter(p=>p.startsWith(session.s.cwd+'/')).map(p=>p.slice(session.s.cwd.length+1))
 const names=reference[lesson.group].flatMap(([s])=>s.split(' '))
 const pool=[...new Set(['echo','awk','cat','tail','grep','head','history','help','pwd','ls','mkdir','chmod','clear','cd','git','docker','glab','kubectl',...names,...files])]
 let found=pool.filter(x=>x.startsWith(frag)&&x!==frag)
 if(found.length===1){
  cmd.value=before.slice(0,-frag.length)+found[0]+after
  const p=cmd.value.length-after.length;cmd.setSelectionRange(p,p)
 }else if(found.length)toast(found.slice(0,7).join('   ·   '))
 else toast('Нет подходящих продолжений')
}

;window.pulseLoaded++;
