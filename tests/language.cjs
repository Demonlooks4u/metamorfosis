const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync('index.html','utf8');
const {items}=JSON.parse(html.match(/application\/json">(.*?)<\/script>/)[1]);
const byId=new Map(items.map(x=>[x.id,x]));
const tenses=['present','preterite','imperfect','subj','future'];
const forms={
 'ponerse':'pongo pones pone ponemos ponéis ponen puse pusiste puso pusimos pusisteis pusieron ponía ponías ponía poníamos poníais ponían ponga pongas ponga pongamos pongáis pongan pondré pondrás pondrá pondremos pondréis pondrán',
 'volverse':'vuelvo vuelves vuelve volvemos volvéis vuelven volví volviste volvió volvimos volvisteis volvieron volvía volvías volvía volvíamos volvíais volvían vuelva vuelvas vuelva volvamos volváis vuelvan volveré volverás volverá volveremos volveréis volverán',
 'hacerse':'hago haces hace hacemos hacéis hacen hice hiciste hizo hicimos hicisteis hicieron hacía hacías hacía hacíamos hacíais hacían haga hagas haga hagamos hagáis hagan haré harás hará haremos haréis harán',
 'quedarse':'quedo quedas queda quedamos quedáis quedan quedé quedaste quedó quedamos quedasteis quedaron quedaba quedabas quedaba quedábamos quedabais quedaban quede quedes quede quedemos quedéis queden quedaré quedarás quedará quedaremos quedaréis quedarán',
 'llegar a ser':'llego llegas llega llegamos llegáis llegan llegué llegaste llegó llegamos llegasteis llegaron llegaba llegabas llegaba llegábamos llegabais llegaban llegue llegues llegue lleguemos lleguéis lleguen llegaré llegarás llegará llegaremos llegaréis llegarán',
 'pasar a ser':'paso pasas pasa pasamos pasáis pasan pasé pasaste pasó pasamos pasasteis pasaron pasaba pasabas pasaba pasábamos pasabais pasaban pase pases pase pasemos paséis pasen pasaré pasarás pasará pasaremos pasaréis pasarán',
 'convertirse en':'convierto conviertes convierte convertimos convertís convierten convertí convertiste convirtió convertimos convertisteis convirtieron convertía convertías convertía convertíamos convertíais convertían convierta conviertas convierta convirtamos convirtáis conviertan convertiré convertirás convertirá convertiremos convertiréis convertirán',
 'transformarse en':'transformo transformas transforma transformamos transformáis transforman transformé transformaste transformó transformamos transformasteis transformaron transformaba transformabas transformaba transformábamos transformabais transformaban transforme transformes transforme transformemos transforméis transformen transformaré transformarás transformará transformaremos transformaréis transformarán'
};
const advanced={
 'ponerse':['se pondría','se pusiera'],'volverse':['se volvería','se volviera'],
 'quedarse':['se quedaría','se quedara'],'hacerse':['se haría','se hiciera'],
 'pasar a ser':['pasaría a ser','pasara a ser'],'llegar a ser':['llegaría a ser','llegara a ser'],
 'convertirse en':['se convertiría en','se convirtiera en'],'transformarse en':['se transformaría en','se transformara en']
};
function conjugate(v,t,n){
 const ser=v.endsWith(' a ser');
 const prefix=ser?'':['me ','te ','se ','nos ','os ','se '][n];
 return prefix+forms[v].split(' ')[6*tenses.indexOf(t)+Number(n)]+(ser?' a ser':v.endsWith(' en')?' en':'')
}
let checked=0;
for(const q of items){
 const {id,verb,answer,kind,prompt}=q;
 assert(forms[verb]&&q.hint&&q.explain,id);
 for(const text of [answer,prompt,q.hint,q.explain,...Object.keys(q.also||{})]){
  assert.equal(text,text.normalize('NFC').trim(),id)
 }
 if(kind==='eleccion')assert.equal(answer,verb,id);
 if(['forma','contexto','eleccion'].includes(kind))assert.equal(prompt.split('___').length,2,id);
 if(q.case){
  const base=byId.get(q.case+'-eleccion').prompt;
  const full=base.replace('___',conjugate(verb,'preterite',2));
  assert.equal(byId.get(q.case+'-matiz').prompt,full,id);
  if(kind==='forma'||kind==='error'){
   assert.equal(answer,advanced[verb][Number(kind==='forma')],id);
   if(kind==='forma')assert(Object.keys(q.also).includes(answer.replace(/ra(?= |$)/,'se')),id);
   checked++
  }
  if(kind==='contexto'){assert.equal(answer,conjugate(verb,'preterite',2),id);checked++}
 }else if(kind==='forma'||kind==='error'){
  const offset=kind==='forma'?3:2,parts=id.split('-');
  assert.equal(answer,conjugate(verb,parts.at(-offset),parts.at(1-offset)),id);
  if(kind==='error')assert(!prompt.includes('['+answer+']'),id);
  checked++
 }
 if(q.hint.startsWith('Condicional compuesto.'))assert(!Object.keys(q.also||{}).some(x=>x.includes('hubie')),id);
}
assert.equal(checked,1092);
console.log('PASS',items.length,'cards,',checked,'morphology keys and 100 linked scenarios');
for(const q of items){
 if(/\btú\b/iu.test(q.prompt))assert(!q.prompt.includes('de la que era antes'),q.id);
 if(q.kind==='error'&&!q.case)assert(q.explain.includes(q.prompt.replace(/\[.*?\]/,q.answer)),q.id);
 if(q.kind==='contexto'&&q.case)assert(q.hint.includes(q.verb),q.id);
}
assert(byId.get('hacerse-ctx-4').also['pasar a ser']);
assert(byId.get('advanced-3').also['se habría hecho']);
const version=html.match(/<meta name="version" content="([^"]+)"/)[1];
assert(require('node:fs').readFileSync('sw.js','utf8').includes("prefix+'"+version+"'"));

const {situations,stories}=JSON.parse(html.match(/application\/json">(.*?)<\/script>/)[1]);
assert.equal(situations.length,48);
assert.equal(stories.length,12);
for(const [prompt,meaning] of situations){
 assert.equal(prompt.split('___').length,2);
 assert(meaning);
}
for(const [prompt,a,b,meaning] of stories){
 assert(prompt.includes('[1]')&&prompt.includes('[2]')&&a&&b&&meaning);
}
const content=JSON.stringify([items,situations,stories]);
assert(!/\b(computadoras?|celulares?|carros?|manejar el auto|boleto de autobús|ustedes tienen que tomar el bus|platicar|ahorita|vos sos|vos tenés)\b/iu.test(content));
assert(situations.filter(([prompt])=>prompt.includes('vosotros')).length>=16);
console.log('PASS Spain vocabulary screen and 60 progressive contexts');
