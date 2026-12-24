// The cache is specific to this Pages directory. Other projects share the origin.
const root=self.registration.scope;
const prefix='metamorfosis:'+root+':';
const release=prefix+'0.6.1';
const home=new URL('index.html',root).href;
const assets=['manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png'].map(f=>new URL(f,root).href);

self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(release);
 await cache.addAll([home,...assets].map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));

self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys()){
  if(key.startsWith(prefix)&&key!==release)await caches.delete(key)
 }
 await self.clients.claim()
})()));

self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 url.search='';url.hash='';
 const page=request.mode==='navigate'&&(url.href===root||url.href===home);
 if(!page&&!assets.includes(url.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(release);
  const key=page?home:url.href;
  try{
   const response=await fetch(request,{cache:'no-cache'});
   if(response.ok&&!response.redirected&&(!page||response.headers.get('content-type')?.includes('text/html'))){
    try{await cache.put(key,response.clone())}catch{}
    return response
   }
   return await cache.match(key)||response
  }catch{
   return await cache.match(key)||Response.error()
  }
 })())
});
