// Contenido del atlas. Para incluir un audio: copia el archivo a audio/ y pon su ruta en `audio` (por ejemplo "audio/gaitas.mp3") y la fuente o autoría en `credit`.
const REGIONS={
caribe:{name:"Caribe",
 lead:"Aquí los aerófonos nacen de la mezcla de lo indígena y lo africano: gaitas, caña de millo, acordeón y bandas de viento.",
 meta:"El artículo distingue por lo menos cuatro sistemas musicales con aerófonos en esta región.",
 items:[
 {audio:null,credit:"",id:"gaitas",n:"Gaitas macho y hembra",k:"Conjunto de gaitas",
  who:"Atlántico y Bolívar; festivales en Bolívar, Sucre, Córdoba y Magdalena.",
  use:"Géneros como la cumbia y el son. Representan la integración del elemento indígena y el afro.",
  mat:"Madera de cardón (cactus), cera de abeja mezclada con carbón y plumas de pato.",
  extra:"Los Gaiteros de San Jacinto llegaron temprano a la industria discográfica. Festivales: Ovejas, Guacamayal, San Jacinto y Cartagena.",
  src:"Ochoa 2013; List 1973"},
 {audio:null,credit:"",id:"millo",n:"Caña de millo o pito atravesao",k:"Flauta de lengüeta simple",
  who:"Región Caribe.",
  use:"Tiene su propio festival nacional, el Festival Nacional del Pito Atravesao, en Morroa.",
  mat:"",extra:"",src:"Galindo Palma, secc. Región Caribe"},
 {audio:null,credit:"",id:"acordeon",n:"Acordeón",k:"Aerófono de lengüeta",
  who:"Sabana vallenata y comunidad ika.",
  use:"Eje de las músicas de acordeón. También aparece entre los pueblos de la Sierra Nevada.",
  mat:"",extra:"",src:"Galindo Palma"},
 {audio:null,credit:"",id:"pelayera",n:"Banda pelayera",k:"Banda de viento",
  who:"Originaria de San Pelayo; Sucre y Córdoba.",
  use:"Fandangos, cumbias y porros, asociados a músicas afrodescendientes.",
  mat:"Clarinetes, trompetas, trombón y bombardino.",extra:"",src:"Galindo Palma; Valencia 2010"}
 ],
 areas:[
 {t:"Guajira (wayuu)",d:"jirraguai, massi, sawawa"},
 {t:"Sierra Nevada (kogui, ijka, sanhá)",d:"jodza, kuisi bunzi, kuisi sigi, punkiri, acordeón"},
 {t:"Cuna (frontera con Panamá)",d:"achunono (silbato de cráneo de jaguar), korki-kala, kamusuarra, koke, tedenono"}
 ]},
andes:{name:"Andes",
 lead:"Flautas de caña, chirimías y bandas: la región donde más se mezclan lo prehispánico, lo quechua y lo europeo.",
 meta:"Aquí también están el Carnaval de Negros y Blancos (Pasto) y el Festival del Aerófono Colombiano (Ibagué).",
 items:[
 {audio:null,credit:"",id:"chirimia-flautas",n:"Chirimías o bandas de flautas",k:"Flautas traversas de caña",
  who:"Cauca y sur del Huila; comunidad nasa (paeces).",
  use:"Conjuntos de hasta seis flautas de distinto tamaño, con bombos y otros idiófonos. Se revitalizan en contextos urbanos con nuevas generaciones.",
  mat:"Caña de páramo (caña-flauta) del Macizo Colombiano, a más de 3000 m; las flautas pueden alcanzar 65 cm.",
  extra:"En el resguardo nasa del Tolima, los mayores ya no comparten su memoria musical con los jóvenes.",
  src:"Miñana 1994"},
 {audio:null,credit:"",id:"flauta-sol",n:"Flauta traversa mediana",k:"Flauta de caña afinada en sol",
  who:"Huila y Tolima (rajaleñas y sanjuaneros) y chirimías de Caldas.",
  use:"Acompañada de tambores, tiples y guitarras.",
  mat:"",extra:"",src:"Galindo Palma, secc. Región Andina"},
 {audio:null,credit:"",id:"rondador",n:"Rondador y quena",k:"Flauta de pan y flauta con muesca",
  who:"Nariño y la frontera con Ecuador; tradición quechua.",
  use:"El rondador es una flauta de pan de carrizos alternados en escalas pentatónicas.",
  mat:"La quena del Museo: un trozo entero de caña, seis agujeros delante y uno detrás, hechos al fuego. Posiblemente de Nariño o Putumayo, siglo XX.",
  extra:"",src:"Galindo Palma; ficha de museo en el artículo"},
 {audio:null,credit:"",id:"girardota",n:"Chirimía de Girardota",k:"Variedad de oboe",
  who:"Girardota, Antioquia.",
  use:"Supervivencia de instrumentos posiblemente árabes (zurna) traídos por la colonización europea.",
  mat:"",extra:"",src:"Galindo Palma"},
 {audio:null,credit:"",id:"bandas",n:"Bandas de viento y sinfónicas",k:"Bandas",
  who:"Interior del país; Festival Nacional de Bandas de Paipa.",
  use:"Bandas sinfónicas de 15 a 35 músicos, con oboes y flautas traversas, bajo un director. Bambucos, pasillos e himnos, y también música del Caribe e internacional.",
  mat:"Saxofones y flautas de llaves, con platillos, bombo y redoblante.",extra:"",src:"Valencia 2010"},
 {audio:null,credit:"",id:"borrachos",n:"Banda de los Borrachos",k:"Aerófonos de calabazo",
  who:"Huila.",
  use:"Calabazos que imitan instrumentos de viento-metal. Surgió en el contexto de la violencia como expresión satírica.",
  mat:"Calabazos.",extra:"",src:"Galindo Palma"}
 ],
 areas:[
 {t:"Cordilleras (guambianos, inga, kamsá, kwaiker, paeces)",d:"kuvis néhuish y kuv nuch, loos, jatonés"}
 ]},
pacifico:{name:"Pacífico",
 lead:"La chirimía chocoana junta instrumentos de banda militar con flautas de carrizo y tambora, y suena en las fiestas del pueblo.",
 meta:"El artículo la presenta como una influencia europea adaptada a contextos afrodescendientes.",
 items:[
 {audio:null,credit:"",id:"chirimia-choco",n:"Chirimía chocoana",k:"Conjunto de vientos",
  who:"Pacífico colombiano; central en las fiestas de San Pacho.",
  use:"Aires: aguabajo, abosao, porro chocoano y bunde; a veces tamboritos con influencia panameña.",
  mat:"Clarinetes, fliscornos y bombardinos, más flautas de carrizo y tambora (que reemplaza al bombo, el redoblante y los platillos).",
  extra:"Comparte nombre con las bandas de flautas caucanas, pero tiene características propias.",
  src:"Arango 2009; Valencia 2010"}
 ],
 areas:[
 {t:"Emberá (ríos San Juan y Sinú, Riosucio, Caldas)",d:"Chocoes, Waunana, Catíos y Chamíes; instrumento: siruu (flauta de pan, también sirú o chirú)"}
 ]}
};
const GENERAL={
 layers:[
 {t:"Antes de la conquista",d:"Flautas y otros aerófonos en rituales religiosos, ceremonias agrícolas y prácticas comunitarias. Algunos cayeron en desuso con la desaparición de pueblos como los zenúes, calima y tumaco (300 a. C. y 150 a. C.)."},
 {t:"Virreinato de la Nueva Granada",d:"España introdujo instrumentos de viento europeos que se usaron en iglesias, oficios militares y teatro, y cambiaron el paisaje sonoro."},
 {t:"Bandas desde el siglo XIX",d:"De las bandas militares europeas a las bandas municipales, luego al entretenimiento y hoy a un sistema educativo que forma a niños y jóvenes."}
 ],
 types:[
 ["Aerófonos libres","disco zumbador (tucano, emberá), hojita de guayabo"],
 ["De lengüeta","fotuto o botuto (sáliba), yapurutu, sawawa (wayuu), acordeón (ika)"],
 ["Flautas globulares","achunono (cuna), kara kara (tunebo), ocarinas"],
 ["Flautas traveseras","flauta de hueso (baniva), kuvi (páez, nasa)"],
 ["Flautas de pan","selú, sirú o chirú (emberá), rondador (Nariño)"],
 ["Trompetas","jatonés (ingano y kamsá), rubara (trompeta de caracol, tunebo)"],
 ["Con aeroducto","kuizis (kogui), namo (sikuani, cuiva)"],
 ["Tubos sonoros","kuli (cuna): un músico por cada tubo"]
 ]};
