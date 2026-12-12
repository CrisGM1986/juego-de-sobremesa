const fs=require('fs'), assert=require('node:assert/strict')
let timer, pop
const stack=[null]
const history={
 get state(){return stack.at(-1)},
 replaceState(s){stack[stack.length-1]=s},
 pushState(s){stack.push(s)},
 back(){assert(stack.length>1);stack.pop();pop({state:this.state})}
}
const window={history,scrollY:0,addEventListener:(name,f)=>{if(name==='popstate')pop=f}}
const view={querySelector:()=>({})},document={querySelector:()=>({value:'General'})}
const localStorage={getItem(){},setItem(){}},location={protocol:'file:'},scrollTo=()=>{}
const setTimeout=f=>timer=f,clearTimeout=()=>timer=null
const back=title=>{history.back();assert(view.innerHTML.includes(title),title)}
eval(['legacy.js','cards.js','summit.js','pointing.js','app.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+`
modes();draw('Navidad');draw('Navidad')
const card=view.innerHTML
favorites();historyView();back('Mis preguntas');back(card)
assert.equal(db.seen.length,2)
back('Leed las dos');back('¿A qué jugamos?')
summit();summitRound(0);summitAnswer(2)
back('Continuar partida');assert.deepEqual(db.summit.answers,[2]);back('¿A qué jugamos?')
db.players=['A','B'];db.pointingTeam=[0,1]
games();score(1);changeTeam(1,0,true);changeTeam(1,1,true);win(1,0)
back('Marcador universal');back('¿A qué jugamos?')
assert.equal(db.matches.length,1)
pointingSetup();pointingStart();pointingCount();back('¡A la de tres!');assert.equal(timer,null)
pointingCount();timer();timer();timer();pointingVote(0,1)
back('¡A la de tres!');assert.deepEqual(db.pointing.votes,[1,0])
pointingCount();timer();timer();timer();pointingVote(1,1);pointingAdvance()
assert.deepEqual(db.pointing.scores,[1,1])
back('En la mesa');back('¿A qué jugamos?')
assert.equal(stack.length,1)
`)
console.log('Navegación OK')
