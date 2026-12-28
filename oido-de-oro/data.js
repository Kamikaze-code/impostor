// Contenido del juego. Para agregar, sumá líneas respetando el formato.
// TRIVIA: "pregunta|respuesta"
const TRIVIA = `
¿Qué banda lideraba Gustavo Cerati?|Soda Stereo
¿Cómo se llamaba la banda de Charly García y Nito Mestre?|Sui Generis
¿Qué músico era apodado "El Flaco" en el rock argentino?|Luis Alberto Spinetta
¿Quién fue el cantante de Patricio Rey y sus Redonditos de Ricota?|El Indio Solari
¿En qué ciudad nació Fito Páez?|Rosario
¿Qué cantante de folklore era conocida como "La Negra"?|Mercedes Sosa
¿Qué cantor de tango es conocido como "El Zorzal Criollo"?|Carlos Gardel
¿En qué ciudad colombiana murió Carlos Gardel?|Medellín
¿Qué instrumento tocaba Astor Piazzolla?|Bandoneón
¿De qué provincia es característico el cuarteto?|Córdoba
¿A qué cantante cordobés le decían "El Potro"?|Rodrigo
¿Qué cantante de cumbia argentina murió en un accidente en 1996 y es venerada como santa popular?|Gilda
¿Quién es conocido como "El Salmón"?|Andrés Calamaro
¿Qué banda tenía como cantante a Ciro Martínez antes de su carrera solista?|Los Piojos
¿Cómo se llama el cantante de Babasónicos?|Adrián Dárgelos
¿Qué banda lideró Federico Moura?|Virus
¿Quién fue el cantante italiano radicado en Argentina que lideró Sumo?|Luca Prodan
¿Qué dos bandas surgieron tras la separación de Sumo?|Divididos y Las Pelotas
¿Qué cantante lideraba Los Abuelos de la Nada junto a un joven Calamaro?|Miguel Abuelo
¿Quién compuso "La balsa" junto a Litto Nebbia?|Tanguito
¿Qué banda grabó "La balsa" en 1967?|Los Gatos
¿Cómo se llamaba la banda que armó Norberto "Pappo" Napolitano a principios de los 70?|Pappo's Blues
¿Quién era el cantante de Los Fabulosos Cadillacs?|Vicentico
¿De qué país es la banda Café Tacvba?|México
¿De qué país es Shakira?|Colombia
¿De qué país es la banda Los Prisioneros?|Chile
¿De qué país es la banda Maná?|México
¿De qué país es Jorge Drexler?|Uruguay
¿Qué banda uruguaya tiene como cantante a Emiliano Brancciari?|No Te Va Gustar
¿De qué país es Juan Luis Guerra?|República Dominicana
¿Qué cantante cubana era conocida como la "Reina de la Salsa"?|Celia Cruz
¿De qué isla es Bad Bunny?|Puerto Rico
¿Qué cantante mexicano es conocido como "El Sol de México"?|Luis Miguel
¿Qué rapero y productor argentino se hizo mundialmente famoso con sus "Sessions"?|Bizarrap
¿Qué cantante argentina es conocida como "La Nena de Argentina"?|María Becerra
¿Qué artista argentina lanzó el disco "Cupido" en 2023?|Tini
¿Cómo se llamaban los cuatro Beatles?|John, Paul, George y Ringo
¿De qué ciudad inglesa eran los Beatles?|Liverpool
¿Quién era el cantante de Queen?|Freddie Mercury
¿Qué guitarrista de Queen se doctoró en astrofísica?|Brian May
¿Quién es el cantante de los Rolling Stones?|Mick Jagger
¿A quién llaman el "Rey del Pop"?|Michael Jackson
¿A quién llaman la "Reina del Pop"?|Madonna
¿A quién llaman el "Rey del Rock and Roll"?|Elvis Presley
¿Cuál es el disco más famoso de Michael Jackson, de 1982?|Thriller
¿Qué banda grabó "The Dark Side of the Moon"?|Pink Floyd
¿Quién fue el líder de Nirvana?|Kurt Cobain
¿De qué país es la banda AC/DC?|Australia
¿De qué país es ABBA?|Suecia
¿De qué país es la banda U2?|Irlanda
¿Cómo se llama el cantante de U2?|Bono
¿De qué país era Bob Marley?|Jamaica
¿Qué género musical popularizó Bob Marley en el mundo?|Reggae
¿Quién es el cantante de Coldplay?|Chris Martin
¿Qué banda integraba Sting?|The Police
¿Qué cantante británica tituló sus discos con números como "19", "21" y "25"?|Adele
¿Qué banda integraba Harry Styles?|One Direction
¿Qué trío formaban Beyoncé, Kelly Rowland y Michelle Williams?|Destiny's Child
¿En qué banda tocaba la batería Dave Grohl antes de Foo Fighters?|Nirvana
¿Cómo se llamaba el festival de 1969 símbolo del movimiento hippie?|Woodstock
¿Qué compositor siguió creando música estando sordo, incluida la Novena Sinfonía?|Beethoven
¿Quién compuso "Las cuatro estaciones"?|Vivaldi
¿Quién compuso "La flauta mágica"?|Mozart
¿Cuántas cuerdas tiene una guitarra criolla común?|Seis
¿Cuántas cuerdas tiene un violín?|Cuatro
¿Cuántas cuerdas tiene un bajo eléctrico clásico?|Cuatro
¿Cuántas teclas tiene un piano estándar?|88
¿Cuántas líneas tiene un pentagrama?|Cinco
¿Qué instrumento de percusión andino grave acompaña el folklore?|Bombo legüero
¿Qué pequeño instrumento andino de cuerdas se asocia al carnavalito?|Charango
¿Cómo se llaman los salones o encuentros donde se baila tango?|Milongas
¿En qué país nació la bossa nova?|Brasil
¿En qué país nació el flamenco?|España
¿En qué país nació el merengue?|República Dominicana
`.trim().split("\n").map(l => l.split("|"));

