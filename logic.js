const logicLevels=['Calentamiento','Pistas y patrones','Dale una vuelta','Atando cabos','El reto final']
const logicBank=[
`¿De qué color es el caballo blanco de Santiago?|Blanco|Negro|Marrón|La pista está en la propia pregunta.
¿Cuánto es 8 + 7?|15|14|16|A 8 le sumas 2 y después los 5 que quedan.
¿Cuánto es 17 − 9?|8|7|9|Resta 10 y devuelve 1.
¿Qué pesa más, un kilo de plumas o un kilo de arroz?|Pesan igual|Las plumas|El arroz|Los dos pesan un kilo.
¿Qué número va justo antes del 100?|99|101|90|Basta con restar 1.
Si ayer fue lunes, ¿qué día es hoy?|Martes|Domingo|Miércoles|Después del lunes llega el martes.
¿Cuántas patas suman dos gatos de cuatro patas cada uno?|8|6|10|Cuatro más cuatro son ocho.
Tenías tres manzanas y regalaste una. ¿Cuántas te quedan?|2|1|3|Tres menos una son dos.
¿Qué mes va justo después de diciembre?|Enero|Noviembre|Febrero|El año siguiente empieza en enero.
¿Cuánto es 12 + 6?|18|16|19|Diez más dos más seis son dieciocho.
¿Cuánto es 20 − 7?|13|14|17|Si a 13 le sumas 7 vuelves a 20.
¿Cuántas letras tiene la palabra «tres»?|4|3|5|Cuenta T, R, E y S.
¿Cuántos zapatos hay en tres pares?|6|3|9|Cada par tiene dos zapatos.
¿Qué número es mayor?|51|15|49|El 51 tiene cinco decenas.
¿Cuánto es 9 + 4?|13|12|14|Nueve más uno son diez y quedan tres.
¿Cuánto es 15 − 6?|9|8|11|Quita primero cinco y después uno.
Un gallo se sube a un tejado. Si pone un huevo justo en el centro, ¿por qué lado caerá?|Por ninguno|Por el más inclinado|Por donde sople el viento|Los gallos no ponen huevos. Las gallinas sí.
Estás en una habitación a oscuras con una vela, un farol de aceite y una sola cerilla. ¿Qué enciendes primero?|La cerilla|La vela|El farol|Para prender cualquiera de las otras dos cosas necesitas encender la cerilla.
Si un bebé nace en Sevilla y un año después se muda a Madrid, ¿dónde le salen los primeros dientes?|En la boca|En Sevilla|En Madrid|Te preguntaban en qué parte del cuerpo salen los dientes. Las ciudades eran la distracción.
En la mesa hay una vela encendida y tres velas apagadas. Soplas y apagas la única encendida. ¿Cuántas velas quedan en la mesa?|4|3|Ninguna|Has apagado una vela, pero no has quitado ninguna.`,
`Sumamos tres cada vez. ¿Qué sigue a 2, 5, 8, 11?|14|13|15|Once más tres son catorce.
Si mañana es sábado, ¿qué día fue ayer?|Jueves|Viernes|Domingo|Hoy es viernes.
Tengo cuatro monedas de 50 céntimos. ¿Cuánto tengo?|2 €|4 €|1,50 €|Dos monedas hacen un euro.
Ana es más alta que Bea y Bea más alta que Cris. ¿Quién es la más baja?|Cris|Ana|Bea|El orden de mayor a menor altura es Ana, Bea y Cris.
¿Cuántos minutos pasan de las 11:50 a las 12:10?|20|40|10|Diez hasta las doce y otros diez después.
Repartes 18 cartas por igual entre tres personas. ¿Cuántas recibe cada una?|6|5|9|Tres grupos de seis suman dieciocho.
¿Qué número falta si duplicamos cada término? 3, 6, 12, …|24|18|21|El doble de doce es veinticuatro.
Si miras al norte y giras un cuarto de vuelta a la derecha, ¿hacia dónde miras?|Este|Oeste|Sur|El este queda a la derecha del norte.
Una semana y media, ¿cuántas horas son de más respecto a una semana?|84|72|96|Media semana son tres días y doce horas.
¿Qué letra aparece dos veces en «cocina»?|C|O|I|Está en la primera y en la tercera posición.
¿Cuántas esquinas tienen en total dos cuadrados separados y un triángulo?|11|10|12|Suma cuatro, cuatro y tres.
Tienes 20 € y compras dos libros de 7 € cada uno. ¿Cuánto queda?|6 €|13 €|7 €|Los libros cuestan catorce euros en total.
Si cuentas hacia atrás de cuatro en cuatro desde 30, ¿qué viene tras 22?|18|20|16|Treinta, veintiséis, veintidós, dieciocho.
Una foto tiene tres filas de cinco personas distintas. ¿Cuántas personas hay?|15|8|12|Son tres grupos de cinco.
¿Cuántos números pares hay del 1 al 10, ambos incluidos?|5|4|6|Son 2, 4, 6, 8 y 10.
Si hoy es miércoles, ¿qué día será dentro de nueve días?|Viernes|Jueves|Sábado|En siete días será miércoles y dos días después, viernes.
Un pastor tiene 17 ovejas. Se le escapan todas menos 9. ¿Cuántas le quedan?|9|8|17|Las nueve que no se escaparon siguen con el pastor.
¿Cuántos animales de cada especie metió Moisés en el arca antes del diluvio?|Ninguno|Dos|Cuatro|El del arca era Noé. La pregunta habla de Moisés.
Hay seis huevos en una cesta. Coges dos con la mano y te los llevas. ¿Cuántos huevos llevas tú?|2|4|6|Los cuatro que quizá has contado se quedaron en la cesta.
Una señora pasea sin paraguas bajo un chaparrón. Lleva la cabeza descubierta y no se le moja ni un pelo de la cabeza. ¿Cómo puede ser?|No tiene pelo|Camina muy deprisa|Lleva un gorro impermeable|Puede mojarse la cabeza sin mojarse el pelo si no tiene ninguno.`,
`Un tren eléctrico va hacia el norte y sopla viento del sur. ¿Hacia dónde va el humo del motor eléctrico?|No produce humo|Al norte|Al sur|El motor eléctrico no quema combustible.
En un cajón hay calcetines rojos y azules mezclados. ¿Cuántos sacas sin mirar para asegurar dos del mismo color?|3|2|4|Si los dos primeros son distintos, el tercero coincide con uno.
Dos padres y dos hijos comen una pera cada uno. ¿Cuál es el mínimo de peras?|3|4|2|Abuelo, padre e hijo. El padre también es hijo.
Un palo se corta en cinco trozos con cortes individuales. ¿Cuántos cortes hacen falta?|4|5|6|Cada corte añade un trozo al inicial.
En una carrera sin doblados adelantas al tercero. ¿En qué puesto quedas?|Tercero|Segundo|Cuarto|Ocupas el puesto de quien acabas de adelantar.
Una niña tiene 6 años y su hermano el doble. Cuando ella tenga 10, ¿cuántos tendrá él?|16|20|14|Siempre se llevan seis años.
¿Qué número romano representa el 19?|XIX|XXI|XIV|X vale diez e IX vale nueve.
Una docena de huevos cuesta 6 €. Al mismo precio por unidad, ¿cuánto cuestan ocho?|4 €|3 €|5 €|Cada huevo cuesta medio euro.
¿Cuántas veces aparece la cifra 1 al escribir del 1 al 15?|8|7|6|En 1, 10, 11, 12, 13, 14 y 15. El 11 cuenta dos veces.
Un ascensor sube del piso 2 al 7 y baja tres plantas. ¿Dónde termina?|Piso 4|Piso 6|Piso 5|Desde el séptimo baja al sexto, quinto y cuarto.
Una fila tiene 12 personas. Eres la quinta contando desde delante. ¿Qué posición ocupas desde atrás?|Octava|Séptima|Novena|Hay siete personas detrás de ti.
Una película empieza a las 22:45 y dura 95 minutos. ¿A qué hora termina?|00:20|00:10|00:30|Faltan 75 minutos para medianoche y quedan 20 más.
¿Cuántos meses del año tienen al menos 28 días?|12|1|11|Hasta febrero llega al día 28.
En una caja hay 4 bolas verdes y 6 rojas. ¿Cuántas sacas sin mirar como mínimo para asegurar una roja?|5|7|2|En el peor caso salen primero las cuatro verdes.
Tres números consecutivos suman 24. ¿Cuál es el mayor?|9|8|10|El central es 24 entre 3. Los números son 7, 8 y 9.
Si doblas un papel por la mitad tres veces, ¿cuántas capas hay?|8|6|4|Cada doblez duplica las capas. Pasas de 1 a 2, 4 y 8.
Un avión hace un aterrizaje de emergencia en plena frontera entre España y Portugal. ¿En qué país hay que enterrar a los supervivientes?|En ninguno|En España|En Portugal|Los supervivientes están vivos. La frontera solo sirve para despistar.
En una carrera en la que nadie lleva una vuelta de ventaja y todos siguen corriendo, adelantas a la última persona. ¿En qué puesto quedas?|Eso no puede pasar|Penúltimo|Último|Si ibas detrás de esa persona, no podía ser la última.
En una pecera cerrada hay diez peces. Tres se esconden, dos se duermen y uno muere. Nadie saca nada. ¿Cuántos peces hay dentro?|10|9|4|Se pregunta cuántos hay dentro, no cuántos están vivos o a la vista.
Entras en una sala con 12 personas. Salen 5 y entran 3. Si tú sigues dentro, ¿cuántas personas hay ahora?|11|10|9|Al entrar tú ya sois 13. Después se van cinco y llegan tres.`,
`Un caracol sube 3 metros de día y baja 2 de noche. ¿Qué día alcanza la cima de una pared de 10 metros?|El octavo|El décimo|El séptimo|Al empezar el octavo día está a 7 metros. Sube 3 y ya no baja.
Un grupo de cuatro personas se saluda por parejas una sola vez. ¿Cuántos saludos hay?|6|8|12|La primera saluda a tres, la segunda a dos más y la tercera a una.
Una planta duplica su superficie cada día. Cubre el estanque el día 30. ¿Cuándo cubría la mitad?|Día 29|Día 15|Día 28|El último día duplica la mitad hasta cubrirlo todo.
Un precio de 100 € sube un 20 % y luego baja un 20 %. ¿En cuánto queda?|96 €|100 €|104 €|Sube a 120 y después pierde el 20 % de 120, que son 24.
¿Cuántos cuadrados de cualquier tamaño hay en una cuadrícula de 2 por 2?|5|4|6|Hay cuatro pequeños y uno grande.
Dos números suman 20 y se diferencian en 6. ¿Cuál es el menor?|7|8|6|Trece más siete son veinte y trece menos siete son seis.
Una campana da 4 golpes en 6 segundos a ritmo constante. ¿Cuánto tarda en dar 7 golpes?|12 segundos|14 segundos|10 segundos|Hay tres intervalos de dos segundos. Para siete golpes hay seis intervalos.
Si anteayer fue el día anterior al viernes, ¿qué día será mañana?|Domingo|Sábado|Lunes|Anteayer fue jueves. Hoy es sábado.
Cinco máquinas iguales hacen cinco piezas en cinco minutos. ¿Cuánto tardan diez máquinas en hacer diez piezas?|5 minutos|10 minutos|2,5 minutos|Cada máquina hace una pieza en cinco minutos y trabajan a la vez.
Un autobús sale cada 15 minutos. Contando la salida de las 9 y la de las 10, ¿cuántas salidas hay en esa hora?|5|4|6|Salen a las 9, 9:15, 9:30, 9:45 y 10.
Un libro abierto muestra dos páginas consecutivas que suman 65. ¿Cuál es la de la izquierda?|32|31|33|Las páginas son 32 y 33. La menor está a la izquierda.
En un corral hay 5 animales entre gallinas y conejos. Suman 14 patas. ¿Cuántos conejos hay?|2|3|4|Cinco gallinas sumarían diez patas. Cada conejo añade dos más.
¿Cuántos ceros hay al final del producto 10 × 20 × 50?|4|3|5|Diez por veinte son doscientos y por cincuenta son diez mil.
Un reloj se atrasa 3 minutos por hora real. Lo pones en hora a las 8:00. ¿Qué marcará a las 13:00?|12:45|12:48|13:15|En cinco horas pierde quince minutos.
Una escalera tiene un peldaño central con seis por encima y seis por debajo. ¿Cuántos peldaños tiene?|13|12|14|Suma seis, el peldaño central y otros seis.
Sacas dos cartas distintas numeradas del 1 al 9. Suman 17. ¿Cuál es la menor?|8|7|6|Solo 8 y 9 alcanzan esa suma sin repetir número.
¿Cuántas veces puedes restar 10 de 100 si cada vez sigues con el resultado anterior?|Una|Diez|Nueve|Solo la primera vez restas de 100. La segunda ya restas de 90.
Un vigilante nocturno le dice a su jefa que ha soñado durante su turno que se inundaba el almacén. Ella revisa las tuberías, descubre una fuga y le da las gracias. ¿Qué ha confesado sin querer?|Que se durmió de servicio|Que abrió un grifo|Que rompió una tubería|Para soñar mientras estaba de guardia tuvo que quedarse dormido.
Una casa de una sola planta tiene las paredes azules, las puertas rojas y el suelo verde. ¿De qué color es la escalera interior que sube al segundo piso?|No hay tal escalera|Azul|Verde|Solo hay una planta. Ninguna escalera interior sube a un segundo piso.
En un barco hay una escalera de cuerda colgada del costado. Dos peldaños están bajo el agua. La marea sube lo que miden tres peldaños. Si el barco flota libremente, ¿cuántos quedan sumergidos?|2|5|0|El barco y la escalera suben con el agua. La distancia a la superficie no cambia.`,
`¿Cuántos cuadrados de todos los tamaños hay en una cuadrícula de 3 por 3?|14|13|9|Nueve pequeños, cuatro de 2 por 2 y uno de 3 por 3.
Una botella llena pesa 900 g y a media capacidad pesa 500 g. ¿Cuánto pesa vacía?|100 g|50 g|200 g|La mitad del contenido pesa 400 g. El contenido entero pesa 800 g.
Hay tres interruptores independientes con dos posiciones cada uno. ¿Cuántas configuraciones hay con al menos uno encendido?|7|8|6|De las ocho combinaciones posibles quitamos la de todos apagados.
Una madre tiene 36 años y su hija 12. ¿Dentro de cuántos años tendrá el doble de edad que su hija?|12|6|18|Entonces tendrán 48 y 24 años.
Una bici recorre 12 km a 12 km/h y vuelve por la misma ruta a 6 km/h. ¿Cuál es la velocidad media total?|8 km/h|9 km/h|10 km/h|Recorre 24 km en tres horas, una de ida y dos de vuelta.
¿Cuántos números de dos cifras puedes formar con 1, 2, 3 y 4 sin repetir cifras?|12|16|6|Hay cuatro opciones para la primera cifra y tres para la segunda.
En una bolsa hay tres colores de canicas, diez de cada uno. ¿Cuántas debes sacar a ciegas para asegurar tres del mismo color?|7|6|9|Pueden salir dos por color. La séptima completa un trío.
Al numerar las páginas del 1 al 100, ¿cuántas veces escribes la cifra 9?|20|19|21|Diez veces en las unidades y diez en las decenas. El 99 aporta dos.
Una familia tiene dos hijas. Cada hija tiene los mismos dos hermanos varones. ¿Cuántos hijos e hijas hay en total?|4|6|3|Son dos hermanas y dos hermanos compartidos.
Si el 1 de marzo es viernes, ¿qué día cae el 1 de abril de ese año?|Lunes|Domingo|Martes|Marzo tiene 31 días. Son cuatro semanas y tres días.
Una contraseña tiene tres cifras distintas del 1 al 3. Si la primera es mayor que la segunda y la última es 2, ¿cuál es?|312|132|321|Quedan 1 y 3. Para que la primera sea mayor debe ir el 3 delante.
Una entrada y un refresco cuestan 14 €. La entrada cuesta 8 € más que el refresco. ¿Cuánto cuesta la entrada?|11 €|10 €|12 €|Al quitar los ocho de diferencia quedan seis. El refresco cuesta tres y la entrada once.
Lanzas dos monedas equilibradas e independientes. ¿Qué probabilidad hay de que salga exactamente una cara?|1/2|1/3|1/4|De los cuatro resultados equiprobables sirven cara y cruz, o cruz y cara.
¿En cuántas parejas distintas pueden jugar ocho personas si todas juegan con todas una vez?|28|32|56|Cada una tiene siete parejas posibles. Multiplica 8 por 7 y divide entre dos para evitar duplicados.
Una impresora tarda 12 minutos en terminar un trabajo y otra tarda 6. Si se reparten las páginas sin estorbarse, ¿cuánto tardan juntas a ritmo constante?|4 minutos|3 minutos|9 minutos|En un minuto hacen un doceavo y dos doceavos. Juntas hacen un cuarto.
¿Cuál es el ángulo menor entre las agujas de un reloj a las 3:30?|75°|90°|105°|La aguja corta está a medio camino entre el 3 y el 4. Faltan dos divisiones y media de 30 grados hasta el 6.
Dos personas juegan cinco partidas de ajedrez cada una. Las dos ganan las cinco y no hay empates. ¿Cómo es posible?|Jugaban contra otras personas|Se alternaban las piezas blancas|Cada victoria valía dos puntos|En ningún momento se dice que jugaran entre sí.
Un arqueólogo encuentra una moneda que lleva grabado «Año 50 a. C.». ¿Qué detalle delata que no fue acuñada en ese año?|La forma de escribir la fecha|Que el año sea par|Que la fecha use dos cifras|En aquel momento nadie podía fechar una moneda contando los años que faltaban para el nacimiento de Cristo.
En una isla hay dos peluquerías. En una, el peluquero luce un corte impecable. En la otra, el peluquero lleva un trasquilón. Solo ellos cortan el pelo y se lo cortan el uno al otro. ¿Quién hizo el corte impecable?|El del trasquilón|El del corte impecable|Un tercer peluquero|Cada uno lleva una muestra del trabajo del otro.
Son las doce de la noche y está lloviendo en Madrid. En una semana sin cambio de hora, ¿qué probabilidad hay de ver el sol sobre el horizonte de Madrid exactamente 72 horas después?|Ninguna|Depende de las nubes|La misma que a mediodía|Son tres días exactos. Volverá a ser medianoche aunque haya dejado de llover.`
].map(rows=>rows.split('\n').map(row=>row.split('|')))

