const fs=require('fs'),assert=require('assert')
let timer=null;const window={scrollY:0},setTimeout=fn=>timer=fn,clearTimeout=()=>{timer=null}
const view={},localStorage={getItem(){return this.data},setItem(k,v){this.data=v}},location={protocol:'file:'},scrollTo=()=>{},document={querySelector:()=>({value:'Test'})}
view.querySelector=document.querySelector
eval(['legacy.js','cards.js','summit.js','pointing.js','app.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+`
assert(view.innerHTML.includes('A la cima'))
assert.equal(new Set(summitDecks.flat().map(q=>q[1])).size,200)
assert(summitDecks.every(deck=>deck.length===40&&deck.every(q=>q.length===5&&new Set(q.slice(2)).size===3)))

db.summit={level:0,pools:summitDecks.map(()=>[[0,1,2,3,4,5,12,13,14,16],[6,7,8,9,10,11,18,19,15,17]])}
const covered=new Set()
for(let run=0;run<8;run++){
 for(let level=0;level<5;level++){
  summitRound(level)
  const pair=db.summit.pools[level]
  assert.equal(new Set(pair.flat()).size,40)
  assert.equal(pair[0].length,20)
  for(const id of db.summit.picks)covered.add(summitDecks[level][id][1])
 }
}
assert.equal(covered.size,200)
delete db.summit
summit()
summitRound(0)
for(let l=0;l<5;l++){
 let prev=[]
 for(let n=0;n<100;n++){
  const picks=summitPicks(l,prev,db.summit.pools[l][0])
  assert.equal(new Set(picks).size,5)
  assert(picks.every(i=>!prev.includes(i)))
  const pop=picks.filter(i=>summitGroup(summitDecks[l][i])!==0)
  assert.equal(pop.length,2)
  assert.equal(new Set(pop.map(i=>summitDecks[l][i][0])).size,2)
  prev=picks
 }
}
let lastGame=new Set()
for(let run=0;run<30;run++){
 const seen=new Set()
 for(let level=0;level<5;level++){
  summitRound(level)
  for(let attempt=0;attempt<3;attempt++){
   const picks=db.summit.picks
   for(const id of picks){
    const text=summitDecks[level][id][1]
    assert(!lastGame.has(text))
    seen.add(text)
   }
   for(let j=0;j<5;j++){summitAnswer(attempt===2?2:3);summitNext()}
   db.summit=JSON.parse(localStorage.getItem('mesa1')).summit
   if(attempt<2){
    summitRound(level,picks)
    assert(db.summit.picks.every(id=>!picks.includes(id)))
   }
  }
 }
 assert.equal(seen.size,75)
 lastGame=seen
}
summitRound(0)
const abandoned=db.summit.picks
summitRound(0)
assert(db.summit.picks.every(id=>!abandoned.includes(id)))
delete db.summit.pools
const legacyRound=db.summit.picks
summitRound(0,legacyRound)
assert(db.summit.picks.every(id=>!legacyRound.includes(id)))
const first=db.summit.picks
for(let i=0;i<5;i++){summitAnswer(3);summitNext()}
assert(view.innerHTML.includes('Repetir nivel'))
summitRound(0,first)
assert(db.summit.picks.every(p=>!first.includes(p)))
for(let level=0;level<5;level++){
 if(level)summitRound(level)
 for(let i=0;i<5;i++){
  summitAnswer(i<3?2:4)
  summitAnswer(2)
  assert.equal(db.summit.answers.length,i+1)
  const rendered=view.innerHTML
  db.summit=JSON.parse(localStorage.getItem('mesa1')).summit
  summit()
  assert.equal(view.innerHTML,rendered)
  summitNext()
 }
 assert(view.innerHTML.includes(level===4?'Habéis llegado':'Subís de nivel'))
}
assert.equal(new Set(cards.map(c=>c.left+c.right)).size,541)
assert.equal(pool('Familiar').length,420)
assert.equal(pool('Navidad').length,160)
assert.equal(pool('Especial notarías').length,41)
home()
assert(!view.innerHTML.includes('Navidad'))
modes()
assert(view.innerHTML.includes('Especial notarías'))
assert(view.innerHTML.includes('Adultos · +18'))
assert.equal(new Set(cards.map(c=>[c.left,c.right].sort().join('|'))).size,541)
assert(cards.every(c=>c.left!==c.right&&modesList.includes(c.category)))
assert.equal(pool('Adultos').length,80)
db.stars=['q0','q499']
favorites()
assert(view.innerHTML.includes('Cantar el menú'))
assert(!view.innerHTML.includes(archivedFavorites(['q499'])[0].left))
assert(!all().some(c=>db.stars.includes(c.id)))
db.stars=[]
for(let i=0;i<420;i++)draw('Familiar')
assert.equal(new Set(db.seen).size,420)
assert(pool('Adultos').every(c=>!db.seen.includes(c.id)))
db.players=['Ana','Luis'];db.teams[0]=[0,1];win(0,1);win(0,1);historyView();assert(rank(db.matches).includes('2 🏆'))
assert.equal(new Set(pointingQuestions).size,160)
db.players=['Ana','Luis','Paz','Leo']
db.pointingTeam=[0,1,2,3]
pointingStart()
pointingCount()
assert(view.innerHTML.includes('5rem">1'))
home()
assert.equal(timer,null)
pointing()
pointingCount()
timer()
assert(view.innerHTML.includes('5rem">2'))
timer()
assert(view.innerHTML.includes('5rem">3'))
timer()
assert(view.innerHTML.includes('¡Señalad!'))
pointingVote(0,1)
pointingCommit()
assert.equal(db.pointing.round,0)
pointingVote(0,1)
pointingVote(1,1)
pointingVote(1,1)
pointingVote(2,1)
pointingCommit()
pointingCommit()
assert.deepEqual(db.pointing.scores,[2,2,0,0])
assert.equal(view.innerHTML.split('🏆').length,3)
pointingEdit()
pointingVote(1,-1)
pointingVote(2,1)
pointingCommit()
db.pointing=JSON.parse(localStorage.getItem('mesa1')).pointing
assert.deepEqual(db.pointing.scores,[2,1,1,0])
for(let i=0;i<80;i++)pointingDraw()
assert.equal(db.pointing.phase,'end')
assert.equal(new Set(db.pointing.used).size,80)
const last=db.pointing.used
db.pointing=JSON.parse(localStorage.getItem('mesa1')).pointing
pointingStart()
assert.equal(db.pointing.order.length,79)
assert([db.pointing.question,...db.pointing.order].every(i=>!last.includes(i)))
function voteScreen(){
 pointingCount()
 timer();timer();timer()
 assert(view.innerHTML.includes('Siguiente pregunta'))
}
voteScreen()
pointingAdvance()
assert.equal(db.pointing.round,0)
voteScreen()
let accept=false
const confirm=()=>accept
pointingVote(0,1)
pointingAdvance()
assert.equal(db.pointing.phase,'vote')
accept=true
pointingAdvance()
assert.deepEqual(db.pointing.scores,[1,0,0,0])
voteScreen()
for(let i=0;i<4;i++)pointingVote(i,1)
pointingAdvance()
assert.deepEqual(db.pointing.scores,[2,1,1,1])
const partial=db.pointing.used
pointingStart()
assert([db.pointing.question,...db.pointing.order].every(i=>!partial.includes(i)))
console.log('OK')
`)