// CANTAR: el equipo canta un pedacito de una canción que tenga la palabra.
const PALABRAS = `amor corazón noche luna sol mar cielo lluvia calle ciudad fuego agua río viento flor beso ojos boca manos piel
sueño vida muerte tiempo ayer hoy mañana siempre nunca adiós volver bailar cantar llorar reír esperar olvidar
camino casa puerta ventana fiesta verano invierno primavera domingo madre padre amigo niña reina rey ángel diablo
Dios alma sangre dolor alegría soledad libertad guitarra canción radio tren avión barco auto rojo azul negro blanco
oro plata estrella tierra árbol pájaro perro gato león mariposa vino cerveza café azúcar miel veneno espejo
carta teléfono foto reloj cama mesa zapatos pelo sonrisa lágrimas secreto mentira verdad suerte loco mujer hombre`.split(/\s+/);

// TARAREAR: "canción|artista"
const TARAREO = `
De música ligera|Soda Stereo
Persiana americana|Soda Stereo
Cuando pase el temblor|Soda Stereo
Crimen|Gustavo Cerati
Seminare|Serú Girán
Rasguña las piedras|Sui Generis
Canción para mi muerte|Sui Generis
Demoliendo hoteles|Charly García
Los dinosaurios|Charly García
Mariposa tecknicolor|Fito Páez
11 y 6|Fito Páez
Muchacha (ojos de papel)|Almendra
La balsa|Los Gatos
Ji ji ji|Los Redondos
Mi perro dinamita|Los Redondos
Flaca|Andrés Calamaro
Sin documentos|Los Rodríguez
Mil horas|Los Abuelos de la Nada
Lamento boliviano|Enanitos Verdes
La muralla verde|Enanitos Verdes
Matador|Los Fabulosos Cadillacs
Vasos vacíos|Los Fabulosos Cadillacs
El ritual de la banana|Los Pericos
Tan solo|Los Piojos
El farolito|Los Piojos
La argentinidad al palo|Bersuit Vergarabat
Sr. Cobranza|Bersuit Vergarabat
Una vela|Intoxicados
Wadu-wadu|Virus
La rubia tarada|Sumo
¿Qué ves?|Divididos
Tratar de estar mejor|Diego Torres
Color esperanza|Diego Torres
No me arrepiento de este amor|Gilda
La bamba|Ritchie Valens
Soy cordobés|Rodrigo
La mano de Dios|Rodrigo
Quién se ha tomado todo el vino|La Mona Jiménez
Nunca es suficiente|Los Ángeles Azules
La colegiala|Rodolfo y su Típica
Zamba para olvidarte|Daniel Toro
Luna tucumana|Atahualpa Yupanqui
Entre a mi pago sin golpear|folklore
Por una cabeza|Carlos Gardel
El día que me quieras|Carlos Gardel
La cumparsita|tango
Antología|Shakira
Waka Waka|Shakira
Ciega, sordomuda|Shakira
Oye mi amor|Maná
En el muelle de San Blas|Maná
La incondicional|Luis Miguel
Ahora te puedes marchar|Luis Miguel
Burbujas de amor|Juan Luis Guerra
La vida es un carnaval|Celia Cruz
Vivir mi vida|Marc Anthony
Despacito|Luis Fonsi
Gasolina|Daddy Yankee
Danza Kuduro|Don Omar
Livin' la vida loca|Ricky Martin
Corazón partío|Alejandro Sanz
La camisa negra|Juanes
Bamboléo|Gipsy Kings
Macarena|Los del Río
Aserejé|Las Ketchup
Muchachos, ahora nos volvimos a ilusionar|La Mosca
Yesterday|The Beatles
Hey Jude|The Beatles
Let It Be|The Beatles
Yellow Submarine|The Beatles
(I Can't Get No) Satisfaction|The Rolling Stones
Bohemian Rhapsody|Queen
We Will Rock You|Queen
Don't Stop Me Now|Queen
Billie Jean|Michael Jackson
Thriller|Michael Jackson
Like a Virgin|Madonna
Smoke on the Water|Deep Purple
Smells Like Teen Spirit|Nirvana
Sweet Child O' Mine|Guns N' Roses
Highway to Hell|AC/DC
Another Brick in the Wall|Pink Floyd
Hotel California|Eagles
Every Breath You Take|The Police
With or Without You|U2
Dancing Queen|ABBA
Mamma Mia|ABBA
Stayin' Alive|Bee Gees
I Will Survive|Gloria Gaynor
Girls Just Want to Have Fun|Cyndi Lauper
Take On Me|a-ha
Eye of the Tiger|Survivor
The Final Countdown|Europe
Wonderwall|Oasis
...Baby One More Time|Britney Spears
My Heart Will Go On|Céline Dion
Rolling in the Deep|Adele
Shape of You|Ed Sheeran
Uptown Funk|Mark Ronson y Bruno Mars
Viva la Vida|Coldplay
Seven Nation Army|The White Stripes
Happy|Pharrell Williams
En la ciudad de la furia|Soda Stereo
Trátame suavemente|Soda Stereo
Nada personal|Soda Stereo
Puente|Gustavo Cerati
Adiós|Gustavo Cerati
Nos siguen pegando abajo|Charly García
No voy en tren|Charly García
Cerca de la revolución|Charly García
Al lado del camino|Fito Páez
A rodar mi vida|Fito Páez
Dar es dar|Fito Páez
Seguir viviendo sin tu amor|Luis Alberto Spinetta
Loco (tu forma de ser)|Los Auténticos Decadentes
La guitarra|Los Auténticos Decadentes
Corazón delator|Soda Stereo
Paloma|Andrés Calamaro
Te quiero igual|Andrés Calamaro
Crímenes perfectos|Andrés Calamaro
Spaghetti del rock|Divididos
El 38|Divididos
Como Alí|Los Piojos
Ruleta|Los Piojos
La bestia pop|Los Redondos
Un poco de amor francés|Los Redondos
Rock del gato|Ratones Paranoicos
Para siempre|Ratones Paranoicos
Lanzallamas|La Renga
El final es en donde partí|La Renga
Carnaval carioca|Los Pericos
Mal bicho|Los Fabulosos Cadillacs
Irresponsables|Babasónicos
Don|Miranda!
Yo te diré|Miranda!
El amor después del amor|Fito Páez
Fuiste|Gilda
Corazón valiente|Gilda
La cerveza|Los Palmeras
El bombón asesino|Los Palmeras
Cómo olvidarla|Rodrigo
Beso a beso|La Mona Jiménez
Amor salvaje|Chaqueño Palavecino
Penumbras|Sandro
Rosa, Rosa|Sandro
Yo tengo fe|Palito Ortega
La felicidad|Palito Ortega
Sólo le pido a Dios|León Gieco
La memoria|León Gieco
Como la cigarra|María Elena Walsh
Alfonsina y el mar|Mercedes Sosa
A mi manera|Frank Sinatra
La flaca|Jarabe de Palo
Rayando el sol|Maná
La chica de humo|Emmanuel
Suavemente|Elvis Crespo
La bilirrubina|Juan Luis Guerra
Carito|Carlos Vives
Ojalá que llueva café|Juan Luis Guerra
Bésame mucho|bolero
Don't Stop Believin'|Journey
Livin' on a Prayer|Bon Jovi
It's My Life|Bon Jovi
Twist and Shout|The Beatles
Here Comes the Sun|The Beatles
Start Me Up|The Rolling Stones
I Want to Break Free|Queen
Beat It|Michael Jackson
Like a Prayer|Madonna
Africa|Toto
Sweet Dreams|Eurythmics
Wake Me Up Before You Go-Go|Wham!
Zombie|The Cranberries
Creep|Radiohead
Mr. Brightside|The Killers
Someone Like You|Adele
Toxic|Britney Spears
Crazy in Love|Beyoncé
Blinding Lights|The Weeknd
Flowers|Miley Cyrus
`.trim().split("\n").map(l => l.split("|"));

