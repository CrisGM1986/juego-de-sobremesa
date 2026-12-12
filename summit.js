const summitDecks = [
`Naturaleza|¿Qué animal pasa de renacuajo a adulto?|Rana|Lagartija|Tortuga
Geografía|¿En qué país está la torre de Pisa?|Italia|Francia|Grecia
Ciencia|¿Qué planeta llamamos el planeta rojo?|Marte|Venus|Saturno
Lengua|¿Cuál de estas palabras se lee igual de izquierda a derecha que al revés?|Reconocer|Recordar|Recorrer
Deporte|¿En qué deporte se encestan triples?|Baloncesto|Voleibol|Balonmano
Música|¿Cuál de estos instrumentos suele tener cuatro cuerdas?|Violín|Guitarra española|Piano
Lógica|Si hoy es viernes, ¿qué día será dentro de diez días?|Lunes|Domingo|Martes
Cocina|¿Cuál es la base del guacamole?|Aguacate|Pepino|Calabacín
Historia|¿Qué civilización construyó las pirámides de Guiza?|Egipcia|Romana|Maya
Arte|¿Qué pintor español creó el Guernica?|Pablo Picasso|Salvador Dalí|Francisco de Goya
Geografía|¿Qué océano baña las playas de Cádiz capital?|Atlántico|Pacífico|Índico
Lógica|¿Cuántas ruedas suman dos triciclos y una bicicleta?|8|7|9`,
`Naturaleza|¿Cuál de estos animales es un mamífero?|Delfín|Tiburón|Pingüino
Geografía|¿Qué río pasa por Zaragoza?|Ebro|Tajo|Duero
Ciencia|¿Qué gas absorben las plantas para hacer la fotosíntesis?|Dióxido de carbono|Oxígeno|Helio
Lengua|¿Qué palabra es esdrújula?|Música|Canción|Guitarra
Deporte|¿Cuántas personas de cada equipo juegan a la vez en la pista de voleibol de sala?|6|5|7
Música|¿Qué nota viene después de sol en la escala ascendente de do mayor?|La|Fa|Si
Lógica|¿Cuántos minutos son tres cuartos de hora?|45|40|35
Cocina|¿Qué legumbre es la base del hummus tradicional?|Garbanzo|Lenteja|Guisante
Historia|¿En qué ciudad está el Coliseo romano?|Roma|Atenas|Milán
Arte|¿Quién pintó Las meninas?|Velázquez|Goya|Picasso
Geografía|¿En qué continente está Kenia?|África|Asia|Oceanía
Lógica|Adelantáis a quien va segundo en una carrera. ¿En qué puesto vais ahora?|Segundo|Primero|Tercero`,
`Naturaleza|¿Qué animal tiene ocho brazos y tres corazones?|Pulpo|Estrella de mar|Medusa
Geografía|¿Cuál es la capital de Australia?|Canberra|Sídney|Melbourne
Ciencia|¿Qué elemento tiene el símbolo Fe?|Hierro|Flúor|Fósforo
Lengua|¿Quién escribió Don Quijote de la Mancha?|Miguel de Cervantes|Lope de Vega|Francisco de Quevedo
Deporte|¿En qué superficie se juega Wimbledon?|Hierba|Tierra batida|Pista dura
Música|¿Cuántas cuerdas tiene una guitarra española estándar?|6|4|8
Lógica|Una pizza se corta en ocho porciones iguales. Si coméis tres, ¿qué fracción queda?|5/8|3/8|5/3
Cocina|¿Qué especia da al arroz un tono dorado y se obtiene de una flor?|Azafrán|Comino|Pimienta negra
Historia|¿En qué siglo llegó a América la expedición de Colón de 1492?|XV|XIV|XVI
Arte|¿Quién pintó La noche estrellada?|Vincent van Gogh|Claude Monet|Salvador Dalí
Geografía|¿Qué país tiene forma de bota en el mapa de Europa?|Italia|Croacia|Portugal
Lógica|Todos los meses tienen al menos 28 días. ¿Cuántos tienen al menos 30?|11|4|10`,
`Naturaleza|¿Cuál de estos mamíferos pone huevos?|Ornitorrinco|Koala|Perezoso
Geografía|¿Qué estrecho separa Asia de América del Norte?|Bering|Gibraltar|Magallanes
Ciencia|¿Qué partícula tiene carga eléctrica negativa?|Electrón|Protón|Neutrón
Lengua|¿Qué figura literaria hay en «te lo he dicho un millón de veces»?|Hipérbole|Onomatopeya|Personificación
Deporte|¿Cuántos kilómetros y metros mide una maratón oficial?|42 km y 195 m|42 km y 95 m|40 km y 250 m
Música|¿Qué compositor escribió Las cuatro estaciones para violín y orquesta?|Vivaldi|Mozart|Chopin
Lógica|Un abrigo de 80 € baja un 25 %. ¿Cuánto cuesta ahora?|60 €|55 €|65 €
Cocina|¿Qué ingrediente principal distingue al mazapán tradicional del merengue francés?|Almendra|Azúcar|Clara de huevo
Historia|¿En qué año cayó el muro de Berlín?|1989|1991|1985
Arte|¿Qué pintor creó La persistencia de la memoria, con sus relojes blandos?|Salvador Dalí|Joan Miró|René Magritte
Geografía|¿Qué río atraviesa Viena y Budapest?|Danubio|Rin|Sena
Lógica|Si un reloj tarda 5 segundos en dar 6 campanadas espaciadas por igual, ¿cuánto tarda en dar 12?|11 segundos|10 segundos|12 segundos`,
`Naturaleza|¿Qué grupo de vertebrados incluye al ajolote?|Anfibios|Reptiles|Peces
Geografía|¿Cuál es la capital de Canadá?|Ottawa|Toronto|Montreal
Ciencia|¿Qué magnitud se mide en hercios?|Frecuencia|Potencia|Resistencia eléctrica
Lengua|¿Quién escribió La casa de Bernarda Alba?|Federico García Lorca|Antonio Machado|Miguel de Unamuno
Deporte|¿Qué prueba cierra el decatlón masculino olímpico?|1.500 metros|800 metros|5.000 metros
Música|¿Qué compositor se quedó sordo y estrenó su Novena Sinfonía en 1824?|Beethoven|Bach|Haydn
Lógica|En una mesa de seis, cada persona brinda una vez con cada una de las demás. ¿Cuántos choques de copas hay?|15|30|12
Ciencia|¿Qué elemento químico tiene el símbolo Ag?|Plata|Oro|Argón
Historia|¿Qué ciudad romana quedó sepultada por el Vesubio en el año 79 junto a Pompeya?|Herculano|Cartago|Éfeso
Arte|¿Quién pintó El jardín de las delicias?|El Bosco|El Greco|Rubens
Geografía|¿Qué país limita tanto con el mar Caspio como con el golfo Pérsico?|Irán|Irak|Turquía
Lógica|Una botella y un tapón cuestan 1,10 €. La botella cuesta un euro más que el tapón. ¿Cuánto cuesta el tapón?|5 céntimos|10 céntimos|15 céntimos`
].map(deck=>deck.split('\n').map(line=>line.split('|')))

