let telinha = document.getElementById("tela");

let numero1 = "";
let numero2 = "";
let operador = "";

function indentificandoNumero(botao){

    let valor = botao.innerText;

    if(!operador){
        numero1 += valor;
        telinha.value = numero1;
    }else{
        numero2 += valor;
        telinha.value = numero2;
    }

}

function identificarOperadores(btn){
    operador = btn.innerText;
}

function conta(a, operador, b){

    a = Number(a);
    b = Number(b);

    if(operador =="+"){
        return a + b;
    }

    if(operador == "-"){
        return a - b;
    }

    if(operador == "*"){
        return a * b;
    }

    if(operador == "/"){
        return a / b;
    }

}

function resposta(){
    let resultado = conta(numero1, operador, numero2);
    telinha.value = resultado;

    numero1 = resultado;
    numero2 = "";
    operador = "";
}

function zerar(){
    numero1 = "";
    numero2 = "";
    operador = "";
    telinha.value = "";
}