// PISTAS: "respuesta|tipo|pista difícil|pista media|pista fácil"
const PISTAS = `
Soda Stereo|banda|Sus integrantes: Gustavo, Zeta y Charly|Se despidió con un "Gracias totales"|Cantaban "De música ligera"
Charly García|artista|Tiene oído absoluto|Se tiró a una pileta desde un noveno piso|Tiene un bigote de dos colores
Luis Alberto Spinetta|artista|Lideró Pescado Rabioso e Invisible|Le decían "El Flaco"|Compuso "Muchacha (ojos de papel)"
Fito Páez|artista|Su disco más vendido salió en 1992|Es rosarino|Grabó "El amor después del amor"
Los Redondos|banda|Arte gráfico de Rocambole|Nunca firmaron con una discográfica multinacional|Su cantante era el Indio
Mercedes Sosa|artista|Nació en Tucumán|Cantó "Gracias a la vida"|Le decían "La Negra"
Carlos Gardel|artista|Murió en un accidente de avión en 1935|Dicen que cada día canta mejor|Es el máximo ídolo del tango
Sandro|artista|Se llamaba Roberto Sánchez|Sus fans se llamaban "las nenas"|Lo apodaban "El Gitano"
Rodrigo|artista|Murió en el año 2000|Daba shows vestido de boxeador|Cuartetero apodado "El Potro"
Gilda|artista|Fue maestra jardinera|Muchos la consideran una santa popular|Cantaba "No me arrepiento de este amor"
Shakira|artista|Nació en Barranquilla|Sus caderas no mienten|Cantó el tema del Mundial 2010
Luis Miguel|artista|Nació en Puerto Rico|Tiene una serie sobre su vida|Le dicen "El Sol de México"
Los Fabulosos Cadillacs|banda|Mezclan ska, rock y ritmos latinos|Su bajista es Flavio|Cantan "Matador"
Los Piojos|banda|Eran del oeste del Gran Buenos Aires|Su cantante era Ciro|Comparten nombre con un bicho del pelo
Babasónicos|banda|Surgieron en Lanús en los 90|Grabaron el disco "Infame"|Su cantante es Dárgelos
The Beatles|banda|Tocaban en The Cavern|Cruzaron Abbey Road|Eran cuatro de Liverpool
Queen|banda|Brillaron en Live Aid|Su guitarrista es Brian May|Su cantante era Freddie
Michael Jackson|artista|Empezó de chico cantando con sus hermanos|Vivía en Neverland|Hizo famoso el moonwalk
Madonna|artista|Nació en Michigan|Cantó "Vogue"|La Reina del Pop
Elvis Presley|artista|Hizo el servicio militar en Alemania|Vivía en Graceland|El Rey del Rock and Roll
Nirvana|banda|Surgió en el estado de Washington|La tapa de su disco muestra un bebé bajo el agua|Su líder era Kurt Cobain
Pink Floyd|banda|Uno de sus fundadores fue Syd Barrett|Un prisma en una tapa|Grabaron "The Wall"
ABBA|banda|Ganaron Eurovisión en 1974|Eran dos parejas|Suecos de "Dancing Queen"
Bob Marley|artista|Lideró The Wailers|Era rastafari|El máximo ícono del reggae
Freddie Mercury|artista|Nació en Zanzíbar|Su apellido de nacimiento era Bulsara|Cantante de Queen
Taylor Swift|artista|Empezó en el country|Sus fans se llaman "Swifties"|Hizo "The Eras Tour"
La Bamba|canción|Es un son jarocho de Veracruz|La grabó Ritchie Valens|Dice que se necesita una poca de gracia
Imagine|canción|Se publicó en 1971|Propone un mundo sin países|Es el himno solista de John Lennon
Despacito|canción|Salió en 2017|Tuvo un remix con Justin Bieber|Es de Luis Fonsi y Daddy Yankee
La guitarra|instrumento|Desciende de instrumentos antiguos de cuerda pulsada|Se puede tocar con púa|La criolla tiene seis cuerdas
El bandoneón|instrumento|Nació en Alemania|Tiene un fuelle|Es el alma del tango
`.trim().split("\n").map(l => l.split("|"));

