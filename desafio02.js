// Função que calcula o saldo e determina o nível do jogador
function calcularNivelRankeada(vitorias, derrotas) {
    // Uso de Operadores e Variáveis
    let saldoVitorias = vitorias - derrotas;
    let nivel = "";

    // Estruturas de decisões
    // Nota: O desafio especifica "Se vitórias for...", então a condição usa a variável vitorias.
    // Ajustei o primeiro if para <= 10 para cobrir o número 10, que ficaria num "limbo" nas regras originais.
    if (vitorias <= 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else if (vitorias >= 101) {
        nivel = "Imortal";
    }

    return `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`;
}

// Variáveis e array para simular um banco de dados de jogadores
const historicoJogadores = [
    { nome: "Guerreiro", vitorias: 9, derrotas: 2 },    // Cai no Ferro
    { nome: "Mago", vitorias: 15, derrotas: 8 },        // Cai no Bronze
    { nome: "Arqueiro", vitorias: 60, derrotas: 20 },   // Cai no Ouro
    { nome: "Paladino", vitorias: 110, derrotas: 5 }    // Cai no Imortal
];

// Laço de repetição (for) exigido no desafio
console.log("--- RESULTADO DAS RANKEADAS ---");
for (let i = 0; i < historicoJogadores.length; i++) {
    let vitorias = historicoJogadores[i].vitorias;
    let derrotas = historicoJogadores[i].derrotas;
    
    // Chamada da função
    let mensagem = calcularNivelRankeada(vitorias, derrotas);
    console.log(`${historicoJogadores[i].nome}: ${mensagem}`);
}