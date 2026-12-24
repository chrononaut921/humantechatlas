// Run from the repository root after python3 scripts/build.py. Isolated logic tests, no browser.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const get=f=>fs.readFileSync('dist/'+f,'utf8')
const main=get('index.html').split('<script>').pop().split('</script>')[0]
new vm.Script(main)
const nodes={},one=s=>nodes[s]??={style:{},classList:{toggle(){}},focus(){},setAttribute(k,v){this[k]=v},querySelectorAll(){return []},querySelector(s2){return one(s+' '+s2)}}
const context=vm.createContext({document:{querySelector:one,querySelectorAll:()=>[]}})
const run=s=>vm.runInContext(s,context)
run(get('discover.js'))
const pick=(n,id)=>({target:{closest:()=>({dataset:{num:n,n},id})}})
one('#expect').value=2
run('makeDemos()')
for(let i=0;i<4;i++){
 run('quizIndex='+i+';renderQuiz()')
 assert.equal(one('#quiz').innerHTML.match(/data-guess/g).length,3)
 for(let j=0;j<3;j++){
  run('renderQuiz('+j+')')
  assert.equal(one('#quiz').innerHTML.includes('You called it.'),j===[1,0,1,0][i])
  assert.match(one('#quiz').innerHTML,/https:/)
 }
}
for(const [topic,count] of Object.entries({'All':14,'AI & you':4,'Your brain':2,'Phone habits':4,'Attention':2,'Mood':2,'Interactive':7})){
 run('showTopic('+JSON.stringify(topic)+')')
 assert.equal(one('#discover').innerHTML.match(/class="printlink"/g).length,count)
}
for(const [id,n] of [['agree',3],['checking',4]]){
 const outcomes=new Set()
 for(let i=0;i<n;i++){one('#play-'+id).onclick(pick(i));outcomes.add(one('#play-'+id+' .outcome').innerHTML)}
 assert.equal(outcomes.size,n)
}
one('#play-machines').onclick(pick(undefined,'robotoff'))
assert.equal(one('#robotpicks').hidden,false)
for(const [i,words] of [[0,'30 went for the switch'],[1,'13 left it on']]){one('#play-machines').onclick(pick(i));assert(one('#robotend').innerHTML.includes(words))}
for(const [ask,num,words] of [[true,1,'your answer matched'],[true,0,'didn’t go along'],[false,1,'You didn’t ask']]){
 const area=one('#play-thinking')
 area.onclick(pick(0))
 if(ask){area.onclick(pick(undefined,'askai'));assert(one('#aisay').innerHTML.includes('€2'))}
 area.onclick(pick(num));area.onclick(pick(1))
 assert(area.innerHTML.includes(words),words)
 area.onclick(pick(undefined,'thinkagain'))
}
const dinners=new Set()
for(let i=0;i<3;i++){one('#play-table').onclick(pick(i));dinners.add(one('#tableend').innerHTML)}
assert.equal(dinners.size,3)
for(let n=0;n<=10;n++){
 one('#expect').value=n;one('#expect').oninput()
 assert.equal(one('#money').textContent,'€'+n)
 assert(one('#surprise').innerHTML.includes((n>5?'−':n<5?'+':'')+'€'+Math.abs(5-n)+' · '))
}
const sentences=new Set()
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 let choose=one('#play-words').onclick
 choose(pick(i));choose(pick(j));assert(one('#sample').disabled)
 sentences.add(one('#phrase').textContent);choose(pick(undefined,'redo'))
 assert(!one('#sample').disabled)
}
assert.equal(sentences.size,9)
for(let i=0;i<2;i++)one('#play-words').onclick(pick(undefined,'sample'))
assert(sentences.has(one('#phrase').textContent))
const cut=(a,b)=>main.slice(main.indexOf(a),main.indexOf(b,main.indexOf(a)))
run([cut('const T=','const hl='),cut('const extra=','const menu='),cut('const names=','initDiscovery()'),cut('const next=','search.oninput'),cut('const V=','let fromTile=')].join('\n'))
for(const [future,term,n] of [[false,'',14],[true,'',17],[false,'zzzzz',0],[true,'robots',1],[false,'autoplay',1],[false,'interactive',7],[false,'Can scrolling make you forget what you meant to do?',1],[false,'notifications',2],[false,'Is it harder to stop when you’re tired?',1],[false,'Who decides what appears in your feed?',1]]){
 one('#searchBox').value=term;run('future='+future+';directory()')
 assert.equal((one('#allq').innerHTML.match(future?/<p>/g:/class="entry"/g)||[]).length,n)
}
console.log('PASS 12 quiz answers, 7 filters, 15 scripted choices, 11 slider states, 9 sentence paths, sample/reset, 10 directory cases.')
console.log('Exact question, notification and apostrophe matches verified.')
console.log(run('JSON.stringify({V,topics,upcoming:next.flatMap(t=>t[1]).length})'))
// Route and menu tests use a small fixture. They check state, not pixels or browser events.
context.document.getElementById=id=>nodes['#'+id]??null
context.location={hash:''}
context.scrollTo=()=>{}
for(const id of run('V')){one('#v-'+id).contains=()=>false; one('#v-'+id+' h1').textContent=id}
one('#searchBox').value=''
run('let fromTile=null;'+cut('function route(){','addEventListener(\'hashchange\''))
for(const target of [...run('V'),'explore','research','bad-route']){
 context.location.hash='#'+target;run('route()')
 const active=run('V').filter(id=>!one('#v-'+id).hidden)
 assert.equal(active.length,1)
 assert.equal(active[0],({research:'questions',explore:'home','bad-route':'home'})[target]||target)
 if(active[0]==='questions')assert.equal(run('future'),target==='research')
}
one('.navtoggle').getAttribute=k=>String(one('.navtoggle')[k])
run(cut("const menu=","document.addEventListener('keydown'"))
one('.navtoggle').onclick();assert.equal(one('.navtoggle').textContent,'Close')
one('.navtoggle').onclick();assert.equal(one('.navtoggle').textContent,'Menu')
console.log('PASS 19 views, two aliases, unknown route fallback and menu open/close state.')
