//DANILO YAMAZAKI BOSSOLANI
// RA 250902


const REGEX_EMAIL     = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_TELEFONE  = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;

const form         = document.getElementById("form-inscricao");
const btnLimpar    = document.getElementById("btn-limpar");
const msgGlobal    = document.getElementById("msg-global");
const listaFaq     = document.getElementById("lista-faq");
const btnAddItem   = document.getElementById("btn-add-item");
const btnRemUltimo = document.getElementById("btn-remover-ultimo");
const btnDetalhes  = document.querySelectorAll(".btn-detalhes");

// Campos do formulario
const campoNome      = document.getElementById("nome");
const campoEmail     = document.getElementById("email");
const campoTelefone  = document.getElementById("telefone");
const campoDataIni   = document.getElementById("dataInicio");
const campoDataFim   = document.getElementById("dataFim");
const campoTema      = document.getElementById("tema");
const campoObs       = document.getElementById("obs");
const campoTermos    = document.getElementById("termos");
// elementos de erro
const errNome     = document.getElementById("err-nome");
const errEmail    = document.getElementById("err-email");
const errTelefone = document.getElementById("err-telefone");
const errTema     = document.getElementById("err-tema");
const errObs      = document.getElementById("err-obs");
const errTermos   = document.getElementById("err-termos");

let contadorFaq = 3;

function exibirErro(campo, elementoErro, mensagem) {
  campo.classList.add("is-invalid");
  elementoErro.textContent = mensagem;
  elementoErro.style.display = "block";
}

function limparErro(campo, elementoErro) {
  campo.classList.remove("is-invalid");
  elementoErro.textContent = "";
  elementoErro.style.display = "none";
}
function validarFormulario() {
  let formularioValido = true;
  // verifica campos
  const camposObrigatorios = [
    { campo: campoNome,     erro: errNome,  msg: "Nome completo é obrigatório." },
    { campo: campoObs,      erro: errObs,   msg: "Observação é obrigatória."    },
  ];
  for (const item of camposObrigatorios) {
    if (item.campo.value.trim() === "") {
      exibirErro(item.campo, item.erro, item.msg);
      formularioValido = false;
    } else {
      limparErro(item.campo, item.erro);
    }
  }
  //mail regex
  if (campoEmail.value.trim() === "") {
    exibirErro(campoEmail, errEmail, "E-mail é obrigatório.");
    formularioValido = false;
  } else if (!REGEX_EMAIL.test(campoEmail.value.trim())) {
    exibirErro(campoEmail, errEmail, "Informe um e-mail válido (ex: nome@cens.com).");
    formularioValido = false;
  } else {
    limparErro(campoEmail, errEmail);
  }

  // tel regex
  if (campoTelefone.value.trim() === "") {
    exibirErro(campoTelefone, errTelefone, "Telefone é obrigatório.");
    formularioValido = false;
  } else if (!REGEX_TELEFONE.test(campoTelefone.value.trim())) {
    exibirErro(campoTelefone, errTelefone, "Formato inválido. Use (15)98765-4321.");
    formularioValido = false;
  } else {
    limparErro(campoTelefone, errTelefone);
  }

  // Validação do select de tema
  if (campoTema.value === "") {
    exibirErro(campoTema, errTema, "Selecione um tema.");
    formularioValido = false;
  } else {
    limparErro(campoTema, errTema);
  }

  // Validação do checkbox de termos
  if (!campoTermos.checked) {
    exibirErro(campoTermos, errTermos, "Você deve aceitar os termos.");
    formularioValido = false;
  } else {
    limparErro(campoTermos, errTermos);
  }

  return formularioValido;
}
function limparFormulario() {
  form.reset();
  const pares = [
    { campo: campoNome,     erro: errNome     },
    { campo: campoEmail,    erro: errEmail    },
    { campo: campoTelefone, erro: errTelefone },
    { campo: campoTema,     erro: errTema     },
    { campo: campoObs,      erro: errObs      },
    { campo: campoTermos,   erro: errTermos   },
  ];
  for (const par of pares){
    limparErro(par.campo, par.erro);
  }
}
function exibirMensagemGlobal(mensagem, tipo){
  msgGlobal.textContent = mensagem;
  msgGlobal.classList.remove("d-none", "alert-success", "alert-danger");
  if (tipo === "sucesso") {
    msgGlobal.classList.add("alert-success");
  } else {
    msgGlobal.classList.add("alert-danger");
  }
}

function toggleItemFaq(evento){
  const item = evento.currentTarget;
  item.classList.toggle("selecionado");
}
function adicionarEventosFaq(item) {
  item.addEventListener("click", toggleItemFaq);
}
//submit do formulario
form.addEventListener("submit", function (evento){
  evento.preventDefault(); // bloqueia o envio nativo

  const valido = validarFormulario();

  if (valido){
    exibirMensagemGlobal("Inscrição realizada com sucesso!", "sucesso");
    limparFormulario();
  } else {
    exibirMensagemGlobal("Corrija os erros antes de enviar.", "erro");
  }
});
// botao de limpar
btnLimpar.addEventListener("click", function () {
  limparFormulario();
});
const itensFaqIniciais = listaFaq.querySelectorAll(".list-group-item");
for(const item of itensFaqIniciais) {
  adicionarEventosFaq(item);
}
btnAddItem.addEventListener("click", function () {
  const novoItem = document.createElement("li");
  novoItem.classList.add("list-group-item");
  novoItem.setAttribute("data-id", contadorFaq);
  novoItem.textContent = "Novo item " + contadorFaq;
  contadorFaq++;
  
  adicionarEventosFaq(novoItem);
  listaFaq.appendChild(novoItem);
});
// detalhes das palestras 
const infosPalestras = {
  A: { titulo: "Palestra A",  corpo: "Bootstrap grid no mundo real — aprenda a criar layouts responsivos com o sistema de 12 colunas."},
  B: { titulo: "Palestra B",  corpo: "DOM, eventos e manipulação de classes — entenda como o JavaScript interage com o HTML em tempo real."},
  C: { titulo: "Palestra C",  corpo: "Validação manual sem HTML5 validation — construa validações robustas usando apenas JavaScript purEo."},
};
for (const btn of btnDetalhes) {
  btn.addEventListener("click", function () {
    const chave = btn.getAttribute("data-palestra");
    const info  = infosPalestras[chave];
  });
}