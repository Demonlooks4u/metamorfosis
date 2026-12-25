const { chromium, webkit } = require('playwright');
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs');
const server=http.createServer((req,res)=>{if(req.url!=='/'){res.writeHead(404);return res.end()}res.setHeader('content-type','text/html; charset=utf-8');res.end(fs.readFileSync('index.html'))});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
for(const engine of [chromium,webkit]){
 const browser=await engine.launch();
 try{for(const width of [320,390,768,1280]){
  const mobile=width<650;const ctx=await browser.newContext({viewport:{width,height:mobile?700:900},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  try{const p=await ctx.newPage();let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(url);
   const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow '+width);
   await fit();assert(await p.isHidden('#menu'));assert(await p.isHidden('#kind'));
   await p.click('#size');await p.reload();assert(await p.evaluate(()=>document.body.classList.contains('large')));await fit();
   await p.click('#settings summary');await fit();await p.selectOption('#kind','forma');await p.selectOption('#length','25');await p.click('#start');await fit();
   if(mobile)assert(await p.locator('body').evaluate(e=>e.classList.contains('training-mobile')));
   await p.click('#accentKeys summary');await p.locator('#accentKeys button').first().click();assert.equal(await p.locator('#answer').inputValue(),'á');
   await p.fill('#answer',await p.evaluate(()=>current.answer));await p.click('#check');await p.locator('#feedback').waitFor({state:'visible'});assert((await p.locator('#feedback').innerText()).includes('Correcto'));await fit();
   await p.click('#check');await p.click('#leave');await p.reload();assert(await p.locator('#resume').isVisible());await p.click('#resume');await fit();
   await p.fill('#answer','incorrecto');await p.click('#check');await p.click('#leave');if(await p.isHidden('#menu'))await p.click('#menuToggle');await p.locator('[data-page=review]').click();assert((await p.locator('#reviewCount').innerText()).startsWith('1'));await fit();if(await p.isHidden('#menu'))await p.click('#menuToggle');await p.locator('[data-page=stats]').click();await fit();assert.equal(errors.length,0,errors.join('\n'));
   console.log('PASS',engine.name(),width);
   if(width===320||width===1280){
    await p.evaluate(()=>{state=blank();start([byId.get('advanced-0'),byId.get('advanced-1')],'exam',0)});
    assert(await p.isHidden('#support'));
    await p.fill('#answer',await p.evaluate(()=>current.answer));await p.click('#check');
    assert.equal(await p.evaluate(()=>state.history.length),0);
    await p.reload();await p.click('#resume');
    if(!mobile){
     if(await p.isHidden('#menu'))await p.click('#menuToggle');await p.click('[data-page=review]');assert(await p.isHidden('#review'));await p.click('#resume');
    }
    await p.click('#check');await p.click('#skip');await p.click('#check');await fit();
    const report=await p.innerText('#summaryStats');
    assert(report.includes('50%')&&report.includes('100%'));
    assert.equal(await p.evaluate(()=>pending().length),1);
    await p.evaluate(()=>start([byId.get('volverse-ctx-6')],'intensive',1));
    await p.click('#hintBtn');await fit();await p.reload();await p.click('#resume');
    assert.equal(await p.evaluate(()=>session.hints),1);
    await p.click('[data-value="hacerse"]');await p.click('#check');await fit();
    assert((await p.innerText('#feedback')).includes('Correcto'));await p.click('#check');
    await p.evaluate(()=>start([byId.get('reading-12')],'intensive',1));await fit();
    await p.click('#hintBtn');await p.click('#hintBtn');await p.click('#hintBtn');await fit();
    await p.click('.option');await p.click('#check');await p.click('#check');
    assert.equal(await p.evaluate(()=>pending().length),2);
    assert.deepEqual(errors,[]);
   }
   if(width===320||width===1280){
    await p.evaluate(()=>{state=blank();save()});await p.reload();
    if(await p.isHidden('#menu'))await p.click('#menuToggle');await p.click('#compare');
    for(let i=0;i<4;i++){
     await p.selectOption('#pairSelect',String(i));
     await p.click('#choices button');await fit();
     assert((await p.innerText('#verdict')).length>10);
     await p.click('#switchExample');await p.click('#choices button');await fit();
    }
    assert.equal(await p.evaluate(()=>state.history.length),0);
    await p.click('#pairPractice');
    assert(await p.evaluate(()=>session.pool.every(id=>['convertirse en','transformarse en'].includes(byId.get(id).verb))));
    await p.click('#leave');
    await p.evaluate(()=>{
     state=blank();
     for(const age of [0,1,2,9])state.history.push({id:'scene-ponerse-0',at:Date.now()-age*86400000,answer:'x',ok:age===9});
     state.history.reverse();save()
    });
    if(await p.isHidden('#menu'))await p.click('#menuToggle');await p.click('[data-page=stats]');await fit();
    assert((await p.innerText('#insight')).includes('100%'));
    assert((await p.innerText('#target')).includes('ponerse'));
    await p.selectOption('#period','30');await fit();
    assert.equal(await p.locator('#chart i').count(),30);
    await p.click('#due');assert.equal(await p.evaluate(()=>current.id),'scene-ponerse-0');
    await p.click('#skip');await p.click('#check');await p.click('#again');
    await p.click('#quick');assert.equal(await p.evaluate(()=>session.limit),10);
    assert.equal(await p.locator('.option').count(),3);await fit();
    assert.equal(await p.innerText('#cue'),'');
    await p.evaluate(()=>{state=blank();state.progression={stage:5,window:[],weak:[]};runStep()});
    const pair=await p.evaluate(()=>current.answer.split(' / '));
    await p.fill('#answer',pair[0]);assert(await p.isDisabled('#check'));
    await p.fill('#second',pair[1]);await fit();await p.click('#check');
    assert((await p.innerText('#feedback')).includes('Correcto'));await fit();
    await p.reload();await p.click('#resume');assert.equal(await p.inputValue('#second'),pair[1]);
    assert.deepEqual(errors,[]);
   }
   if(width===320||width===1280){
    await p.evaluate(()=>{state=blank();save()});await p.reload();
    if(await p.isHidden('#menu'))await p.click('#menuToggle');await p.click('#pathGo');assert(await p.isHidden('#support'));
    await p.click('#skip');await p.click('#check');await p.reload();
    if(await p.isHidden('#menu'))await p.click('#menuToggle');await p.click('#pathGo');assert.equal(await p.evaluate(()=>session.results.length),1);
    await p.evaluate(()=>{for(let i=1;i<32;i++){selected=current.answer;$('#answer').value=current.answer;check();check()}});
    await p.click('#openPath');await fit();
    assert.equal(await p.locator('.pathRow').count(),8);
    if(await p.isHidden('#menu'))await p.click('#menuToggle');await p.click('#pathGo');assert.equal(await p.evaluate(()=>session.limit),6);
    await p.evaluate(()=>{for(let i=0;i<6;i++){selected=current.answer;$('#answer').value=current.answer;check();check()}});
    await p.reload();await p.click('#menuToggle');assert((await p.innerText('#pathTitle')).includes('1 / 8'));
    assert.deepEqual(errors,[]);
   }
  }finally{await ctx.close()}
 }}finally{await browser.close()}
}})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
