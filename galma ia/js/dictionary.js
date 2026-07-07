/*
==========================================
GAMAL IA
Diccionario léxico (versión extendida)
==========================================
*/

const Dictionary = {

    //========================
    // ARTÍCULOS (completos)
    //========================
    articulos: [
        "el","la","los","las",
        "un","una","unos","unas",
        "lo"
    ],

    //========================
    // PRONOMBRES (ampliados)
    //========================
    pronombres:[
        // Personales
        "yo","tú","tu","él","ella","ello",
        "nosotros","nosotras",
        "vosotros","vosotras",
        "ellos","ellas",
        "usted","ustedes",
        "me","te","se","nos","os","les",
        "mi","mis","ti","sí","conmigo","contigo","consigo",
        // Demostrativos
        "este","esta","estos","estas",
        "ese","esa","esos","esas",
        "aquel","aquella","aquellos","aquellas",
        "esto","eso","aquello",
        // Posesivos
        "mío","mía","míos","mías",
        "tuyo","tuya","tuyos","tuyas",
        "suyo","suya","suyos","suyas",
        "nuestro","nuestra","nuestros","nuestras",
        "vuestro","vuestra","vuestros","vuestras",
        // Relativos
        "que","quien","quienes","cual","cuales","cuyo","cuya","cuyos","cuyas",
        // Indefinidos
        "algo","alguien","nadie","todo","toda","todos","todas",
        "mucho","mucha","muchos","muchas",
        "poco","poca","pocos","pocas",
        "bastante","bastantes",
        "varios","varias",
        "demasiado","demasiada","demasiados","demasiadas",
        "otro","otra","otros","otras",
        "tal","tales","cada","ambos","ambas"
    ],

    //========================
    // PREPOSICIONES (ampliadas)
    //========================
    preposiciones:[
        "a","ante","bajo","cabe","con","contra","de","desde",
        "durante","en","entre","hacia","hasta","mediante","para",
        "por","según","sin","so","sobre","tras","versus","vía","pro"
    ],

    //========================
    // CONJUNCIONES (ampliadas)
    //========================
    conjunciones:[
        "y","e","ni","o","u","pero","mas","sino","aunque",
        "porque","pues","ya","que","si","como","mientras",
        "cuando","donde","luego","conque","así","aun","tan",
        "tanto","según","siquiera"
    ],

    //========================
    // ADVERBIOS (ampliados)
    //========================
    adverbios:[
        // Cantidad
        "muy","más","menos","poco","mucho","bastante","demasiado",
        "casi","apenas","aproximadamente","exactamente","justo",
        // Tiempo
        "ayer","hoy","mañana","antes","después","luego","pronto",
        "tarde","temprano","siempre","nunca","jamás","ya","todavía",
        "aún","recientemente","antiguamente","actualmente","próximamente",
        "anoche","enseguida","entonces","mientras","cuando",
        // Lugar
        "aquí","allí","ahí","allá","acá","lejos","cerca","encima",
        "debajo","dentro","fuera","arriba","abajo","alrededor","adelante",
        "atrás","delante","detrás","enfrente","donde","adonde",
        // Modo
        "bien","mal","regular","despacio","deprisa","rápidamente",
        "lentamente","cuidadosamente","fácilmente","difícilmente",
        "claramente","oscuramente","amablemente","tristemente","felizmente",
        "así","como","adrede","expresamente",
        // Afirmación / Negación / Duda
        "sí","no","tampoco","claro","ciertamente","seguro","quizás",
        "quizá","acaso","probablemente","posiblemente","tal vez",
        "efectivamente","realmente","verdaderamente"
    ],

    //========================
    // ADJETIVOS (ampliados)
    //========================
    adjetivos:[
        // Tamaño
        "grande","pequeño","pequeña","enorme","gigante","minúsculo",
        "alto","alta","bajo","baja","largo","larga","corto","corta",
        "ancho","angosto","grueso","delgado",
        // Colores
        "blanco","blanca","negro","negra","rojo","roja","azul","verde",
        "amarillo","amarilla","naranja","rosa","morado","morada","gris",
        "marrón","violeta","celeste","carmesí","ocre","turquesa",
        // Cualidades físicas y de personalidad
        "bonito","bonita","feo","fea","guapo","guapa","hermoso","hermosa",
        "joven","viejo","vieja","nuevo","nueva","antiguo","antigua","moderno",
        "inteligente","listo","lista","tonto","tonta","sabio","sabia",
        "amable","antipático","antipática","simpático","simpática",
        "alegre","triste","contento","contenta","enfadado","enfadada",
        "tranquilo","tranquila","nervioso","nerviosa","feliz","infeliz",
        "generoso","generosa","egoísta","honesto","honesta","mentiroso",
        "fuerte","débil","valiente","cobarde","orgulloso","orgullosa",
        "perezoso","perezosa","trabajador","trabajadora","estudioso",
        // Nacionalidades
        "español","española","francés","francesa","inglés","inglesa",
        "italiano","italiana","alemán","alemana","chino","china",
        "japonés","japonesa","mexicano","mexicana","argentino","argentina",
        "colombiano","colombiana","peruano","peruana","brasileño","brasileña",
        "portugués","portuguesa","ruso","rusa","indio","india",
        // Otros calificativos
        "bueno","buena","malo","mala","mejor","peor","grandioso",
        "terrible","maravilloso","maravillosa","horrible","estupendo",
        "fantástico","fantástica","pésimo","pésima","excelente",
        "sano","sana","enfermo","enferma","rico","rica","pobre",
        "famoso","famosa","desconocido","desconocida","seguro","segura",
        "peligroso","peligrosa","divertido","divertida","aburrido","aburrida"
    ],

    //========================
    // SUSTANTIVOS (ampliados)
    //========================
    sustantivos:[
        // Animales
        "perro","gato","caballo","vaca","cerdo","oveja","pájaro","pez",
        "tiburón","delfín","ballena","león","tigre","elefante","jirafa",
        "mono","serpiente","águila","paloma","ratón","conejo","lobo","zorro",
        "oso","ciervo","ardilla","tortuga","rana","saltamontes","mariposa",
        // Personas / familia
        "niño","niña","hombre","mujer","padre","madre","papá","mamá",
        "hermano","hermana","abuelo","abuela","tío","tía","primo","prima",
        "hijo","hija","sobrino","sobrina","yerno","nuera","cuñado","cuñada",
        "amigo","amiga","vecino","vecina","compañero","compañera",
        // Profesiones
        "maestro","profesor","doctor","médico","enfermero","enfermera",
        "abogado","abogada","ingeniero","ingeniera","arquitecto","piloto",
        "cocinero","cocinera","camarero","camarera","periodista",
        "policía","bombero","juez","fiscal","director","directora",
        "escritor","escritora","artista","músico","pintor","cantante",
        // Educación / ciencia
        "estudiante","alumno","alumna","escuela","colegio","instituto",
        "universidad","biblioteca","laboratorio","museo","academia",
        "ciencia","arte","historia","matemáticas","física","química",
        "biología","geografía","filosofía","literatura","música",
        // Objetos
        "mesa","silla","libro","cuaderno","lápiz","bolígrafo","goma",
        "regla","mochila","ordenador","computadora","celular","teléfono",
        "televisión","radio","reloj","llave","puerta","ventana","cama",
        "armario","cocina","nevera","microondas","lavadora","aspiradora",
        // Transporte
        "coche","auto","camión","autobús","tren","avión","barco","bicicleta",
        "moto","patinete","helicóptero",
        // Naturaleza
        "casa","árbol","flor","jardín","parque","río","montaña","mar",
        "océano","lago","sol","luna","estrella","cielo","tierra","viento",
        "lluvia","nieve","tormenta","trueno","relámpago","arcoíris",
        // Comida
        "carne","pescado","fruta","verdura","pan","leche","huevo","arroz",
        "pasta","manzana","pera","naranja","plátano","uva","fresa","sandía",
        "tomate","lechuga","cebolla","ajo","aceite","sal","azúcar","café",
        "té","chocolate","helado","pastel","galleta",
        // Sentimientos / abstractos
        "amor","odio","alegría","tristeza","miedo","ira","sorpresa","asco",
        "vergüenza","orgullo","envidia","esperanza","fe","paz","guerra",
        "vida","muerte","salud","enfermedad","dinero","trabajo","ocio",
        "familia","amistad","libertad","justicia","verdad","mentira",
        // Deporte / juego
        "pelota","balón","partido","equipo","jugador","deporte","fútbol",
        "baloncesto","tenis","natación","atletismo","ajedrez",
        // Otros
        "ciudad","pueblo","calle","plaza","edificio","iglesia","hospital",
        "banco","supermercado","tienda","restaurante","hotel","playa",
        "campo","bosque","isla","península","continente","país","nación"
    ],

    //========================
    // VERBOS (ampliados con infinitivos, presentes, pretéritos, futuros, condicionales, participios y gerundios)
    //========================
    verbos:[
        // Verbos auxiliares y comunes
        "ser","soy","eres","es","somos","sois","son",
        "estar","estoy","estás","está","estamos","estáis","están",
        "haber","he","has","ha","hemos","habéis","han","había","habido",
        // Infinitivos regulares e irregulares
        "amar","temer","partir","hablar","comer","vivir",
        "correr","saltar","nadar","bailar","cantar","reír","llorar",
        "ladra","ladran","corre","corren","duerme","duermen",
        "come","comen","juega","juegan","mira","miran",
        "habla","hablan","estudia","estudian","trabaja","trabajan",
        "lee","leen","escribe","escriben","baila","bailan",
        "vive","viven","ama","aman","camina","caminan",
        "anda","andan","sueña","sueñan",
        "jugar","pensar","sentir","dormir","despertar","soñar","recordar",
        "olvidar","conocer","saber","poder","querer","hacer","decir",
        "venir","salir","poner","traer","llevar","dejar","tomar",
        "beber","comer","cocinar","limpiar","lavar","planchar","coser",
        "tejer","pintar","dibujar","esculpir","tocar","escuchar","mirar",
        "ver","oír","oler","gustar","encantar","odiar","preferir",
        "desear","esperar","intentar","lograr","conseguir","fallar",
        "ganar","perder","empatar","comenzar","empezar","terminar",
        "acabar","finalizar","continuar","seguir","caminar","andar",
        "correr","volar","navegar","conducir","manejar","viajar",
        "visitar","explorar","investigar","estudiar","aprender","enseñar",
        "explicar","comprender","entender","creer","opinar","discutir",
        "argumentar","probar","demostrar","evaluar","calificar","juzgar",
        "castigar","premiar","felicitar","agraviar","perdonar","disculpar",
        "agradecer","alabar","criticar","analizar","sintetizar","resumir",
        "leer","escribir","firmar","borrar","editar","publicar","imprimir",
        "fotografiar","filmar","grabar","sonreír","guiñar","asentir",
        "negar","afirmar","dudar","preguntar","responder","contestar",
        "gritar","susurrar","murmurar","callar","silencio","respirar",
        "inspirar","espirar","toser","estornudar","bostezar","parpadear",
        "abrir","cerrar","encender","apagar","iluminar","oscurecer",
        "amanecer","anochecer","crecer","envejecer","renacer","morir",
        "matar","salvar","rescatar","proteger","defender","atacar",
        "combatir","luchar","pelear","boxear","esgrimir","montar",
        "trepar","escalar","bucear","pescar","cazar","recolectar",
        // Presentes regulares (ejemplos)
        "hablo","hablas","habla","hablamos","habláis","hablan",
        "como","comes","come","comemos","coméis","comen",
        "vivo","vives","vive","vivimos","vivís","viven",
        "corro","corres","corre","corremos","corréis","corren",
        "salto","saltas","salta","saltamos","saltáis","saltan",
        "bailo","bailas","baila","bailamos","bailáis","bailan",
        "canto","cantas","canta","cantamos","cantáis","cantan",
        // Pretéritos perfectos simples
        "hablé","hablaste","habló","hablamos","hablasteis","hablaron",
        "comí","comiste","comió","comimos","comisteis","comieron",
        "viví","viviste","vivió","vivimos","vivisteis","vivieron",
        "corrí","corriste","corrió","corrimos","corristeis","corrieron",
        "salí","saliste","salió","salimos","salisteis","salieron",
        "canté","cantaste","cantó","cantamos","cantasteis","cantaron",
        // Futuros
        "hablaré","hablarás","hablará","hablaremos","hablaréis","hablarán",
        "comeré","comerás","comerá","comeremos","comeréis","comerán",
        "viviré","vivirás","vivirá","viviremos","viviréis","vivirán",
        // Condicionales
        "hablaría","hablarías","hablaría","hablaríamos","hablaríais","hablarían",
        "comería","comerías","comería","comeríamos","comeríais","comerían",
        "viviría","vivirías","viviría","viviríamos","viviríais","vivirían",
        // Participios
        "hablado","comido","vivido","corrido","saltado","bailado","cantado",
        "dormido","despertado","soñado","recordado","olvidado","conocido",
        "sabido","podido","querido","hecho","dicho","venido","salido",
        "puesto","traído","llevado","dejado","tomado","bebido","cocinado",
        "limpiado","lavado","planchado","cosido","tejido","pintado",
        "dibujado","esculpido","tocado","escuchado","mirado","visto","oído",
        // Gerundios
        "hablando","comiendo","viviendo","corriendo","saltando","bailando",
        "cantando","riendo","llorando","jugando","pensando","sintiendo",
        "durmiendo","despertando","soñando","recordando","olvidando",
        "conociendo","sabiendo","pudiendo","queriendo","haciendo","diciendo",
        "viniendo","saliendo","poniendo","trayendo","llevando","dejando",
        "tomando","bebiendo","cocinando","limpiando","lavando","planchando",
        "cosiendo","tejiendo","pintando","dibujando","esculpiendo","tocando",
        "escuchando","mirando","viendo","oyendo","oliendo","gustando"
    ]

};


/*
==========================================
Función para conocer el tipo de palabra
==========================================
*/

function getWordType(word){

    word = word.toLowerCase();

    if(Dictionary.articulos.includes(word))
        return "articulo";

    if(Dictionary.pronombres.includes(word))
        return "pronombre";

    if(Dictionary.preposiciones.includes(word))
        return "preposicion";

    if(Dictionary.conjunciones.includes(word))
        return "conjuncion";

    if(Dictionary.adverbios.includes(word))
        return "adverbio";

    if(Dictionary.adjetivos.includes(word))
        return "adjetivo";

    if(Dictionary.sustantivos.includes(word))
        return "sustantivo";

    if(Dictionary.verbos.includes(word))
        return "verbo";

    return "desconocido";

}