const popDecks = [
`Cine|En Del revés 2, ¿qué nueva emoción llega con un montón de maletas?|Ansiedad|Alegría|Tristeza
Series|¿En qué ciudad transcurre la mayor parte de Friends?|Nueva York|Los Ángeles|Chicago
Videojuegos|¿Qué objeto de Mario Kart persigue a quien va en primer lugar?|Caparazón azul|Plátano|Champiñón
Videojuegos|En Minecraft, ¿qué criatura se hincha y explota al acercarse a ti?|Creeper|Enderman|Esqueleto
Música actual|¿Quién canta «DtMF»?|Bad Bunny|Rauw Alejandro|Quevedo
Música actual|¿Qué cantante lanzó «Espresso» en 2024?|Sabrina Carpenter|Dua Lipa|Olivia Rodrigo`,
`Cine|¿Qué actriz interpreta a Barbie en la película dirigida por Greta Gerwig?|Margot Robbie|Emma Stone|Anne Hathaway
Series|¿Qué pequeña ciudad de Indiana es el escenario principal de Stranger Things?|Hawkins|Riverdale|Springfield
Videojuegos|¿Qué videojuego popularizó el baile de la victoria tras caer desde un autobús volador?|Fortnite|Fall Guys|Roblox
Videojuegos|¿En qué juego hay que completar tareas y descubrir al impostor de la nave?|Among Us|Brawl Stars|Rocket League
Música actual|¿Quién canta «APT.» junto a ROSÉ?|Bruno Mars|The Weeknd|Harry Styles
Música actual|¿Qué artista publicó el álbum LUX en 2025?|Rosalía|Aitana|Karol G`,
`Cine|¿Qué actor interpreta a Ken y canta «I'm Just Ken» en Barbie?|Ryan Gosling|Ryan Reynolds|Chris Evans
Series|En La casa de papel, ¿qué ciudad da nombre al personaje interpretado por Úrsula Corberó?|Tokio|Nairobi|Lisboa
Videojuegos|En Animal Crossing: New Horizons, ¿a quién pagas el préstamo de tu casa?|Tom Nook|Sócrates|Totakeke
Videojuegos|¿Qué estudio desarrolló tanto Clash Royale como Brawl Stars?|Supercell|Epic Games|Mojang
Música actual|¿Qué cantante publicó Cuarto azul en 2025?|Aitana|Lola Índigo|Ana Mena
Música actual|¿Qué artista incluyó «Abracadabra» en su álbum Mayhem?|Lady Gaga|Miley Cyrus|Katy Perry`,
`Cine|¿Quién dirigió tanto Origen como Oppenheimer?|Christopher Nolan|Denis Villeneuve|Ridley Scott
Series|¿En qué ciudad se encuentra el restaurante de la serie The Bear?|Chicago|Boston|Filadelfia
Videojuegos|En Minecraft, ¿qué bloque forma el marco de un portal al Nether?|Obsidiana|Basalto|Piedra profunda
Videojuegos|¿Qué saga transcurre principalmente en el reino de Hyrule?|The Legend of Zelda|Final Fantasy|Dragon Quest
Música actual|¿Cuál de estos temas pertenece al disco de Bad Bunny DeBÍ TiRAR MáS FOToS?|BAILE INoLVIDABLE|Tití Me Preguntó|MONACO
Música actual|¿De qué grupo de K-pop forma parte ROSÉ, la cantante de «APT.»?|BLACKPINK|TWICE|aespa`,
`Cine|¿Qué película surcoreana ganó el Óscar a mejor película en 2020?|Parásitos|Oldboy|Train to Busan
Series|¿Qué serie comparte con Breaking Bad al abogado Jimmy McGill?|Better Call Saul|Ozark|Fargo
Videojuegos|¿En qué videojuego se basa la serie de animación Arcane?|League of Legends|Overwatch|Valorant
Videojuegos|¿Qué empresa creó la saga de videojuegos The Last of Us?|Naughty Dog|Rockstar Games|Insomniac Games
Música actual|¿Con qué canción ganó Billie Eilish el Grammy a canción del año en 2026?|WILDFLOWER|BIRDS OF A FEATHER|LUNCH
Música actual|¿Qué cantante islandesa colabora con Rosalía en «Berghain»?|Björk|Laufey|Emilíana Torrini`
].map(deck=>deck.split('\n').map(line=>line.split('|')))

