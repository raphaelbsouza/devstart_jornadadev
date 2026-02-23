// O construtor da classe Conta cria uma variável de instância chamada valores, que é uma matriz vazia. 
// Complete a classe Conta com os seguintes métodos de instância: adicionarTotais(), que adiciona o valor 
// recebido à variável de instância valores. Obs: o valor que ela recebe é uma string. obterQuantidadeDeValores(), 
// que retorna o número de itens na variável de instância valores. obterTotal(), que retorna a soma de todos os números 
// dentro da variável de instância valores. obterMedia(), que retorna a média que uma pessoa precisa pagar, ou seja, a soma divida pela contagem. 
// É importante salientar que você recebe valorestr ou seja, valor do usuário vem como string, então você deve convertê-lo em número. Para isso, 
// pode utilizar o Number.parseInt(valorestr, 10); Dica: você pode chamar métodos de instância existentes usando o this.

class Conta {
    constructor() {
        this.valores = [];
    }

    adicionarTotais(valorestr) {
        // Converte string para número inteiro base 10
        const valor = Number.parseInt(valorestr, 10);

        // Só adiciona se for um número válido
        if (!Number.isNaN(valor)) {
            this.valores.push(valor);
        }
    }

    obterQuantidadeDeValores(){
        return this.valores.length;
    }

    obterTotal(){
        let soma = 0;

        for (let i = 0; i < this.valores.length; i++) {
            soma += this.valores[i];
        }

        return soma;
    }

    obterMedia(){
        const quantidade = this.obterQuantidadeDeValores();

        if (quantidade === 0) {
            return 0;
        }

        return this.obterTotal() / quantidade;
    }
}