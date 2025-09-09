let tentativaBrinquedosPessoa1 = window.prompt("Binquedos da 1° pessoa:");
let tentativaBrinquedosPessoa2 = window.prompt("Binquedos da 2° pessoa:");
let animaisEscolhidos = window.prompt("Ordem dos animais escolhidos:");


class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    let matrizAnimais = [
  "Rex",
  "Mimi",
  "Fofo",
  "Zero",
  "Bola",
  "Bebe",
  "Loco"
];

let matrizBrinquedos = [
  "RATO, BOLA",
  "BOLA, LASER",
  "BOLA, RATO, LASER",
  "RATO, BOLA",
  "CAIXA, NOVELO",
  "LASER, RATO, BOLA",
  "SKATE, RATO"];

let todosBrinquedos = [
      "RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"
    ];

const brinquedosPessoa1 = tentativaBrinquedosPessoa1.split(', '); //separacao dos brinquedos da 1 pessoa
const brinquedosPessoa2 = tentativaBrinquedosPessoa2.split(', '); //separacao dos brinquedos da 2 pessoa
const nomesDosAnimais = animaisEscolhidos.split(', '); //separacao do animais escolhidos em variaveis diferentes


function verificarAnimaisDaString(stringDeAnimais) {
  for (const animal of nomesDosAnimais) {
    if (!matrizAnimais.includes(animal)) {
      console.log(`Animal inválido `); 
      return false; 
    }
  }
  return true;
}

function verificaRepeticaoAnimal(animaisEscolhidos) {
  let unicos = [...new Set(animaisEscolhidos)];
  if (unicos.length !== animaisEscolhidos.length) {
    console.log("Animal inválido");
  }

  return unicos;
}

function verificaOrdemBrinquedo(){

}

if (verificarAnimaisDaString()) {
 verificaRepeticaoAnimal(nomesDosAnimais);
}

  }
}

export { AbrigoAnimais as AbrigoAnimais };

























/*
let matrizAnimais = [
  "Rex",
  "Mimi",
  "Fofo",
  "Zero",
  "Bola",
  "Bebe",
  "Loco"
];

let matrizBrinquedos = [
  "RATO, BOLA",
  "BOLA, LASER",
  "BOLA, RATO, LASER",
  "RATO, BOLA",
  "CAIXA, NOVELO",
  "LASER, RATO, BOLA",
  "SKATE, RATO"];

let especies = [];

class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    this.todosBrinquedos = [
      "RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"
    ];
  }
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const brinquedosPessoa1 = tentativaBrinquedosPessoa1.split(', ').map(b => b.trim().toUpperCase()); //separacao dos brinquedos da 1 pessoa
    const brinquedosPessoa2 = tentativaBrinquedosPessoa2.split(', ').map(b => b.trim().toUpperCase()); //separacao dos brinquedos da 2 pessoa
    const nomesDosAnimais = animaisEscolhidos.split(', ').map(a => a.trim()); //separacao do animais escolhidos em variaveis diferentes

    for (i = 0; i < this.todosBrinquedos; i++) {
      var j = 0;
      if (!this.todosBrinquedos.includes(brinquedosPessoa1)) {
        console.log("Nao achei brother 1");
      }
      if (!this.todosBrinquedos.includes(brinquedosPessoa2)) {
        console.log("Nao achei brother 2");
      }
    }
  }
}

export { AbrigoAnimais as AbrigoAnimais };
*/ 