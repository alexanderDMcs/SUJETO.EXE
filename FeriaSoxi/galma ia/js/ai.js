/*
==========================================
GAMAL IA
Artificial Intelligence Engine
Versión 1.0
==========================================
*/

class GAMALIA{

    constructor(){

        this.version="1.0";

    }

    //----------------------------------------
    // Analizar una oración
    //----------------------------------------

    analyze(sentence){

        const lexer = new Lexer(sentence);

        const tokens = lexer.tokenize();

        const parser = new Parser(tokens);

        const analysis = parser.analizar();

        analysis.tokens=tokens;

        analysis.explanation=explicar(analysis);

        analysis.tree=generarArbol(analysis);

        analysis.score=this.calculateScore(analysis);

        analysis.level=this.calculateDifficulty(tokens);

        analysis.statistics=this.generateStatistics(tokens);

        return analysis;

    }

    //----------------------------------------
    // Calidad del análisis
    //----------------------------------------

    calculateScore(result){

        let score=100;

        if(result.errores.length>0){

            score-=30;

        }

        if(result.verboPrincipal===""){

            score-=25;

        }

        if(result.sujeto===""){

            score-=15;

        }

        return Math.max(score,0);

    }

    //----------------------------------------
    // Dificultad
    //----------------------------------------

    calculateDifficulty(tokens){

        if(tokens.length<=5){

            return "Fácil";

        }

        if(tokens.length<=10){

            return "Media";

        }

        return "Difícil";

    }

    //----------------------------------------
    // Estadísticas
    //----------------------------------------

    generateStatistics(tokens){

        const stats={

            palabras:tokens.length,

            sustantivos:0,

            verbos:0,

            adjetivos:0,

            adverbios:0,

            pronombres:0,

            articulos:0,

            preposiciones:0,

            conjunciones:0,

            desconocidas:0

        };

        tokens.forEach(token=>{

            switch(token.type){

                case "sustantivo":
                    stats.sustantivos++;
                    break;

                case "verbo":
                    stats.verbos++;
                    break;

                case "adjetivo":
                    stats.adjetivos++;
                    break;

                case "adverbio":
                    stats.adverbios++;
                    break;

                case "pronombre":
                    stats.pronombres++;
                    break;

                case "articulo":
                    stats.articulos++;
                    break;

                case "preposicion":
                    stats.preposiciones++;
                    break;

                case "conjuncion":
                    stats.conjunciones++;
                    break;

                default:
                    stats.desconocidas++;

            }

        });

        return stats;

    }

}

/*
==========================================
Instancia global
==========================================
*/

const GAMAL = new GAMALIA();

/*
==========================================
Mostrar resultado
==========================================
*/

function formatAnalysis(result){

    return `

<div class="resultCard">

<h3>Sujeto</h3>

<p>${result.sujeto || "No encontrado"}</p>

</div>

<div class="resultCard">

<h3>Núcleo del sujeto</h3>

<p>${result.nucleoSujeto || "No encontrado"}</p>

</div>

<div class="resultCard">

<h3>Predicado</h3>

<p>${result.predicado || "No encontrado"}</p>

</div>

<div class="resultCard">

<h3>Verbo principal</h3>

<p>${result.verboPrincipal || "No encontrado"}</p>

</div>

<div class="resultCard">

<h3>Núcleo del predicado</h3>

<p>${result.nucleoPredicado || "No encontrado"}</p>

</div>

<div class="resultCard">

<h3>Complemento directo</h3>

<p>${result.complementoDirecto || "No encontrado"}</p>

</div>

<div class="resultCard">

<h3>Complemento circunstancial</h3>

<p>${result.complementoCircunstancial || "No encontrado"}</p>

</div>

<div class="resultCard">

<h3>Tipo de oración</h3>

<p>${result.tipoOracion}</p>

</div>

<div class="resultCard">

<h3>Dificultad</h3>

<p>${result.level}</p>

</div>

<div class="resultCard">

<h3>Puntuación</h3>

<p>${result.score}/100</p>

</div>

<div class="resultCard">

<h3>Explicación automática</h3>

<p>${result.explanation}</p>

</div>

`;

}

/*
==========================================
Mostrar tokens
==========================================
*/

function renderTokens(tokens){

    const container=document.getElementById("tokens");

    container.innerHTML="";

    tokens.forEach(token=>{

        const div=document.createElement("div");

        div.className=`token ${token.type}`;

        div.innerHTML=`
        <strong>${token.value}</strong><br>
        ${token.type}
        `;

        container.appendChild(div);

    });

}