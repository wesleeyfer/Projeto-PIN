// terminal_app.js

const readline = require('readline');

// --- 💡 Funções de Lógica de Negócios (Cálculos) ---

/**
 * Calcula o IMC e sua classificação.
 */
function calcularIMC(peso, altura) {
    const imc = peso / (altura * altura);
    let classificacao = '';

    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
    } else if (imc >= 18.5 && imc <= 24.9) {
        classificacao = 'Peso normal';
    } else { // >= 25.0
        classificacao = 'Sobrepeso/Obesidade';
    }

    return {
        imc: parseFloat(imc.toFixed(2)),
        classificacao: classificacao
    };
}

/**
 * Calcula a Taxa Metabólica Basal (TMB).
 */
function calcularTMB(peso, altura, idade, genero) {
    let tmb;
    const altura_cm = altura * 100; 
    
    if (genero.toLowerCase() === 'm') {
        tmb = (10 * peso) + (6.25 * altura_cm) - (5 * idade) + 5;
    } else {
        tmb = (10 * peso) + (6.25 * altura_cm) - (5 * idade) - 161;
    }
    return parseFloat(tmb.toFixed(0)); 
}

/**
 * Retorna sugestões de alimentos saudáveis com base na classificação do IMC.
 */
function getAlimentosRecomendados(classificacao) {
    // Alimentos que focam em ganho de massa/nutrientes densos (com orientação profissional)
    const abaixoPeso = [
        "Ovos (proteína e gorduras saudáveis)",
        "Abacate (gorduras monoinsaturadas)",
        "Azeite de oliva extra virgem",
        "Batata-doce e Mandioca (carboidratos complexos)",
        "Carnes magras (frango, peixe, carne vermelha)"
    ];

    // Alimentos para manutenção e estilo de vida saudável
    const pesoNormal = [
        "Folhas verdes (rúcula, espinafre, couve)",
        "Frutas variadas (maçã, banana, morango)",
        "Leguminosas (feijão, lentilha, grão de bico)",
        "Grãos integrais (aveia, arroz integral)",
        "Castanhas e nozes (moderadamente)"
    ];

    // Alimentos com foco em saciedade, baixo teor calórico e alta fibra
    const sobrepesoObesidade = [
        "Vegetais crus e cozidos (brócolis, cenoura, abobrinha)",
        "Alimentos ricos em fibra (linhaça, chia)",
        "Proteínas magras (frango, peixe cozido ou grelhado)",
        "Muita água",
        "Evitar industrializados e açúcares"
    ];

    if (classificacao === 'Abaixo do peso') {
        return {
            titulo: "Sugestões para Ganho Saudável de Peso:",
            alimentos: abaixoPeso
        };
    } else if (classificacao === 'Peso normal') {
        return {
            titulo: "Sugestões para Manutenção e Estilo de Vida Saudável:",
            alimentos: pesoNormal
        };
    } else {
        return {
            titulo: "Sugestões para Controle de Peso e Saciedade:",
            alimentos: sobrepesoObesidade
        };
    }
}


// --- 💻 Lógica de Terminal (Input) ---

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const userData = {};

console.log("-----------------------------------------");
console.log("        CALCULADORA DE SAÚDE SIMPLES     ");
console.log("-----------------------------------------");

function askQuestion(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

async function runHealthCalculator() {
    try {
        // 1. Coleta de Dados
        userData.peso = parseFloat(await askQuestion("Peso (em kg, ex: 75.5): "));
        userData.altura = parseFloat(await askQuestion("Altura (em metros, ex: 1.70): "));
        userData.idade = parseInt(await askQuestion("Idade (em anos, ex: 30): "));
        userData.genero = (await askQuestion("Gênero (M ou F): ")).trim().toLowerCase();

        // 2. Cálculos
        const imcResult = calcularIMC(userData.peso, userData.altura);
        const tmbResult = calcularTMB(userData.peso, userData.altura, userData.idade, userData.genero);
        const recomendacoes = getAlimentosRecomendados(imcResult.classificacao);

        // 3. Exibição dos Resultados (Saúde)
        console.log("\n-----------------------------------------");
        console.log("✅ RESULTADOS DE SAÚDE:");
        console.log("-----------------------------------------");
        
        console.log(`** IMC (Índice de Massa Corporal) **`);
        console.log(`  -> Valor: ${imcResult.imc}`);
        console.log(`  -> Classificação: ${imcResult.classificacao}`);
        
        console.log(`\n** TMB (Taxa Metabólica Basal) **`);
        console.log(`  -> Calorias em Repouso: ${tmbResult} kcal/dia`);
        
        // 4. Exibição das Sugestões de Alimentos
        console.log("\n-----------------------------------------");
        console.log("🍲 SUGESTÕES DE ALIMENTOS COM BASE NO SEU IMC:");
        console.log("-----------------------------------------");
        console.log(recomendacoes.titulo);
        recomendacoes.alimentos.forEach(item => {
            console.log(`- ${item}`);
        });

        console.log("\n*** Lembre-se: Consulte sempre um profissional de saúde para um plano alimentar personalizado. ***");
        console.log("-----------------------------------------");

    } catch (error) {
        console.error("\n[ERRO] Falha ao processar dados. Verifique se inseriu números válidos.");
    } finally {
        rl.close();
    }
}

runHealthCalculator();