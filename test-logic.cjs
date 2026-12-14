const fs=require('fs'),assert=require('node:assert/strict')
const view={},window={},location={protocol:'file:'},scrollTo=()=>{}
const localStorage={getItem(){return this.value},setItem(k,v){this.value=v}}
let alerts=0
const alert=()=>alerts++,confirm=()=>true
function form(names){return {preventDefault(){},target:{querySelectorAll:()=>names.map(value=>({value}))}}}
eval(['cards.js','summit.js','pointing.js','logic.js','app.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+`
assert(view.innerHTML.includes('Lógica por turnos'))
assert.equal(new Set(logicBank.flat().map(q=>q[0])).size,100)
assert(logicBank.every(deck=>deck.length===20&&deck.every(q=>q.length===5&&new Set(q.slice(1,4)).size===3)))
logicStart(form(['Ana',' ana ']))
assert.equal(alerts,1)
for(let n=2;n<=8;n++){
 delete db.logic
 const names=Array.from({length:n},(_,i)=>'Nombre '+i)
 logicPlay()
 for(let run=0;run<3;run++){
  const prev=db.logic
  logicStart(form(names))
  if(!prev)assert.deepEqual(db.logic.rounds[0].slice(0,3),[0,1,2].slice(0,n))
  db.logic.rounds.forEach((ids,l)=>{
   assert.equal(new Set(ids).size,n)
   if(l>0||prev)assert(ids.some(id=>id>=16))
   if(prev)assert(!ids.some(id=>prev.rounds[l].includes(id)))
  })
  for(let t=0;t<n*5;t++){
   assert(view.innerHTML.includes('Turno de '+names[t%n]))
   logicNext()
   assert.equal(db.logic.turn,t)
   logicAnswer(run===0&&t%n===1?2:1)
   logicAnswer(3)
   assert.equal(db.logic.answers.length,t+1)
   const result=view.innerHTML
   db.logic=JSON.parse(localStorage.getItem('mesa1')).logic
   logicPlay()
   assert.equal(view.innerHTML,result)
   logicNext()
  }
  assert(db.logic.done)
  assert(view.innerHTML.includes('Clasificación final'))
  assert.equal(view.innerHTML.split('🏆').length-1,run===0?n-1:n)
  if(run===0)assert(view.innerHTML.includes('✓ 0　✗ 5'))
 }
}
`)
eval(['cards.js','summit.js','pointing.js','logic.js','app.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+`
assert.equal(new Set(notaryBank.flat().map(q=>q[0])).size,80)
assert(notaryBank.every(deck=>deck.length===16&&deck.every(q=>q.length===5&&q.every(Boolean)&&new Set(q.slice(1,4)).size===3)))
const notaryForm=form(Array.from({length:8},(_,i)=>'Jugadora '+i))
notaryForm.target.elements={theme:{value:'notarias'}}
logicResize({form:notaryForm.target,value:8})
assert(view.innerHTML.includes('value="notarias" selected'))
let previous
for(let run=0;run<2;run++){
 logicStart(notaryForm)
 const rounds=db.logic.rounds
 rounds.forEach((ids,l)=>{
  assert.equal(new Set(ids).size,8)
  if(previous)assert(ids.every(id=>!previous[l].includes(id)))
 })
 previous=rounds
 for(let t=0;t<40;t++){
  const l=Math.floor(t/8),q=notaryBank[l][rounds[l][t%8]]
  assert(view.innerHTML.includes(esc(q[0])))
  logicAnswer(2)
  db.logic=JSON.parse(localStorage.getItem('mesa1')).logic
  logicPlay()
  assert(view.innerHTML.includes(esc(q[4])))
  logicNext()
 }
 logicSetup()
 assert(view.innerHTML.includes('Ver clasificación'))
}
logicStart(form(['Ana','Bea']))
assert.equal(db.logic.theme,'general')
`)
console.log('21 partidas generales y 2 de notarías OK')
