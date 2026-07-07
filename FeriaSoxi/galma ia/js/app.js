/*
==========================================
GAMAL IA
APP
Versión 1.0
==========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    const textarea = document.getElementById("sentence");
    const button = document.getElementById("analyzeBtn");

    const results = document.getElementById("results");
    const tree = document.getElementById("tree");

    //--------------------------------------
// Pantalla de carga
//--------------------------------------

const splash=document.getElementById("splash");

setTimeout(()=>{

    splash.classList.add("hide");

},2500);

    //----------------------------------------
    // Evento del botón
    //----------------------------------------

    button.addEventListener("click", analyzeSentence);

    //----------------------------------------
    // Enter para analizar
    //----------------------------------------

    textarea.addEventListener("keydown", function(e){

        if(e.ctrlKey && e.key==="Enter"){

            analyzeSentence();

        }

    });

    //----------------------------------------
    // Función principal
    //----------------------------------------

    function analyzeSentence(){

        const sentence = textarea.value.trim();

        if(sentence===""){

            alert("Escribe una oración.");

            return;

        }

        try{

            const analysis = GAMAL.analyze(sentence);

            showResults(analysis);

        }

        catch(error){

            console.error(error);

            results.innerHTML=`

                <div class="resultCard">

                    <h3>Error</h3>

                    <p>${error.message}</p>

                </div>

            `;

        }

    }

    //----------------------------------------
    // Mostrar resultados
    //----------------------------------------

    function showResults(data){

        results.innerHTML = formatAnalysis(data);

        tree.textContent = data.tree;

        renderTokens(data.tokens);

        createStatistics(data.statistics);

    }

    //----------------------------------------
    // Estadísticas
    //----------------------------------------

    function createStatistics(stats){

        const html = `

        <div class="resultCard">

            <h3>Estadísticas</h3>

            <p><strong>Total de palabras:</strong> ${stats.palabras}</p>

            <p><strong>Sustantivos:</strong> ${stats.sustantivos}</p>

            <p><strong>Verbos:</strong> ${stats.verbos}</p>

            <p><strong>Adjetivos:</strong> ${stats.adjetivos}</p>

            <p><strong>Artículos:</strong> ${stats.articulos}</p>

            <p><strong>Pronombres:</strong> ${stats.pronombres}</p>

            <p><strong>Adverbios:</strong> ${stats.adverbios}</p>

            <p><strong>Preposiciones:</strong> ${stats.preposiciones}</p>

            <p><strong>Conjunciones:</strong> ${stats.conjunciones}</p>

            <p><strong>Desconocidas:</strong> ${stats.desconocidas}</p>

        </div>

        `;

        results.innerHTML += html;

    }

    //----------------------------------------
    // Ejemplos
    //----------------------------------------

    const examples=[

        "El perro negro come carne en el jardín.",

        "La niña inteligente estudia matemáticas.",

        "Mi hermano juega fútbol todos los días.",

        "Los estudiantes leen un libro.",

        "El profesor explica la lección."

    ];

    //----------------------------------------
    // Placeholder dinámico
    //----------------------------------------

    let index=0;

    setInterval(()=>{

        textarea.placeholder=examples[index];

        index++;

        if(index>=examples.length){

            index=0;

        }

    },4000);

});