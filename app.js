const db=JSON.parse(localStorage.getItem('mesa1')||'null')||{players:[],games:['Remi','Rumy'],matches:[],own:[],stars:[],seen:[],teams:{}}
const save=()=>{try{localStorage.setItem('mesa1',JSON.stringify(db))}catch{warning.textContent='Sin espacio para guardar cambios.'}}
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const button=(text,action,style='')=>`<button class="${style}" onclick="${action}">${text}</button>`
const show=(title,body)=>{clearTimeout(pointingTimer);view.innerHTML=`<h1>${title}</h1>`+body;scrollTo(0,0)}
const tile=(name,sub,action,color)=>button(name+'<small>'+sub+'</small>',action,'tile '+color)
function home(){visit('home');
show('¿A qué jugamos?',tile(`<svg viewBox="0 0 100 100" fill="#ffda69" stroke="#182854" stroke-width="3"><rect x="10" y="12" width="56" height="75" rx="9" transform="rotate(-12 38 50)"/><g transform="rotate(13 64 50)"><rect x="34" y="10" width="56" height="78" rx="9" fill="#ff8373"/><text x="46" y="67" font-size="54" fill="white">?</text></g></svg>¿Qué<br>prefieres?`,'500 dilemas · Sin preparar nada','modes()','hero blue')+
tile('✴ Especial Navidad','160 preguntas para toda la mesa →',"draw('Navidad')",'mint')+
tile('▲ A la cima',db.summit?'En equipo · Nivel '+(db.summit.level+1)+' de 5 →':'Preguntas en equipo · 5 niveles →','summit()','gold')+
tile('☞ ¿Quién es más probable que…?',db.pointing&&db.pointing.phase!=='end'?'Continuar · '+db.pointing.team.length+' jugadores →':'A la de tres, ¡señalad! · Con marcador','pointing()','pink')+
tile('◆ Lógica por turnos',db.logic?(db.logic.done?'Ver clasificación · Nueva partida':'Continuar · '+db.logic.names.length+' jugadores'):'2 a 8 jugadores · 5 rondas','logicPlay()','blue')+
'<h2>Marcadores</h2><div class="grid">'+tile('♠ Remi','Anotar victorias','score(0)','pink')+tile('♦ Rumy','Anotar victorias','score(1)','gold')+'</div>'+tile('＋ Otro juego','Marcador universal','games()','')+button('Mis preguntas y favoritas','favorites()'))
}
const modesList=['Familiar','Navidad','Planes y viajes','Risas','En familia','Adultos']
const all=()=>cards.concat(db.own)
const pool=m=>all().filter(c=>m==='Familiar'?c.category!=='Adultos':c.category===m)
function modes(){visit('themes');
show('¿Qué prefieres?','<p>Leed las dos opciones. Cada persona elige una y cuenta por qué.</p>'+modesList.map((m,i)=>tile(m+(i===5?' · +18':''),pool(m).filter(c=>!db.seen.includes(c.id)).length+' disponibles'+(i===0?' · Todos los temas sin adultos':''),`draw('${m}')`,['blue','mint','gold','pink','',''][i])).join('')+button('Reiniciar sesión','resetSession()'))
}
function resetSession(){if(confirm('¿Volver a mezclar todas las preguntas?')){db.seen=[];save();modes()}}
function draw(m){
const remaining=pool(m).filter(c=>!db.seen.includes(c.id))
if(!remaining.length){visit("card",m,null);return show('¡Mazo terminado!',button('Otros temas','modes()')+button('Reiniciar sesión','resetSession()'))}
const c=remaining[Math.floor(Math.random()*remaining.length)]
db.seen.push(c.id);save()
displayCard(m,c.id)
}
function displayCard(m,id){
visit('card',m,id)
const c=pool(m).find(card=>card.id===id)
if(!c)return modes()
const remaining=pool(m).filter(card=>!db.seen.includes(card.id))
show('¿Qué prefieres?',`<div class="row"><small>${m} · Quedan ${remaining.length}</small>${star(c)}</div>`+pair(c)+button('Siguiente →',`draw('${m}')`,'gold')+button('Cambiar tema','modes()'))
}
function pair(c){return `<div class="choice blue">${esc(c.left)}</div><div class="or">O</div><div class="choice pink">${esc(c.right)}</div>`}
function star(c){return button(db.stars.includes(c.id)?'★ Guardada':'☆ Guardar',`toggleStar('${c.id}',this)`)}
function toggleStar(id,el){if(db.stars.includes(id))db.stars=db.stars.filter(x=>x!==id);else db.stars.push(id);save();el.outerHTML=star({id})}
function favorites(adult=false){visit('stars',adult);
show('Mis preguntas',button(adult?'Ver familiares':'Ver adultos +18',`favorites(${!adult})`)+`<form onsubmit="addCard(event,${adult})"><h2>Nueva pregunta · ${adult?'Adultos':'Familiar'}</h2><input required maxlength="150" placeholder="Opción A"><input required maxlength="150" placeholder="Opción B"><button class="gold">Añadir a mis favoritas</button></form><h2>Favoritas y propias</h2>`+(all().concat(archivedFavorites(db.stars)).filter(c=>(c.category==='Adultos')===adult&&(db.stars.includes(c.id)||db.own.includes(c))).map(c=>'<section>'+pair(c)+star(c)+'</section>').join('')||'Guarda un dilema con la estrella.'))
}
function addCard(e,a){e.preventDefault();const [left,right]=Array.from(e.target.elements,x=>x.value.trim());if(!left||!right||left===right)return alert('Escribe dos opciones diferentes.');const id='u'+db.own.length;db.own.push({left,right,id,category:a?'Adultos':'En familia'});db.stars.push(id);save();favorites(a)}
function entry(label){return `<form class="row"><input required maxlength="32" placeholder="${label}"><button class="gold">Añadir</button></form>`}
function bind(list,callback){view.querySelector('form').onsubmit=e=>{e.preventDefault();let name=e.target.elements[0].value.trim();if(!name||list.some(n=>n.toLowerCase()===name.toLowerCase()))return alert('Usa un nombre nuevo.');list.push(name);save();callback()}}
function people(){visit('people');show('Jugadores',entry('Nombre o apodo')+db.players.map(n=>'<section>'+esc(n)+'</section>').join(''));bind(db.players,people)}
function games(){visit('games');show('Marcador universal',entry('Nombre del juego')+db.games.map((g,i)=>button(esc(g),`score(${i})`)).join(''));bind(db.games,games)}
function rank(matches){
const wins=new Map()
for(const x of matches){for(const p of x.team)if(!wins.has(p))wins.set(p,0);wins.set(x.winner,wins.get(x.winner)+1)}
return [...wins].sort((a,b)=>b[1]-a[1]).map(([p,w])=>`<div class="row">${esc(db.players[p])}<b>${w} 🏆</b></div>`).join('')
}
function score(i,season='General'){visit('score',i,season);
const matches=db.matches.filter(x=>x.i===i&&x.season===season)
const team=db.teams[i]??[]
show(esc(db.games[i]),`<label>Campeonato<input id="season" maxlength="40" placeholder="General"></label>`+entry('Nuevo jugador')+`<section><h2>En la mesa · ${team.length}</h2>`+db.players.map((n,p)=>`<label><input type="checkbox" ${team.includes(p)?'checked':''} onchange="changeTeam(${i},${p},this.checked)"> ${esc(n)}</label>`).join('')+'</section><h2>¿Quién ha ganado?</h2>'+(team.length<2?'Añade y selecciona al menos dos jugadores.':team.map(p=>button(esc(db.players[p])+' +1',`win(${i},${p})`,'blue')).join(''))+`<section><h2>Clasificación · ${matches.length} partidas</h2>${rank(matches)}</section>`)
const input=document.querySelector('#season');input.value=season;input.onchange=()=>score(i,current());bind(db.players,()=>{team.push(db.players.length-1);db.teams[i]=team;save();score(i,current())})
}
function current(){return document.querySelector('#season').value.trim()||'General'}
function changeTeam(i,p,on){const t=db.teams[i]||[];db.teams[i]=on?t.concat(p):t.filter(x=>x!==p);save();score(i,current())}
function win(i,winner){const season=current();db.matches.push({i,winner,season,team:[...db.teams[i]],date:new Date().toLocaleString('es-ES')});save();score(i,season)}
function historyView(){visit('history');show('Historial',`<section><h2>${db.matches.length} partidas · Victorias totales</h2>${rank(db.matches)}</section>`+db.matches.map((x,k)=>`<section><small>${esc(db.games[x.i])} · ${esc(x.season)} · ${x.date}</small><b>🏆 ${esc(db.players[x.winner])}</b>${x.team.map(p=>esc(db.players[p])).join(', ')}${button('Eliminar resultado',`undo(${k})`)}</section>`).reverse().join(''))}
function undo(k){if(confirm('¿Eliminar esta partida?')){db.matches.splice(k,1);save();historyView()}}
// Las rutas guardan la pantalla, nunca una copia antigua de los marcadores.
const browserHistory=window.history
let restoring=false
function visit(screen,...args){
 if(!browserHistory||restoring)return
 const current=browserHistory.state?.mesa
 const prev=current?.screen
 if(prev==='vote'&&current.parent==='point'&&screen==='point'){
  // Al pasar de ronda se reutiliza la entrada de la pregunta.
  browserHistory.back()
  return
 }
 const replace=!prev||prev===screen||prev==='vote'&&screen==='point'
 const parent=replace?current?.parent:prev
 browserHistory[replace?'replaceState':'pushState']({mesa:{screen,args,parent}},'')
}
function restoreScreen(route){
 const {screen,args=[]}=route||{}
 restoring=true
 try{
  switch(screen){
   case 'logicSetup':return logicSetup()
   case 'logic':return logicPlay()
   case 'themes':return modes()
   case 'card':return displayCard(...args)
   case 'stars':return favorites(...args)
   case 'people':return people()
   case 'games':return games()
   case 'score':return score(...args)
   case 'history':return historyView()
   case 'summitIntro':return summit(true)
   case 'summit':return summit()
   case 'setup':return pointingSetup()
   case 'point':
    if(db.pointing?.phase==='result')return show('¿Quién es más probable que…?',pointingPrompt(db.pointing)+button('Ver votos guardados','pointing()','gold'))
    if(['count','vote'].includes(db.pointing?.phase)){
     db.pointing.phase='ask'
     save()
    }
    return pointing()
   case 'vote':
    if(db.pointing?.phase==='ask' && db.pointing.question===args[0]){
     db.pointing.phase='vote'
     save()
    }
    return pointing()
   default:return home()
  }
 }finally{restoring=false}
}
if(browserHistory){
 window.addEventListener('popstate',event=>restoreScreen(event.state?.mesa))
 if(browserHistory.state?.mesa)restoreScreen(browserHistory.state.mesa)
 else home()
}else home()
if(location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
