'use strict';
const reader=(()=>{
 const {hub,books,seen,quizzes,practice,num,link}=academy
 const route=id=>'theory/'+(id+1)
 const topic=i=>'theory/m'+(i+1)
 const mark=(id,inIndex=false)=>`<button class="markBtn" data-bookmark="${id}" aria-pressed="${books.has(id)}" aria-label="${books.has(id)?'Удалить из закладок':'Добавить в закладки'}" title="${books.has(id)?'Удалить из закладок':'Добавить в закладки'}">${icon('mark',19)}${inIndex?'':(books.has(id)?'В закладках':'В закладки')}</button>`
 function toggle(set,key,id){
  if(set.has(id))set.delete(id);else set.add(id)
  save(key,[...set])
 }
 let query='',lastFilter=''
 function hits(l){
   const parts=query.toLowerCase().trim().split(/\s+/)
   const source=[modules[l.group],l.title,l.theory,l.answer,...chapters[l.id]].join(' ').toLowerCase()
   return parts.every(word=>source.includes(word))
 }
 function catalogue(part){
  const filter=/^m[1-6]$|^(saved|unread)$/.test(part)?part:''
  if(lastFilter!==filter)query=''
  lastFilter=filter
  const filterLink=(key,label)=>`<a href="#theory${key?'/'+key:''}" ${key===filter?'aria-current="page"':''}>${label}</a>`
  hub.innerHTML=`<div class="libraryTop">
    <div><h1>Теория</h1><p>30 разборов с примерами и самопроверкой</p></div>
    <div class="readCount">${icon('checkcircle',18)}Прочитано ${seen.size} из 30</div>
   </div>
   <div class="findBar"><label>${icon('search',20)}<input type="search" aria-label="Поиск по теории" placeholder="Найти тему или команду" autocomplete="off" value="${escape(query)}"></label>
     ${filterLink('unread','Не прочитано')+filterLink('saved',icon('mark',17)+'Закладки <span id="numSaved">'+books.size+'</span>')}
   </div>
   <nav class="categories" aria-label="Модули теории">${filterLink('','Все темы')+modules.map((m,i)=>filterLink('m'+(i+1),tech(i,17)+m)).join('')}</nav>
   <div id="readingList"></div>`
  function fill(){
   const visible=lessons.filter(l=>(!filter||filter==='saved'&&books.has(l.id)||filter==='unread'&&!seen.has(l.id)||filter==='m'+(l.group+1))&&hits(l))
   $('#numSaved').textContent=books.size
   const list=$('#readingList')
   list.innerHTML=modules.map((name,i)=>{
     const subset=visible.filter(l=>l.group===i)
     if(!subset.length)return ''
     const done=lessons.filter(l=>l.group===i&&seen.has(l.id)).length
     return `<section class="chapterBlock">
      <div class="blockHeading"><h2>${tech(i,25)}${name}</h2><span>${done} из 5</span></div>
      ${subset.map(({id})=>`<div class="chapterLine"><a href="#${route(id)}"><i class="${seen.has(id)?'read':''}" title="${seen.has(id)?'Прочитано':'Не прочитано'}">${seen.has(id)?icon('checkcircle',17):num(id%5)}</i>${chapters[id][0]}</a>${mark(id,true)}</div>`).join('')}</section>`
   }).join('')||`<div class="emptyState">${icon('book',32)}<h2>${filter==='saved'&&!books.size?'Пока нет закладок':filter==='unread'&&seen.size===30?'Все разборы прочитаны':'Ничего не найдено'}</h2><button class="textAction" id="resetSearch">Показать все темы</button></div>`
   list.classList.toggle('single',list.children.length===1)
   if($('#resetSearch'))$('#resetSearch').onclick=()=>{query='';academy.go('theory')}
  }
  $('.findBar input').oninput=e=>{query=e.target.value;fill()}
  $('#readingList').onclick=e=>{
    const button=e.target.closest('[data-bookmark]')
    if(!button)return
    const id=+button.dataset.bookmark
    toggle(books,'bookmarks',id);fill()
    const active=$('[data-bookmark="'+id+'"]')
    if(active)active.focus({preventScroll:true})
  }
  fill()
  return 'Теория'
 }
 function article(id){
  const [title,context,example,reading,question,correct,other,why]=chapters[id]
  const l=lessons[id],g=l.group
  save('article',id)
  const numRight=Number(Math.random()<.5)
  const choices=numRight?[other,correct]:[correct,other]
  const readButton=()=>`<button id="readIt" aria-pressed="${seen.has(id)}" class="secondary">${icon(seen.has(id)?'checkcircle':'check',18)}${seen.has(id)?'Прочитано':'Отметить прочитанным'}</button>`
  const answerStatus=()=>quizzes.has(id)?icon('checkcircle',17)+'Пройдено':''
  hub.innerHTML=`<div id="readerRoot">
    <div class="crumbRow">${link('theory'+(lastFilter?'/'+lastFilter:''),icon('left',17)+'К списку тем','','textAction')}<span>${mark(id)}</span></div>
    <div class="readerCols">
     <article>
      <div class="moduleNo">${modules[g]} <span>·</span> Тема ${id%5+1} из 5</div>
      <h1>${title}</h1>
      <p>${rich(l.theory)}</p>
      <p>${rich(context)}</p>
      <h2>Разберём пример</h2>
      <pre><code>${example.split('\n').map(line=>line.startsWith('$ ')?'<strong>'+escape(line)+'</strong>':escape(line)).join('\n')}</code></pre>
      <p>${rich(reading)}</p>
      <section id="quiz">
       <div class="quizLabel">${icon('light',18)} Самопроверка <span id="passed">${answerStatus()}</span></div>
       <h3>${rich(question)}</h3>
       ${choices.map((text,k)=>`<button data-choice="${k}"><i>${k===0?'А':'Б'}</i>${escape(text)}</button>`).join('')}
       <div role="status" id="explanation" hidden></div>
      </section>
      <div class="readerFoot"><span>${readButton()}</span>${practice(id,'К заданию')}</div>
      <nav class="prevNext" aria-label="Соседние темы">
       ${id?link(route(id-1),icon('left',16)+'Предыдущая','','textAction'):'<span></span>'}
       ${id<29?link(route(id+1),'Следующая тема','arrow','textAction'):link('profile','К результатам','arrow','textAction')}
      </nav>
     </article>
     <aside class="contents"><div class="blockHeading"><h2>${tech(g,24)}${modules[g]}</h2></div>
     ${lessons.filter(n=>n.group===g).map(n=>`<a href="#${route(n.id)}" ${n.id===id?'aria-current="page"':''}><i data-read="${n.id}">${seen.has(n.id)?icon('checkcircle',16):num(n.id%5)}</i>${chapters[n.id][0]}</a>`).join('')}
     <div class="practiceTease"><small>Практика по теме</small><b>${l.title}</b>${link('practice/'+(id+1),'В терминал','arrow','textAction')}</div></aside>
    </div>
   </div>`
  $('#readerRoot').onclick=e=>{
    const button=e.target.closest('button')
    if(!button)return
    if(button.dataset.bookmark!==undefined){
      toggle(books,'bookmarks',id);button.outerHTML=mark(id)
      $('.crumbRow button').focus({preventScroll:true})
    }
    if(button.id==='readIt'){
      toggle(seen,'studied',id)
      button.outerHTML=readButton()
      $('[data-read="'+id+'"]').innerHTML=seen.has(id)?icon('checkcircle',16):num(id%5)
      $('#readIt').focus({preventScroll:true})
    }
    if(button.dataset.choice!==undefined){
      const win=+button.dataset.choice===numRight,box=$('#explanation')
      if(win){
        quizzes.add(id);save('quizzes',[...quizzes])
        $('#passed').innerHTML=answerStatus()
      }
      for(const b of $$('#quiz button')){
        b.className=b===button?(win?'right':'miss'):''
        b.setAttribute('aria-pressed',String(b===button))
      }
      box.hidden=false
      box.innerHTML=(win?'<b>Верно.</b> ':'<b>Попробуй ещё раз.</b> ')+rich(why)
    }
  }
  return title
 }
 function show(part){return lessons[Number(part)-1]?article(Number(part)-1):catalogue(part)}
 return {show}
})()

;window.pulseLoaded++;
