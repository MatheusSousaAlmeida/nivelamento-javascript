let base = 5;
let altura = 6;

function calcularArea(base,altura) {
    return (base * altura) / 2;
}

console.log("A área do triangulo é: " + calcularArea(base,altura))

const calcularAreaArrow = (base,altura) => (base * altura) / 2;

console.log("A área do triangulo é: " + calcularAreaArrow(base,altura))


function cumprimentar(periodo,nome) {
    return "Boa " + periodo + ", " + nome + ".";
}

console.log(cumprimentar("noite","Matheus"))

const cumprimentarArrow = (periodo,nome) => "Boa " + periodo + ", " + nome + ".";

console.log(cumprimentarArrow("tarde","João"))