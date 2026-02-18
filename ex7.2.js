let app = "MinhaApp"

function funcao() {
    versao = "1.0";
    console.log(app);
    console.log(versao);
}

console.log(app);
// console.log(versao); Gera erro pois uma variável declarada dentro de uma funcao, só pode ser utilizada dentro dela.

function executarTarefa(nomeTarefa, callback) {
    console.log("Iniciando: " + nomeTarefa)
    callback();
}

executarTarefa("Estudar Javascript", () => {
    console.log("Tarefa concluida.");
});

async function buscarPerfil() {
    return "Perfil carregado: Usuário Padrão";
}

buscarPerfil().then((resultado) => {
    console.log(resultado);
});