const { chromium,webkit }=require('playwright');
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs');
const files=['index.html','manifest.webmanifest','sw.js','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable.png'];
const types={webmanifest:'application/manifest+json',js:'application/javascript',html:'text/html; charset=utf-8',png:'image/png'};
let unavailable=false;
const server=http.createServer((req,res)=>{
 if(unavailable){req.socket.destroy();return}
 const path=req.url.split('?')[0], file=path.slice('/metamorfosis/'.length)||'index.html';
 if(!path.startsWith('/metamorfosis/')||!files.includes(file)){res.writeHead(404);return res.end()}
 res.setHeader('content-type',types[file.split('.').at(-1)]);
 res.end(fs.readFileSync(file))
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/metamorfosis/';
 for(const engine of (process.env.CHROME?[chromium]:[chromium,webkit])){
  const browser=await engine.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
   unavailable=false;
   const ctx=await browser.newContext({viewport:{width:360,height:780}});
   const p=await ctx.newPage();p.setDefaultTimeout(15000);
   p.on('pageerror',err=>console.error(err.message));
   await p.goto(url);
   await p.waitForFunction(()=>document.querySelector('#connection').textContent.includes('Disponible sin conexión'));
   const list=await p.evaluate(async()=>{const cache=await caches.open((await caches.keys()).find(k=>k.startsWith('metamorfosis:')));return (await cache.keys()).map(x=>x.url)});
   for(const name of files.filter(x=>x!=='sw.js'))assert(list.includes(url+name));
   await p.click('#quick');await p.click('#skip');await p.click('#check');
   const id=await p.evaluate(()=>current.id);
   unavailable=true;
   // WebKit offline emulation can abort before a service worker gets the navigation.
   // Both engines also lose their actual network transport at the server.
   if(engine===chromium)await ctx.setOffline(true);
   await p.reload();await p.click('#resume');
   assert.equal(await p.evaluate(()=>current.id),id);
   await p.click('#skip');await p.click('#check');await p.click('#leave');
   if(await p.isHidden('#menu'))await p.click('#menuToggle');await p.click('[data-page=stats]');
   assert.equal(await p.locator('.skill').count(),5);
   assert((await p.innerText('#coverage')).startsWith('2 de 1500'));
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   unavailable=false;if(engine===chromium)await ctx.setOffline(false);
   await p.goto(url+'index.html');assert.equal(await p.evaluate(()=>state.history.length),2);
   await p.evaluate(()=>localStorage.setItem(KEY,'{broken'));
   await p.reload();assert(await p.isVisible('#storageWarning'));
   await p.click('#quick');await p.click('#skip');
   assert.equal(await p.evaluate(()=>localStorage.getItem(KEY)),'{broken');
   console.log('PASS offline reload, assets, resume, analytics and reconnection',engine.name());
  }finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
