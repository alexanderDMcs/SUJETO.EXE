/*
==========================================
GAMAL IA
LEXER
Analizador Léxico
==========================================
*/

class Lexer{

    constructor(sentence){

        this.originalSentence = sentence;

        this.cleanedSentence = "";

        this.tokens = [];

    }

    /*
    ==========================================
    Limpia signos innecesarios
    ==========================================
    */

    cleanSentence(){

        this.cleanedSentence = this.originalSentence

            .replace(/[¿?¡!.,;:()"']/g,"")

            .replace(/\s+/g," ")

            .trim();

    }

    /*
    ==========================================
    Divide la oración
    ==========================================
    */

    splitWords(){

        if(this.cleanedSentence==="")
            return [];

        return this.cleanedSentence.split(" ");

    }

    /*
    ==========================================
    Convierte cada palabra en un Token
    ==========================================
    */

    createTokens(words){

        this.tokens = [];

        words.forEach((word,index)=>{

            const token={

                id:index,

                value:word,

                lower:word.toLowerCase(),

                type:getWordType(word,index,words),

                length:word.length

            };

            this.tokens.push(token);

        });

    }

    /*
    ==========================================
    Ejecuta todo el proceso
    ==========================================
    */

    tokenize(){

        this.cleanSentence();

        const words=this.splitWords();

        this.createTokens(words);

        return this.tokens;

    }

}


/*
==========================================
Funciones auxiliares
==========================================
*/


function printTokens(tokens){

    console.table(tokens);

}


function getFirstVerb(tokens){

    for(const token of tokens){

        if(token.type==="verbo"){

            return token;

        }

    }

    return null;

}

function getBaseWordType(word){

    const normalized=word.toLowerCase();

    if(Dictionary.articulos.includes(normalized))
        return "articulo";

    if(Dictionary.pronombres.includes(normalized))
        return "pronombre";

    if(Dictionary.preposiciones.includes(normalized))
        return "preposicion";

    if(Dictionary.conjunciones.includes(normalized))
        return "conjuncion";

    if(Dictionary.adverbios.includes(normalized))
        return "adverbio";

    if(Dictionary.adjetivos.includes(normalized))
        return "adjetivo";

    if(Dictionary.sustantivos.includes(normalized))
        return "sustantivo";

    if(Dictionary.verbos.includes(normalized))
        return "verbo";

    return "desconocido";

}

function inferWordType(word,index,words){

    const normalized=word.toLowerCase();

    const baseType=getBaseWordType(word);

    if(baseType !== "desconocido")
        return baseType;

    const previousWord = index>0 ? words[index-1].toLowerCase() : "";
    const nextWord = index<words.length-1 ? words[index+1].toLowerCase() : "";

    const previousType = previousWord ? getBaseWordType(previousWord) : "desconocido";
    const nextType = nextWord ? getBaseWordType(nextWord) : "desconocido";

    const commonVerbForms = [
        "ladra","ladran","corre","corren","duerme","duermen",
        "come","comen","juega","juegan","mira","miran",
        "habla","hablan","estudia","estudian","trabaja","trabajan",
        "lee","leen","escribe","escriben","baila","bailan",
        "vive","viven","ama","aman","camina","caminan",
        "anda","andan","sueña","sueñan"
    ];

    if(commonVerbForms.includes(normalized))
        return "verbo";

    const looksLikeVerb = /(?:ar|er|ir|a|e|o)$/.test(normalized);
    const isAtSentenceEnd = index === words.length-1;
    const previousLooksLikeSubject = ["articulo","sustantivo","pronombre","adjetivo"].includes(previousType);
    const nextLooksLikeObject = ["articulo","sustantivo","pronombre","adjetivo"].includes(nextType);

    if((isAtSentenceEnd && previousLooksLikeSubject) || (previousLooksLikeSubject && nextLooksLikeObject && looksLikeVerb))
        return "verbo";

    if(index===0 && nextType === "sustantivo")
        return "verbo";

    return "desconocido";

}

function getWordType(word,index,words){

    return inferWordType(word,index,words);

}


function getFirstNoun(tokens){

    for(const token of tokens){

        if(token.type==="sustantivo"){

            return token;

        }

    }

    return null;

}


function getAllWords(tokens){

    return tokens.map(token=>token.value);

}


function countWords(tokens){

    return tokens.length;

}


function hasVerb(tokens){

    return tokens.some(token=>token.type==="verbo");

}


function hasSubject(tokens){

    return tokens.some(token=>

        token.type==="sustantivo" ||

        token.type==="pronombre"

    );

}


function getUnknownWords(tokens){

    return tokens.filter(token=>

        token.type==="desconocido"

    );

}