// Mantener los índices de las partidas guardadas. Dos temas distintos por ronda.
const coreSizes=summitDecks.map(deck=>deck.length)
popDecks.forEach((rows,i)=>summitDecks[i].push(...rows))
const extraScreen = [
 ['Cine|¿Qué tipo de animal es el protagonista de Ratatouille?|Rata|Gato|Conejo','Series|¿En qué ciudad viven los Simpson?|Springfield|Shelbyville|Boston'],
 ['Cine|¿Qué deporte practica la protagonista de Quiero ser como Beckham?|Fútbol|Tenis|Baloncesto','Series|¿En qué academia estudia Miércoles Addams en la serie Miércoles?|Nunca Más|Hogwarts|Las Encinas'],
 ['Cine|¿En qué país se ambienta la película Coco?|México|Colombia|Perú','Series|¿En qué deporte entrena Ted Lasso al AFC Richmond?|Fútbol|Rugby|Béisbol'],
 ['Cine|¿Qué director español ganó el Óscar al guion original por Hable con ella?|Pedro Almodóvar|Alejandro Amenábar|Juan Antonio Bayona','Series|¿Qué familia protagoniza la serie Succession?|Roy|Shelby|Soprano'],
 ['Cine|¿Quién compuso la banda sonora de Interstellar?|Hans Zimmer|John Williams|Ennio Morricone','Series|¿En qué ciudad inglesa comienza la historia de Peaky Blinders?|Birmingham|Liverpool|Mánchester']
]
extraScreen.forEach((rows,l)=>summitDecks[l].push(...rows.map(row=>row.split('|'))))

