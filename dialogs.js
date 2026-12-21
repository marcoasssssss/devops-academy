'use strict';
function zoom(flag){
 document.body.classList.toggle('expanded',flag)
 const b=$('#expand')
 b.innerHTML=icon(flag?'min':'max',18)
 b.title=flag?'Свернуть терминал (Esc)':'Развернуть терминал';b.setAttribute('aria-label',b.title)
 focusInput()
}
function commandKey(e){
 const k=e.key,ctrl=e.ctrlKey||e.metaKey
 if(k==='Enter'&&ctrl){e.preventDefault();check();return}
 if(ctrl&&k.toLowerCase()==='l'){e.preventDefault();clear();return}
 if(k==='Tab'&&!e.shiftKey&&cmd.value.trim()){e.preventDefault();complete();return}
 if(!['ArrowUp','ArrowDown'].includes(k))return
 e.preventDefault()
 const arr=session.s.history
 if(historyIndex===arr.length)pending=cmd.value
 historyIndex=Math.max(0,Math.min(arr.length,historyIndex+(k==='ArrowUp'?-1:1)))
 cmd.value=arr[historyIndex]??pending
 cmd.setSelectionRange(cmd.value.length,cmd.value.length)
}
const profileBlock=()=>'<div class="statbox"><span class="avatarBig">'+avatar+'</span><div><b>'+(solved.size===30?'Курс пройден':solved.size>=20?'Инженер DevOps':solved.size>=10?'Практикант':'Стажёр')+'</b><br>'+solved.size+' из 30 заданий · '+totalXP()+' XP</div></div><div class="track"><div style="width:'+solved.size*100/30+'%"></div></div>'
const buttons=(ok,label,cancel='Отмена')=>'<div class="buttons"><button class="secondary" data-action="dismiss">'+cancel+'</button><button class="primary" data-action="'+ok+'">'+label+'</button></div>'
function renderReference(group){
 refGroup=group
 body.innerHTML='<div class="selector">'+modules.map((m,i)=>'<button data-ref="'+i+'" class="'+(i===group?'selected':'')+'">'+m+'</button>').join('')+'</div><label class="filter">'+icon('search',17)+'<input type="search" aria-label="Поиск по командам" placeholder="Поиск по командам"></label><div id="examples"></div>'
 const fill=(q='')=>{
  $('#examples').innerHTML=reference[group].map(([ex,d],i)=>(ex+' '+d).toLowerCase().includes(q.toLowerCase())?'<div class="example"><div><code>'+escape(ex)+'</code><span>'+escape(d)+'</span></div>'+(lesson.group===group?'<button data-example="'+i+'">Вставить</button>':'')+'</div>':'').join('')||'<p>Совпадений нет. Попробуй другое слово.</p>'
 }
 fill()
 $('.filter input').oninput=e=>fill(e.target.value.trim())
 if(lesson.group!==group)body.insertAdjacentHTML('beforeend','<div class="buttons"><button class="primary" data-action="go-group">Открыть модуль</button></div>')
}
function popup(kind){
 let markup='',title='',ico=''
 menu(false)
 if(kind==='help'){
   title='Как пользоваться';ico='help'
   markup='<p><a class="quicklink" href="quick.html">Разминка из 30 карточек</a></p><p>Выбери задание в программе курса. У каждого задания своя учебная среда. Вкладка «Теория» объясняет команды, а «Подсказка» помогает сделать первый шаг.</p><h3>Терминал</h3><p>Нажми на строку после знака <code>$</code>, введи команду и нажми <kbd>Enter</kbd>. На телефоне нажми кнопку ввода справа. Для нескольких команд повтори это по очереди. В конце нажми «Проверить».</p><h3>Быстрые команды</h3><p><code>help</code> — список примеров для этого модуля.<br><kbd>↑</kbd> и <kbd>↓</kbd> — история команд.<br><kbd>Tab</kbd> — дополнить начало команды.<br><kbd>Ctrl + L</kbd> — очистить вывод.<br><kbd>Ctrl + Enter</kbd> — проверить решение.<br><kbd>Esc</kbd> — выйти из полноэкранного терминала.</p><h3>Границы симулятора</h3><p>Поддерживается часть команд Bash и инструментов курса. Адреса, контейнеры, пайплайны и кластер учебные. Команды обрабатываются в браузере. Не вводи пароли или рабочие данные.</p><h3>Прогресс</h3><p>Баллы начисляются за первое успешное решение. Результаты и команды сохраняются в этом браузере. Очистка данных сайта удалит их.</p>'
 }else if(kind==='reference'){title='Справочник команд';ico='book';renderReference(lesson.group)}
 else if(kind==='awards'){
  title='Достижения';ico='cup'
  markup=profileBlock()+'<h3>Значки модулей</h3><p>Пройди все пять заданий модуля, чтобы получить его значок.</p>'+modules.map((m,i)=>'<div class="ach '+(totalIn(i)===5?'won':'')+'">'+tech(i,28)+'<div><strong>'+trophies[i]+'</strong><span>'+m+' · '+totalIn(i)+' из 5</span></div>'+icon(totalIn(i)===5?'cup':'badge',23)+'</div>').join('')+(solved.size===30?'<h3>Все 30 заданий выполнены!</h3><p>Для повторения выбери задание и нажми «Начать заново». Полученные баллы сохранятся.</p>':'')
 }else if(kind==='profile'){
   title='Твой профиль';ico='person'
   markup=profileBlock()+'<h3>Прогресс курса</h3><p>'+(storage?'Результаты сохраняются в этом браузере. Для повторной тренировки можно перезапустить отдельное задание.':'Хранилище браузера недоступно. Результаты сохраняются только до перезагрузки.')+'</p><div class="buttons"><button class="secondary" data-action="confirm-all">Сбросить прогресс</button><button class="primary" data-action="awards">Достижения</button></div>'
 }else if(kind==='restart'){
   title='Начать задание заново?';ico='rotate';markup='<p>Вернуть исходные файлы и очистить команды в задании «'+lesson.title+'»? Пройденные задания и баллы сохранятся.</p>'+buttons('redo','Начать заново')
 }else if(kind==='confirm-all'){
   title='Сбросить весь прогресс?';ico='rotate';markup='<p>История терминала, результаты всех заданий, достижения и XP в этом браузере будут удалены. Отменить это действие нельзя.</p>'+buttons('reset','Сбросить всё')
 }else return
 $('#modalTitle').innerHTML=icon(ico,22)+title
 if(markup)body.innerHTML=markup
 if(!modal.open){if(modal.showModal)modal.showModal();else modal.setAttribute('open','')}
 modal.scrollTop=0;$('#dismiss').focus({preventScroll:true})
}
function handleAction(action){
 switch(action){
  case 'practice':menu(false);window.scrollTo(0,0);selectTab('task');break
  case 'hint':hint(!showHints);break
  case 'dismiss':modal.close();break
  case 'redo':modal.close();openLesson(current,true);break
  case 'reset':
   modal.close();solved.clear()
   for(let i=0;i<30;i++){delete ephemeral['task.'+i];try{localStorage.removeItem(PREFIX+'task.'+i)}catch{}}
   save('completed',[]);openLesson(0,true);toast('Прогресс сброшен');break
  case 'go-group':modal.close();openLesson(lessons.find(l=>l.group===refGroup&&!solved.has(l.id))?.id??refGroup*5);break
  default:popup(action)
 }
}

;window.pulseLoaded++;
