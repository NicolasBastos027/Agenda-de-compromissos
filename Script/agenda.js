
const calendario = document.getElementById('calendario');
const modal = document.getElementById('modal');
const modalTitulo = document.getElementById('modalTitulo');
const listaTarefas = document.getElementById('listaTarefas');
const novaTarefaInput = document.getElementById('novaTarefa');
const adicionarTarefaBtn = document.getElementById('adicionarTarefa');
const fecharModalBtn = document.getElementById('fecharModal');
const toggleTemaBtn = document.getElementById('toggleTema');

let diaSelecionado = null;

// Função para criar o calendário do mês (30 dias)
function criarCalendario() {
    for(let dia = 1; dia <= 30; dia++){
        const quadrado = document.createElement('div');
        quadrado.classList.add('dia');
        quadrado.textContent = dia;

        const contadorTarefas = document.createElement('span');
        contadorTarefas.classList.add('contador-tarefas');
        contadorTarefas.textContent = '0';
        quadrado.appendChild(contadorTarefas);

        const quantidadeTarefas = (tarefasPorDia[dia] || []).length;
        atualizarVisualizacaoDia(quadrado, quantidadeTarefas);

        quadrado.addEventListener('click', () => abrirModal(dia, quadrado));

        calendario.appendChild(quadrado);
    }
}

function abrirModal(dia, quadrado){
    diaSelecionado = dia;
    modal.classList.add('active');
    modalTitulo.textContent = `Compromissos do Dia ${dia}`;
    atualizarListaTarefas(quadrado);
}

function fecharModal(){
    modal.classList.remove('active');
    novaTarefaInput.value = '';
}

function atualizarListaTarefas(quadrado){
    listaTarefas.innerHTML = '';
    const tarefas = tarefasPorDia[diaSelecionado] || [];

    tarefas.forEach((tarefa, index) => {
        const item = document.createElement('li');
        item.textContent = tarefa;

        const botaoRemover = document.createElement('button');
        botaoRemover.textContent = 'Remover';
        botaoRemover.style.marginLeft = '10px';
        botaoRemover.addEventListener('click', () => {
            removerTarefa(index, quadrado);
        });

        item.appendChild(botaoRemover);
        listaTarefas.appendChild(item);
    });
    atualizarVisualizacaoDia(quadrado, tarefas.length);
}

function adicionarTarefa(){
    const novaTarefa = novaTarefaInput.value.trim();

    if (!novaTarefa){
        alert('Por favor, insira uma tarefa válida');
        return;
    }

    if(!tarefasPorDia[diaSelecionado]){
        tarefasPorDia[diaSelecionado] = [];
    }

    tarefasPorDia[diaSelecionado].push(novaTarefa);
    novaTarefa.value = '';

    const quadrado = document.querySelector(`.dia:nth-child(${diaSelecionado})`);
    atualizarListaTarefas(quadrado);
    salvarDados();
}

function removerTarefa(index, quadrado){
    tarefasPorDia[diaSelecionado].splice(index, 1);
    atualizarListaTarefas(quadrado);
    salvarDados();
}

function atualizarVisualizacaoDia(quadrado, quantidadeTarefas){
    const contador = quadrado.querySelector('.contador-tarefas');
    contador.textContent = quantidadeTarefas;

    if(quantidadeTarefas > 0 ){
        quadrado.classList.add('comTarefa');
    } else {
        quadrado.classList.remove('comTarefa');
    }
}

function salvarDados(){
    localStorage.setItem('tarefas', JSON.stringify(tarefasPorDia));
}

function carregarDados(){
    const dadosSalvos = localStorage.getItem('tarefas');;

    if (dadosSalvos){
        Object.assign(tarefasPorDia, JSON.parse(dadosSalvos));
    }

    const dias = document.querySelectorAll('.dia');
    dias.forEach((quadrado, index) => {
        const dia = index + 1;
        const quantidadeTarefas = (tarefasPorDia[dia] || []).length;
        atualizarVisualizacaoDia(quadrado, quantidadeTarefas);
    });
}

function alterarTema(){
    document.body.classList.toggle('tema_escuro');

    const temaAtual = document.body.classList.contains('tema-escuro') ? 'escuro' : 'claro';
    localStorage.setItem('tema', temaAtual);
}

toggleTemaBtn.addEventListener('click', alterarTema);

function carregarTema(){
    const temaSalvo = localStorage.getItem('tema');

    if(temaSalvo == 'escuro'){
        document.body.classList.add('tema-escuro');
    }
}

adicionarTarefaBtn.addEventListener('click', adicionarTarefa);
fecharModalBtn.addEventListener('click', fecharModal);

document.getElementById('limparDados').addEventListener('click', () => {
    localStorage.clear();
    location.reload();
    alert('Todos os dados foram apagados!');
})


carregarDados();
carregarTema();
criarCalendario();