function logicSetup(names=db.logic?.names||['','']){
 visit('logicSetup')
 const active=db.logic&&!db.logic.done
 show('Lógica por turnos', (active?button('Continuar partida','logicPlay()','mint'):'')+
 '<p>Cinco rondas, de fácil a difícil. Cada persona responde una vez por ronda. Aciertes o falles, pasa el móvil al siguiente.</p>'+
 '<form id="logicForm" onsubmit="logicStart(event)"><label>Número de jugadores<select onchange="logicResize(this)">'+
 Array.from({length:7},(_,i)=>`<option ${i+2===names.length?'selected':''}>${i+2}</option>`).join('')+
 '</select></label><datalist id="profiles">'+db.players.map(name=>'<option>'+esc(name)+'</option>').join('')+'</datalist>'+
 names.map((name,i)=>`<label>Jugador ${i+1}<input required maxlength="32" list="profiles" placeholder="Nombre o apodo" value="${esc(name).replaceAll('"','&quot;')}"></label>`).join('')+
 '<button class="gold">'+(active?'Empezar otra partida':'Empezar partida')+'</button></form>')
}
function logicResize(select){
 const names=Array.from(select.form.querySelectorAll('input'),el=>el.value)
 logicSetup(Array.from({length:Number(select.value)},(_,i)=>names[i]||''))
}
function logicStart(e){
 e.preventDefault()
 const names=Array.from(e.target.querySelectorAll('input'),el=>el.value.trim())
 const key=s=>s.toLocaleLowerCase('es')
 if(names.length<2||names.length>8||names.some(n=>!n)||new Set(names.map(key)).size!==names.length)return alert('Escribid un nombre diferente para cada jugador.')
 const old=db.logic
 if(old&&!old.done&&!confirm('¿Sustituir la partida en curso?'))return
 for(const name of names)if(!db.players.some(n=>key(n)===key(name)))db.players.push(name)
 const rounds=logicBank.map((deck,l)=>{
  const available=deck.map((_,i)=>i).filter(i=>!old?.rounds[l].includes(i))
  if(l===0&&!old)return [0,1,2,...shuffled(available.slice(3,16))].slice(0,names.length)
  // Los últimos cuatro índices son las nuevas preguntas con trampa.
  const tricks=shuffled(available.filter(i=>i>=16))
  const regular=shuffled(available.filter(i=>i<16))
  const count=Math.min(2,Math.ceil(names.length/4))
  return shuffled([...tricks.slice(0,count),...regular.slice(0,names.length-count)])
 })
 db.logic={names,rounds,turn:0,answers:[],order:shuffled([1,2,3]),done:false}
 save()
 logicPlay()
}
function logicBoard(g){
 const stats=g.names.map((name,i)=>{
  const votes=g.answers.filter((_,t)=>t%g.names.length===i)
  const hits=votes.filter(a=>a===1).length
  return {name,hits,miss:votes.length-hits}
 }).sort((a,b)=>b.hits-a.hits)
 let rank=1
 return '<section><h2>'+(g.done?'Clasificación final':'Marcador')+'</h2><small>✓ Aciertos · ✗ Fallos</small>'+stats.map((p,i)=>{
  if(i&&p.hits!==stats[i-1].hits)rank=i+1
  return `<div class="row"><b style="min-width:0">${g.done?(rank===1?'🏆 ':rank+'. '):''}${esc(p.name)}</b><span style="white-space:nowrap">✓ ${p.hits}　✗ ${p.miss}</span></div>`
 }).join('')+'</section>'
}
function logicPlay(){
 const g=db.logic
 if(!g)return logicSetup()
 visit('logic')
 if(g.done)return show('¡Fin de partida!',logicBoard(g)+button('Nueva partida','logicSetup()','gold')+button('Inicio','home()'))
 const n=g.names.length,l=Math.floor(g.turn/n),i=g.turn%n
 const q=logicBank[l][g.rounds[l][i]],a=g.answers[g.turn]
 const last=g.turn+1===n*logicLevels.length
 show('Turno de '+esc(g.names[i]),`<small>Ronda ${l+1} de 5 · ${logicLevels[l]}</small><div class="choice blue">${esc(q[0])}</div>`+
 (a?'<section class="'+(a===1?'mint':'pink')+'"><h2>'+(a===1?'✓ ¡Acierto!':'✗ Fallo')+'</h2><p>Tu respuesta · '+esc(q[a])+'</p>'+(a!==1?'<b>Respuesta correcta · '+esc(q[1])+'</b>':'')+'<p>'+esc(q[4])+'</p></section>'+
 button(last?'Ver clasificación final':'Pasar a '+esc(g.names[(i+1)%n]),'logicNext()','gold'):
 g.order.map(k=>button(esc(q[k]),'logicAnswer('+k+')')).join(''))+logicBoard(g))
}
function logicAnswer(k){
 const g=db.logic
 if(g.done||g.answers.length!==g.turn||!g.order.includes(k))return
 g.answers.push(k)
 save()
 logicPlay()
}
function logicNext(){
 const g=db.logic
 if(g.done||g.answers.length!==g.turn+1)return
 g.turn++
 g.done=g.turn===logicLevels.length*g.names.length
 g.order=shuffled([1,2,3])
 save()
 logicPlay()
}
