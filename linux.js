'use strict';
function utility(s,cmd,a,stdin){
 const input=files=>files.length?files.map(p=>read(s,p)).join('\n'):stdin??fail('Укажи имя файла или передай данные через |.')
 const bare=a.filter(a=>!a.startsWith('-')), opt=a.filter(a=>a.startsWith('-')).join('')
 switch(cmd){
  case 'pwd':return s.cwd
  case 'hostname':return 'lab-01'
  case 'whoami':return 'student'
  case 'echo':return a.join(' ')
  case 'cd':{
   const k=path(s,a[0]||HOME)
   if(!dir(s,k))fail('cd: нет такого каталога.')
   s.cwd=k;return ''
  }
  case 'ls':return list(s,a)
  case 'cat':{
   if(bare.some(p=>path(s,p)===PROJ+'/.gitlab-ci.yml'))s.flags.ciRead=true
   return input(bare)
  }
  case 'touch':case 'mkdir':{
   if(!bare.length)fail(cmd+': укажи имя.')
   for(const name of bare){
    const k=path(s,name)
    if(cmd==='touch'){if(!own(s.files,k))write(s,name,'',false);continue}
    if(s.dirs.length>40||k.split('/').length>20)fail('Достигнут лимит каталогов тренажёра.')
    if(own(s.files,k))fail('Это имя занято файлом.')
    if(dir(s,k)&&!opt.includes('p'))fail('Каталог уже существует.')
    const parts=k.split('/').filter(Boolean)
    let prev=''
    for(const piece of parts){
     prev+='/'+piece
     if(!dir(s,prev)){
      if(prev!==k&&!opt.includes('p'))fail('Нет родительского каталога. Попробуй -p.')
      if(own(s.files,prev))fail('В пути указан файл вместо каталога.')
      s.dirs.push(prev)
     }
    }
   }return ''
  }
  case 'chmod':{
   let [mode,p]=a
   if(!p)fail('chmod: укажи режим и файл.')
   const k=path(s,p)
   if(!own(s.files,k))fail('Файл не найден.')
   if(['u=rw,go=','u=rw,g=,o=','go-rwx','go-r'].includes(mode))mode='600'
   if(!/^0?[0-7]{3}$/.test(mode))fail('Используй числовой режим из трёх цифр.')
   s.modes[k]=mode.slice(-3); if(k===REPORT)s.flags.listed=false;return ''
  }
  case 'head':case 'tail':{
   let num=10,files=[],follow=false
   for(let j=0;j<a.length;j++){
    const t=a[j]
    if(['-n','--lines'].includes(t))num=Number(a[++j])
    else if(/^(-n?|--lines=)\d+$/.test(t))num=Number(t.match(/\d+/)[0])
    else if(['-f','--follow'].includes(t))follow=true
    else files.push(t)
   }
   if(!Number.isInteger(num)||num<0)fail('Ожидается целое количество строк.')
   const data=lines(input(files))
   if(follow)s.notice='Симулятор показывает снимок журнала. Новые строки автоматически не поступают.'
   return (cmd==='tail'?data.slice(Math.max(0,data.length-num)):data.slice(0,num)).join('\n')
  }
  case 'grep':{
   const [pattern,...files]=bare
   if(!pattern)fail('grep: укажи шаблон и имя файла.')
   const rows=lines(input(files)).filter((row)=>filtered(pattern,row,opt))
   return opt.includes('c')?String(rows.length):rows.join('\n')
  }
  case 'awk':{
   const [pat,...files]=a
   if(!pat)fail('awk: укажи выражение в одинарных кавычках.')
   const test=pat.trim().match(/^(?:\$(\d+)\s*==\s*["']?(\d+)["']?)?\s*(?:\{\s*print\s*\$(\d+)\s*\})?$/)
   if(!test)fail("Доступно сравнение полей вида '$4 == 200' или '{print $3}'.")
   return lines(input(files)).filter(row=>!test[1]||row.split(/\s+/)[test[1]-1]===test[2]).map(row=>test[3]?row.split(/\s+/)[test[3]-1]||'':row).join('\n')
  }
  case 'sort':{
   const sorted=lines(input(bare)).sort(opt.includes('n')?(a,b)=>parseFloat(a)-parseFloat(b):undefined)
   return (opt.includes('r')?sorted.reverse():sorted).join('\n')
  }
  case 'uniq':{
   const grouped=[]
   for(const text of lines(input(bare))){
    if(grouped[grouped.length-1]?.text===text)grouped[grouped.length-1].count++
    else grouped.push({text,count:1})
   }
   return grouped.map(g=>(opt.includes('c')?String(g.count).padStart(7)+' ':'')+g.text).join('\n')
  }
  case 'wc':{
   const data=input(bare), num=lines(data).length
   return (opt.includes('l')?num:[num,data.trim().split(/\s+/).length,new TextEncoder().encode(data).length+(data?1:0)].join(' '))+(bare.length?' '+bare.join(' '):'')
  }
 }
}
function network(s,cmd,a){
 const f=s.flags
 if(cmd==='ip'){
  const pos=a.filter(t=>!t.startsWith('-'))
  if(['addr','address','a'].includes(pos[0])){
   const names=pos.slice(1).filter(t=>!['show','dev','list'].includes(t))
   if(names.length&&!['lo','eth0'].includes(names[0]))fail('Интерфейс не найден.')
   const short=a.includes('-br')
   const lo=short?'lo     UNKNOWN    127.0.0.1/8':'1: lo: <LOOPBACK,UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo'
   const eth=short?'eth0   UP         10.20.4.18/24':'2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500\n    inet 10.20.4.18/24 brd 10.20.4.255 scope global eth0'
   if(names[0]==='lo')return lo
   f.addr=true
   return names[0]?eth:lo+'\n'+eth
  }
  if(['r','route'].includes(pos[0])&&(!pos[1]||['list','show'].includes(pos[1]))){
   f.route=true
   return 'default via 10.20.4.1 dev eth0\n10.20.4.0/24 dev eth0 proto kernel scope link src 10.20.4.18'
  }
 }
 if(['dig','getent','nslookup','host'].includes(cmd)){
  if(cmd==='getent'&&!['hosts','ahostsv4','ahosts'].includes(a[0]))fail('Попробуй getent hosts ИМЯ.')
  if(!a.includes('api.internal'))fail('Узел не найден в учебной сети.')
  f.dns=true
  if(cmd==='getent')return '10.20.4.18      api.internal'
  if(cmd==='dig')return a.includes('+short')?'10.20.4.18':'api.internal.   60   IN   A   10.20.4.18'
  return 'api.internal has address 10.20.4.18'
 }
 if(cmd==='ss'){
  const flags=a.filter(t=>t.startsWith('-')).join('')
  const proc=flags.includes('p')
  f.sockets=['l','n','t','p'].every(c=>flags.includes(c))
  return 'State    Recv-Q  Send-Q  Local Address:Port   Peer Address:Port'+(proc?'   Process':'')+
    '\nLISTEN   0       128     0.0.0.0:8000         0.0.0.0:*'+(proc?'             users:(("python3",pid=731,fd=3))':'')+
    '\nLISTEN   0       128     127.0.0.1:8081       0.0.0.0:*'+(proc?'             users:(("nginx",pid=817,fd=5))':'')
 }
 if(cmd==='curl'){
  const p=a.find(t=>!t.startsWith('-'))
  if(!p)fail('curl: укажи URL.')
  const match=p.match(/^(?:http:\/\/)?(api\.internal|10\.20\.4\.18|127\.0\.0\.1|localhost):(\d+)(\/.*)?$/)
  if(!match)fail('Этот адрес недоступен. Проверь имя, протокол и порт в учебной сети.')
  const [,host,port,route]=match
  const local=['localhost','127.0.0.1'].includes(host)
  const running=local&&(Object.values(s.containers).some(c=>c.port?.includes(':'+port+':8000'))||s.compose&&port==='8080')
  if(!(port==='8000'&&lessons[s.id].group===1)&&!running)fail('curl: (7) Failed to connect · проверь порт.')
  const code=route==='/live'?200:route!=='/health'&&route!=='/'?404:running?200:503
  const flags=a.filter(x=>x.startsWith('-')&&!x.startsWith('--')).join('')
  const head=flags.includes('I')||a.includes('--head')
  const headers=head||flags.includes('i')||a.includes('--include')||a.includes('--show-headers')
  f.http=host==='api.internal'&&route==='/health'&&headers&&!head
  const status=({200:'OK',503:'Service Unavailable',404:'Not Found'})[code]
  const body=code===503?'maintenance':code===404?'unknown path':route==='/live'?'alive':'ready'
  return (headers?'HTTP/1.1 '+code+' '+status+'\nContent-Type: application/json\n\n':'')+(head?'':JSON.stringify({service:'pulse',state:body}))
 }
}

;window.pulseLoaded++;
