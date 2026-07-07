/*
==========================================
GAMAL IA
GRAMMAR RULES
Versión 1.0
==========================================
*/

const Grammar = {

    //===========================
    // TIPOS DE PALABRAS
    //===========================

    noun:["sustantivo"],

    verb:["verbo"],

    adjective:["adjetivo"],

    article:["articulo"],

    pronoun:["pronombre"],

    adverb:["adverbio"],

    preposition:["preposicion"],

    conjunction:["conjuncion"],

    //===========================
    // VERBOS COPULATIVOS
    //===========================

    copulativeVerbs:[

        "ser",
        "soy",
        "eres",
        "es",
        "somos",
        "son",

        "estar",
        "estoy",
        "estás",
        "está",
        "están",

        "parecer",
        "parece"

    ],

    //===========================
    // PREPOSICIONES DE LUGAR
    //===========================

    placePrepositions:[

        "en",
        "sobre",
        "entre",
        "bajo",
        "detrás",
        "delante",
        "junto"

    ],

    //===========================
    // PREPOSICIONES DE TIEMPO
    //===========================

    timePrepositions:[

        "durante",
        "desde",
        "hasta"

    ],

    //===========================
    // PREPOSICIONES DE MODO
    //===========================

    modePrepositions:[

        "con",
        "sin",
        "mediante"

    ]

};


/*
==========================================
FUNCIONES
==========================================
*/

function isVerb(token){

    return token.type==="verbo";

}

function isNoun(token){

    return token.type==="sustantivo";

}

function isArticle(token){

    return token.type==="articulo";

}

function isAdjective(token){

    return token.type==="adjetivo";

}

function isPronoun(token){

    return token.type==="pronombre";

}

function isPreposition(token){

    return token.type==="preposicion";

}

function isAdverb(token){

    return token.type==="adverbio";

}

function isConjunction(token){

    return token.type==="conjuncion";

}


/*
==========================================
VERBOS COPULATIVOS
==========================================
*/

function isCopulativeVerb(word){

    return Grammar.copulativeVerbs.includes(

        word.toLowerCase()

    );

}


/*
==========================================
COMPLEMENTO CIRCUNSTANCIAL
==========================================
*/

function getCircumstantialType(preposition){

    preposition = preposition.toLowerCase();

    if(

        Grammar.placePrepositions.includes(preposition)

    ){

        return "Lugar";

    }

    if(

        Grammar.timePrepositions.includes(preposition)

    ){

        return "Tiempo";

    }

    if(

        Grammar.modePrepositions.includes(preposition)

    ){

        return "Modo";

    }

    return "General";

}


/*
==========================================
MODIFICADOR DIRECTO

Artículo + Adjetivo
==========================================
*/

function isDirectModifier(token){

    return(

        token.type==="articulo"

        ||

        token.type==="adjetivo"

    );

}


/*
==========================================
PREDICADO NOMINAL
==========================================
*/

function isNominalPredicate(word){

    return isCopulativeVerb(word);

}


/*
==========================================
TIPO DE SUJETO
==========================================
*/

function detectSubjectType(subject){

    if(subject.trim()===""){

        return "Sujeto omitido";

    }

    if(subject.split(" ").length===1){

        return "Sujeto simple";

    }

    return "Sujeto compuesto";

}


/*
==========================================
TIPO DE PREDICADO
==========================================
*/

function detectPredicateType(verb){

    if(

        isCopulativeVerb(verb)

    ){

        return "Predicado nominal";

    }

    return "Predicado verbal";

}


/*
==========================================
VALIDACIÓN
==========================================
*/

function sentenceHasVerb(tokens){

    return tokens.some(

        token=>token.type==="verbo"

    );

}

function sentenceHasSubject(tokens){

    return tokens.some(

        token=>

        token.type==="sustantivo"

        ||

        token.type==="pronombre"

    );

}

function sentenceIsValid(tokens){

    return sentenceHasVerb(tokens);

}