// ---- Nivel "Con chicos" (9 a 12 años) ----
// TRIVIA: "pregunta|respuesta correcta|otra opción|otra opción"
const TRIVIA_CHICOS = `
¿En qué película se canta "Libre soy"?|Frozen|Moana|Encanto
¿Cómo se llama el muñeco de nieve de Frozen?|Olaf|Sven|Kristoff
¿En qué película se canta "Hakuna Matata"?|El Rey León|Madagascar|Tarzán
¿En qué película se canta "No se habla de Bruno"?|Encanto|Coco|Luca
¿En qué película un nene toca la guitarra y viaja al mundo de los muertos?|Coco|Soul|Río
¿En qué película se canta "Bajo del mar"?|La Sirenita|Buscando a Nemo|Moana
¿En qué película se canta "Un mundo ideal"?|Aladdín|Enredados|Mulán
¿En qué película se canta "Yo soy tu amigo fiel"?|Toy Story|Cars|Shrek
¿Qué grupo de chicas protagoniza "Las guerreras K-pop"?|Huntrix|Blackpink|Twice
¿De qué país es el K-pop?|Corea del Sur|Japón|China
¿De qué país es la banda BTS?|Corea del Sur|Estados Unidos|China
¿Qué cantante tiene fans llamadas "Swifties"?|Taylor Swift|Shakira|Billie Eilish
¿De qué país es Shakira?|Colombia|México|España
¿Qué artista argentina protagonizó la serie "Violetta"?|Tini|Lali|María Becerra
¿Cómo se llama el productor argentino de las "Sessions"?|Bizarrap|Duki|Trueno
¿Quién canta "Muchachos, ahora nos volvimos a ilusionar"?|La Mosca|Los Palmeras|Miranda!
¿A quién le dicen el "Rey del Pop"?|Michael Jackson|Elvis Presley|Bruno Mars
¿Cuántos eran los Beatles?|Cuatro|Tres|Cinco
¿De qué país eran los Beatles?|Inglaterra|Estados Unidos|Francia
¿Cuántas cuerdas tiene una guitarra criolla?|Seis|Cuatro|Ocho
¿Cuántas cuerdas tiene un violín?|Cuatro|Seis|Dos
¿Qué instrumento tiene teclas blancas y negras?|Piano|Arpa|Trompeta
¿Qué instrumento se toca soplando?|Flauta|Violín|Tambor
¿Qué instrumento se toca con palillos?|Batería|Guitarra|Saxofón
¿Qué instrumento tiene un fuelle y suena en el tango?|Bandoneón|Charango|Clarinete
¿Cuántas son las notas musicales sin contar sostenidos?|Siete|Cinco|Diez
¿Qué nota viene después de "do"?|Re|Mi|Si
¿Cómo se llama la persona que dirige una orquesta?|Director|Solista|Productor
¿Qué baile es típico de la Argentina?|Tango|Flamenco|Samba
¿En qué provincia nació el cuarteto?|Córdoba|Salta|Santa Fe
`.trim().split("\n").map(l => l.split("|"));

