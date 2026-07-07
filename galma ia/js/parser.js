/*
==========================================
GAMAL IA
PARSER SINTÁCTICO
Versión 1.0
==========================================
*/

class Parser {

    constructor(tokens){

        this.tokens = tokens;

        this.result = {

            sujeto:"",
            predicado:"",

            nucleoSujeto:"",
            nucleoPredicado:"",

            verboPrincipal:"",

            complementoDirecto:"",
            complementoIndirecto:"",

            complementoCircunstancial:"",

            modificadores:[],

            tipoOracion:"",

            errores:[]
        };

    }

    analizar(){

        if(this.tokens.length===0){

            this.result.errores.push("La oración está vacía.");

            return this.result;

        }

        this.buscarVerbo();

        this.buscarSujeto();

        this.buscarPredicado();

        this.buscarComplementoDirecto();

        this.buscarComplementoCircunstancial();

        this.detectarTipoOracion();

        return this.result;

    }

    //---------------------------------
    // BUSCAR VERBO
    //---------------------------------

    buscarVerbo(){

        const verbo=this.tokens.find(t=>t.type==="verbo");

        if(verbo){

            this.result.verboPrincipal=verbo.value;

            this.result.nucleoPredicado=verbo.value;

            this.verboIndex=verbo.id;

        }else{

            const fallback=this.tokens.find((t,index)=>index>0 && (t.value.toLowerCase()==="ladra" || t.value.toLowerCase()==="corre" || t.value.toLowerCase()==="come"));

            if(fallback){

                this.result.verboPrincipal=fallback.value;

                this.result.nucleoPredicado=fallback.value;

                this.verboIndex=fallback.id;

            }else{

                this.result.errores.push("No se encontró un verbo.");

                this.verboIndex=-1;

            }

        }

    }

    //---------------------------------
    // BUSCAR SUJETO
    //---------------------------------

    buscarSujeto(){

        if(this.verboIndex===-1)
            return;

        const sujeto=this.tokens.slice(0,this.verboIndex);

        const sujetoValido=sujeto.filter(token=>token.type!=="desconocido");

        this.result.sujeto=sujetoValido.map(t=>t.value).join(" ").trim();

        if(this.result.sujeto===""){
            this.result.sujeto=this.tokens.slice(0,Math.max(1,this.verboIndex)).map(t=>t.value).join(" ").trim();
        }

        for(const palabra of sujetoValido){

            if(palabra.type==="sustantivo" || palabra.type==="pronombre"){

                this.result.nucleoSujeto=palabra.value;

                break;

            }

        }

        if(this.result.nucleoSujeto===""){
            const firstToken=this.tokens.find(t=>t.type==="articulo" || t.type==="sustantivo" || t.type==="pronombre");
            if(firstToken){
                this.result.nucleoSujeto=firstToken.value;
            }
        }

        sujetoValido.forEach(token=>{

            if(token.type==="articulo" || token.type==="adjetivo"){

                this.result.modificadores.push(token.value);

            }

        });

    }

    //---------------------------------
    // BUSCAR PREDICADO
    //---------------------------------

    buscarPredicado(){

        if(this.verboIndex===-1)
            return;

        const predicado=this.tokens.slice(this.verboIndex);

        const predicadoValido=predicado.filter(token=>token.type!=="desconocido");

        this.result.predicado=predicadoValido.map(t=>t.value).join(" ").trim();

    }

    //---------------------------------
    // COMPLEMENTO DIRECTO
    //---------------------------------

    buscarComplementoDirecto(){

        if(this.verboIndex===-1)
            return;

        for(let i=this.verboIndex+1;i<this.tokens.length;i++){

            if(this.tokens[i].type==="sustantivo"){

                this.result.complementoDirecto=this.tokens[i].value;

                return;

            }

        }

    }

    //---------------------------------
    // COMPLEMENTO CIRCUNSTANCIAL
    //---------------------------------

    buscarComplementoCircunstancial(){

        if(this.verboIndex===-1)
            return;

        for(let i=this.verboIndex+1;i<this.tokens.length;i++){

            if(this.tokens[i].type==="preposicion"){

                const complemento=this.tokens
                .slice(i)
                .map(t=>t.value)
                .join(" ");

                this.result.complementoCircunstancial=complemento;

                return;

            }

        }

    }

    //---------------------------------
    // TIPO DE ORACIÓN
    //---------------------------------

    detectarTipoOracion(){

        let verbos=0;

        this.tokens.forEach(token=>{

            if(token.type==="verbo")
                verbos++;

        });

        if(verbos===1){

            this.result.tipoOracion="Oración simple";

        }else if(verbos>1){

            this.result.tipoOracion="Oración compuesta";

        }else{

            this.result.tipoOracion="No identificada";

        }

    }

}

/*
==========================================
ÁRBOL SINTÁCTICO
==========================================
*/

function generarArbol(resultado){

return `
ORACIÓN

├── SUJETO

│      ${resultado.sujeto}

│      └── Núcleo:
│          ${resultado.nucleoSujeto}

└── PREDICADO

       ${resultado.predicado}

       └── Núcleo:
           ${resultado.nucleoPredicado}

`;

}

/*
==========================================
EXPLICACIÓN AUTOMÁTICA
==========================================
*/

function explicar(resultado){

    let texto="";

    texto+="El sujeto es ";

    texto+=resultado.sujeto || "No encontrado";

    texto+=". ";

    texto+="El núcleo del sujeto es ";

    texto+=resultado.nucleoSujeto || "No encontrado";

    texto+=". ";

    texto+="El verbo principal es ";

    texto+=resultado.verboPrincipal || "No encontrado";

    texto+=". ";

    texto+="El predicado es ";

    texto+=resultado.predicado || "No encontrado";

    texto+=". ";

    if(resultado.complementoDirecto!=""){

        texto+="El complemento directo es ";

        texto+=resultado.complementoDirecto;

        texto+=". ";

    }

    if(resultado.complementoCircunstancial!=""){

        texto+="Existe un complemento circunstancial: ";

        texto+=resultado.complementoCircunstancial;

        texto+=". ";

    }

    return texto;

}