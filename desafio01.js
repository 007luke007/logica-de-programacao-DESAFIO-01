// 1. Definição das variáveis (Nome e XP)
let nomeHeroi = "Super Dev";
let xp = 7500; // Altere este valor para testar outros níveis
let nivel = "";

// 2. Estrutura de decisão (baseada nas regras da imagem)
if (xp < 1000) {
    nivel = "Ferro";
} else if (xp >= 1001 && xp <= 2000) {
    nivel = "Bronze";
} else if (xp >= 2001 && xp <= 5000) {
    nivel = "Prata";
} else if (xp >= 6001 && xp <= 7000) {
    nivel = "Ouro";
} else if (xp >= 7001 && xp <= 8000) {
    nivel = "Platina";
} else if (xp >= 8001 && xp <= 9000) {
    nivel = "Ascendente";
} else if (xp >= 9001 && xp <= 10000) {
    nivel = "Imortal";
} else if (xp >= 10001) {
    nivel = "Radiante";
} else {
    // Essa opção captura casos não especificados (ex: XP negativo ou o intervalo 5001-6000)
    nivel = "Desconhecido"; 
}

// 3. Saída (Output)
console.log(`O Herói de nome **${nomeHeroi}** está no nível de **${nivel}**`);