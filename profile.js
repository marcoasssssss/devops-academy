'use strict';
const studentPage=(()=>{
 const {hub,user,face,progress,books,seen,quizzes,practice,start,countQuick,goBook,link}=academy
 function editProfile(){
  $('#modalTitle').innerHTML=icon('person',22)+'Редактировать профиль'
  body.innerHTML=`<form id="editStudent">
   <label for="studentName">Как тебя называть?</label>
   <input id="studentName" autocomplete="off" type="text" maxlength="32" placeholder="Ученик" value="${escape(user.name)}">
   <fieldset><legend>Выбери аватар</legend>
   <div class="faces">${pictures.art.map(([name],i)=>`<label title="${name}"><input type="radio" name="studentFace" value="${i}" aria-label="${name}" ${user.image===i?'checked':''}><span>${pictures.face(i)}</span></label>`).join('')}</div>
   </fieldset>
   <p class="storageNote">${storage?'Имя и аватар сохраняются только в этом браузере.':'Изменения будут видны до перезагрузки страницы.'}</p>
   <div class="buttons"><button type="button" class="secondary" data-action="dismiss">Отмена</button><button type="submit" class="primary">Сохранить</button></div></form>`
  $('#editStudent').onsubmit=e=>{
   e.preventDefault()
   user.name=$('#studentName').value.trim()
   user.image=Number(e.currentTarget.elements.studentFace.value)
   save('student',user)
   modal.close();academy.render()
   toast(storage?'Профиль сохранён':'Профиль обновлён до перезагрузки')
   $('#editProfile').focus({preventScroll:true})
  }
  if(modal.showModal)modal.showModal();else modal.setAttribute('open','')
  modal.scrollTop=0
 }
 const rank=()=>solved.size===30?'Курс пройден':solved.size>=20?'Инженер DevOps':solved.size>=10?'Практикант':'Стажёр'
 function show(){
  const target=start(),badges=modules.reduce((n,_,i)=>n+Number(totalIn(i)===5),0)
  const metrics=[
    ['lab',solved.size,'Задания','practice'],
    ['book',seen.size,'Прочитано','theory'],
    ['checkcircle',quizzes.size,'Самопроверка','theory'],
    ['bolt',countQuick(),'Карточки','quick.html']
  ]
  hub.innerHTML=`<section class="identity">
    <div class="portrait">${face()}</div><div class="userInfo">
     <div class="overline">Мой профиль</div>
     <h1>${escape(user.name||'Ученик')}</h1>
     <div class="rank">${rank()}<span>${icon('bolt',16)}${totalXP()} XP</span></div>
    </div>
    <button id="editProfile" class="secondary">${icon('edit',17)}Редактировать</button>
   </section>
   <div class="metrics">${metrics.map(([ico,value,label,route])=>`<a ${ico==='bolt'?'class="quicklink" href="quick.html"':'href="#'+route+'"'}><div>${icon(ico,18)}${label}</div><b>${value}<small> / 30</small></b></a>`).join('')}</div>
   <div class="pGrid">
   <section class="pBlock"><div class="blockHeading"><h2>Прогресс по модулям</h2><strong>${Math.round(100*solved.size/30)}%</strong></div>
    ${modules.map((m,i)=>`<a class="modRow" href="#practice/${start(i)+1}">
     ${tech(i,26)}<div><div><b>${m}</b><span>${totalIn(i)} из 5</span></div>${progress(totalIn(i),5)}</div>${icon('next',16)}</a>`).join('')}
   </section>
   <div class="pStack">
    <section class="pBlock resume">
     <div class="overline">${solved.size===30?'Для повторения':'К практике'}</div>
     <h2>${lessons[target].title}</h2><p>${modules[lessons[target].group]} · Задание ${target%5+1} из 5 · ${lessons[target].min} мин</p>
     ${practice(target)}
    </section>
    <section class="pBlock">
      <div class="blockHeading"><h2>Достижения</h2><span>${badges} из 6</span></div>
      <button class="badges" aria-label="Все достижения" data-action="awards">${modules.map((m,i)=>`<span class="${totalIn(i)===5?'earned':''}" title="${trophies[i]} · ${totalIn(i)} из 5">${tech(i,28)}</span>`).join('')}</button>
      <button class="textAction" data-action="awards">Все достижения ${icon('next',16)}</button>
    </section>
    <section class="pBlock bookmarks"><div class="blockHeading"><h2>Закладки</h2><span>${books.size}</span></div>
    ${books.size?[...books].reverse().slice(0,3).map(goBook).join(''):'<p>Нажми на значок закладки в разборе, чтобы вернуться к нему позже.</p>'}
    ${link(books.size?'theory/saved':'theory',books.size?'Все закладки':'Открыть теорию','next','textAction')}
    </section>
   </div></div>
   <div class="localBox"><span>${icon('info',19)}${storage?'Профиль и прогресс хранятся в этом браузере. При очистке данных сайта они удалятся.':'Браузер запретил сохранение. Прогресс доступен только до перезагрузки.'}</span>
   <button data-action="confirm-all">Сбросить практику</button></div>`
  $('#editProfile').onclick=editProfile
  return 'Мой профиль'
 }
 return {show}
})()

;window.pulseLoaded++;
