// Definição da classe
class Usuario {
    constructor(nome, sobrenome, idade){
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.idade = idade;
    }

    obterNomeCompleto(){
        return `${this.nome} ${this.sobrenome}`;
    }

    obterIniciais(){
        let inicialNome = this.nome[0]
        let inicialSobrenome = this.sobrenome[0]
        let iniciais = inicialNome + inicialSobrenome
        return iniciais;
    }

    podeVotar(){
        return this.idade >= 16;
    }

    /* 
        Implemente os métodos: 
        1. constructor 
        2. obterNomeCompleto 
        3. obterIniciais 
        4. podeVotar
    */
}

// Uso da classe
let sara = new Usuario("Sara", "Gomes", 17);
let cesar = new Usuario("César", "Assis", 13);
console.log("---");