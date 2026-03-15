// questão 1

let numeroSecreto = Math.floor(Math.random() *20)+1;
let palpite;
let tentativa = 0;

console.log("Digite um numero ente 1 e 20:");
while(palpite !== numeroSecreto){
     palpite = Number(prompt("Digite um numero de um 1 a 20"));
     tentativa++;

     if(palpite > numeroSecreto){
        alert("O número secreto é Menor ");
     } else if (palpite < numeroSecreto){
        alert("O número secreto é Maior");
     }else{
        alert("Parabéns, você acertou em " + tentativa + " tentativas");
     }
}

// Questao 2
let usuario = Number(prompt("Digite 1 para pedra, 2 para papel e 3 para tesoura"));
let numero = Math.floor(Math.random() * 3);

let computador;

if (numero === 0) {
    computador = 1; // pedra
} else if (numero === 1) {
    computador = 2; // papel
} else {
    computador = 3; // tesoura
}

console.log("Usuário escolheu: " + usuario);
console.log("Computador escolheu: " + computador);

if (usuario === computador) {
    console.log("Empate");
} 
else if (
    (usuario === 1 && computador === 3) ||
    (usuario === 3 && computador === 2) ||
    (usuario === 2 && computador === 1)
) {
    console.log("Parabéns, você venceu!");
} 
else {
    console.log("Você perdeu :(");
}

//Questao 3

let num = Number(prompt("Digite um numero:"));

for( let i =1; i <= 10; i++){
    console.log(num + "x" + i+ "=" + (num * i));
}

//Questao 4

let tamanho = Number(prompt("Digite um número:"));

let triangulo = "";

for (let i = 1; i <= tamanho; i++) {
    triangulo += "*";
    console.log(triangulo);
}

//Questao 5

let n = Number(prompt("Digite a quantidade de termos:"));

let numero1 = "";
let soma = 0;
let serie = "";

for (let i = 1; i <= n; i++) {
    numero1 += "1";                
    soma += Number(numero1);        

    serie += numero1;           
    if (i < n) {
        serie += " + ";
    }
}

console.log(serie);
console.log("A soma é: " + soma);