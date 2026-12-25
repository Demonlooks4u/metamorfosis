const fs=require('fs'),vm=require('vm'),assert=require('assert');const html=fs.readFileSync('index.html','utf8');
const parts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)];
assert.equal(parts.length,2);
const data=parts[0][1],code=parts[1][1];
const bank=JSON.parse(data);
assert(bank.items.length>=679);
assert.equal(new Set(bank.items.map(q=>q.id)).size,bank.items.length);
for(const q of bank.items){assert(q.answer&&q.prompt&&q.explain);if(q.options)assert(q.options.includes(q.answer))}

let stored={};function el(){return {hidden:false,value:'',textContent:'',innerHTML:'',style:{},dataset:{},children:[],classList:{add(){},remove(){},toggle(){}},setAttribute(){},replaceChildren(){this.children=[]},append(...a){this.children.push(...a)},focus(){},blur(){},click(){this.onclick?.()},offsetWidth:0,tagName:'BUTTON'}}
let els=new Map();const get=s=>{if(!els.has(s))els.set(s,el());return els.get(s)};get('#data').textContent=data;get('#level').value='all';get('#kind').value='all';get('#length').value='200';get('#mode').value='intensive';let nav=['practice','study','review','stats'].map(page=>Object.assign(el(),{dataset:{page}})),checks=JSON.parse(data).verbs.map(v=>Object.assign(el(),{value:v.name,checked:true}));
const ctx={console,document:{body:el(),querySelector:get,querySelectorAll:s=>s==='.nav button'?nav:s==='#verbList input:checked'?checks.filter(x=>x.checked):s==='#verbList input'?checks:s==='.option'?get('#options').children:s==='#level,#length,#mode,#kind,#verbList input'?[get('#level'),get('#length'),get('#mode'),get('#kind'),...checks]:[],createElement:el,addEventListener(){}},window:{matchMedia:()=>({matches:false}),scrollTo(){}},localStorage:{getItem:k=>stored[k]||null,setItem:(k,v)=>stored[k]=v},confirm:()=>true,Date,Math,setTimeout};vm.createContext(ctx);vm.runInContext(code,ctx);
const run=s=>vm.runInContext(s,ctx);
assert.equal(run('items.length'),bank.items.length);
run("start(filtered(),'intensive',200)");
for(let i=0;i<200;i++){run("if(current.options){selected=current.answer}else{$('#answer').value=current.answer}check()");assert.equal(run('session.results.at(-1).status'),'correct');run('check()')}
assert.equal(run('session.finished'),true);assert.equal(run('session.results.length'),200);assert.equal(run('new Set(session.results.map(r=>r.id)).size'),200);assert.equal(run('statsFor().correct'),200);assert.equal(run('validState(JSON.parse(localStorage.getItem(KEY)))'),true);
run("start([items[0]],'intensive',3);if(current.options)selected='wrong';else $('#answer').value='wrong';check()");assert.equal(run('pending().length'),1);run('check();showSetup()');get('#resume').onclick();assert.equal(run('answered'),false);
run("if(current.options)selected=current.answer;else $('#answer').value=current.answer;check()");assert.equal(run('pending().length'),0);
run("start([items[0]],'exam',25);if(current.options)selected=current.answer;else $('#answer').value=current.answer;check();check()");assert.equal(run('session.finished'),true);assert.equal(run('session.results.length'),1);
run("start(items.slice(0,30),'adaptive',25)");assert(run('session.current!==null'));assert.equal(run('validState(state)'),true);
console.log('PASS: 200 unique tasks, accuracy, wrong/correct review, repeated-item resume, exam pool exhaustion, adaptive selection, serialized state.');

// Release 0.3. All eight paradigms and an open-response C1 section.
assert.equal(bank.items.length,1500);
for(const v of bank.verbs){
 const group=bank.items.filter(q=>q.verb===v.name);
 assert.equal(group.filter(q=>q.kind==="forma"&&!q.case).length,90);
 assert.equal(group.filter(q=>q.level==="C1").length,group.length===190?19:17);
}
for(const q of bank.items){
 assert(!q.hint.includes('Construcción objetivo'));
 if(q.options)assert.equal(new Set(q.options).size,q.options.length);
 for(const a of Object.keys(q.also||{})){
  assert(!q.options||q.options.includes(a));
  assert(run('accepts(byId.get('+JSON.stringify(q.id)+'),'+JSON.stringify(a)+')'));
 }
}
run("state=blank();start(items.slice(0,2),'exam',0);selected=current.answer;$('#answer').value=current.answer;check()");
assert.equal(run('state.history.length'),0);
run("check();check(true);check()");
assert.equal(run('session.finished'),true);
assert.equal(run('state.history.length'),2);
assert.equal(run('pending().length'),1);
assert(get('#summaryStats').innerHTML.includes('50%'));
assert(get('#summaryStats').innerHTML.includes('100%'));
run("finish()");assert.equal(run('state.history.length'),2);
run("state=blank();start([byId.get('volverse-ctx-6')],'intensive',1);selected='hacerse';check();check()");
assert.equal(run('pending().length'),0);
run("start([items[0]],'intensive',1);session.hints=3;selected=current.answer;check();check()");
assert.equal(run('pending().length'),1);
run("state=blank();start(items.slice(0,3),'exam',0);delete session.deferred;session.results.push({id:current.id,status:'wrong',answer:'x'});record(session.results[0]);session.used.push(current.id);session.checked=true;$('#resume').onclick();check();check(true);check();check(true);check()");
assert.equal(run('state.history.length'),3);
console.log('PASS 0.3: bank, deferred exam, accuracy, skip, variants, hints, legacy session');
run("state=blank();start(items,'exam',5);for(let n=0;n<5;n++){check(true);check()}");
assert.equal(run("new Set(session.results.map(r=>byId.get(r.id).kind)).size"),5);
assert.equal(run('state.history.length'),5);

