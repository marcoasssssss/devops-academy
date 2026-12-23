const CACHE='devops-pocket-v3-01'
const files=['pocket.html','questions.json','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png','Manrope_400Regular.ttf','Manrope_700Bold.ttf']
const urls=files.map(name=>new URL(name,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(CACHE)
 await store.addAll(urls.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys()
 await Promise.all(keys.filter(k=>k.startsWith('devops-pocket-')&&k!==CACHE).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const target=new URL(event.request.url)
 target.hash='';target.search=''
 if(!urls.includes(target.href))return
 event.respondWith((async()=>{
  const store=await caches.open(CACHE)
  const cached=await store.match(target.href)
  if(cached&&!urls.slice(0,2).includes(target.href))return cached
  const stop=new AbortController(),timeout=setTimeout(()=>stop.abort(),4500)
  try{
   const fresh=await fetch(event.request,{signal:stop.signal})
   if(fresh.ok){
    try{await store.put(target.href,fresh.clone())}catch{}
    return fresh
   }
   return cached||fresh
  }catch{return cached||Response.error()}finally{clearTimeout(timeout)}
 })())
})
