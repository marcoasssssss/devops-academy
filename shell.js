'use strict';
const HOME='/home/student', LOGS=HOME+'/logs', PROJ=HOME+'/pulse', REPORT=LOGS+'/reports/errors.log'
const access=`09:20:00 GET /live 200 3ms
09:20:05 GET /health 200 5ms
09:20:08 GET / 200 6ms
09:21:02 GET /old 404 2ms
09:21:05 GET /health 200 5ms
09:21:06 GET / 200 503ms
09:22:00 GET /live 200 4ms
09:22:01 GET /health 503 2ms
09:22:02 GET / 503 3ms
09:22:10 GET /live 200 3ms
09:22:11 GET /health 503 4ms
09:22:12 GET / 503 5ms
09:22:22 GET /no-such-page 404 4ms
09:22:30 GET /live 200 4ms
09:22:31 GET /health 503 3ms
09:22:35 GET / 503 3ms`
const errors=access.split('\n').filter(l=>l.includes(' 503 ')).join('\n')
const config='{\n  "maintenance": false\n}', original=config.replace('false','true')
const yaml='stages: [test, package]\n\ntest:\n  stage: test\n  image: python:3.12-slim\n  script:\n    - python3 -m unittest -v\n\npackage:\n  stage: package\n  script:\n    - tar -czf pulse.tar.gz app.py config.json'
const compose='services:\n  api:\n    image: pulse:v1\n  proxy:\n    image: nginx:alpine\n    ports: ["127.0.0.1:8080:80"]\n    volumes: ["./nginx.conf:/etc/nginx/conf.d/default.conf:ro"]'
const log='Loading modules\nLoading pulse.app\nChecking configuration\nReading /app/config.json\nTraceback (most recent call last):\n  File "/app/app.py", line 14, in <module>\nFileNotFoundError: /app/config.json'
const coreFiles={
 [LOGS+'/access.log']:access,[LOGS+'/error.log']:'09:22:01  WARN   maintenance enabled\n09:22:11  ERROR  readiness probe failed\n09:22:31  ERROR  readiness probe failed',
 [LOGS+'/system.log']:'09:00:12  systemd  Started Pulse API\n09:21:58  systemd  Reloading Pulse API\n09:21:59  systemd  Reloaded Pulse API',
 [PROJ+'/config.json']:config,[PROJ+'/app.py']:'from pulse import serve\nserve(port=8000, config="config.json")',
 [PROJ+'/.gitlab-ci.yml']:yaml, [PROJ+'/Dockerfile']:'FROM python:3.12-slim\nWORKDIR /app\nCOPY app.py config.json pulse.py ./\nEXPOSE 8000\nCMD ["python", "app.py"]',
 [PROJ+'/pulse.py']:'# Pulse · учебный модуль сервера',[PROJ+'/compose.yaml']:compose,[PROJ+'/nginx.conf']:'server { listen 80; location / { proxy_pass http://api:8000; } }'
}
function fresh(i){
 const g=lessons[i].group
 let s={id:i,cwd:g===0?LOGS:g===1?HOME:PROJ,dirs:['/','/home',HOME,LOGS,PROJ],files:{...coreFiles},modes:{},flags:{},history:[],last:'',done:false,
  branch:i>=12&&i<15?'fix/health':'main',branches:{main:0},staged:i===13,committed:i===14,message:'Disable maintenance mode',
  images:i>=18?['pulse:v1']:[],containers:{},compose:false,retried:false,pods:i===29?3:2,undone:false}
 if(i===4){s.dirs.push(LOGS+'/reports');s.files[REPORT]=errors}
 if(i>=12&&i<=14)s.branches['fix/health']=Number(i===14)
 return s
}
const intro=['ls -lh','ls -lh','ls','ls','ls -l reports','hostname','ip -br addr','hostname','ip -br addr','getent hosts api.internal','pwd','git status -sb','git status -sb','git status -sb','git branch','docker ps','docker ps -a','cat Dockerfile','docker images','ls','pwd','ls -a','git branch','glab ci status','glab ci status','pwd','kubectl get pods','kubectl get pods --show-labels','kubectl get deployments','kubectl get deployments']
const prompt=s=>s.cwd.replace(HOME,'~')
const fail=message=>{throw new Error(message)}
const lines=text=>text?text.split('\n'):[]
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k)
function path(s,p='.'){
 let str=p.replace(/^~(?=\/|$)/,HOME)
 let parts=[]
 for(const x of (str.startsWith('/')?str:s.cwd+'/'+str).split('/')){
   if(x==='..')parts.pop()
   else if(x&&x!=='.')parts.push(x)
 }
 return '/'+parts.join('/')
}
const parent=p=>p.slice(0,p.lastIndexOf('/'))||'/'
const dir=(s,p)=>s.dirs.includes(p)
const read=(s,p)=>{const k=path(s,p); if(!own(s.files,k)) fail(p+(dir(s,k)?' — это каталог.':' — файл не найден. Проверь путь через ls.'));return s.files[k]}
const modeStr=n=>[...n].map(n=>['---','--x','-w-','-wx','r--','r-x','rw-','rwx'][+n]).join('')
function list(s,args){
 let opt=args.filter(a=>a.startsWith('-')).join(''),names=args.filter(a=>!a.startsWith('-'))
 if(!names.length)names=['.']
 let output=[]
 for(const p of names){
  const k=path(s,p), d=dir(s,k)
  if(!d&&!own(s.files,k))fail('ls: '+p+' — нет такого файла или каталога')
  let files=d?[...s.dirs,...Object.keys(s.files)].filter(f=>f!==k&&parent(f)===k).map(f=>f.split('/').pop()).sort():[p]
  if(d&&!/[aA]/.test(opt))files=files.filter(n=>!n.startsWith('.'))
  if(d&&opt.includes('a'))files.unshift('.','..')
  if(k===PROJ&&/[aA]/.test(opt))s.flags.hidden=true
  if(!opt.includes('l')){output.push(files.join('   '));continue}
  if(d)output.push('total '+files.length*4+(opt.includes('h')?'K':''))
  for(const name of files){
   const f=d?path(s,k+'/'+name):k, folder=dir(s,f)
   if(f===REPORT)s.flags.listed=s.modes[REPORT]==='600'
   const size=folder?(opt.includes('h')?'4.0K':'4096'):String(new TextEncoder().encode(s.files[f]+'\n').length)
   const time=({'access.log':'09:22','error.log':'09:22','system.log':'09:21'})[name]||'09:20'
   output.push((folder?'d':'-')+modeStr(s.modes[f]||(folder?'755':'644'))+' '+(folder?'2':'1')+' student student '+size.padStart(4)+'  Dec 21 '+time+'  '+name)
  }
 }
 return output.join('\n')
}
// Parse the limited shell language without executing commands in the host OS.
function parse(str){
 let quoted='',escape=false,word='',parts=[],commands=[],active=false
 function end(){if(active){parts.push(word);word='';active=false}}
 for(let i=0;i<str.length;i++){
   let c=str[i]
   if(escape){word+=c;escape=false;active=true;continue}
   if(c==='\\'&&quoted!=="'"){escape=true;continue}
   if(quoted){if(c===quoted)quoted='';else word+=c;continue}
   if(c==='"'||c==="'"){quoted=c;active=true;continue}
   if(/\s/.test(c)){end();continue}
   if('|;>&'.includes(c)){
    end()
    if((c==='>'||c==='&')&&str[i+1]===c){c+=c;i++}
    if(c==='&')fail('Запуск фоновых программ через & здесь недоступен.')
    if(!parts.length)fail('Проверь, где стоит оператор '+c)
    commands.push({parts,op:c});parts=[];continue
   }
   word+=c;active=true
 }
 if(quoted||escape)fail('Не закрыта кавычка или не закончена команда.')
 end()
 if(parts.length)commands.push({parts,op:''})
 else if(commands[commands.length-1]?.op!==';')fail('После оператора нужен аргумент.')
 return commands
}
function write(s,name,text,append){
 const f=path(s,name)
 if(!dir(s,parent(f)))fail('Каталог ещё не создан. Используй mkdir.')
 if(dir(s,f))fail('Нужно указать имя файла, а не каталог.')
 if(own(coreFiles,f))fail('Исходные файлы практикума защищены от записи. Выбери имя нового файла.')
 if(Object.keys(s.files).length>45&&!own(s.files,f))fail('Лимит учебных файлов. Перезапусти задание.')
 const out=append&&s.files[f]?s.files[f]+'\n'+text:text
 if(out.length>16000)fail('Результат слишком большой для учебного файла.')
 s.files[f]=out
}
function filtered(pattern,row,flags){
 if(flags.includes('i')){pattern=pattern.toLowerCase();row=row.toLowerCase()}
 let yes
 if(!flags.includes('F')&&['5..','5[0-9][0-9]','5[0-9]{2}'].includes(pattern.trim()))yes=/(^|\s)5\d\d(\s|$)/.test(row)
 else if(flags.includes('w'))yes=row.split(/[^A-Za-z0-9_]+/).includes(pattern)
 else if(!flags.includes('F')&&pattern.startsWith('^'))yes=row.startsWith(pattern.slice(1))
 else if(!flags.includes('F')&&pattern.endsWith('$'))yes=row.endsWith(pattern.slice(0,-1))
 else yes=row.includes(pattern)
 return flags.includes('v')?!yes:yes
}

;window.pulseLoaded++;
