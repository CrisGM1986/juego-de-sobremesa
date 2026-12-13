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

popDecks.forEach((rows,i)=>summitDecks[i].push(...rows))
const extraScreen = [
 ['Cine|¿Qué tipo de animal es el protagonista de Ratatouille?|Rata|Gato|Conejo','Series|¿En qué ciudad viven los Simpson?|Springfield|Shelbyville|Boston'],
 ['Cine|¿Qué deporte practica la protagonista de Quiero ser como Beckham?|Fútbol|Tenis|Baloncesto','Series|¿En qué academia estudia Miércoles Addams en la serie Miércoles?|Nunca Más|Hogwarts|Las Encinas'],
 ['Cine|¿En qué país se ambienta la película Coco?|México|Colombia|Perú','Series|¿En qué deporte entrena Ted Lasso al AFC Richmond?|Fútbol|Rugby|Béisbol'],
 ['Cine|¿Qué director español ganó el Óscar al guion original por Hable con ella?|Pedro Almodóvar|Alejandro Amenábar|Juan Antonio Bayona','Series|¿Qué familia protagoniza la serie Succession?|Roy|Shelby|Soprano'],
 ['Cine|¿Quién compuso la banda sonora de Interstellar?|Hans Zimmer|John Williams|Ennio Morricone','Series|¿En qué ciudad inglesa comienza la historia de Peaky Blinders?|Birmingham|Liverpool|Mánchester']
]
extraScreen.forEach((rows,l)=>summitDecks[l].push(...rows.map(row=>row.split('|'))))