// 0.4 course coverage and spaced review boundaries
for(const v of bank.verbs){
 const group=bank.items.filter(q=>q.verb===v.name);
 assert.equal(group.length,125+group.filter(q=>q.case).length);
 assert.equal(group.filter(q=>q.id.startsWith('scene-')).length,8);
}
run("state=blank();state.history=[{id:items[0].id,at:0,ok:true,answer:'test'}]");
assert.equal(run('dueList(86400000-1).length'),0);
assert.equal(run('dueList(86400000).length'),1);
run("state.history.push({...state.history[0],at:86400000})");
assert.equal(run('dueList(4*86400000-1).length'),0);
assert.equal(run('dueList(4*86400000).length'),1);
run('state.history.push({...state.history[0],at:4*86400000,hints:1})');
assert.equal(run('dueList(4*86400000).length'),1);
console.log('PASS 0.4 regression: 1500 tasks and review intervals');

// 0.5 — balanced diagnostic, persisted scores, independent lesson threshold
for(let i=0;i<20;i++){
 const sample=run('assessment()');
 assert.equal(sample.length,32);
 assert.equal(new Set(sample.map(x=>x.id)).size,32);
 for(const v of bank.verbs)assert.equal(new Set(sample.filter(x=>x.verb===v.name).map(q=>q.kind)).size,4);
}
run("state=blank();beginPath();for(let i=0;i<32;i++){selected=current.answer;$('#answer').value=current.answer;check(current.verb==='hacerse');check()}");
assert.equal(run('ranked()[0].name'),'hacerse');
assert.equal(run('state.history.length'),32);
assert(run('validState(JSON.parse(localStorage.getItem(KEY)))'));
assert(run('ranked().every(b=>new Set(lesson(b).map(q=>q.case)).size===6)'));
run("beginPath();for(let i=0;i<6;i++){session.hints=1;selected=current.answer;$('#answer').value=current.answer;check();check()}");
assert.equal(run('ranked()[0].best'),0);
run("for(let i=0;i<8;i++){beginPath();for(let j=0;j<6;j++){selected=current.answer;$('#answer').value=current.answer;check();check()}}");
assert(run("state.route.blocks.every(n=>n===6)"));
console.log('PASS 0.5 diagnostic and eight lessons');

// 0.6.3. The five steps are independent of the CEFR filters.
assert(run('byId.size===1704 && ramp.length===204'));
assert(run('ramp.every(q=>q.hint===(q.stage===3?q.verb:"") && q.clues.every(Boolean) && (!q.options || (new Set(q.options).size===(q.stage===1?3:4)&&q.options.filter(x=>accepts(q,x)).length===1)))'));
assert(run('ramp.filter(q=>q.stage===1).every((q,i)=>q.options.every(x=>paradigms[Math.floor(i/8)].includes(x)))'));
assert(run("accepts(byId.get('step-4-6'),'se transformó en') && !accepts(byId.get('step-3-6'),'se transformó en')"));
run('state=blank()');
const round=(correct,hinted=0)=>run(`runStep();for(let i=0;i<10;i++){
 if(i<${hinted})$('#hintBtn').onclick();
 selected=current.answer;
 [$('#answer').value,$('#second').value='']=current.answer.split(' / ');
 check(i>=${correct});check()
}`);
for(const [score,next] of [[9,2],[8,2],[6,2],[4,1],[10,2],[10,3],[10,4],[10,5],[10,5]]){
 round(score);
 assert.equal(run('progression().stage'),next);
 assert.equal(run('new Set(session.used).size'),10);
 if(score===6)assert(run('progression().weak.length>0'));
 assert(run('validState(JSON.parse(localStorage.getItem(KEY)))'));
}
run('state=blank()');round(10,1);
assert(run('progression().stage===1 && progression().window.length===9'));
round(10,9);assert.equal(run('progression().stage'),2);
run("start([byId.get('step-4-6')],'review',1);for(let i=0;i<4;i++)$('#hintBtn').onclick();$('#answer').value=current.answer;check();check()");
assert(run('!state.history.at(-1).ok && pending().length===1 && validState(state)'));
console.log('PASS 0.6.3 progression, hints, variants, stories and scoring');
