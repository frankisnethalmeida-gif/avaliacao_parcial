// 1ª Questão - Mostrar o nome digitado
let nome = prompt("Digite seu nome:");
document.getElementById("saida1").innerText = "Olá, " + nome + "! Estou fazendo a prova parcial.";

// 2ª Questão - Cidade e idade
let cidade = prompt("Digite o nome da sua cidade:");
let idade2 = prompt("Digite sua idade:");
document.getElementById("saida2").innerText = "Você mora em " + cidade + " e tem " + idade2 + " anos.";

// 3ª Questão - Soma de dois números
function somar() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let resultado = n1 + n2;
    document.getElementById("saida3").innerText = "A soma de " + n1 + " + " + n2 + " é " + resultado + ".";
}

// 4ª Questão - Maior ou menor de idade
function verificarIdade() {
    let idade = Number(document.getElementById("idade").value);
    if (idade >= 18) {
        document.getElementById("saida4").innerText = "Você é maior de idade.";
    } else {
        document.getElementById("saida4").innerText = "Você é menor de idade.";
    }
}

// 5ª Questão - Lista de cargos
let cargos = ["Professor", "Coordenador", "Diretor", "Supervisor", "Orientador"];
let lista = document.createElement("ul");

cargos.forEach(function(cargo) {
    let item = document.createElement("li");
    item.textContent = cargo;
    lista.appendChild(item);
});

document.getElementById("saida10").appendChild(lista);