// Se añaden al final para conservar los índices de partidas anteriores.
const summitExpansion=[
`Naturaleza|¿Qué animal cambia de color y mueve los ojos de forma independiente?|Camaleón|Iguana|Salamandra
Geografía|¿En qué ciudad española puedes visitar la Alhambra?|Granada|Córdoba|Sevilla
Ciencia|¿Qué órgano impulsa la sangre por el cuerpo?|Corazón|Pulmón|Hígado
Lengua|¿Cuál de estas palabras significa lo contrario de «escaso»?|Abundante|Insuficiente|Limitado
Deporte|¿Qué tarjeta obliga a un futbolista a abandonar el campo por expulsión?|Roja|Amarilla|Verde
Música|¿Cuál de estos instrumentos se toca soplando?|Clarinete|Violonchelo|Xilófono
Lógica|Si repartís 24 croquetas entre seis personas a partes iguales, ¿cuántas toca a cada una?|4|6|3
Cocina|¿Qué fruta se seca para obtener pasas tradicionales de Málaga?|Uva|Ciruela|Higo
Historia|¿Qué pueblo construyó el acueducto de Segovia?|Romano|Vikingo|Inca
Arte|¿Qué se pinta en un autorretrato?|El propio artista|Un paisaje|Una escena histórica
Geografía|¿Cuál de estas ciudades está en una isla?|Palma|Málaga|Santander
Ciencia|¿Qué utilizamos para medir la temperatura?|Termómetro|Barómetro|Brújula
Cine|En Buscando a Nemo, ¿qué pez es Nemo?|Pez payaso|Pez globo|Pez espada
Cine|¿Qué pierde Cenicienta cuando sale corriendo del baile?|Un zapato|Una corona|Un guante
Series|¿En qué tipo de edificio viven los protagonistas de Aquí no hay quien viva?|Una comunidad de vecinos|Un hotel|Un internado
Series|¿Qué animal es Bluey en la serie infantil del mismo nombre?|Una perrita|Una conejita|Una gatita
Videojuegos|¿Qué personaje amarillo recorre un laberinto comiendo puntos y evitando fantasmas?|Pac-Man|Sonic|Kirby
Videojuegos|¿En qué juego encajas piezas que caen para completar líneas horizontales?|Tetris|Los Sims|Mario Kart
Música actual|¿Qué artista canta «Despechá»?|Rosalía|Ana Mena|Shakira
Música actual|¿Qué cantante tiene una gira llamada The Eras Tour?|Taylor Swift|Ariana Grande|Dua Lipa`,
`Naturaleza|¿En qué se transforma una oruga de mariposa antes de hacerse adulta?|Crisálida|Renacuajo|Semilla
Geografía|¿En qué comunidad autónoma se encuentra Santiago de Compostela?|Galicia|Asturias|Cantabria
Ciencia|¿Qué fuerza hace que una pelota vuelva al suelo tras lanzarla hacia arriba?|Gravedad|Magnetismo|Electricidad
Lengua|¿Cuál es el plural de «régimen»?|Regímenes|Régimenes|Regimenes
Deporte|¿Cómo se llama el golpe que pone la pelota en juego al iniciar un punto de tenis?|Saque|Volea|Revés
Música|¿Qué grupo británico formaron John, Paul, George y Ringo?|The Beatles|Queen|Oasis
Lógica|Una bolsa contiene solo caramelos de limón y fresa. Si hay 12 y 5 son de limón, ¿cuántos son de fresa?|7|6|8
Cocina|¿Qué ingrediente da su color habitual al salmorejo cordobés?|Tomate|Remolacha|Pimiento rojo
Historia|¿Qué navegante completó la primera vuelta al mundo tras la muerte de Magallanes?|Juan Sebastián Elcano|Cristóbal Colón|Vasco da Gama
Arte|¿En qué museo de Madrid se expone el Guernica?|Reina Sofía|Prado|Thyssen-Bornemisza
Geografía|¿Qué mar separa el sur de Europa del norte de África?|Mediterráneo|Rojo|Báltico
Ciencia|¿Qué planeta es famoso por sus grandes anillos visibles con telescopio?|Saturno|Marte|Mercurio
Cine|¿En qué película de animación se canta «No se habla de Bruno»?|Encanto|Coco|Vaiana
Cine|¿Qué vehículo se convierte en máquina del tiempo en Regreso al futuro?|Un coche|Una moto|Un autobús
Series|En Los Simpson, ¿cómo se llama el dueño del bar al que va Homer?|Moe|Ned|Seymour
Series|¿Qué personaje de Friends trabaja como paleontólogo?|Ross|Chandler|Joey
Videojuegos|¿Qué deporte se mezcla con coches en Rocket League en su modo clásico?|Fútbol|Tenis|Rugby
Videojuegos|¿En qué saga puedes crear una familia y construirle una casa en el barrio de Willow Creek?|Los Sims|Animal Crossing|Civilization
Música actual|¿Qué artista argentino grabó la sesión número 53 con Shakira?|Bizarrap|Duki|Trueno
Música actual|¿Qué cantante colombiana lanzó el álbum Mañana será bonito?|Karol G|Shakira|Greeicy`,
`Naturaleza|¿Cuál de estos animales es un marsupial?|Koala|Panda gigante|Lémur
Geografía|¿Qué río desemboca en el Atlántico junto a Lisboa?|Tajo|Duero|Ebro
Ciencia|¿Qué tipo de energía aprovechan los aerogeneradores?|Eólica|Geotérmica|Mareomotriz
Lengua|¿Qué palabra contiene un hiato?|País|Cielo|Puerta
Deporte|¿Qué color lleva el líder de la clasificación general del Tour de Francia?|Amarillo|Rosa|Verde
Música|¿Cuál de estos compositores nació en Salzburgo?|Mozart|Beethoven|Vivaldi
Lógica|Si dos pizzas iguales se reparten entre ocho personas por igual, ¿qué parte de una pizza recibe cada una?|Un cuarto|Un octavo|Un tercio
Cocina|¿Qué cereal es la base de un risotto tradicional?|Arroz|Trigo|Maíz
Historia|¿Qué ciudad andaluza fue capital del califato proclamado por Abderramán III?|Córdoba|Granada|Sevilla
Arte|¿En qué ciudad se encuentra la basílica de la Sagrada Familia de Gaudí?|Barcelona|Valencia|Reus
Geografía|¿Qué cordillera marca gran parte de la frontera entre España y Francia?|Pirineos|Alpes|Apeninos
Ciencia|¿En qué capa del planeta vivimos y encontramos los continentes?|Corteza|Manto|Núcleo externo
Cine|¿Qué actriz interpreta a Hermione Granger en las ocho películas de Harry Potter?|Emma Watson|Emma Stone|Emma Roberts
Cine|¿En qué ciudad italiana se ambienta la historia de Romeo y Julieta de Shakespeare en la película de Franco Zeffirelli?|Verona|Florencia|Roma
Series|¿Cómo se llama la cafetería donde se reúne el grupo de Friends?|Central Perk|Monk’s Café|Café Nervosa
Series|¿Qué serie española se desarrolla en el colegio Las Encinas?|Élite|Física o química|El internado
Videojuegos|¿Qué mineral de Minecraft permite construir circuitos y activar mecanismos con señales?|Redstone|Lapislázuli|Esmeralda
Videojuegos|¿Qué compañía fabrica la consola Switch?|Nintendo|Sony|Microsoft
Música actual|¿Quién canta «Flowers», el sencillo publicado en 2023?|Miley Cyrus|Selena Gomez|Demi Lovato
Música actual|¿Con qué canción representó Chanel a España en Eurovisión 2022?|SloMo|Eaea|Zorra`,
`Naturaleza|¿Qué parte de la flor recibe el polen en la polinización?|Estigma|Pétalo|Sépalo
Geografía|¿Qué capital europea está dividida por el río Moldava?|Praga|Varsovia|Bruselas
Ciencia|¿Cuál es el gas más abundante en la atmósfera de la Tierra?|Nitrógeno|Oxígeno|Dióxido de carbono
Lengua|¿Qué escritor creó al detective Sherlock Holmes?|Arthur Conan Doyle|Agatha Christie|Julio Verne
Deporte|En baloncesto FIBA, ¿cuántos segundos tiene un equipo al iniciar una posesión completa para lanzar a canasta?|24|30|14
Música|¿Qué instrumento se afina normalmente con las notas sol, re, la y mi, de grave a agudo?|Violín|Viola|Violonchelo
Lógica|De 40 personas, el 60 % pide café. La mitad de quienes piden café lo toma solo. ¿Cuántas lo toman solo?|12|20|24
Cocina|¿Qué salsa clásica se prepara con mantequilla, harina y leche?|Bechamel|Holandesa|Mayonesa
Historia|¿Qué reina de Castilla se casó con Fernando de Aragón en 1469?|Isabel I|Juana I|Isabel II
Arte|¿Qué arquitecto diseñó el Museo Guggenheim de Bilbao?|Frank Gehry|Norman Foster|Santiago Calatrava
Geografía|¿Qué país sudamericano tiene costas en el Pacífico y en el Caribe?|Colombia|Perú|Ecuador
Ciencia|¿Qué planeta tarda menos tiempo en completar una órbita alrededor del Sol?|Mercurio|Venus|Marte
Cine|¿Qué actor interpreta al protagonista de El show de Truman?|Jim Carrey|Tom Hanks|Robin Williams
Cine|¿Qué cineasta dirigió E.T., el extraterrestre y Parque Jurásico?|Steven Spielberg|George Lucas|James Cameron
Series|¿En qué ciudad se ambienta principalmente la serie de atracos Lupin protagonizada por Omar Sy?|París|Marsella|Lyon
Series|¿Cómo se llama el pueblo ficticio alemán donde transcurre Dark?|Winden|Hawkins|Twin Peaks
Videojuegos|¿En qué reino subterráneo se desarrolla Hollow Knight?|Hallownest|Hyrule|Skyrim
Videojuegos|¿En qué saga de videojuegos aparece el mapa Dust II?|Counter-Strike|Splatoon|Rocket League
Música actual|¿Qué grupo interpretó «Zorra» en Eurovisión 2024?|Nebulossa|Tanxugueiras|Marlena
Música actual|¿Qué artista canta «BIRDS OF A FEATHER» en el álbum Hit Me Hard and Soft?|Billie Eilish|Olivia Rodrigo|Lorde`,
`Naturaleza|¿Qué grupo de animales incluye a los corales y a las medusas?|Cnidarios|Equinodermos|Moluscos
Geografía|¿Qué país rodea por completo a Lesoto?|Sudáfrica|Namibia|Botsuana
Ciencia|¿Qué unidad del Sistema Internacional mide la intensidad de corriente eléctrica?|Amperio|Voltio|Vatio
Lengua|¿Qué figura retórica consiste en repetir palabras al comienzo de varios versos seguidos?|Anáfora|Hipérbaton|Metonimia
Deporte|¿Qué tenista completó en 1988 el Golden Slam individual, ganando los cuatro grandes y el oro olímpico?|Steffi Graf|Martina Navratilova|Serena Williams
Música|¿Quién compuso la ópera La flauta mágica?|Mozart|Verdi|Puccini
Lógica|En un torneo de cinco equipos todos se enfrentan una vez entre sí. ¿Cuántos partidos se juegan?|10|15|20
Cocina|¿Qué legumbre se utiliza tradicionalmente para elaborar el tofu?|Soja|Lenteja|Cacahuete
Historia|¿Qué tratado de 1494 fijó una línea de reparto entre las coronas de Castilla y Portugal?|Tordesillas|Utrecht|Versalles
Arte|¿En qué museo se expone El nacimiento de Venus de Botticelli?|Galería Uffizi|Museo del Prado|Museo del Louvre
Geografía|¿Qué río desemboca en el mar Negro formando un delta entre Rumanía y Ucrania?|Danubio|Ródano|Volga
Ciencia|¿Qué científico formuló las tres leyes del movimiento planetario que llevan su apellido?|Johannes Kepler|Galileo Galilei|Nicolás Copérnico
Cine|¿Quién dirigió la película de animación El viaje de Chihiro?|Hayao Miyazaki|Akira Kurosawa|Makoto Shinkai
Cine|¿Qué película de Alejandro Amenábar ganó el Óscar a la mejor película de habla no inglesa en 2005?|Mar adentro|Los otros|Abre los ojos
Series|¿Qué actriz interpreta a la reina Isabel II en las dos primeras temporadas de The Crown?|Claire Foy|Olivia Colman|Imelda Staunton
Series|En Stranger Things, ¿qué juego de rol inspira los nombres de varias criaturas del Mundo del Revés?|Dungeons & Dragons|La llamada de Cthulhu|Vampiro: la mascarada
Videojuegos|¿Qué estudio desarrolló Elden Ring y Dark Souls?|FromSoftware|Capcom|Square Enix
Videojuegos|¿Cómo se llama la ciudad submarina del primer BioShock?|Rapture|Columbia|Midgar
Música actual|¿Con qué canción ganó Nemo Eurovisión en 2024?|The Code|Tattoo|Europapa
Música actual|¿Qué álbum de Beyoncé incluye la canción «Texas Hold ’Em»?|Cowboy Carter|Renaissance|Lemonade`
]
summitExpansion.forEach((rows,l)=>summitDecks[l].push(...rows.split('\n').map(row=>row.split('|'))))