const PALABRAS_CHICOS = `amor corazón sol luna mar cielo fiesta bailar cantar noche día feliz amigo sueño mamá casa fuego agua
estrella beso ojos calle verano lluvia flor vida mundo libre loco quiero siempre nunca hoy mañana mano pelo boca
reina rey perro gato pájaro azul rojo color magia camino juego niño canción música campeón Argentina ilusión`.split(/\s+/);

// TARAREAR: "canción|de dónde es"
const TARAREO_CHICOS = `
Libre soy|Frozen
¿Y si hacemos un muñeco?|Frozen
Hakuna Matata|El Rey León
Ciclo sin fin|El Rey León
No se habla de Bruno|Encanto
Recuérdame|Coco
Bajo del mar|La Sirenita
Un mundo ideal|Aladdín
Yo soy tu amigo fiel|Toy Story
Busca lo más vital|El libro de la selva
Golden|Las guerreras K-pop
Soda Pop|Las guerreras K-pop
Muchachos, ahora nos volvimos a ilusionar|La Mosca
Color esperanza|Diego Torres
Waka Waka|Shakira
Despacito|Luis Fonsi
La Bamba|Ritchie Valens
APT.|Rosé y Bruno Mars
Uptown Funk|Mark Ronson y Bruno Mars
Shake It Off|Taylor Swift
Happy|Pharrell Williams
Can't Stop the Feeling!|Trolls
Dynamite|BTS
Gangnam Style|PSY
Believer|Imagine Dragons
Baby Shark|infantil
We Will Rock You|Queen
La Macarena|Los del Río
Manuelita|María Elena Walsh
El reino del revés|María Elena Walsh
Arroz con leche|infantil
Que los cumplas feliz|cumpleaños
La cucaracha|infantil
Jingle Bells|Navidad
Noche de paz|Navidad
La marcha de San Lorenzo|fiesta patria
Por el día de hoy|Frozen 2
Mucho más allá|Frozen 2
Yo voy a ser el rey león|El Rey León
Cuán lejos voy|Moana
De nada|Moana
La familia Madrigal|Encanto
Un poco loco|Coco
Parte de él|La Sirenita
No hay un genio tan genial|Aladdín
Hombres de acción|Mulán
Bella y Bestia son|La Bella y la Bestia
Supercalifragilisticoespialidoso|Mary Poppins
Todo es fabuloso|La gran aventura Lego
I Like to Move It|Madagascar
Soy un Gummy Bear|El osito Gominola
Sunflower|Spider-Man: Un nuevo universo
Peaches|Super Mario Bros.
How It's Done|Las guerreras K-pop
Your Idol|Las guerreras K-pop
Butter|BTS
Roar|Katy Perry
Firework|Katy Perry
Love Story|Taylor Swift
Dance Monkey|Tones and I
Thunder|Imagine Dragons
Count on Me|Bruno Mars
Shakira: Bzrp Music Sessions #53|Bizarrap y Shakira
Quevedo: Bzrp Music Sessions #52|Bizarrap y Quevedo
La Morocha|Luck Ra y BM
Miénteme|Tini y María Becerra
Provenza|Karol G
Danza Kuduro|Don Omar
Vivir mi vida|Marc Anthony
El auto nuevo|infantil
La vaca lechera|infantil
El twist del Mono Liso|María Elena Walsh
La vaca estudiosa|María Elena Walsh
Sal de ahí, chivita|infantil
Aurora|fiesta patria
Campana sobre campana|Navidad
`.trim().split("\n").map(l => l.split("|"));

