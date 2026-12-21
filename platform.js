'use strict';
function git(s,[sub,...a]){
 const f=s.flags
 if(s.cwd!==PROJ)fail('Git: перейди в рабочий каталог ~/pulse.')
 const changed=!(s.branches[s.branch]||s.committed)
 if(sub==='status'){
  if(a.some(k=>!['--short','-s','-b','--branch','-sb','-bs'].includes(k)))fail('Проверь параметры git status.')
  const opt=a.join('')
  if(opt.includes('-s')||opt.includes('--short')){
   f.status=opt.includes('b')
   return (f.status?'## '+s.branch+'\n':'')+(changed?(s.staged?'M  ':' M ')+'config.json':'')
  }
  f.status=true
  return 'On branch '+s.branch+'\n'+(changed?(s.staged?'Changes to be committed:\n  modified:   config.json':'Changes not staged for commit:\n  modified:   config.json'):'nothing to commit, working tree clean')
 }
 if(sub==='diff'){
  const staged=a.includes('--staged')||a.includes('--cached')
  if(staged&&s.staged)f.stage=true
  return changed&&staged===s.staged?'diff --git a/config.json b/config.json\n--- a/config.json\n+++ b/config.json\n@@ -1,3 +1,3 @@\n {\n-  "maintenance": true\n+  "maintenance": false\n }':''
 }
 if(sub==='branch'&&!a.length)return Object.keys(s.branches).map(b=>(b===s.branch?'* ':'  ')+b).join('\n')
 if(['switch','checkout','branch'].includes(sub)){
  const create=sub==='branch'||a[0]===(sub==='switch'?'-c':'-b')||a[0]==='--create'
  const name=a[create&&sub!=='branch'?1:0]
  if(!name||!/^[a-zA-Z0-9][a-zA-Z0-9/_-]*$/.test(name)||name==='constructor')fail('Git: проверь имя ветки и флаг создания.')
  if(create){
    if(own(s.branches,name))fail('Ветка уже существует. Переключись на неё без флага создания.')
    s.branches[name]=s.branches[s.branch]
    if(sub==='branch')return ''
  }else if(!own(s.branches,name))fail('Ветка не найдена. Сначала создай её.')
  s.branch=name
  if(s.committed)s.files[PROJ+'/config.json']=s.branches[name]?config:original
  return 'Switched to '+(create?'a new ':'')+"branch '"+name+"'"
 }
 if(sub==='add'){
  if(!a.some(p=>['.','-A','--all','config.json','./config.json'].includes(p)))fail('Укажи существующий файл.')
  if(changed)s.staged=true
  return ''
 }
 if(sub==='commit'){
  if(!s.staged)fail('В индексе нет изменений. Сначала выполни git add.')
  const msg=a[0]==='-m'||a[0]==='--message'?a[1]:''
  if(!msg||msg.trim().split(/\s+/).length<2)fail('Опиши изменение хотя бы двумя словами после -m в кавычках.')
  s.message=msg.trim();s.committed=true;s.branches[s.branch]=1;s.staged=false
  return '['+s.branch+' ca87dc1] '+msg+'\n 1 file changed, 1 insertion(+), 1 deletion(-)'
 }
 if(sub==='log'){
  const short=a.includes('--oneline')
  if(short&&s.committed&&s.branches[s.branch])f.commit=true
  return (s.branches[s.branch]?(short?'ca87dc1 ':'commit ca87dc1\n    ')+s.message+'\n':'')+(short?'15ec702 ':'commit 15ec702\n    ')+'Initial commit'
 }
 if(sub==='merge'){
  const src=a.find(x=>!x.startsWith('-'))
  if(!own(s.branches,src))fail('Проверь имя исходной ветки.')
  if(s.branches[s.branch]>=s.branches[src])return 'Already up to date.'
  s.branches[s.branch]=s.branches[src];s.files[PROJ+'/config.json']=config
  f.merge=s.branch==='main'&&src==='fix/health'
  return 'Updating 15ec702..ca87dc1\nFast-forward\n 1 file changed, 1 insertion(+), 1 deletion(-)'
 }
}
function flagValue(a,...keys){
 for(let j=0;j<a.length;j++)for(const k of keys){
  if(a[j]===k)return a[j+1]
  if(a[j].startsWith(k+'='))return a[j].slice(k.length+1)
 }
}
function docker(s,[sub,...a]){
 const f=s.flags
 if(sub==='container'||sub==='image'&&a[0]!=='ls'){sub=a.shift()}
 if(sub==='image'&&a[0]==='ls')sub='images'
 if(sub==='ps'||sub==='ls'){
  const all=a.includes('--all')||a.some(k=>/^-[a-z]*a[a-z]*$/.test(k))
  if(all)f.containers=true
  let out='CONTAINER ID   IMAGE          STATUS          NAMES'
  if(s.id<17)out+='\na851983b1c21   nginx:alpine   Up 2 minutes    proxy'+(all?'\n3d0171bc65fd   pulse:v0       Exited (1)      api':'')
  for(const [name,c] of Object.entries(s.containers))out+='\n'+c.id+'   '+c.image.padEnd(15)+'Up 2 seconds    '+name
  if(s.compose)out+='\nca130a1b76da   pulse:v1       Up 2 seconds    pulse-api-1\nf2a31cb7993d   nginx:alpine   Up 2 seconds    pulse-proxy-1'
  return out
 }
 if(sub==='logs'){
  if(a.some(n=>own(s.containers,n)))return 'Ready on 0.0.0.0:8000'
  if(!a.includes('api')&&!a.includes('3d0171bc65fd'))fail('Контейнер не найден. Проверь имя через docker ps -a.')
  let n=Number(flagValue(a,'--tail','-n')??lines(log).length)
  if(!Number.isInteger(n)||n<0)fail('После --tail укажи число строк.')
  return n?lines(log).slice(-n).join('\n'):''
 }
 if(sub==='images')return 'REPOSITORY    TAG       IMAGE ID'+s.images.map(name=>'\n'+name.split(':')[0].padEnd(14)+(name.split(':')[1]||'latest').padEnd(10)+'f012337da921').join('')
 if(sub==='build'){
  if(a[a.length-1]!=='.'||s.cwd!==PROJ)fail('Укажи текущую папку проекта как контекст сборки.')
  const name=flagValue(a,'-t','--tag')
  if(!name||name==='.')fail('Задай тег образа через -t.')
  if(!s.images.includes(name))s.images.push(name)
  return '[+] Building 1.4s (6/6) FINISHED\n => COPY app.py config.json pulse.py ./\n => naming to '+name
 }
 if(sub==='run'){
  const name=flagValue(a,'--name'),port=flagValue(a,'-p','--publish'),image=a[a.length-1]
  if(!s.images.includes(image))fail('Образ '+image+' не найден. Проверь тег через docker images.')
  if(!name||!/^[\w][\w.-]*$/.test(name))fail('В этом упражнении задай имя контейнера через --name.')
  if(own(s.containers,name))fail('Имя уже занято. Удали учебный контейнер через docker rm -f '+name+' и повтори запуск.')
  if(!a.includes('-d')&&!a.includes('--detach'))fail('Для этого занятия используй фоновый режим -d.')
  const id='24b072a7d3'+String(Object.keys(s.containers).length+1).padStart(2,'0')
  s.containers[name]={id,port,image}
  return id
 }
 if(sub==='rm'&&a.includes('-f')&&own(s.containers,a[a.length-1])){delete s.containers[a[a.length-1]];return a[a.length-1]}
 if(sub==='compose'){
  if(s.cwd!==PROJ)fail('Файл compose.yaml находится в ~/pulse.')
  if(a[0]==='up'){
   if(!a.includes('-d')&&!a.includes('--detach'))fail('Запусти проект в фоновом режиме.')
   s.compose=true;return '[+] Running 2/2\n ✔ pulse-api-1     Started\n ✔ pulse-proxy-1   Started'
  }
  if(a[0]==='down'){s.compose=false;return 'Removed pulse-api-1, pulse-proxy-1'}
  if(a[0]==='ps'){
   f.compose=s.compose
   return 'NAME            SERVICE   STATUS     PORTS'+(s.compose?'\npulse-api-1     api       Up         8000/tcp\npulse-proxy-1   proxy     Up         127.0.0.1:8080->80/tcp':'')
  }
 }
}
function glab(s,[ci,sub,...a]){
 if(ci!=='ci')return
 const f=s.flags
 if(sub==='lint'){
  if(a.some(x=>!x.startsWith('-')&&x!=='.gitlab-ci.yml'))fail('Файл CI не найден.')
  f.lint=a.includes('--dry-run')
  return 'Validating .gitlab-ci.yml…\n✓ CI configuration is valid'+(f.lint?'\n✓ Pipeline simulation succeeded · 2 jobs':'')
 }
 if(['status','stats'].includes(sub)){
  f.pipeline=true;f.retry=s.retried
  return 'Pipeline #82 · main\n'+(s.retried?'✓ test       #215    passed\n✓ package    #216    passed\nPipeline passed':'✗ test       #214    failed\n– package    #213    skipped\nPipeline failed')
 }
 if(['retry','trace'].includes(sub)){
  if(!['test','214','215'].includes(a[0])||a[0]==='215'&&!s.retried)fail('Укажи ID или имя задания из glab ci status.')
  if(sub==='trace'){
   if(s.retried&&a[0]!=='214')return 'Running unit tests…\n4 passed\nJob succeeded'
   f.trace=true
   return 'Running with gitlab-runner\nPulling docker image python:3.12-slim…\nERROR: registry connection timed out\nERROR: Job failed (system failure)'
  }
  if(s.retried)fail('Задание уже запущено повторно. Проверь статус пайплайна.')
  s.retried=true;return 'Retried job test · new job #215'
 }
}
function kube(s,[cmd,...a]){
 const f=s.flags
 const spec=a.join(' ').replace('deployment/pulse','deployment pulse').replace('deploy/pulse','deploy pulse').replace('svc/pulse','svc pulse').replace('service/pulse','service pulse')
 const failed=s.id<=26||s.id===29&&!s.undone
 if(cmd==='get'){
  if(['pods','pod','po'].includes(a[0])){
   const selector=flagValue(a,'-l','--selector')
   if(selector&&selector!=='app=pulse')return 'No resources found in default namespace.'
   if(selector)f.pods=true
   if(s.pods===3)f.scale=true
   const labels=a.includes('--show-labels')
   const names=['pulse-a3','pulse-b7','pulse-c9','pulse-d2','pulse-e6'].slice(0,s.pods)
   if(!selector)names.push('proxy-q8')
   return 'NAME        READY   STATUS    RESTARTS   AGE'+(labels?'   LABELS':'')+names.map(n=>'\n'+n.padEnd(12)+(failed&&n==='pulse-b7'?'0':'1')+'/1     Running   0          2m'+(labels?'    app='+n.split('-')[0]:'')).join('')
  }
  if(['deploy','deployment','deployments'].includes(a[0]))return 'NAME    READY    UP-TO-DATE   AVAILABLE\npulse   '+(s.pods-Number(failed))+'/'+s.pods+'      '+s.pods+'            '+(s.pods-Number(failed))
  if(['svc','services','service'].includes(a[0]))return 'NAME     TYPE        CLUSTER-IP    PORT(S)\npulse    ClusterIP   10.96.40.24   80/TCP'
 }
 if(cmd==='logs'){
  const name=a[0]?.replace(/^pod\//,'')
  if(!['pulse-a3','pulse-b7','proxy-q8'].includes(name))fail('Pod не найден. Посмотри kubectl get pods.')
  f.klogs=name==='pulse-b7'
  return 'Listening on port 8000\nGET /live 200\n'+(failed&&f.klogs?'GET /health 503 maintenance\nGET /health 503 maintenance':'GET /health 200 ready')
 }
 if(cmd==='describe'&&/^(service|svc) pulse$/.test(spec)){
  f.describe=true
  return 'Name:          pulse\nNamespace:     default\nSelector:      app='+(s.id===27?'pulses':'pulse')+'\nPort:          80/TCP\nTargetPort:    8000/TCP\nEndpoints:     '+(s.id===27?'<none>':'10.244.0.4:8000,10.244.0.5:8000')
 }
 if(cmd==='scale'&&/\b(deployment|deploy) pulse\b/.test(spec)){
  const replicas=Number(flagValue(a,'--replicas'))
  if(!Number.isInteger(replicas)||replicas<1||replicas>5)fail('Укажи --replicas от 1 до 5 в этом тренажёре.')
  s.pods=replicas;f.scale=false
  return 'deployment.apps/pulse scaled'
 }
 if(cmd==='rollout'&&/\b(deployment|deploy) pulse\b/.test(spec)){
  if(a[0]==='history'){
   if(!s.undone)f.history=true
   return 'deployment.apps/pulse\nREVISION  CHANGE-CAUSE\n1         Release v1\n2         Release v2'+(s.undone?'\n3         Rollback to v1':'')
  }
  if(a[0]==='undo'){
   if(!f.history)fail('Сначала проверь историю ревизий перед откатом.')
   if(s.undone)fail('Откат уже выполнен. Проверь статус обновления.')
   if(flagValue(a,'--to-revision')&&!['0','1'].includes(flagValue(a,'--to-revision')))fail('Выбери рабочую ревизию.')
   s.undone=true;return 'deployment.apps/pulse rolled back'
  }
  if(a[0]==='status'){
   f.rollback=s.undone
   return failed?'Waiting for deployment "pulse" rollout to finish…':'deployment "pulse" successfully rolled out'
  }
 }
}

;window.pulseLoaded++;
