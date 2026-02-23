let temperatura = 22;

let idade = 37

let ano = 2023;
let proximoAno = ano +1;

let reais = 2;
let centavos = 100;

let total = reais * centavos;

/////////
function dobro(numero) {
  return numero * 2;
}

/////////

function dobro(numero) {
  return numero * 2;
}

dobro(5)
dobro(23)

////


function soma(x, y) {
  return x + y;
}

let total = soma(10,20)




//Bem-vindo ao seu primeiro projeto de programação!

//Neste projeto, você irá completar as quatro funções existentes na calculadora. Na coluna à direita da tela, você poderá conferir a calculadora em funcionamento. Lembre-se de que as operações só darão certo se você completar o código corretamente.

// Hora de praticar

//    As quatro funções da calculadora já foram criadas: soma, subtrai, multiplica e divide.
//    Insira dentro de cada função o código para fazê-la retornar o cálculo correto.
//    Não basta escrever a operação +,-,/ ou *, é necessário usar a palavra-chave return

// Conclua o código e experimente a calculadora que você acabou de configurar!


function soma(a, b) {
  return a + b;
}

function subtrai(a, b) {
  return a - b;
}

function multiplica(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

// ---- Modifique apenas o código que está acima desta linha ----
document.write(`
	<div style="font-family: Verdana, Geneva, Tahoma, sans-serif;">
		<h2>Calculadora</h2>
		Valor 1: <input id="dvInput1" type="number" placeholder="0"><br><br>
		Valor 2: <input id="dvInput2" type="number" placeholder="0"><br><br>
		Operação:
		<button type="button" onclick="dvCalcular(OPERACAO_SOMA)">+</button>&nbsp;
		<button type="button" onclick="dvCalcular(OPERACAO_SUBTRACAO)">-</button>&nbsp;
		<button type="button" onclick="dvCalcular(OPERACAO_MULTIPLICACAO)">*</button>&nbsp;
		<button type="button" onclick="dvCalcular(OPERACAO_DIVISAO)">/</button><br><br>
		Resultado: <span id="dvResultadoCalculo" style="border: solid 1px #aaa; padding:3px;">0</span>
	</div>
`);

const OPERACAO_SOMA = 1;
const OPERACAO_SUBTRACAO = 2;
const OPERACAO_MULTIPLICACAO = 3;
const OPERACAO_DIVISAO = 4;

function dvCalcular(dvOperacao) {
  let dvValorOp1 = Number(document.querySelector("#dvInput1").value);
  let dvValorOp2 = Number(document.querySelector("#dvInput2").value);
  let dvResult = document.querySelector("#dvResultadoCalculo");

  switch (dvOperacao) {
    case OPERACAO_SOMA:
      dvResult.innerHTML = soma(dvValorOp1, dvValorOp2);
      break;
    case OPERACAO_SUBTRACAO:
      dvResult.innerHTML = subtrai(dvValorOp1, dvValorOp2);
      break;
    case OPERACAO_MULTIPLICACAO:
      dvResult.innerHTML = multiplica(dvValorOp1, dvValorOp2);
      break;
    case OPERACAO_DIVISAO:
      dvResult.innerHTML = divide(dvValorOp1, dvValorOp2);
      break;
  }
}

//////////////

let cidade = "Parnamirim";

let cidade = "Curitiba"
cidade.length

let idade = 45
console.log(idade)

function dobro(numero) {
    console.log(numero * 2)
    return numero * 2
}

let resultado = dobro(4) // resultado receberá 8,
// e será impresso 8 no console


function soma(a, b) {
  return a + b;
}

// Exemplos de uso (não mexa aqui)
console.log(soma(7, 3)) // vai mostrar 10 no console
console.log(soma(2, 3)) // vai mostrar 5 no console