// PISTAS: "respuesta|tipo|pista 1|pista 2|pista 3"
const PISTAS_CHICOS = `
Frozen|película|Hay dos hermanas|Aparece un muñeco de nieve|Ahí se canta "Libre soy"
El Rey León|película|Pasa en África|El malo se llama Scar|El protagonista es Simba
Encanto|película|Pasa en Colombia|La casa es mágica|De Bruno no se habla
Coco|película|Pasa en México|El protagonista es Miguel|Viaja al mundo de los muertos
Toy Story|película|Hay un nene llamado Andy|Los juguetes cobran vida|Están Woody y Buzz
Moana|película|La protagonista vive en una isla|Navega por el océano|Aparece Maui
Aladdín|película|Hay una princesa llamada Jazmín|Se vuela en alfombra|Tiene una lámpara con un genio
Shakira|artista|Es de Colombia|Cantó en mundiales de fútbol|Canta "Waka Waka"
Taylor Swift|artista|Es de Estados Unidos|Sus fans son las "Swifties"|Canta "Shake It Off"
Tini|artista|Es argentina|Su apellido es Stoessel|Fue Violetta
Michael Jackson|artista|Cantaba con sus hermanos|Caminaba para atrás como flotando|Le decían el Rey del Pop
Bizarrap|artista|Es argentino|Usa gorra y anteojos|Hace las "Music Sessions"
La guitarra|instrumento|Es de madera|Tiene cuerdas|La criolla tiene seis
El piano|instrumento|Es grande|Tiene pedales|Tiene teclas blancas y negras
La batería|instrumento|Hace mucho ruido|Tiene platillos|Se toca con palillos
La flauta|instrumento|Es alargada|Tiene agujeritos|Se toca soplando
El violín|instrumento|Es de cuerdas|Se toca con un arco|Se apoya bajo el mentón
El tambor|instrumento|Es de percusión|Es redondo y tiene un parche|Suena en las murgas y los desfiles
`.trim().split("\n").map(l => l.split("|"));
