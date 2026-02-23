//Imagine que você esteja criando um aplicativo de lista de tarefas. Nesse aplicativo, é necessário //cadastrar dois tipos de tarefas, cada uma implementada em uma classe diferente:

//Tarefa, que é uma tarefa que você deseja realizar futuramente.
//TarefaMarcar, que é uma tarefa que pode ser marcada como concluída ou não concluída.

//As classes Tarefa e TarefaMarcar compartilham algumas funcionalidades, mas a classe TarefaMarcar //deve ter uma funcionalidade extra chamada marcarComoConcluida(). Esse método de instância deve //marcar a tarefa como concluída.

//No código que você está recebendo, a classe Tarefa já está criada. Crie a classe TarefaMarcar, que //será filha de Tarefa, e dentro dela crie o método de instância marcarComoConcluida().

//Notas:

//Uma classe filha também pode acessar variáveis de instância de sua classe pai.
//Para marcar a tarefa como concluída, atribua true à variável de instância estaCompleta.

// Classe Tarefa
class Tarefa {
    constructor(titulo, estaCompleta) {
        this.titulo = titulo;
        this.estaCompleta = estaCompleta;
    }

    obterFormatacao() {
        let status = "";
        if (this.estaCompleta) {
            status = "✅";
        } else {
            status = "⏳";
        }
        return `[${status}] ${this.titulo}`;
    }
}

// Implemente a classe TarefaMarcar
// Não se esqueça de herdar da classe Tarefa
class TarefaMarcar extends Tarefa {
    marcarComoConcluida(){
        
    }
}

// Uso das classes
let tarefa = new Tarefa("Aprendizagem de Programação", false);
console.log(tarefa.obterFormatacao());

let tarefaMarcar = new TarefaMarcar("Aspirar o chão", false);
console.log(tarefaMarcar.obterFormatacao());

tarefaMarcar.marcarComoConcluida();

console.log(tarefaMarcar); // estaCompleta deve ser true
console.log(tarefaMarcar.obterFormatacao());