function summitGroup(row){
 if(['Cine','Series'].includes(row[0]))return 1
 return ['Videojuegos','Música actual'].includes(row[0])?2:0
}
// Repartir por categorías mantiene separados los mazos de partidas consecutivas.
function summitPools(level,avoid=[],start=0){
 const pools=[[],[]]
 const deck=summitDecks[level]
 for(const category of [0,1,2]){
  const bucket=deck.map((_,i)=>i).filter(i=>i>=start&&summitGroup(deck[i])===category)
  const ids=shuffled(bucket).sort((a,b)=>Number(avoid.includes(a))-Number(avoid.includes(b)))
  ids.forEach((id,i)=>pools[Number(i>=ids.length/2)].push(id))
 }
 return pools
}
function summitPicks(level,previous,pool,used=[]){
 const available=pool.filter(i=>!previous.includes(i))
 const picks=[]
 for(const group of [0,1,2]){
  const ids=shuffled(available.filter(i=>summitGroup(summitDecks[level][i])===group))
  ids.sort((a,b)=>used.lastIndexOf(a)-used.lastIndexOf(b))
  picks.push(...ids.slice(0,group===0?3:1))
 }
 return shuffled(picks)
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
 }else{
  pools=pools.map((pair,l)=>{
   const count=pair[0].length+pair[1].length
   if(count===summitDecks[l].length)return pair
   const added=summitPools(l,[],count)
   return pair.map((ids,i)=>ids.concat(added[i]))
  })
 }
 if(newGame&&old?.pools){
  pools=pools.map(([used,reserved])=>[reserved,used])
 }
 const used=old?.used||summitDecks.map(()=>[])
 const picks=summitPicks(level,previous,pools[level][0],used[level])
 used[level]=used[level].filter(i=>!picks.includes(i)).concat(picks)
 db.summit={used,pools,level,picks,orders:picks.map(()=>shuffled([2,3,4])),answers:[],index:0}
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


