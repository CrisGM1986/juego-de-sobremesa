const cards=[]
// Cada línea contiene una pareja fija. El prefijo común opcional se repite en ambas tarjetas.
function pack(category,expected,lines){
 const rows=lines.trim().split('\n')
 if(rows.length!==expected)throw Error(category+' '+rows.length)
 rows.forEach((line,i)=>{
  const parts=line.split('|')
  const prefix=parts.length===3?parts.shift()+' ':''
  const [a,b]=parts
  if(!a||!b||parts.length!==2)throw Error(line)
  cards.push({category,left:prefix+a,right:prefix+b,id:'v2-'+category+'-'+i})
 })
}
pack('Especial notarías',41,`
Preparar diez testamentos sencillos, todos iguales|Preparar una sola compraventa de esas que te quitan el sueño
Encontrarte al cliente más pesado en la puerta nada más llegar|Recibir la llamada de tu cliente más amable justo cuando ya tienes el abrigo puesto
Que te digan «es una preguntita» y saquen una carpeta de anillas|Que te digan «te lo he mandado todo» y sea una foto borrosa de un sobre
Tener a los ocho hermanos de una herencia en una sala|Tenerlos en un grupo de WhatsApp contigo
Que la impresora se atasque en el último folio de una hipoteca|Que el escáner se coma dos hojas y tengas que averiguar cuáles
Que todos los clientes lleguen media hora antes|Que todos lleguen diez minutos tarde y con prisa
Pasarte la mañana buscando un protocolo de 1987|Pasártela intentando localizar al único heredero que no coge el teléfono
Recibir treinta fotos del mismo DNI|Recibir un PDF de cien páginas para buscar un solo DNI
Que el banco cambie las condiciones cuando ya está todo impreso|Que los compradores decidan cambiar los porcentajes en la sala de firmas
Contestar al teléfono todo el viernes|Atender el mostrador todo el lunes
Que un cliente te reconozca en la playa y te pregunte por su escritura|Que tu cuñado lleve la nota simple a la cena de Navidad
Compartir mesa con quien se lleva todos los bolis|Compartir impresora con quien siempre deja la bandeja vacía
Que cada cliente te traiga una caja de bombones|Que cada cliente te traiga toda la documentación a la primera
Descubrir que llevas toda la mañana llamando al comprador por el nombre del vendedor|Descubrir que has estado tratando de usted a una antigua compañera de clase
Explicar veinte veces dónde se aparca|Explicar veinte veces que la notaría de al lado es otra notaría
Que te dicten una referencia catastral por teléfono con música de fondo|Que te la apunten a mano sin distinguir los ceros de las oes
Organizar una firma con doce personas que trabajan a turnos|Conseguir que dos ex se pongan de acuerdo sobre quién se queda el garaje
Que tu café se enfríe en cada firma|Que suene el teléfono cada vez que muerdes la tostada
Recibir un correo con quince adjuntos llamados «documento»|Recibir quince correos con el asunto «Ah, se me olvidaba»
Que el notario te pregunte «¿tienes un minuto?» a última hora|Que una compañera te diga «te he dejado una cosita fácil para mañana»
Tener un botón para encontrar cualquier expediente|Tener otro para saber cuánto va a durar de verdad cada firma
Que te toque leer en voz alta todos los linderos de una finca rústica|Que te toque deletrear todos los apellidos de una familia extranjera
Que el cliente venga sin cita pero con todo preparado|Que venga con cita y solo traiga el móvil al 1 % de batería
Que te llamen cada cinco minutos para saber si está la copia|Que se sienten delante de tu mesa a esperar en silencio
Tener que descifrar las anotaciones del notario|Tener que descifrar tus propias anotaciones del viernes pasado
Que la gestoría te mande cinco versiones del borrador|Que te mande una sola y luego te explique todos los cambios por teléfono
Pasar diciembre sin ninguna firma de última hora|Poder elegir tus vacaciones antes que nadie durante tres años
Que un cliente te enseñe las fotos de la reforma de su piso|Que te cuente con todo detalle por qué no se habla con su hermana
Que la fotocopiadora anuncie en voz alta quién la ha dejado sin papel|Que el teléfono anuncie cuántas veces ha llamado ya esa persona hoy
Salir una hora antes el viernes y dejar una herencia complicada para el lunes|Quedarte una hora más y salir con la mesa despejada
Explicarle a un cliente los pasos para otorgar una escritura por videoconferencia|Explicarle a un cliente por qué para su obra nueva hace falta un archivo GML con las coordenadas de la edificación
Explicarle a un cliente qué es la cláusula Socini|Explicarle a un cliente para qué sirve el asiento de presentación
Explicarle a un cliente qué es la nuda propiedad sin que haga el chiste («¿La nuda propiedad? ¿Y no puedo comprarla vestida?»)|Explicarle qué es el usufructo sin que te pregunte «Entonces, ¿de quién es el piso?»
Explicarle a un cliente la diferencia entre el Catastro y el Registro de la Propiedad|Explicarle por qué su casa tiene más metros en el Catastro que en la escritura
Explicarle a un cliente qué es una carga registral cuando te dice que el piso se vende sin muebles|Explicarle qué es una servidumbre de paso cuando te dice que en su casa no tiene servicio
Explicarle a un cliente la diferencia entre pagar la última cuota de la hipoteca y cancelarla en el Registro|Explicarle a un cliente por qué el banco le ha dado un certificado de deuda cero si él ya sabe que no debe nada
Explicarle a una pareja qué son las capitulaciones matrimoniales en plena luna de miel|Explicarle a tu familia qué es la legítima en plena cena de Nochebuena
Explicarle por teléfono a un cliente dónde encontrar el CSV de su copia electrónica|Guiarlo para que encienda la cámara mientras te insiste en que él a ti te ve perfectamente
Explicarle a un cliente qué significa comprar una cuota indivisa|Explicarle a su hermano por qué en la copia de escritura no pone su nombre
Explicarle a un cliente la diferencia entre una copia simple y una autorizada|Explicarle qué es la matriz y por qué no se la puede llevar
Explicarle a un cliente por qué los números de folios de la copia no coinciden con los de la matriz|Explicarle por qué no salen sus firmas en la copia
`)
pack('Navidad',160,`
Que|nadie toque el móvil en toda la noche|todos estén pendientes del móvil toda la noche
Hablar toda la cena|cantando villancicos|como si cantaras los premios de la Lotería de Navidad
Narrar la cena como|un partido de fútbol|un documental de animales
Que te toque el haba y pagar el roscón|Que te toque la figurita y llevar la corona todo el día
Comer roscón|con relleno de crema| con relleno de nata
Hacer el roscón en casa entre todos|Hacer cola en la mejor pastelería del barrio
Encontrar la fruta escarchada en cada bocado|Recibir el único trozo sin fruta
Desayunar roscón en la cama|Merendarlo en la calle viendo la cabalgata
Comerte el último trozo de roscón a escondidas|Dividirlo en ocho trocitos delante de todos
Ser quien corta el roscón|Que te toque la última porción más pequeña
Tomar las uvas|con piel y sin pepitas|peladas pero con pepitas
Cambiar las doce uvas por|doce gominolas|doce aceitunas sin hueso
Empezar las uvas con los cuartos|Darte cuenta en la sexta campanada de que ya han empezado
Ver las campanadas|en la Puerta del Sol entre la multitud|en pijama desde el sofá
Dar las campanadas en casa con|una olla y un cucharón|el timbre de la puerta
Que se corte la tele justo antes de las doce|Que el vecino grite «¡Feliz año!» medio minuto antes
Ensayar las uvas a mediodía con los niños|Dejar que se queden hasta medianoche
Entrar en el año nuevo|con pantuflas y traje de gala|con zapatos de fiesta y pijama
Dar doce abrazos al sonar la última campanada|Hacer una videollamada con toda la familia a la vez
Salir de cotillón hasta el amanecer|Madrugar el día 1 para ir a desayunar churros
Cenar en Nochebuena|a las siete con los pequeños|a las once esperando al último invitado
Poner una mesa larga donde apenas se oye al otro extremo|Separar a la familia en tres mesas pequeñas
Sentarte junto a quien repite las mismas historias|Sentarte frente a quien interroga sobre tu vida
Que te toque cenar|en la mesa de los niños|en la punta junto a la puerta del baño
Sortear los sitios de la cena|Cambiar de sitio con cada plato
Usar la vajilla buena y lavarla a mano|Usar los platos de diario y meterlos al lavavajillas
Decorar la mesa con|tantas velas que apenas caben los platos|un centro tan alto que no ves a quien tienes enfrente
Cenar de pie picando de todo|Cenar sentado con un menú cerrado
Ser el primer invitado en llegar|Ser el último invitado en irse
Poner la casa para la cena y no cocinar|Cocinar la cena y llevarla a casa de otro
Preparar diez entrantes y ningún plato fuerte|Servir un asado espectacular sin entrantes
Que en Nochebuena haya|marisco para todos y nada de jamón|jamón para todos y nada de marisco
Cenar lo mismo cada Navidad|Probar una receta nueva cada año sin ensayarla
Cocinar en equipo con tu familiar más mandón|Hacer toda la cena a solas
Pedir la cena hecha y mantenerlo en secreto|Confesar que solo has hecho la ensalada
Que se te queme el asado|Que se te olvide descongelarlo
Tener que improvisar cena para cuatro invitados extra|Que te cancelen cuatro después de haber cocinado
Pasarte la cena rellenando copas|Pasarte la cena trayendo platos
Comer sobras navideñas tres días seguidos|Congelarlas y repetir la cena en febrero
Pelar las gambas de toda la mesa|Quitar las espinas del pescado de todos
Renunciar en Navidad a|los polvorones|los bombones
Que solo quede turrón|duro de Alicante|blando de Jijona
Probar un turrón de patatas fritas|Probar un helado de roscón
Llevar a la cena un postre casero algo desastroso|Comprar una tarta preciosa y llegar con la misma que tu prima
Abrir los dulces en noviembre|Esperar a que llegue Nochebuena para probarlos
Preparar galletas con los niños|Limpiar la cocina después de que las hagan solos
Hacer una casa de jengibre y comértela esa misma tarde|Conservarla de adorno todas las fiestas
Decorar las galletas con los nombres de los invitados|Esconder un mensaje de Navidad bajo cada plato
Servir el postre antes de los regalos|Dejar el postre para después de abrirlo todo
Que te regalen una cesta llena de dulces|Recibir una cesta de quesos y embutidos
Comprar todos los regalos en septiembre|Resolverlos todos la tarde del 5 de enero
Pedir un único regalo caro|Pedir diez detalles pequeños
Saber desde noviembre qué te van a regalar|No tener ni una pista hasta Reyes
Dar una lista de deseos muy precisa|Dejar que elijan por ti con total libertad
Recibir una sorpresa que no se puede devolver|Elegir tu regalo y envolverlo tú
Abrir los regalos de uno en uno con todos mirando|Abrirlos todos a la vez entre gritos
Abrir un regalo cada día de Navidad|Abrirlos todos la mañana de Reyes
Recibir cada año calcetines divertidos|Recibir cada año una taza con tu foto
Que te regalen otra vez lo que diste el año pasado|Regalar sin querer algo a quien te lo regaló
Admitir que ya tienes ese regalo|Fingir sorpresa y quedarte con dos iguales
Envolver una bici sin caja|Envolver veinte regalos diminutos por separado
Que todos los regalos vayan en papel de periódico|Que todos vayan en bolsas reutilizadas de cumpleaños
Esconder los regalos y olvidar dónde están|Que encuentren el escondite el primer día
Que se mezclen las etiquetas de los regalos|Que se te olvide quitar todos los precios
Recibir un sobre con dinero|Recibir un vale para gastar juntos una tarde
Regalar algo hecho a mano|Regalar algo comprado
Que tu regalo llegue una semana tarde|Entregar a tiempo una foto de lo que viene de camino
Llevar los regalos en una maleta en tren|Comprarlos al llegar con una hora de margen
Hacer una búsqueda del tesoro para encontrar los regalos|Resolver una adivinanza antes de abrir cada paquete
Dar el regalo más esperado al principio|Guardarlo para el final de la noche
Hacer un amigo invisible con|cinco euros de presupuesto|cero euros y solo cosas de casa
Que en el amigo invisible te toque|alguien a quien apenas conoces|quien siempre dice que no quiere nada
Adivinar quién te ha regalado por la letra|Adivinarlo por tres pistas leídas en voz alta
Intercambiar regalos sin saber qué hay dentro|Poder cambiar de regalo después de abrirlos
Hacer un amigo invisible de libros usados|Hacerlo de prendas navideñas ridículas
Escribir una carta a los Reyes a mano|Grabar un vídeo defendiendo por qué mereces cada regalo
Dejar a los Reyes|galletas caseras|un trozo de la cena
Dormir con los primos en el salón la víspera de Reyes|Madrugar para despertar a todos a las seis
Ser quien deja las huellas de los camellos|Ser quien se come las galletas de madrugada
Disfrazarte de Rey Mago para los vecinos|Hacer de paje repartiendo regalos por el barrio
Ver la cabalgata desde un balcón sin coger caramelos|Verla a pie de calle entre paraguas y empujones
Llegar dos horas antes para estar en primera fila|Llegar justo a tiempo y verla de puntillas
Participar en la cabalgata|bailando todo el recorrido|saludando sin parar desde una carroza
Ir a ver las luces en autobús turístico|Recorrerlas a pie con chocolate caliente
Visitar un mercado navideño con mucha gente|Recorrer calles tranquilas buscando balcones decorados
Pasar Navidad|en un pueblo nevado|en una playa soleada
Viajar en Nochebuena en un tren lleno|Salir de madrugada el día de Navidad en coche
Celebrar las fiestas en una casa rural sin cobertura|Celebrarlas en un hotel con actividades programadas
Hacer una escapada antes de Navidad|Guardar las vacaciones para después de Reyes
Pasar las fiestas cada año en un lugar distinto|Volver siempre a la casa donde creciste
Montar el árbol el 1 de noviembre|Esperar hasta el 24 de diciembre
Recoger los adornos el día de Reyes|Dejarlos puestos hasta febrero
Tener un árbol enorme que tape la tele|Tener uno de sobremesa que apenas se vea
Decorar el árbol con|adornos de un solo color|todos los adornos de la infancia mezclados
Poner en el árbol|luces blancas fijas|luces de colores que parpadean
Desenredar las luces del año pasado|Localizar la bombilla que falla en toda la tira
Dejar que los niños decoren el árbol a su gusto|Quedarte hasta las tantas recolocando cada bola
Colgar del árbol fotos familiares|Colgar notas con deseos para el próximo año
Poner una estrella torcida hecha en casa|Coronar el árbol con un lazo perfecto de tienda
Decorar solo el balcón para que lo vea todo el barrio|Decorar solo el salón para disfrutarlo en casa
Montar un belén que ocupe media habitación|Hacer un nacimiento en una caja de zapatos
Construir las montañas del belén con papel arrugado|Hacer un río con papel de plata y piedras
Hacer de pastor en un belén viviente|Hacer de narrador con micrófono ante todo el pueblo
Visitar un belén de plastilina|Visitar uno con figuras en movimiento
Esconder un dinosaurio de juguete en el belén|Colar una foto familiar en el portal
Llevar un jersey navideño con luces|Llevar una diadema con cuernos y cascabeles
Ir toda la familia vestida igual en Navidad|Hacer un concurso de conjuntos imposibles
Posar para la postal familiar en pijama|Posar vestidos de gala en pleno agosto
Enviar una felicitación escrita a mano a diez personas|Grabar diez mensajes de vídeo personalizados
Recibir veinte felicitaciones idénticas por WhatsApp|Recibir un audio navideño de diez minutos
Cantar un solo de «Noche de paz»|Llevar el ritmo de «Los peces en el río» con una botella y una cuchara
Escuchar el mismo villancico en bucle durante la cena|Escuchar a tu tío cantarlo de memoria sin saberse la letra
Cantar villancicos por las casas del barrio|Cantarlos en el escenario de la plaza
Inventar una letra navideña sobre tu familia|Poner música de villancico a los mensajes del grupo familiar
Tocar la zambomba en el salón|Tocar la pandereta en la puerta para recibir a todos
Que la música de la cena la elijan los abuelos|Que la elijan los más pequeños
Bailar el primer villancico en pareja|Organizar una conga por toda la casa
Hacer playback de un anuncio de Navidad|Recrear en directo el mensaje navideño del rey
Presentar la cena como una gala de premios|Presentarla como un concurso de cocina
Leer el menú con voz de anuncio de perfume|Recitarlo como una poesía de colegio
Dar un brindis improvisado ante treinta personas|Leer un brindis escrito por tus primos sin verlo antes
Brindar contando tu mayor metedura de pata del año|Dejar que la cuente quien estaba contigo
Dedicar unas palabras a cada invitado|Que cada invitado te dedique unas palabras
Hacer balance del año con una foto|Resumir el año con una canción
Compartir tus propósitos de Año Nuevo en la cena|Leer en voz alta los que incumpliste el año pasado
Elegir un propósito para toda la familia|Dejar que la familia te asigne uno
Escribir una carta para abrir la próxima Nochevieja|Grabar un vídeo para verlo dentro de diez Nocheviejas
Repetir la mejor foto familiar de cada Navidad|Hacer cada año una foto en un sitio nuevo
Salir con los ojos cerrados en la postal de Navidad|Salir masticando en el vídeo del brindis
Sujetar el móvil durante toda la videollamada familiar|Ir pasando el móvil y repetir veinte veces «¡Feliz Navidad!»
Jugar al bingo con monedas de chocolate|Jugar al bingo para decidir quién se libra de fregar
Hacer equipos navideños por generaciones|Mezclar a pequeños y mayores en cada equipo
Adivinar villancicos tarareados|Adivinar películas navideñas por mímica
Jugar una partida larguísima después de cenar|Hacer un torneo de juegos de cinco minutos
Que quien pierda la partida recoja la mesa|Que quien gane elija el menú del día siguiente
Ver cada Navidad la misma película en familia|Estrenar una película elegida por sorteo cada año
Dormirte en el sofá antes del brindis|Que te graben roncando durante la película navideña
Alargar la sobremesa hasta la merienda|Salir a dar un paseo después del café
Salir a correr la San Silvestre disfrazado|Animar a los corredores con un cartel enorme
Empezar el año con una caminata al amanecer|Empezarlo con un desayuno a las dos de la tarde
Compartir un décimo con todo el barrio|Quedarte un décimo entero para ti
Comprar siempre el mismo número de Navidad|Dejar que te den uno al azar cada año
Ver el sorteo entero desde el sofá|Comprobar el décimo al acabar el día
Que toque el Gordo en tu calle y no hayas comprado|Que le toque a tu grupo el único año que no participas
Ganar un premio pequeño cada Navidad|Ganar de una vez lo mismo que sumarían veinte premios pequeños
Anunciar un premio de lotería en plena cena|Dar la sorpresa a cada familiar por separado
Gastar un premio navideño en un viaje en grupo|Repartirlo para que cada uno elija su capricho
Custodiar los décimos de toda la familia|Encargarte de cobrar y repartir los premios
Hacer un calendario de Adviento con bombones|Hacerlo con planes para cada tarde
Abrir de golpe todas las ventanitas del calendario|Guardar las chocolatinas hasta el día 24
Ver vídeos de tus padres celebrando Reyes de pequeños|Escuchar a tus abuelos contar cómo era su Nochebuena
Recuperar una receta navideña que se perdió|Recuperar un juego de Navidad que ya nadie practica
Celebrar Nochebuena con cuatro personas muy cercanas|Reunir a toda la familia extensa una vez al año
Juntar a las dos familias en una sola cena|Repartir las fiestas entre las dos casas
Invitar en Navidad a amigos que están lejos de casa|Organizar con ellos una segunda Navidad en enero
Ser la primera persona en llegar a la reunión familiar|Llegar cuando ya están todos y recibir veinte besos seguidos
Pasar la Navidad sin mirar el reloj|Seguir un programa familiar con hora hasta para el café
Repetir una Navidad de tu infancia viendo los vídeos de entonces|Recrear aquella Navidad con el mismo menú y la misma música
Guardar de estas fiestas una foto de todos juntos|Guardar una grabación con las risas de la sobremesa
Despedir las fiestas con una última comida familiar|Quedar para quitar juntos los adornos con música y pizza
`)
pack('Planes y viajes',100,`
Viajar con|una mochila durante un mes|dos maletas para un fin de semana
Perder la maleta al llegar|Perder todas las fotos al volver
Volar seis horas junto al baño|Volar seis horas en el asiento del medio
Viajar de noche y ahorrar una noche de hotel|Viajar de día y perder un día de vacaciones
Hacer escala de ocho horas en una ciudad nueva|Llegar en vuelo directo pagando el doble
Llegar al aeropuerto cuatro horas antes|Llegar cuando ya están llamando a embarcar
Ir en tren|en silencio sin vistas|en un vagón ruidoso junto a la ventana
Recorrer la costa en coche parando en cada pueblo|Cruzar el país en tren de alta velocidad
Conducir todo el viaje|Ir de copiloto dando indicaciones sin GPS
Elegir la ruta|Elegir todas las paradas para comer
Compartir habitación con alguien que ronca|Compartirla con alguien que pone cinco alarmas
Dormir en una tienda con vistas al mar|Dormir en un hotel con vistas al aparcamiento
Alojarte en el centro sin ascensor en un sexto|Quedarte a media hora del centro con todas las comodidades
Tener piscina privada lejos de la playa|Tener la playa a dos pasos sin piscina
Alquilar una casa con amigos y cocinar por turnos|Ir a un hotel y comer cada uno a su hora
Reservar un hotel sin ver las fotos|Reservarlo sin leer las opiniones
Dormir en un faro|Dormir en un vagón de tren restaurado
Pasar una noche en un castillo con visita guiada|Pasarla en una cabaña con telescopio
Acampar con ducha fría|Dormir en una caravana sin ducha
Despertarte con las campanas del pueblo|Despertarte con los gallos de la granja
Pasar el verano en|una playa de piedras y agua transparente|una playa de arena fina con olas
Llevar a la playa una sombrilla enorme|Alquilar una hamaca cada día
Bañarte al amanecer con el agua fría|Bañarte al atardecer con la playa llena
Pasar un día de playa sin toalla|Pasarlo con arena dentro del bañador
Hacer una ruta en kayak|Aprender a mantenerte de pie en una tabla de paddle surf
Alquilar un velero con patrón|Dar la vuelta a la isla en bicicleta
Ver peces con gafas de buceo|Verlos desde un barco con fondo de cristal
Comer bocadillos junto al mar|Esperar una hora por una mesa en el chiringuito
Construir un castillo de arena entre diez|Organizar un torneo de palas por parejas
Ver una puesta de sol desde un acantilado|Ver salir el sol desde el paseo marítimo
Hacer una ruta corta con mucha cuesta|Caminar el doble por terreno llano
Subir en teleférico y bajar andando|Subir andando y bajar en teleférico
Hacer senderismo con un guía que habla sin parar|Seguir las señales a tu ritmo sin guía
Esquiar por primera vez con amigos expertos|Apuntarte a una clase con desconocidos
Pasar el día en la nieve|Pasarlo junto a la chimenea viendo nevar
Visitar una cueva con casco|Recorrer un bosque por puentes colgantes
Hacer un pícnic al lado de un río|Comer un plato caliente en un refugio
Hacer el Camino en etapas sueltas|Hacerlo del tirón con menos equipaje
Ver las estrellas desde un observatorio|Tumbarte a ver una lluvia de estrellas en el campo
Recorrer un parque natural a caballo|Recorrerlo en bicicleta eléctrica
Visitar tres ciudades en tres días|Dedicar tres días a un solo barrio
Recorrer una ciudad con mapa de papel|Perderte por ella sin mirar el móvil
Conocer una capital en autobús turístico|Seguir una ruta a pie con alguien que vive allí
Visitar un museo famoso haciendo cola|Entrar directamente en cinco galerías pequeñas
Ver un palacio por dentro|Pasar la tarde explorando sus jardines
Hacer una ruta de grafitis|Hacer una ruta de patios antiguos
Fotografiar cada rincón del viaje|Hacer solo una foto al día y elegirla con cuidado
Llevarte de recuerdo un objeto típico|Aprender a hacer algo típico en un taller
Enviar una postal desde cada parada|Escribir un diario de viaje ilustrado
Viajar sin saber el idioma y hablar por gestos|Usar el traductor hasta para pedir agua
Pedir el plato que no sabes pronunciar|Pedir lo mismo que la mesa de al lado
Comer en un mercado callejero|Reservar en el restaurante más antiguo de la ciudad
Gastar el presupuesto de tres cenas en una sola|Cenar de tapas tres noches seguidas
Probar todos los desayunos del hotel|Desayunar cada día en un café distinto
Hacer un curso de pasta en Italia|Hacer un curso de repostería en Francia
Viajar para ver florecer los cerezos|Viajar para ver los colores del otoño
Visitar un destino famoso en temporada de lluvia|Visitarlo con buen tiempo y el triple de turistas
Conocer una ciudad durante sus fiestas|Verla un domingo con casi todo cerrado
Viajar en grupo con itinerario fijo|Organizar cada mañana el plan entre todos
Ir de vacaciones con amigos que madrugan|Ir con amigos que no salen hasta mediodía
Dejar que tu mejor amigo elija el destino|Elegir tú el destino y que tu amigo decida el presupuesto
Hacer un viaje sorpresa sin saber dónde vas|Organizarlo tú y guardar el secreto seis meses
Viajar a solas por un país conocido|Ir con un grupo nuevo a un país desconocido
Visitar a tus amigos en el extranjero|Invitarlos a tu casa y hacer de guía
Volver al lugar de tus mejores vacaciones|Ir a un sitio del que nadie te ha hablado
Repartir las vacaciones en seis escapadas|Disfrutar de un mes entero seguido
Salir de viaje nada más acabar de trabajar|Reservar un día para preparar la salida con calma
Llegar a casa el domingo por la noche|Volver el sábado y dedicar el domingo a deshacer maletas
Hacer turismo en tu propia ciudad|Coger el primer tren a un pueblo cercano
Cambiar de casa una semana con otra familia|Cuidar la casa y el perro de unos amigos de vacaciones
Ver a tu grupo favorito desde la última fila|Ver a un grupo nuevo a un metro del escenario
Ir a un festival tres días de acampada|Ir solo al día grande y dormir en hotel
Hacer cola desde la mañana para estar en primera fila|Llegar justo al concierto con asiento reservado al fondo
Ver un musical en versión original|Verlo en español y poder cantar las canciones
Ir al cine de verano con bocadillo|Ir a una sala con sillones reclinables
Elegir la película sin ver el tráiler|Dejar que la elija quien peor conoce tus gustos
Ver una película de miedo en el cine|Verla en casa a solas con las luces apagadas
Asistir a la grabación de un concurso|Ver cómo se rueda una escena en la calle
Ir a un monólogo en primera fila|Participar desde el público en un espectáculo de magia
Ver una final en el estadio sin repeticiones|Verla en casa con amigos y pantalla gigante
Pasar un sábado en un parque acuático|Pasarlo en un parque de atracciones
Hacer cola una hora para la montaña rusa|Subir diez veces a una atracción sin cola
Probar un túnel de viento|Volar en globo al amanecer
Hacer una sala de escape con compañeros de trabajo|Hacerla con tus padres
Ir a los bolos con árbitro y trofeo|Ir sin mirar el marcador en toda la tarde
Probar una clase de salsa en pareja|Ir a una clase de baile en grupo sin conocer a nadie
Apuntarte a cerámica y llevarte una taza torcida|Ir a pintura y llevarte un retrato irreconocible
Aprender fotografía con una cámara antigua|Hacer un curso de edición de fotos en el móvil
Montar un huerto en el balcón|Alquilar un trozo de huerto a las afueras
Pasar el domingo en un mercadillo de segunda mano|Pasarlo en una feria de artesanía
Quedar para desayunar a las ocho|Quedar para merendar a las siete
Organizar una comida sorpresa en casa|Reservar mesa en un restaurante secreto hasta el último minuto
Hacer una ruta de tapas votando la mejor|Hacer una cata a ciegas de postres
Ir a una cena donde cada plato lo prepara una pareja|Hacer una cena donde cada plato se toma en una casa
Celebrar tu cumpleaños con un viaje para dos|Montar una fiesta para todo el mundo
Recibir entradas para un evento con fecha fija|Recibir un bono para elegir entre planes desconocidos
Tener todos los fines de semana reservados durante dos meses|Llegar a cada viernes sin ningún plan
Salir bajo la lluvia con el plan original|Quedarte en casa e improvisar un plan de salón
Repetir el plan que siempre funciona|Probar el plan que siempre se acaba descartando
Organizar la próxima escapada tirando un dardo al mapa|Sortear el destino entre las propuestas de todos
`)
pack('Risas',100,`
Saludar muy efusivamente a un desconocido|Pasar de largo junto a tu mejor amigo pensando que era otro
Devolver un saludo que iba para quien está detrás|Dejar con la mano en alto a quien sí te saludaba
Ir a dar dos besos cuando te ofrecen la mano|Dar la mano cuando vienen a abrazarte
Llamar «mamá» a tu profesora|Llamar «profe» a tu madre delante de tus amigos
Olvidar el nombre de quien te acaba de presentar|Presentar a dos personas que llevan años casadas
Felicitar un cumpleaños un mes antes|Cantar el cumpleaños feliz con el nombre equivocado
Aplaudir en el único silencio de la obra|Reírte a carcajadas en la escena más triste
Entrar en una fiesta equivocada y comer algo|Entrar en otra boda y salir en la foto de grupo
Sentarte en el coche equivocado|Intentar abrir con tu llave la puerta del vecino
Gritar «¡ya voy!» al timbre de la tele|Decir «gracias» al cajero automático
Mandar un audio imitando a alguien justo a esa persona|Mandarle una captura de su propio mensaje con tu comentario
Enviar un corazón al grupo de vecinos por error|Responder con una carcajada a un aviso serio del colegio
Grabar un audio de cinco minutos sin sonido|Enviar cinco minutos de ruido de bolsillo sin querer
Que suene tu nota de voz cantando en el autobús|Que se conecte tu karaoke al altavoz del vecino
Que el corrector cambie «un saludo» por «un salmón»|Que cambie «te espero» por «te espío»
Hacer una videollamada con un filtro de patata que no sabes quitar|Hacerla con el fondo de playa al revés
Saludar a la cámara apagada durante un minuto|Hablar con el micrófono silenciado hasta que termines tu discurso
Que tu familia se ponga a bailar detrás de ti en una videollamada|Que se oiga a tu padre preguntando dónde están sus calzoncillos
Dar un me gusta a una foto de hace ocho años sin querer|Mandar una solicitud de amistad y retirarla tres veces por nervios
Llevar una semana una foto borrosa de perfil|Dejar que tus primos elijan tu foto de perfil del domingo
Salir a la calle con dos zapatos distintos|Pasar el día con la camiseta del revés y la etiqueta fuera
Llegar al trabajo en zapatillas de casa|Llegar a una excursión con zapatos de boda
Llevar pegada la etiqueta de la talla todo el día|Llevar una pegatina de plátano en la frente toda la mañana
Descubrir en las fotos que tenías perejil entre los dientes|Descubrir que llevabas bigote de chocolate desde el desayuno
Que se te rompa la cremallera al sentarte|Que se te enganche la ropa en el pomo al salir con estilo
Llegar de etiqueta a una barbacoa|Llegar en chándal a una cena de gala
Ser el único disfrazado de la fiesta|Ser el único que no entendió que había que disfrazarse
Ir de plátano en una carrera popular|Ir de pollo en un desfile del barrio
Ponerte una peluca que se mueve cada vez que asientes|Llevar un bigote postizo que se despega cada vez que hablas
Llevar calcetines con tu cara|Llevar una camiseta con tu peor foto de carné
Pedir una pizza hablando como un comentarista deportivo|Pedirla con la solemnidad de una entrega de premios
Leer la lista de la compra como una noticia urgente|Leerla como una declaración de amor
Explicar cómo se fríe un huevo como un entrenador en el descanso|Explicarlo como si presentaras un documental histórico
Vender una cuchara en un anuncio de lujo|Vender un calcetín sin pareja en una subasta
Defender ante la mesa que la tortilla es una ensalada|Convencer a la mesa de que los cereales son sopa
Dar un discurso de agradecimiento por ganar al parchís|Dar una rueda de prensa por perder a las cartas
Imitar a quien siempre llega tarde|Imitar a quien lleva media hora esperando
Hacer de turista perdido en tu salón|Hacer de guía turístico de tu cuarto de baño
Narrar un atasco como una carrera de Fórmula 1|Retransmitir una siesta como una final olímpica
Contar tu día como una película de suspense|Contarlo como un cotilleo de revista
Cantar una canción sin usar la letra A|Cantarla sustituyendo todas las vocales por la U
Tararear una canción con la nariz tapada|Marcar la melodía dando golpecitos en la mesa
Hacer un solo de guitarra imaginaria|Hacer un solo de batería con dos cucharas
Bailar una sevillana con música de discoteca|Bailar como en una discoteca con música de pasodoble
Hacer de bailarín de fondo en un karaoke|Cantar la parte difícil de un dúo sin ensayar
Que se corte la música en tu nota más aguda|Que se corte justo cuando estás fingiendo cantar
Olvidarte de la letra y repetir el estribillo cinco veces|Inventar una estrofa con los nombres de los presentes
Cantar «Cumpleaños feliz» como ópera|Cantarlo como rap improvisado
Hacer una coreografía con la escoba|Bailar un vals con un abrigo en una percha
Abrir el baile de una boda sin saber bailar|Cerrar la pista cuando ya están recogiendo las mesas
Hacer una foto de grupo justo cuando todos saltan menos tú|Ser el único que salta porque los demás te han gastado una broma
Posar para una foto sin saber que es un vídeo|Hablarle un minuto al móvil en modo foto
Recrear tu foto de bebé más graciosa|Recrear tu peor foto de colegio
Enseñar tu primer peinado elegido por ti|Enseñar el conjunto del que más presumías de adolescente
Que te dibujen en un minuto sin mirar el papel|Que te retraten de memoria tus sobrinos
Hacer una foto de carné recién levantado|Hacerla justo después de un día de playa con viento
Salir al fondo de un reportaje comiendo a dos carrillos|Salir al fondo intentando esquivar la cámara
Que te pillen ensayando sonrisas en el ascensor|Que te pillen practicando una discusión frente al espejo
Ver a cámara lenta cómo bailas|Escuchar a velocidad normal cómo cantas en la ducha
Que tu momento más torpe quede en una foto familiar|Que tu familia lo represente en cada reunión
Intentar comer espaguetis con cuchara|Intentar comer guisantes con palillos
Pelar una mandarina con manoplas|Abrir un caramelo con guantes de cocina
Montar un bocadillo siguiendo instrucciones con los ojos cerrados|Dar instrucciones a alguien que cree saberlo todo sobre bocadillos
Pedir «una de calamares» en una heladería por despiste|Pedir «dos bolas de vainilla» en la pescadería por una apuesta
Soplar las velas y que no se apague ni una|Soplar tan fuerte que salga volando el azúcar glas
Volcar la salsa sobre tu camisa blanca|Sentarte encima de un pastelito de nata
Preparar café con sal por error|Aliñar la ensalada con azúcar por despiste
Que se te escape una aceituna del plato y ruede por toda la mesa|Que al cortar un tomate salpiques a quien tienes enfrente
Pedir la cuenta antes de que llegue la comida por despiste|Decir «igualmente» cuando el camarero te desea buen provecho
Llamar al camarero y olvidar qué querías|Pedir el postre con tanta seguridad que te traigan uno para cada persona
Jugar al teléfono escacharrado con un trabalenguas|Jugar con un mensaje lleno de apellidos
Explicar una película sin decir ningún nombre|Explicarla haciendo solo efectos de sonido
Adivinar una profesión por los gestos de tu abuelo|Adivinar un refrán por los dibujos de un niño
Dibujar una jirafa con la mano que menos usas|Dibujar una bicicleta sin levantar el lápiz
Jugar a las adivinanzas sin poder decir sí ni no|Jugar a las películas sin poder levantarte de la silla
Decir tres trabalenguas seguidos muy deprisa|Deletrear tu nombre al revés delante de todos
Participar en una carrera de sacos con tu jefe|Hacer una carrera por parejas con los tobillos unidos a los de tu primo
Hacer un concurso de miradas con quien más te hace reír|Intentar sacarle una sonrisa al más serio de la mesa
Contar un chiste que todos conocen|Improvisar el final de un chiste que has olvidado
Perder al escondite por reírte|Perder al escondite porque te ha delatado el perro
Imitar el sonido de una cafetera|Imitar una lavadora en pleno centrifugado
Hacer de despertador humano cantando a las siete|Hacer de megafonía familiar anunciando cada comida
Hablar diez minutos con voz de dibujo animado|Hablar diez minutos susurrando como en un documental
Acabar cada frase de la cena con «según mis cálculos»|Empezar cada respuesta con «como dijo mi abuela»
Hablar de ti en tercera persona toda la merienda|Tratar de usted hasta al perro durante la merienda
Pedir permiso para hablar levantando una cuchara|Pulsar un timbre de bicicleta cada vez que termines una frase
Pasar una ronda contestando solo con preguntas|Pasarla contestando solo con refranes
Intentar discutir cantando|Intentar contar un chiste sin mover las cejas
Leer un cuento infantil con voz de GPS|Dar indicaciones de GPS con voz de cuentacuentos
Hacer de doblador de una película muda|Inventar los subtítulos de un vídeo familiar sin sonido
Que te despierten tus ronquidos en el tren|Despertarte apoyado en el hombro de un desconocido
Tirar de una puerta que pone «empujar» tres veces|Esperar delante de una puerta manual creyendo que es automática
Despedirte de alguien y seguir caminando a su lado|Despedirte por teléfono y que ninguno sepa cómo colgar
Contar una anécdota a quien te la contó|Presentarte por segunda vez a alguien en la misma tarde
Buscar las gafas mientras las llevas puestas|Llamar desde el móvil para decir que has perdido el móvil
Intentar pagar con el carné de la biblioteca|Intentar entrar en casa con el mando del coche
Reírte antes de llegar al final de tu chiste|Tener que explicar el chiste después de contarlo
Tropezar al entrar en un escenario y convertirlo en baile|Equivocarte de salida y tener que cruzar el escenario otra vez
Que te pongan un apodo por una caída memorable|Que te conozcan por una palabra que pronunciaste mal una vez
Ser quien siempre hace reír sin querer|Ser quien prepara las bromas y nunca aguanta la risa
`)
pack('En familia',60,`
Elegir el menú del domingo y cocinarlo|Comer lo que decidan los demás y recoger la cocina
Comer juntos cada día sin tele|Reservar el domingo para una sobremesa de tres horas
Tener un turno fijo para fregar|Sortear cada noche quién friega
Hacer la compra con toda la familia|Ir a solas con una lista de cincuenta cosas
Que cada uno haga su propia pizza|Preparar una enorme negociando cada ingrediente
Competir por hacer la mejor tortilla|Hacer una cata a ciegas para elegir la mejor croqueta
Aprender la receta familiar a ojo con la abuela|Medir cada ingrediente y dejar la receta por escrito
Heredar el recetario familiar con anotaciones|Heredar la primera vajilla de tus abuelos
Comer siempre en la cocina apretados|Poner cada día la mesa grande del salón
Tener siempre invitados a comer los domingos|Ir cada domingo a comer a una casa distinta
Compartir cuarto con quien madruga|Compartirlo con quien estudia de madrugada
Tener baño propio y dormitorio compartido|Tener cuarto propio y compartir baño con cinco
Repartir las tareas por sorteo cada semana|Hacer siempre la tarea que menos te molesta
Doblar toda la ropa de casa|Emparejar los calcetines de toda la familia
Ordenar el trastero con quien lo guarda todo|Ordenarlo con quien lo tiraría todo
Pintar juntos el salón en un día|Montar juntos un armario sin discutir
Vivir encima de tus abuelos|Vivir puerta con puerta con tus primos
Tener una casa pequeña con jardín|Tener una casa grande con sala de juegos
Compartir un escritorio enorme en el salón|Tener uno diminuto en un rincón tranquilo
Decorar tu cuarto con muebles heredados|Hacer tus muebles con materiales reciclados
Que los pequeños pongan las normas de casa un sábado|Que los mayores apliquen las normas de su infancia un sábado
Pasar una tarde enseñando a tus abuelos un juego del móvil|Aprender el juego al que jugaban en el recreo
Que tus padres te enseñen sus bailes de juventud|Enseñarles tú una coreografía de moda
Conocer las notas de tus padres de pequeños|Leer las observaciones que les ponían sus profesores
Visitar el colegio donde estudiaron tus abuelos|Recorrer el barrio donde crecieron tus padres
Preguntar a tus mayores por su primera travesura|Preguntarles por el castigo más injusto que recuerdan
Escuchar cómo se conocieron tus abuelos contado por cada uno|Ver las primeras cartas que se escribieron
Saber de dónde viene tu apellido|Descubrir por qué eligieron tu nombre
Reunir fotos de todos a la misma edad|Reunir grabaciones de la voz de cuatro generaciones
Hacer un árbol familiar con retratos|Dibujar un mapa con los lugares donde ha vivido la familia
Guardar un juguete de cada generación|Guardar una prenda especial de cada generación
Rescatar las cintas de vídeo antiguas|Digitalizar todas las diapositivas familiares
Grabar un pódcast con historias familiares|Escribir un cómic con las aventuras de los primos
Hacer una cápsula del tiempo para abrir dentro de diez años|Escribir una carta anual para leer en el próximo cumpleaños
Organizar una reunión de primos de todas las edades|Hacer una comida de todas las generaciones de una rama familiar
Tener un grupo familiar que mande audios larguísimos|Tener uno que mande cien mensajes de una palabra
Hacer una videollamada familiar todos los domingos|Mandar un resumen de la semana con fotos cada viernes
Elegir una canción que represente a la familia|Diseñar una bandera para las reuniones familiares
Celebrar todos los cumpleaños del mes juntos|Hacer una merienda pequeña en cada cumpleaños
Recibir un regalo entre todos|Recibir una carta de cada familiar
Elegir siempre el juego y empezar el último|Dejar elegir al resto y empezar siempre tú
Jugar por parejas con quien mejor te entiende|Formar equipo con quien mejor sabe jugar
Enseñar un juego nuevo leyendo las reglas|Aprender sobre la marcha jugando una ronda de prueba
Ganar por un punto a quien nunca pierde|Remontar una partida que todos daban por perdida
Dejar que los pequeños cambien una regla|Darles unos puntos de ventaja al empezar
Jugar con quien piensa cada jugada diez minutos|Jugar con quien pregunta cada vez si le toca
Llevar un marcador familiar todo el verano|Empezar de cero en cada reunión
Tener un trofeo que va pasando de casa en casa|Apuntar cada victoria en un libro de campeones
Jugar una partida cooperativa contra el reloj|Jugar todos contra todos sin límite de tiempo
Organizar un torneo de cartas en casa|Montar una yincana familiar en el parque
Tener una noche semanal de cine en familia|Tener una noche semanal de juegos de mesa
Elegir la película entre todos por votación|Respetar cada semana el turno de una persona
Ver los dibujos de la infancia de tus padres|Enseñar a tus padres tu serie favorita desde el primer capítulo
Hacer juntos un puzle de mil piezas|Construir una maqueta de vuestra casa
Montar una obra de teatro para los abuelos|Rodar un corto con los primos y estrenarlo en casa
Hacer una acampada en el salón con mantas|Dormir en sacos en el jardín de un familiar
Pasar un domingo entero sin pantallas en casa|Pasarlo fuera de casa sin gastar dinero
Cuidar por turnos un huerto familiar|Encargar a cada persona una planta y comparar cómo crecen
Inventar una tradición para el primer día de vacaciones|Preparar una despedida especial para el último día
Ser quien organiza las reuniones familiares|Ser quien documenta cada reunión para el álbum
`)
pack('Adultos',80,`
Que tu primera cita traiga una lista de preguntas|Que se pase la cita hablando de su ex
Tener una primera cita desayunando a las ocho|Tenerla cenando a las once de un martes
Quedar con alguien elegido por tu madre|Quedar con alguien elegido por tus compañeros de trabajo
No reconocer a tu cita porque usa fotos de hace diez años|Que tu cita pase tres veces por delante de ti sin reconocerte
Que en la primera cita te pregunten cuánto ganas|Que te pregunten cuántos hijos quieres tener
Pedir una segunda cita y recibir un no en persona|Enviar un mensaje y quedarte tres días en visto
Encontrarte a tu ex en una primera cita|Encontrarte a tus padres en la mesa de al lado
Que tu cita pida probar tu plato sin conocerte|Que pida por ti sin preguntarte
Que tu cita calcule la cuenta al céntimo|Que insista en invitarte y recuerde el precio toda la noche
Terminar una mala cita a los veinte minutos diciendo la verdad|Aguantar hasta el postre por educación
Declararte en persona con riesgo de quedarte en blanco|Mandar un audio y esperar a que aparezca el doble tic azul
Que te pidan matrimonio delante de todo el estadio|Que te lo pidan en casa en pijama mientras recoges la cocina
Organizar una boda pequeña y un viaje largo|Invitar a doscientas personas y pasar la luna de miel en casa
Que en tu boda lea el discurso tu ex más cordial|Que lo lea tu amigo con menos filtro sin haberlo preparado
Invitar a tu boda a todos los compañeros de trabajo|Invitar solo a dos y explicar el criterio el lunes
Pasar el primer aniversario donde os conocisteis|Volver al sitio de vuestra primera discusión y reíros de ella
Que tu pareja recuerde cada aniversario y espere sorpresas|Que nunca recuerde las fechas pero improvise planes a menudo
Recibir flores en la oficina con una nota romántica|Recibir una serenata en el portal delante de los vecinos
Que tu pareja cuente en una cena cómo os conocisteis sin omitir nada|Que enseñe la primera conversación con tu permiso
Saber qué pensó tu pareja al verte por primera vez|Saber qué dijeron sus amigos después de conocerte
Vivir en pareja con habitaciones separadas|Compartir cama con horarios de sueño opuestos
Tener un baño para cada uno|Tener un despacho para cada uno
Compartir una cuenta para todos los gastos|Mantener cuentas separadas y revisar juntos las facturas cada mes
Repartir los gastos comunes a medias|Repartirlos en proporción a los ingresos
Delegar todas las compras de casa en tu pareja|Elegirlas tú con un presupuesto fijo y dar cuentas cada mes
Que tu pareja deje todo a medio ordenar|Que lo ordene todo y nunca encuentres tus cosas
Discutir las diferencias en el momento aunque lleguéis tarde|Esperar a la noche con el enfado pendiente
Que tu pareja te diga que tu ropa te queda fatal antes de salir|Que te lo diga al ver las fotos al día siguiente
Pasar cada domingo con la familia política|Pasar las vacaciones de verano enteras con ella
Vivir gratis un año con tus suegros|Pagar alquiler por un estudio donde apenas cabe la cama
Quedar a tomar café con tu ex para aclarar lo pendiente|Devolveros las cosas por mensajero y cerrar el tema
Encontrarte a tu ex en el gimnasio cada mañana|Coincidir en todas las cenas de tu grupo de amigos
Descubrir que tu mejor amigo sale con tu ex|Descubrir que tu ex se ha hecho íntimo de tus padres
Recibir un mensaje de tu ex a las tres de la mañana|Enviar por error a tu ex un mensaje destinado al grupo de amigos
Contar la peor excusa que has usado para no quedar|Escuchar la peor que han usado contigo
Leer en voz alta tu antigua descripción de una app de citas|Enseñar las fotos que elegiste para ligar
Mostrar tu último mensaje de ligoteo enviado|Leer una carta de amor que escribiste de adolescente
Que te pillen ensayando cómo pedir una cita|Que tus amigos oigan cómo te rechazan por el manos libres
Descubrir que eras la segunda opción para una cita|Tener que reconocer que improvisaste la cita tras otro plantón
Que alguien con quien has ligado sea tu nuevo vecino|Que sea quien va a impartir tu próximo curso
Trabajar cuatro días de diez horas|Trabajar cinco días de ocho horas
Cobrar un 20 % más y trabajar todos los sábados|Conservar tu sueldo y tener los viernes por la tarde libres
Teletrabajar siempre en un piso pequeño|Ir cada día a una oficina amplia a una hora de casa
Tener un jefe que revisa hasta las comas|Tener uno que solo aparece cuando algo sale mal
Compartir despacho con quien habla por teléfono a gritos|Compartirlo con quien comenta en directo todo lo que hace
Hacer una presentación improvisada ante dirección|Responder a preguntas de clientes durante una hora sin guion
Descubrir que has enviado tu queja al jefe|Descubrir que el jefe estaba detrás mientras la contabas
Que en una reunión se vea tu búsqueda de otros empleos|Que se vea tu cálculo de días para jubilarte
Llamar a tu jefe por el mote de la oficina|Despedirte de él con un «te quiero» por costumbre
Pedir una subida de sueldo en persona|Negociarla por correo con copia a dirección
Saber cuánto cobra todo tu equipo|Conocer el presupuesto real de tu próxima subida
Ser quien despide a un amigo de un proyecto|Ser quien le comunica que han elegido tu propuesta en lugar de la suya
Aceptar un ascenso y dirigir a tus amigos|Seguir en tu puesto y que te dirija tu mejor amigo
Ser autónomo con ingresos variables y horario libre|Tener una nómina fija con turnos que cambian cada semana
Cambiar de profesión y volver a ser principiante|Seguir diez años en un trabajo que ya dominas de memoria
Hacer el viaje de trabajo con tu jefe en coche|Compartir habitación de hotel con un compañero que ronca
Organizar la cena de empresa con poco presupuesto|Encargarte del karaoke después de la cena y abrir la actuación
Ir a una comida de empresa un domingo|Ir a una cena de empresa un martes y madrugar el miércoles
Que te recuerden por tu baile en la cena de empresa|Que repitan durante un año tu desafortunado brindis
Jubilarte antes con menos dinero para viajar|Trabajar cinco años más y dedicar ese extra a recorrer el mundo
Comprar una casa que necesita reforma en tu barrio|Mudarte a una casa lista para entrar en un pueblo lejano
Vivir de alquiler con libertad para mudarte|Comprar un piso y quedarte veinte años en la misma ciudad
Pagar por vivir a solas sin poder salir a cenar|Compartir piso y salir todos los fines de semana
Tener unos vecinos que oyen todas tus conversaciones|Oír tú cada discusión de los vecinos
Ser presidente de la comunidad un año|Encargarte de mediar en una única disputa por el aparcamiento
Prestar dinero a un amigo y tener que recordárselo|Pedirle dinero y contarle por qué te hace falta
Reclamar tres euros que te deben desde hace meses|Dejar pasar la deuda y seguir acordándote cada vez que os veis
Dividir la cuenta a partes iguales cuando solo has tomado ensalada|Pedir que cada uno pague lo suyo ante doce personas
Confesar cuánto gastaste en tu último capricho|Sumar en voz alta cuánto pagas al año en suscripciones que no usas
Renunciar un año a pedir comida a domicilio|Renunciar un año a comprar ropa nueva
Decirle a un amigo que su pareja te cae mal cuando te pregunta|Seguir aceptando planes de cuatro y disimular
Contarle a alguien que no te apetece ir a su boda|Asistir y gastar el presupuesto de tus vacaciones
Ser quien siempre adelanta el dinero de los viajes|Ser quien tiene que perseguir a todos para confirmar fechas
Que tu grupo organice tu despedida sin consultarte|Organizar tú la despedida y negociar cada gasto con quince personas
Ir a una reunión de antiguos alumnos con tu primer amor|Ir con quien se sabía todos tus secretos y lleva años sin verte
Explicar a tus amigos por qué silenciaste el grupo|Explicar por qué tienes otro grupo con solo tres de ellos
Que te llamen al momento después de rechazar un plan por mensaje|Que te encuentren esa noche en el bar de al lado
Contar la mentira más absurda de tu currículum|Contar la mayor exageración que has usado para impresionar a alguien
Que tus amigos describan tu peor manía al convivir|Que tu familia describa tu peor defecto al discutir
Pedir a la mesa que te diga en qué has cambiado para bien|Preguntar qué costumbre tuya llevan años deseando que cambies
`)

