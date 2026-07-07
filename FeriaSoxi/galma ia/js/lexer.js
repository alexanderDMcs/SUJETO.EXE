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

                type:getWordType(word),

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