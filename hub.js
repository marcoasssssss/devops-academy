'use strict';
const academy=(()=>{
 const hub=$('#hub'),shell=$('#shell')
 const topics=['Разбери логи и настрой права доступа к файлам.','Проверь IP-адреса, маршруты, порты и ответы HTTP.','Создай ветку, проверь изменения и выполни слияние.','Собери образ и запусти приложение в контейнере.','Найди причину сбоя и восстанови пайплайн.','Проверь состояние Pod и откати обновление.']
 const colors=['#ffa453','#48c9ff','#ff614f','#348dfd','#ff844e','#9886ff']
 const num=n=>String(n+1).padStart(2,'0')
 function items(key){
   const ids=readSaved(key,[])
   return new Set(Array.isArray(ids)?ids.filter(i=>Number.isInteger(i)&&lessons[i]):[])
 }
 const books=items('bookmarks'),seen=items('studied'),quizzes=items('quizzes')
 const initial=readSaved('student',{})||{}
 const user={
  name:typeof initial.name==='string'?initial.name.trim().slice(0,32):'',
  image:Number.isInteger(initial.image)&&pictures.art[initial.image]?initial.image:0
 }
 const face=()=>pictures.face(user.image)
 const started=()=>solved.size>0||current!==0||session.s.history.length>0||cmd.value!==''
 const currentReading=()=>{const id=readSaved('article',-1);return Number.isInteger(id)&&lessons[id]?id:null}
 const countQuick=()=>{try{const q=JSON.parse(localStorage.getItem('pulse-quick-v1'));return lessons.filter(l=>q&&q.done&&q.done[l.id]).length}catch{return 0}}
 const start=(group=-1)=>{
   const list=group===-1?lessons:lessons.filter(l=>l.group===group)
   if(list.includes(lesson)&&(!solved.has(current)||!session.s.done))return current
   const target=list.find(l=>l.id>current&&!solved.has(l.id))||list.find(l=>!solved.has(l.id))
   return target?target.id:list[0].id
 }
 const progress=(value,total=30)=>`<div class="track" role="progressbar" aria-label="Выполнено заданий" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${total}"><div style="width:${value*100/total}%"></div></div>`
 const link=(to,caption,ico='arrow',cls='primary')=>`<a href="#${to}" class="${cls}">${caption}${ico?icon(ico,18):''}</a>`
 const practice=(id=start(),caption='')=>link('practice/'+(id+1),caption||(solved.size===30?'Повторить курс':started()?'Продолжить':'Начать практику'))
 const goBook=id=>link('theory/'+(id+1),chapters[id][0],'next','bookmarkRow')
 function home(){
  const target=start(),last=currentReading(),complete=solved.size===30
  const heading=complete?'Курс пройден!':'От Linux до Kubernetes'
  const text=complete?'Ты выполнил все 30 заданий. Возвращайся к любому модулю и повторяй команды в своём темпе.':started()?'Следующее задание в модуле «'+modules[lessons[target].group]+'» — «'+lessons[target].title+'». '+(storage?'Прогресс сохранён в этом браузере.':'Сохранение недоступно до перезагрузки.'):'Сервис Pulse возвращает ошибку 503. Найди причину в логах и пройди весь путь до релиза в Kubernetes.'
  hub.innerHTML=`<section class="banner">
   <canvas id="sunset" width="528" height="104" aria-hidden="true"></canvas>
   <div class="coverText">
    <div class="eyebrow"><span class="spark"></span>Практический курс DevOps</div>
    <h1>${heading}</h1><p>${escape(text)}</p>
    <div class="linkRow">${practice(target)}${link('theory',icon('book',18)+'Изучить теорию','','secondary')}</div>
   </div>
  </section>
  <div class="sectionTitle"><h2>Программа курса</h2>
   <a class="overall" href="#profile">${progress(solved.size)}<span><b>${solved.size}</b> из 30 заданий</span>${icon('next',16)}</a>
  </div>
  <div class="tiles">${modules.map((m,i)=>{
    const solvedHere=totalIn(i)
    return `<section class="tile" style="--tone:${colors[i]}">
     ${pictures.sprites[i]}<div class="moduleNo">Модуль ${num(i)}${solvedHere===5?icon('checkcircle',15):''}</div>
     <h3><a href="#practice/${start(i)+1}">${m}</a></h3>
     <p>${topics[i]}</p>
     <div class="tileFoot"><a href="#theory/m${i+1}" aria-label="Теория · ${m}">${icon('book',16)} Теория</a>
      <span>${icon('lab',16)} ${solvedHere}/5 заданий</span>
      <i>${icon('arrow',18)}</i>
     </div>
    </section>`
   }).join('')}</div>
   <div class="resources">
    <a class="quicklink" href="quick.html">${icon('bolt',21)}<span><b>Разминка</b>${countQuick()} из 30 карточек</span>${icon('next',18)}</a>
    <a href="#theory/${(last===null?target:last)+1}">${icon('book',21)}<span><b>${last===null?'Первый разбор':'Продолжить чтение'}</b>${chapters[last===null?target:last][0]}</span>${icon('next',18)}</a>
    <button data-action="reference">${icon('file',21)}<span><b>Справочник</b>Команды и примеры</span>${icon('next',18)}</button>
   </div>`
  draw($('#sunset'),0)
  return 'Главная'
 }
 function go(path){
  const hash='#'+path
  if(hash!==location.hash){
    try{history.pushState(null,'',hash)}catch{location.hash=hash;return}
  }
  render()
 }
 let previous=''
 function render(){
  const hash=location.hash
  previous=hash
  const [,page='home',part='']=hash.match(/^#(home|practice|theory|profile)(?:\/(m?[0-9]{1,2}|saved|unread))?$/)||[]
  const id=Number(part)-1
  const focusPage=page==='practice'
  menu(false)
  if(document.body.classList.contains('expanded'))zoom(false)
  if(modal.open)modal.close()
  if(!shell.hidden)keep()
  shell.hidden=!focusPage;hub.hidden=focusPage
  document.body.dataset.page=page
  for(const button of $$('#top [data-route]')){
    const selected=button.dataset.route===page
    button.classList.toggle('current',selected)
    if(selected)button.setAttribute('aria-current','page')
    else button.removeAttribute('aria-current')
  }
  $('#avatar').innerHTML=face()
  let label=''
  if(focusPage){
    hub.innerHTML=''
    const n=lessons[id]?id:current
    if(n!==current)openLesson(n)
    else{
      if(part)selectTab('task')
      head();draw($('#vista'),lesson.group)
      requestAnimationFrame(()=>{centerCurrent();term.scrollTop=term.scrollHeight})
      if(window.matchMedia&&window.matchMedia('(pointer:fine)').matches)focusInput()
    }
    label=lessons[n].title
  }else if(page==='profile')label=studentPage.show()
  else if(page==='theory')label=reader.show(part)
  else label=home()
  document.title=label+' · DevOps Academy'
  window.scrollTo(0,0)
 }
 function init(){
   document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button>0)return
    const a=event.target.closest('[data-route],#lab a[href^="#"]')
    if(!a||a.classList.contains('quicklink'))return
    event.preventDefault();go(a.dataset.route||a.hash.slice(1))
   })
   const changed=()=>{if(previous!==location.hash)render()}
   window.addEventListener('popstate',changed)
   window.addEventListener('hashchange',changed)
   window.addEventListener('pageshow',e=>{if(e.persisted&&!hub.hidden)render()})
   render()
 }
 return {hub,books,seen,quizzes,user,progress,start,practice,num,face,go,init,render,countQuick,goBook,link,colors}
})()

;window.pulseLoaded++;