// Cada partida usa la mitad del nivel. Reservamos la otra para la siguiente.
// Separar cine y series permite dos parejas de temas distintos incluso al reintentar.
function summitPools(level,avoid=[]){
 const base=coreSizes[level]
 const buckets=[Array.from({length:base},(_,i)=>i),[12,18],[13,19],[14,15],[16,17]]
 const pools=[[],[]]
 for(const bucket of buckets){
  const ids=shuffled(bucket).sort((a,b)=>Number(avoid.includes(a))-Number(avoid.includes(b)))
  ids.forEach((id,i)=>pools[Number(i>=ids.length/2)].push(id))
 }
 return pools
}
function summitPicks(level,previous,pool){
 const available=pool.filter(i=>!previous.includes(i))
 const base=coreSizes[level]
 const screen=available.filter(i=>['Cine','Series'].includes(summitDecks[level][i][0]))
 const other=available.filter(i=>i>=base&&!screen.includes(i))
 return shuffled([...shuffled(available.filter(i=>i<base)).slice(0,3),shuffled(screen)[0],shuffled(other)[0]])
}
function shuffled(values){
 const copy=[...values]
 for(let i=copy.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[copy[i],copy[j]]=[copy[j],copy[i]]
 }
 return copy
}
function summitRound(level,previous=[]){

 const old=db.summit
 const newGame=level===0&&!previous.length
 let pools=old?.pools
 if(!pools){
  // Una partida guardada antes de esta actualización solo conserva la última ronda.
  pools=summitDecks.map((_,l)=>summitPools(l,old?.level===l?old.picks:[]))
 }else if(newGame){
  pools=pools.map(([used,reserved])=>[reserved,used])
 }
 const picks=summitPicks(level,previous,pools[level][0])
 db.summit={pools,level,picks,orders:picks.map(()=>shuffled([2,3,4])),answers:[],index:0}
 save()
 summit()
}
function summit(intro=false){
 const game=db.summit
 visit(!game||intro?'summitIntro':'summit')
 const rules='<section><h2>Un equipo, una respuesta</h2><p>Leed la pregunta en voz alta y debatid sin prisas. Tocad la opción que acordéis entre todos.</p><p>Acertad al menos 3 de 5 para subir. Si os quedáis cortos, repetís solo ese nivel con otras preguntas. Al empezar otra partida, no se repiten las de la anterior.</p></section>'
 if(intro&&game)return show('A la cima',rules+button('Continuar partida','summit()','gold'))
 if(!game)return show('A la cima',rules+button('Empezar · Nivel 1 de 5','summitRound(0)','gold'))
 const {level,picks,orders,index,answers}=game
 const hits=answers.filter(a=>a===2).length
 const heading=`<div class="row"><b>Nivel ${level+1} de 5</b><small>${hits} de 5 aciertos</small></div><div style="display:flex;gap:6px" aria-hidden="true">${picks.map((_,i)=>`<b style="flex:1;text-align:center;border-radius:10px;padding:4px" class="${answers[i]===2?'mint':answers[i]?'pink':i===index?'gold':''}">${answers[i]===2?'✓':answers[i]?'✕':i+1}</b>`).join('')}</div>`
 if(index===5){
  const pass=hits>=3,won=pass&&level===4
  return show(won?'¡Habéis llegado a la cima!':pass?'¡Subís de nivel!':'¡Otro intento!',heading+
   (won?'<section>🏆 ¡Habéis superado los cinco niveles en equipo!</section>':pass?'¡Nivel superado!':'Necesitáis 3 aciertos. Conserváis los niveles superados.')+
   button(won?'Volver a jugar':pass?'Subir al nivel '+(level+2):'Repetir nivel con otras preguntas',won?'summitRound(0)':pass?`summitRound(${level+1})`:'summitRound(db.summit.level,db.summit.picks)','gold')+button('Inicio','home()'))
 }
 const q=summitDecks[level][picks[index]],chosen=answers[index]
 show('A la cima',heading+`<section><small>${q[0]} · Pregunta ${index+1} de 5</small><h2>${esc(q[1])}</h2></section>`+
 orders[index].map((a,i)=>chosen?
 `<section class="${a===2?'mint':a===chosen?'pink':''}"><b>${a===2?'✓ ':a===chosen?'✕ ':''}${esc(q[a])}</b></section>`:
 button('ABC'[i]+' · '+esc(q[a]),`summitAnswer(${a})`)).join('')+
 (chosen?`<strong role="status">${chosen===2?'¡Acierto en equipo!':'La respuesta correcta era '+esc(q[2])+'.'}</strong>`+button(index===4?'Ver resultado':'Siguiente →','summitNext()','gold'):'<small>Objetivo del equipo · 3 aciertos para subir</small>')+
 '<details><summary>Reglas y reinicio</summary>'+rules+button('Volver al nivel 1',"if(confirm(\'¿Borrar el avance del equipo y volver a empezar?\'))summitRound(0)")+'</details>')
}
function summitAnswer(a){
 const g=db.summit
 if(g.index>=5||g.answers.length!==g.index)return
 g.answers.push(a)
 save()
 summit()
}
function summitNext(){
 const g=db.summit
 if(g.answers.length<=g.index)return
 g.index++
 save()
 summit()
}


