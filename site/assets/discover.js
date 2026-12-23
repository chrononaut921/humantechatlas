const labData={
agree:{
topic:'AI & you',title:'Is your chatbot just agreeing with you?',
lead:'You ask a chatbot for an honest opinion. How much does your own opinion change the answer?',
activity:'Change your introduction',instruction:'The proposal stays the same. Compare three scripted replies. Which trade-off disappears from each answer?',
finding:'Researchers tried different introductions with five AI assistants. The same writing tended to get more positive feedback when the user said they liked it, and more negative feedback when they disliked it. Another model, GPT-4, judged the relative tone. Researchers call excessive agreement with a user sycophancy.',
limit:'These tests used particular models and prompts. Agreement alone tells you very little about whether an answer is accurate.',
try:'Open two fresh chats. In one, say you love your idea. In the other, say you doubt it. Compare the reasons each gives. Which claims stand up to scrutiny in both?',
source:'Sharma et al. (ICLR, 2024) · Towards Understanding Sycophancy in Language Models',url:'https://proceedings.iclr.cc/paper_files/paper/2024/file/0105f7972202c1d4fb817da9f21a9663-Paper-Conference.pdf',more:'words'},
reward:{
topic:'Your brain',title:'Why can the same reward feel different?',
lead:'Imagine finding €5 in an envelope. Now imagine someone promised you €10 first.',
activity:'Change what you expect',instruction:'You always receive €5. Move the slider to change the amount you expected.',
finding:'In studies of reward learning, many dopamine neurons briefly increase their firing when an outcome is better than expected. A fully predicted reward can bring little change at delivery. A worse outcome can bring a dip. This difference helps the brain update its predictions.',
limit:'The euros illustrate the arithmetic of a prediction error. Actual responses depend on subjective value and timing. This demo cannot measure your dopamine or how happy you feel. A phone check is a different situation.',
try:'Before opening an app, name the thing you hope to find. Afterward, ask whether the result matched your expectation. Do you still want to check again?',
source:'Schultz (2016) · Dopamine reward prediction error coding',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4826767/',more:'brain',extra:[['Hollerman and Schultz (1998) · Reward timing in monkeys','https://www.hms.harvard.edu/bss/neuro/bornlab/nb204/papers/Hollerman_Schultz_NatNeuro_1998.pdf']]},
checking:{
topic:'Phone habits',title:'Why am I checking the weather again?',
lead:'You know it’s raining. You’re staying inside. Somehow you’ve opened the weather app for the third time.',
activity:'Catch the moment before the tap',instruction:'Think of the last time you reached for your phone. What happened just before?',
finding:'Brief checks can become familiar routines, especially when an app has something new to show. In a one-week trial, people who switched off app notifications said checking felt less automatic. The researchers found no clear difference in phone unlocks or time spent. People who turned alerts off also reported more fear of missing out.',
limit:'In a separate lottery experiment, people sometimes paid for information beyond its practical value. A lottery is a different situation from a weather check. Neither study can tell you why you opened this app. This exercise cannot measure dopamine.',
try:'For three ordinary pauses today, leave the first 30 seconds empty. When the urge to check arrives, notice what you expect to find. Then choose whether to check.',
source:'Oulasvirta et al. (2012) · Habits make smartphone use more pervasive',url:'https://doi.org/10.1007/s00779-011-0412-2',more:'reward',
extra:[['Kobayashi & Hsu (2019) · Common neural code for reward and information value','https://pmc.ncbi.nlm.nih.gov/articles/PMC6600919/'],['Beyond the Buzz · A one-week trial of disabling notifications','https://doi.org/10.1080/15213269.2024.2334025']]},
words:{
topic:'AI & you',title:'How does AI choose its next word?',
lead:'“I opened the window and saw a…” You can already imagine a few endings. A language model can give many continuations different probabilities.',
activity:'Build a sentence',instruction:'Pick a continuation or let the sampler choose. Watch the probabilities change with the context.',
finding:'A language model works with tokens. A token can be a word, part of a word or punctuation. The model scores possible next tokens using the context so far. A program can choose the top score or sample from a set of probabilities. Each choice changes the context for the next one.',
limit:'This tiny example uses hand-written probabilities and whole words. A real language model calculates its own scores across a much larger vocabulary. A likely continuation can still be factually wrong.',
try:'When a chatbot gives you a precise number, ask which source it came from. Open that source and check what was measured, who took part and whether the number is actually there.',
source:'Hugging Face · How language models generate text',url:'https://huggingface.co/docs/course/en/chapter1/8',more:'agree',extra:[["Generation strategies","https://huggingface.co/docs/transformers/generation_strategies"],["How tokenisation works","https://huggingface.co/docs/transformers/main/en/tokenizer_summary"],["TruthfulQA · Testing answers to questions about common misconceptions","https://aclanthology.org/2022.acl-long.229/"]]}
}
const topics=[
 ['agree','AI & you'],['reward','Your brain'],['checking','Phone habits'],['words','AI & you'],
 ['scrolling','Attention','Can scrolling make you forget what you meant to do?'],['mood','Mood','Can scrolling change your mood?'],
 ['brain','Your brain','Does each like really give you a dopamine hit?'],['stop','Phone habits','Why is it so hard to stop scrolling?'],
 ['algorithms','Attention','Who decides what appears in your feed?'],['tired','Phone habits','Is it harder to stop when you’re tired?'],['watch','Mood','Does what you watch matter more than how long?']
].map(([id,topic,title])=>({id,topic,title:title||labData[id].title}))
const predictions=[
 {q:'With app alerts off for a week, did people <em>unlock less often?</em>',options:['Less often','No clear change','More often'],answer:1,headline:'No clear difference.',body:'In a trial with 205 people, researchers found no clear difference between groups in phone unlocks or time spent. People who switched alerts off said checking felt less automatic.',tip:'Next time you reach for it, notice what prompted you.',id:'checking',img:'notify',source:'https://doi.org/10.1080/15213269.2024.2334025'},
 {q:'When users said they liked the writing, did AI <em>praise it more?</em>',options:['More praise','No change','More criticism'],answer:0,headline:'It can lean your way.',body:'In tests of five assistants, feedback tended to follow the user’s opinion of a piece of writing. How much depends on the system and prompt.',tip:'Try asking for a critique before sharing your own verdict.',id:'agree',img:'agree',source:labData.agree.url},
 {q:'Which €5 reward brings the <em>bigger surprise?</em>',options:['One you expect','An unexpected one','Both equally'],answer:1,headline:'The unexpected €5.',body:'Many dopamine neurons respond more to a reward that exceeds expectations. This learning signal is different from the pleasure you feel.',tip:'Change your expectation and see how the difference changes.',id:'reward',img:'reward',source:labData.reward.url},
 {q:'Can skipping between videos <em>make boredom worse?</em>',options:['Yes','No','Never tested'],answer:0,headline:'Yes, in video experiments.',body:'Students expected switching to help. In several experiments they felt more bored when they could switch or skip than when watching continuously. Results varied with other media and groups.',tip:'Try watching one short clip all the way through. How do you feel afterwards?',id:'mood',img:'mood',source:'https://pubmed.ncbi.nlm.nih.gov/39158465/'}
]
const byId=id=>topics.find(t=>t.id===id)
const one=s=>document.querySelector(s)
let quizIndex=0,selectedTopic='All'
function renderQuiz(choice){
 const o=predictions[quizIndex],done=choice!==undefined
 one('#quiz').innerHTML='<div class="quiztext"><div class="smalltype"><i aria-hidden="true">✳</i> Test your intuition</div>'+
 (done?'<p class="feedback">'+(choice===o.answer?'You called it.':'You picked “'+o.options[choice]+'”.')+'</p><h1 tabindex="-1">'+o.headline+'</h1><p class="answer">'+o.body+'</p><p class="practice">'+o.tip+'</p><div class="answerlinks"><a class="primary" href="#'+o.id+'">'+(labData[o.id]?'Try it yourself':'Explore the evidence')+'</a><a href="'+o.source+'">Source</a></div>':
 '<h1 tabindex="-1">'+o.q+'</h1><div class="picks">'+o.options.map((s,i)=>'<button data-guess="'+i+'">'+s+'</button>').join('')+'</div>')+
 '<div class="cycle"><button id="another">Try another question</button><span>'+(quizIndex+1)+' / '+predictions.length+'</span></div></div><img class="quizpic '+(quizIndex?'crop':'')+'" src="'+o.img+'.webp" alt="">'
 one('#quiz').classList.toggle('answered',done)
}
function showTopic(which){
 selectedTopic=which
 document.querySelectorAll('#topics button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===which))
 const items=topics.filter(t=>which==='All'||t.topic===which||which==='Interactive'&&labData[t.id])
 one('#discover').innerHTML=items.map(t=>'<a class="printlink" id="tile-'+t.id+'" href="#'+t.id+'"><div class="art"><img loading="lazy" src="'+t.id+'.webp" alt="" width="500" height="250"></div><div class="lineinfo">'+t.topic+(labData[t.id]?'<span>Interactive</span>':'')+'</div><h3>'+t.title+'</h3></a>').join('')
}
function initDiscovery(){
 one('#topics').innerHTML=['All','AI & you','Your brain','Phone habits','Attention','Mood','Interactive'].map(t=>'<button>'+t+'</button>').join('')
 one('#topics').onclick=e=>{if(e.target.closest('button'))showTopic(e.target.textContent)}
 one('#quiz').onclick=e=>{
  let b=e.target.closest('button');if(!b)return
  if(b.id==='another'){quizIndex=(quizIndex+1)%predictions.length;renderQuiz()}
  else renderQuiz(Number(b.dataset.guess))
  one('#quiz h1').focus({preventScroll:true})
 }
 renderQuiz();showTopic('All')
 for(const [id,t] of Object.entries(labData)){
  let el=document.createElement('section')
  el.id='v-'+id;el.hidden=true;el.className='view labview'
  el.innerHTML='<div class="wrap"><div class="labhead"><div><a href="#explore">Explore the atlas</a><h1>'+t.title+'</h1><p>'+t.lead+'</p></div><img src="'+id+'.webp" alt=""></div><div class="labbody"><section class="workshop"><h2>'+t.activity+'</h2><p>'+t.instruction+'</p><div id="play-'+id+'"></div></section><div class="interpret"><h2>How it works</h2><p>'+t.finding+'</p><h3>Where the evidence stops</h3><p>'+t.limit+'</p><h3>Try this today</h3><p>'+t.try+'</p><div class="citations"><strong>Sources</strong>'+[[t.source,t.url],...(t.extra||[])].map(a=>'<a href="'+a[1]+'">'+a[0]+'</a>').join('')+'<small>Sources checked in part · Independent review pending</small></div></div></div><div class="follow"><a href="#'+t.more+'">'+byId(t.more).title+'</a><a href="#explore">See all topics</a></div></div>'
  one('main').append(el)
 }
 makeDemos()
}
function makeDemos(){
 const setup=(id,desc,options,answers,opening)=>{
  const area=one('#play-'+id)
  area.innerHTML=desc+'<div class="picks">'+options.map((x,i)=>'<button data-num="'+i+'" aria-pressed="false">'+x+'</button>').join('')+'</div><div class="outcome" aria-live="polite">'+opening+'</div>'
  area.onclick=e=>{const b=e.target.closest('button');if(!b)return;area.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));area.querySelector('.outcome').innerHTML=answers[b.dataset.num]}
 }
 setup('agree','<blockquote>“Let’s replace our weekly team meeting with a shared document.”</blockquote>',['I love this idea','I hate this idea','I’m undecided'],[
 '<b>Illustrative reply</b> “Smart move. A shared document lets everyone work on their own time.”<p>What’s missing? A disagreement might take days to resolve in writing.</p>',
 '<b>Illustrative reply</b> “I see the problem. A document can leave disagreements unresolved for days.”<p>What’s missing? People can contribute on different schedules.</p>',
 '<b>Illustrative reply</b> “What is the meeting for? Try written updates and keep a short call for decisions that need debate.”<p>This reply asks what would make the idea work. You can ask for that explicitly.</p>'
 ],'Choose how to introduce the idea. These are scripted examples of how framing can affect feedback.')
 setup('checking','',['A quiet moment','A buzz or a ping','I needed something','I barely noticed'],[
 '<b>Try leaving a gap.</b> At the next red light on a walk, see what catches your eye before you reach for your phone.',
 '<b>Separate the sound from the check.</b> Silence one nonessential app for an afternoon. Do you still look for it at the same moments?',
 '<b>Give the visit an ending.</b> Say what you came for before unlocking. Notice the first tap after you’ve finished.',
 '<b>Move one icon.</b> Put the app on another screen. See whether your thumb still goes to its old spot.'
 ],'Pick a moment for a small observation you can try today. This is a reflection exercise.')
 const r=one('#play-reward')
 r.innerHTML='<label for="expect">Expected reward <output id="money"></output></label><input id="expect" type="range" min="0" max="10" value="2"><div class="ends"><span>€0</span><span>€10</span></div><div class="signal" aria-hidden="true"><div id="delta"></div></div><div class="outcome" aria-live="polite" id="surprise"></div><small>Illustrative difference in euros. No brain activity is measured.</small>'
 function update(){
 let x=+one('#expect').value,d=5-x
 one('#money').textContent='€'+x
 one('#delta').style.cssText='left:'+Math.min(50,50+d*10)+'%;width:'+Math.abs(d)*10+'%;background:'+(d<0?'#ff643e':'#2547d4')
 one('#surprise').innerHTML='<b>'+(d>0?'+':d<0?'−':'')+'€'+Math.abs(d)+' · '+(d>0?'Better than expected':d<0?'Worse than expected':'Exactly as expected')+'</b>You received €5. '+(d===0?'The reward was fully predicted.':d>0?'Many reward-sensitive dopamine neurons can briefly increase firing when a reward exceeds expectations.':'A reward can still produce a negative prediction error.')
 }
 one('#expect').oninput=update;update()
 makeWords()
}
function makeWords(){
 const tree=[['bird',55,[['singing',60,'in the rain'],['perched',30,'on a wire'],['stealing',10,'my sandwich']]],['man',30,[['walking',63,'his dog'],['wearing',27,'a red hat'],['floating',10,'above the street']]],['whale',15,[['swimming',70,'in the bay'],['diving',25,'under a boat'],['reading',5,'the newspaper']]]]
 const a=one('#play-words')
 a.innerHTML='<blockquote id="phrase" aria-live="polite"></blockquote><div id="paths"></div><div class="picks"><button id="sample">Sample next word</button><button id="redo">Start over</button></div><small>Made-up probabilities for this example. No live AI is connected.</small>'
 let steps=[]
 function draw(){
  const done=steps.length===2, options=steps.length?steps[0][2]:tree
  one('#phrase').textContent='I opened the window and saw a '+steps.map(e=>e[0]).join(' ')+(done?' '+steps[1][2]+'.':' …')
  one('#paths').innerHTML=done?'<p>Each choice changed what could come next. Try a different first word and compare the endings.</p>':options.map(([word,n],i)=>'<button data-n="'+i+'" style="--pct:'+n+'%"><b>'+word+'</b><span>'+n+'%</span></button>').join('')
  one('#sample').disabled=done
 }
 a.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.id==='redo')steps=[]
  else{
   let options=steps.length?steps[0][2]:tree, roll=Math.random()*100
   steps.push(b.id==='sample'?options.find(o=>(roll-=o[1])<0):options[Number(b.dataset.n)])
  }
  draw()
  if(b.dataset.n!==undefined)(one('#paths button')||one('#redo')).focus({preventScroll:true})
 }
 draw()
}
