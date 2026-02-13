let veiculo =  {
    marca: "BMW",
    modelo: "X3",
    ano: 2025,
    disponivel: true
}

console.log(veiculo.marca)
console.log(veiculo.modelo)
console.log(veiculo["ano"])
console.log(veiculo["disponivel"])

veiculo.cor = "Branco";
console.log(veiculo.cor)