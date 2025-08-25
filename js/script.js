let input = document.querySelector('input[name=tarefa]');
let btn = document.querySelector('#botao');
let lista = document.querySelector('#lista');
let card = document.querySelector(".card");
let botoesFiltro = document.querySelectorAll("[data-filtro]");
let contador = document.querySelector('#contador');
let progresso = document.querySelector("#progresso");

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
let filtroAtual = localStorage.getItem('filtro') || 'todas';

// Inicializa filtro
botoesFiltro.forEach(botao => {
  if (botao.getAttribute('data-filtro') === filtroAtual) {
    botao.classList.add('active');
  }
});

// Renderização
function renderizarTarefas() {
  lista.innerHTML = '';

  // Filtra tarefas
  let tarefasFiltradas = tarefas.filter(tarefa => {
    if (filtroAtual === 'pendentes') return !tarefa.concluida;
    if (filtroAtual === 'concluidas') return tarefa.concluida;
    return true;
  });

  tarefasFiltradas.forEach((tarefa, index) => {
    let item = document.createElement('li');
    item.className = 'list-group-item d-flex justify-content-between align-items-center';

    // Esquerda
    let divEsq = document.createElement('div');
    divEsq.className = 'd-flex align-items-center';

    let checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'mr-2';
    checkbox.checked = tarefa.concluida;
    checkbox.onchange = () => alternarConclusao(index);

    let span = document.createElement('span');
    span.textContent = tarefa.texto;
    if (tarefa.concluida) span.classList.add('tarefa-concluida');

    divEsq.appendChild(checkbox);
    divEsq.appendChild(span);

    // Botões
    let divBtns = document.createElement('div');

    let btnEditar = document.createElement('button');
    btnEditar.className = 'btn btn-sm btn-warning mr-2';
    btnEditar.textContent = 'Editar';
    btnEditar.onclick = () => editarTarefa(index);

    let btnRemover = document.createElement('button');
    btnRemover.className = 'btn btn-sm btn-danger';
    btnRemover.textContent = 'Remover';
    btnRemover.onclick = () => deletarTarefa(index);

    divBtns.appendChild(btnEditar);
    divBtns.appendChild(btnRemover);

    // Montagem
    item.appendChild(divEsq);
    item.appendChild(divBtns);
    lista.appendChild(item);
  });

  atualizarContador();
}

// Adicionar tarefa
btn.onclick = function() {
  let nova = input.value.trim();
  if (nova !== '') {
    tarefas.push({ texto: nova, concluida: false });
    input.value = '';
    renderizarTarefas();
    salvaDados();
  } else {
    alert("Digite uma tarefa!");
  }
};

// Editar tarefa
function editarTarefa(index) {
  let novoTexto = prompt("Edite a tarefa:", tarefas[index].texto);
  if (novoTexto !== null && novoTexto.trim() !== '') {
    tarefas[index].texto = novoTexto.trim();
    renderizarTarefas();
    salvaDados();
  }
}

// Deletar tarefa
function deletarTarefa(index) {
  tarefas.splice(index, 1);
  renderizarTarefas();
  salvaDados();
}

// Alternar conclusão
function alternarConclusao(index) {
  tarefas[index].concluida = !tarefas[index].concluida;
  renderizarTarefas();
  salvaDados();
}

// Atualizar contador e barra de progresso
function atualizarContador() {
  let total = tarefas.length;
  let concluidas = tarefas.filter(t => t.concluida).length;
  let pendentes = total - concluidas;

  contador.innerHTML = `
    <span class="badge badge-primary p-2">Total: ${total}</span>
    <span class="badge badge-danger p-2">Pendentes: ${pendentes}</span>
    <span class="badge badge-success p-2">Concluídas: ${concluidas}</span>
  `;

  // Barra de progresso
  let perc = total > 0 ? Math.round((concluidas / total) * 100) : 0;
  progresso.style.width = perc + "%";
  progresso.textContent = perc + "%";

  progresso.classList.remove("bg-success", "bg-warning", "bg-danger");
  if (perc === 100) progresso.classList.add("bg-success");
  else if (perc >= 50) progresso.classList.add("bg-warning");
  else progresso.classList.add("bg-danger");
}

// Filtro
botoesFiltro.forEach(botao => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach(b => b.classList.remove("active"));
    botao.classList.add("active");
    filtroAtual = botao.getAttribute("data-filtro");
    localStorage.setItem('filtro', filtroAtual);
    renderizarTarefas();
  });
});

// Salvar no localStorage
function salvaDados() {
  localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

// Inicial
renderizarTarefas();
