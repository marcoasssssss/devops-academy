'use strict';
function perform(s,[cmd,...a],stdin){
 if(cmd==='help'||cmd==='man'){
  const current=lessons[s.id].group
  return 'Симулятор · '+modules[current]+'\n'+reference[current].map(([example,d])=>example+'   —   '+d).join('\n')+'\nclear · history · pwd · ls · cd · echo · whoami'
 }
 if(cmd==='clear'){s.clear=true;return ''}
 if(cmd==='history')return s.history.map((v,i)=>(i+1)+'  '+v).join('\n')
 const u=utility(s,cmd,a,stdin)
 if(u!==undefined)return u
 const g=lessons[s.id].group
 let out
 if(g===1||cmd==='curl'&&g===3)out=network(s,cmd,a)
 if(cmd==='git'&&(g===2||g===4))out=git(s,a)
 if(cmd==='docker'&&g===3)out=docker(s,a)
 if(cmd==='docker-compose'&&g===3)out=docker(s,['compose',...a])
 if(cmd==='glab'&&g===4)out=glab(s,a)
 if((cmd==='kubectl'||cmd==='k')&&g===5)out=kube(s,a)
 if(out!==undefined)return out
 fail('Команда или её параметры недоступны в этом модуле. Введи help для списка поддерживаемых примеров.')
}
function run(s,raw,initial=false){
 s.clear=false;s.notice=''
 if(!initial&&raw.trim()){s.history=[...s.history,raw].slice(-60)}
 let result=[],input=null
 try{
  if(raw.length>500)fail('Слишком длинная команда. Введи не более 500 символов.')
  const commands=parse(raw)
  if(commands.length>12)fail('Раздели команду на несколько шагов.')
  for(let i=0;i<commands.length;i++){
   let {parts,op}=commands[i]
   const data=perform(s,parts,input)
   if(data.length>60000)fail('Слишком большой вывод для учебной среды.')
   input=null
   if(op==='|'){input=data;continue}
   if(op==='>'||op==='>>'){
    const target=commands[++i]
    if(!target||target.parts.length!==1||!['','&&',';'].includes(target.op))fail('После > нужно указать один файл.')
    write(s,target.parts[0],data,op==='>>')
   }else if(data)result.push(data)
  }
  const out=result.join('\n')
  if(!initial&&!s.clear){
   s.last=out
   s.lastOps=commands.map(c=>c.parts[0])
   s.lastFiles=commands.flatMap(c=>c.parts.slice(1).map(x=>path(s,x)))
  }
  return {out,clear:s.clear,notice:s.notice}
 }catch(e){s.last='';return {out:[...result,e.message].join('\n'),error:true}}
}
function initialSession(i){
 const s=fresh(i),cmd=intro[i],p=prompt(s)
 const {out}=run(s,cmd,true)
 s.flags={};s.history=[];s.last=''
 return {s,entries:[{p,cmd,out}]}
}
function verify(s){
 const f=s.flags, k=lessons[s.id].key, query=s.history.length>0, out=s.last
 if(!query)return 'Введи команду в терминале и нажми Enter. Для начала можно открыть подсказку.'
 const fromLog=s.lastOps?.some(c=>['tail','cat','awk','grep','head'].includes(c))&&s.lastFiles?.includes(LOGS+'/access.log')&&!s.lastOps.includes('echo')
 const row=f[k]
 const rules={
  tail:[fromLog&&out===lines(access).slice(-10).join('\n'),'Последний вывод должен содержать ровно 10 последних строк access.log в исходном порядке.'],
  filter:[fromLog&&out===errors,'Нужны все строки с кодом 503. Проверь, не попало ли в результат время 503ms.'],
  count:[fromLog&&out.trim()===String(lines(errors).length)&&s.lastOps.some(c=>['wc','grep','awk'].includes(c)),'Выведи одно число через подсчёт совпадений в файле.'],
  report:[s.files[REPORT]===errors,!dir(s,LOGS+'/reports')?'Сначала создай каталог reports рядом с журналом.':'Сверь содержимое reports/errors.log с выборкой по четвёртому полю.'],
  mode:[f.listed&&s.modes[REPORT]==='600',s.modes[REPORT]==='600'?'Права выставлены. Проверь их через ls -l.':'Нужен режим rw------- у reports/errors.log.'],
  addr:[row,'Убедись, что в выводе есть IPv4-адрес eth0.'],route:[row,'Покажи таблицу маршрутов со строкой default.'],
  dns:[row,'Узнай адрес api.internal по имени. Проверь написание имени.'],sockets:[row,'Проверь четыре ключа — слушающие сокеты, TCP, числа и процессы.'],
  http:[row,'Нужен ответ с HTTP-заголовками и телом. Проверь адрес, путь и регистр ключа.'],
  status:[row,'Посмотри состояние рабочей папки вместе с именем ветки.'],branch:[s.branch==='fix/health','Активной должна стать ветка fix/health.'],
  stage:[row&&s.staged,s.staged?'Теперь выведи изменения в индексе.':'Сначала помести config.json в индекс.'],
  commit:[row&&s.committed,s.committed?'Осталось проверить историю в кратком формате.':'Нужен коммит с сообщением в ветке исправления.'],
  merge:[row&&s.branch==='main','Слияние нужно выполнить в main из fix/health.'],
  containers:[row,'Покажи и работающие, и остановленные контейнеры.'],dlogs:[s.lastOps?.includes('docker')&&out===lines(log).slice(-5).join('\n'),'Выведи лишь пять последних строк журнала api.'],
  build:[s.images.includes('pulse:v1'),'Проверь, что образ получил тег pulse:v1.'],
  run:[s.containers.pulse?.image==='pulse:v1'&&s.containers.pulse?.port==='127.0.0.1:8080:8000','Проверь имя и порядок портов. Если имя занято, перезапусти задание.'],
  compose:[s.compose&&row,s.compose?'Проверь состояние сервисов именно через Compose.':'Подними проект в фоновом режиме.'],
  yaml:[f.hidden&&f.ciRead,!f.hidden?'Сначала выведи скрытые файлы в папке проекта.':'Посмотри содержимое .gitlab-ci.yml.'],
  lint:[row,'Добавь флаг симуляции создания пайплайна к проверке YAML.'],pipeline:[row,'Покажи статус пайплайна текущей ветки.'],
  trace:[row,'Прочитай журнал test через GitLab CLI.'],retry:[row,s.retried?'Осталось проверить новый статус.':'Повтори упавшее задание.'],
  pods:[row,'Примени селектор app=pulse при получении списка Pod.'],klogs:[row,'Нужны логи именно pulse-b7.'],
  describe:[row,'Выполни описание Service с именем pulse.'],scale:[s.pods===3&&row,s.pods===3?'Проверь результат через список Pod.':'Укажи три реплики для deployment/pulse.'],
  rollback:[f.history&&s.undone&&row,!f.history?'Сначала изучи историю Deployment.':s.undone?'Осталось посмотреть статус обновления.':'Верни предыдущую рабочую ревизию.']
 }
 return rules[k][0]?'':rules[k][1]
}

;window.pulseLoaded++;
