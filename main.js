const form = document.getElementById('form-tarefas');
const tarefa = [];

let linhas = '';

form.addEventListener('submit',function(e) {
    e.preventDefault();

    adicionaLinha();
    atualizaTabela();
    riscaTarefa()
})

function riscaTarefa() {
    const linhaTarefa = document.querySelectorAll('ul li')
    linhaTarefa.forEach(item => {
        item.addEventListener("click", () => {
            item.classList.toggle("riscado");
        });
    });
    }


function adicionaLinha(){
    const inputTarefas = document.getElementById('caixa-de-tarefa');
    
    tarefa.push(inputTarefas.value);
    let linha = `<li>${inputTarefas.value}</li><hr>`;

    linhas += linha;

    inputTarefas.value = '';
}

function atualizaTabela() {
    const lista = document.querySelector('ul');
    lista.innerHTML = linhas;
};



