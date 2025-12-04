// 1. verificador positivo / negativo / zero
function ex1() {
    let numero = Number(prompt("Digite um número:"));

    if (numero > 0) {
        console.log("O número é positivo.");
    } else if (numero < 0) {
        console.log("O número é negativo.");
    } else {
        console.log("O número é zero.");
    }
}

// 2. maioridade
function ex2() {
    let idade = Number(prompt("Digite sua idade:"));

    if (idade >= 18) {
        console.log("Você é maior de idade.");
    } else {
        console.log("Você é menor de idade.");
    }
}

// 3. par ou ímpar
function ex3() {
    let num = Number(prompt("Digite um número:"));

    if (num % 2 === 0) {
        console.log("O número é par.");
    } else {
        console.log("O número é ímpar.");
    }
}

// 4. comparar dois números
function ex4() {
    let n1 = Number(prompt("Digite o primeiro número:"));
    let n2 = Number(prompt("Digite o segundo número:"));

    if (n1 > n2) {
        console.log("O primeiro número é maior.");
    } else if (n2 > n1) {
        console.log("O segundo número é maior.");
    } else {
        console.log("Ambos são iguais.");
    }
}

// 5. classificação de nota
function ex5() {
    let nota = Number(prompt("Digite uma nota de 0 a 10:"));

    if (nota >= 0 && nota <= 4) {
        console.log("Nota baixa");
    } else if (nota >= 5 && nota <= 7) {
        console.log("Nota média");
    } else if (nota >= 8 && nota <= 10) {
        console.log("Nota alta");
    } else {
        console.log("Nota inválida.");
    }
}

// 6. imc
function ex6() {
    let peso = Number(prompt("Digite seu peso:"));
    let altura = Number(prompt("Digite sua altura (em metros):"));

    let imc = peso / (altura * altura);

    if (imc < 18.5) {
        console.log("Abaixo do peso. IMC:", imc.toFixed(2));
    } else if (imc < 25) {
        console.log("Peso normal. IMC:", imc.toFixed(2));
    } else {
        console.log("Acima do peso. IMC:", imc.toFixed(2));
    }
}

// 7. calculadora 
function ex7() {
    let n1 = Number(prompt("Digite o primeiro número:"));
    let n2 = Number(prompt("Digite o segundo número:"));
    let op = prompt("Digite a operação (+, -, *, /):");

    switch (op) {
        case "+":
            console.log("Resultado:", n1 + n2);
            break;
        case "-":
            console.log("Resultado:", n1 - n2);
            break;
        case "*":
            console.log("Resultado:", n1 * n2);
            break;
        case "/":
            console.log("Resultado:", n1 / n2);
            break;
        default:
            console.log("Operação inválida!");
    }
}

// 8. dia da semana
function ex8() {
    let dia = Number(prompt("Digite um número entre 1 e 7:"));

    switch (dia) {
        case 1: console.log("Domingo"); break;
        case 2: console.log("Segunda-feira"); break;
        case 3: console.log("Terça-feira"); break;
        case 4: console.log("Quarta-feira"); break;
        case 5: console.log("Quinta-feira"); break;
        case 6: console.log("Sexta-feira"); break;
        case 7: console.log("Sábado"); break;
        default: console.log("Número inválido!");
    }
}

// 9. verificar multiplos
function ex9() {
    let a = Number(prompt("Digite o primeiro número:"));
    let b = Number(prompt("Digite o segundo número:"));

    if (a % b === 0) {
        console.log(a + " é múltiplo de " + b);
    } else {
        console.log(a + " NÃO é múltiplo de " + b);
    }
}

// 10. login simples
function ex10() {
    let user = prompt("Usuário:");
    let senha = prompt("Senha:");

    if (user === "admin" && senha === "1234") {
        console.log("Login bem-sucedido!");
    } else {
        console.log("Usuário ou senha incorretos.");
    }
}
