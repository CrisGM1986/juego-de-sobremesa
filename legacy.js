function archivedFavorites(ids){
 if(!ids.some(id=>/^q[0-9]+$/.test(id)))return []
const cards = []
function pack(category, lines){
 for(const line of lines.trim().split('\n')){
  const [a,b]=line.split('|').map(x=>x.split('/'))
  if(a.length!==5||b.length!==4)throw Error(line)
  for(const left of a)for(const right of b)cards.push({category,left,right,id:'q'+cards.length})
 }
}
pack('Navidad',`
Cantar el menú como un villancico/Dar las campanadas con dos cucharas/Hacer el brindis con voz de duende/Presentar a cada invitado como en Eurovisión/Narrar la cena como un partido|Bailar con la escoba en cada brindis/Contar un chiste por cada uva/Imitar al abuelo durante el postre/Hacer de reno en todas las fotos
Recibir un regalo misterioso cada enero/Abrir todos los regalos en julio/Elegir tu regalo con los ojos cerrados/Recibir solo regalos hechos a mano/Intercambiar tu regalo con quien tienes enfrente|Encontrar una pista al día hasta Reyes/Poder repetir el mejor regalo de tu infancia/Recibir una experiencia para toda la familia/Tener cinco minutos en una juguetería vacía
Pasar Nochebuena en un faro/Cenar dentro de un iglú/Despertar en una cabaña nevada/Recibir el año en bañador/Celebrar Reyes en un tren nocturno|Viajar en el trineo de Papá Noel/Dormir en una fábrica de juguetes/Ver las campanadas desde el reloj/Acompañar a los Reyes en camello
Tener pelo de espumillón/Llevar una nariz que se enciende al mentir/Sonar a cascabeles al andar/Llevar orejas de elfo hasta febrero/Tener barba de algodón de azúcar|Estornudar nieve/Hablar solo con letras de villancicos/Soltar purpurina al reír/Hacer sonar una pandereta cada vez que te sientas
Comer turrón con cuchillo y tenedor/Mojar polvorones en gazpacho/Tomar las uvas rellenas de queso/Desayunar sopa de marisco/Probar un roscón de tortilla|Renunciar al postre de Navidad/Fregar todos los platos a mano/Pelar las uvas de toda la mesa/Desenredar diez cajas de luces
Organizar una cena para treinta sin horno/Montar el árbol sin usar las manos/Envolver una bicicleta con servilletas/Construir un belén con comida/Decorar la casa solo con calcetines|Dirigir un coro de familiares desafinados/Disfrazarte de árbol en la plaza/Hacer de estrella en la cabalgata/Actuar en un anuncio de turrón
Invitar a cenar a un muñeco de nieve friolero/Sentar a un reno parlanchín a tu lado/Alojar a veinte elfos en el salón/Compartir habitación con un camello ronquidor/Tener un árbol que opina sobre tus regalos|Que el horno critique tus recetas/Que el belén cobre vida de madrugada/Que las luces parpadeen al ritmo de tus pensamientos/Que el roscón te haga preguntas antes de dejarte cortar
Revivir una Navidad de tu infancia/Ver una Navidad dentro de cien años/Conocer las fiestas de tus bisabuelos/Volver a la noche en que descubriste el secreto de los Reyes/Ver a tus padres abrir regalos de pequeños|Inventar una tradición que dure cien años/Reunir a toda la familia en un viaje sorpresa/Guardar una noche perfecta en una bola de nieve/Conseguir que nadie mire el móvil en toda la cena
`)
pack('Fantasía',`
Volar a velocidad de caracol/Ser invisible solo al cantar/Parar el tiempo durante un estornudo/Leer la mente de los gatos/Teletransportarte a sitios donde ya has dormido|Respirar bajo el agua/Hablar todos los idiomas en sueños/Cambiar de tamaño con un silbido/Ver diez segundos del futuro
Tener un dragón de bolsillo/Criar un dinosaurio vegetariano/Adoptar una nube que te sigue/Vivir con un fantasma ordenado/Cuidar un unicornio alérgico al arcoíris|Viajar en una alfombra voladora/Tener un espejo que da consejos/Encontrar una puerta a la Luna/Recibir cartas de tu yo del futuro
Vivir en una casa submarina/Dormir en un árbol gigante/Habitar un castillo con pasadizos/Vivir en una isla flotante/Tener un dormitorio en una estación espacial|Tener un tobogán hasta la playa/Disponer de un cine secreto en casa/Abrir la nevera y encontrar tu plato favorito/Tener un parque de atracciones en el jardín
Entrar en tu libro favorito/Ser protagonista de un videojuego/Visitar el mundo de tus sueños/Convertirte en un dibujo animado/Viajar a la época de los dinosaurios|Crear un planeta desde cero/Diseñar una especie de animal/Inventar un nuevo color/Descubrir una ciudad perdida
Tener un botón para repetir un día/Recordar cada sueño con detalle/Aprender cualquier deporte en una hora/Saber tocar todos los instrumentos/Resolver cualquier misterio con tres pistas|Poder regalar suerte/Curar el aburrimiento con un toque/Hacer que dos personas se entiendan/Convertir las penas en canciones
`)
pack('Risas',`
Hablar rimando durante una semana/Terminar cada frase con «mi capitán»/Pedir todo cantando ópera/Reír como una foca/Decir en voz alta todos los signos de puntuación|Andar como un pingüino un mes/Saludar con una voltereta/Llevar aletas al supermercado/Bailar cada vez que se abre una puerta
Tener cejas que cambian de color/Tener dedos de espagueti/Llevar un bigote de espuma permanente/Tener pies que brillan en la oscuridad/Tener el pelo de césped|Oler siempre a palomitas/Sonar como un pato al saltar/Tener hipo musical/Estornudar pompas de jabón
Dar una charla sobre calcetines perdidos/Presentar un concurso de ronquidos/Desfilar con un traje de papel higiénico/Actuar de patata en un musical/Comentar una carrera de caracoles|Competir en lanzamiento de zapatilla/Participar en un torneo de caras raras/Intentar batir el récord de abrazos a árboles/Hacer gimnasia rítmica con un churro de piscina
Que tu mochila cuente tus secretos/Que tu silla aplauda al levantarte/Que tu cama te expulse a las siete/Que tus zapatos discutan entre ellos/Que tu ducha solo funcione con karaoke|Que te siga una banda de música/Que una voz narre tus tropiezos/Que aparezcan subtítulos cuando mientes/Que suenen risas grabadas tras cada frase
Comer pizza con palillos/Tomar sopa con un tenedor/Pelar un plátano con guantes de boxeo/Untar tostadas con los codos/Beber agua con una pajita de tres metros|Vestirte a oscuras/Lavarte los dientes con la mano contraria/Peinarte con un globo/Atarte los zapatos con manoplas
`)
pack('En familia',`
Hacer un viaje sin conocer el destino/Recorrer el país en autocaravana/Acampar bajo una lluvia de estrellas/Pasar una semana en una granja/Aprender a navegar en familia|Organizar unas olimpiadas en casa/Rodar una película entre todos/Montar un restaurante familiar un día/Crear una cápsula del tiempo para abrir en diez años
Elegir siempre la película/Decidir el menú del domingo/Elegir la música del coche/Organizar las vacaciones/Inventar las reglas de un juego familiar|Librarte de recoger la mesa un año/Recibir el desayuno en la cama cada sábado/Tener mando a distancia para apagar las discusiones/Conseguir una hora extra de fin de semana
Heredar las recetas de la familia/Guardar todos los álbumes de fotos/Conocer la historia de tu apellido/Escuchar las travesuras de tus abuelos/Ver un vídeo del día en que naciste|Grabar un mensaje para dentro de veinte años/Escribir un libro de anécdotas familiares/Inventar un escudo familiar/Plantar un árbol con cada generación
`)
pack('Adultos',`
Leer en alto tu último chat de ligoteo/Enseñar tu historial de búsquedas de ayer/Confesar tu peor excusa para cancelar una cita/Contar tu mayor mentira en una entrevista/Revelar a quién has silenciado en el móvil|Dejar que la mesa elija tu foto de perfil una semana/Recibir una crítica sincera de tu ex/Mostrar tu último selfi descartado/Explicar tu compra más absurda del año
Coincidir con tu ex en una cita a ciegas/Descubrir que tu cita viene con su madre/Llamar a tu cita por el nombre de tu ex/Quedarte sin conversación antes del primer plato/Que tu cita te pida una valoración por escrito|Pasar un fin de semana con tus antiguos ligues/Dejar que tu familia organice tu próxima cita/Ver tus mensajes románticos de adolescente en pantalla grande/Participar en un concurso de citas televisado
Cobrar el doble trabajando cada sábado/Jubilarte diez años antes con la mitad de ingresos/Ser tu propio jefe sin vacaciones garantizadas/Trabajar cuatro días sin posibilidad de ascenso/Cambiar de profesión cada cinco años|Vivir sin pagar alquiler en casa de tus suegros/Compartir piso con tu jefe a cambio de viajar gratis/Ganar la lotería y tener que contárselo a todos/Tener todos los gastos pagados sin poder elegir dónde vivir
Saber qué dicen de ti al salir de una reunión/Descubrir quién ha fingido que le gustaba tu regalo/Conocer el sueldo de todos tus amigos/Saber quién te ha borrado de sus contactos/Leer la primera impresión que causaste en cada persona|Que todos sepan cuándo finges interés/Que tu pareja pueda ver tus sueños/Que tus amigos conozcan tus gastos del mes/Que se publique cada excusa que das para llegar tarde
`)


return cards.filter(c=>ids.includes(c.id))
}
