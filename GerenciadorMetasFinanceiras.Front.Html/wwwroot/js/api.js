const urlApi = "https://localhost:50705/api";

async function chamarApi(caminho, metodo = "GET", corpo = null) {
    const opcoes = {
        method: metodo,
        headers: { "Content-Type": "application/json" }
    };

    if (corpo !== null) {
        opcoes.body = JSON.stringify(corpo);
    }

    const resposta = await fetch(`${urlApi}/${caminho}`, opcoes);
    const texto = await resposta.text();

    let json = null;
    try {
        json = texto ? JSON.parse(texto) : null;
    } catch {
        json = null;
    }

    if (!resposta.ok) {
        throw new Error(lerMensagemErro(json));
    }

    return json;
}

function lerMensagemErro(json) {
    if (json && json.message) {
        return json.message;
    }

    if (json && json.errors) {
        return Object.values(json.errors).flat().join(" ");
    }

    return "Ocorreu um erro ao chamar a API.";
}

function mostrarMensagem(texto, cor) {
    if (texto === "") {
        return;
    }
    let container = document.getElementById("containerToasts");
    if (!container) {
        container = document.createElement("div");
        container.id = "containerToasts";
        container.className = "toast-container position-fixed top-0 end-0 p-3";
        document.body.appendChild(container);
    }
    const tipo = cor === "green" ? "success" : cor === "red" ? "danger" : "info";
    const toast = document.createElement("div");
    toast.className = `toast align-items-center text-bg-${tipo} border-0`;
    toast.setAttribute("role", "alert");
    toast.setAttribute("aria-live", "assertive");
    const corpo = document.createElement("div");
    corpo.className = "d-flex";
    const conteudo = document.createElement("div");
    conteudo.className = "toast-body";
    conteudo.textContent = texto;
    corpo.appendChild(conteudo);
    toast.appendChild(corpo);
    container.appendChild(toast);
    toast.addEventListener("hidden.bs.toast", () => toast.remove());
    new bootstrap.Toast(toast, { delay: 4000 }).show();
}

function adicionarCelula(linha, texto) {
    const celula = document.createElement("td");
    celula.textContent = texto;
    linha.appendChild(celula);
    return celula;
}

function criarBotao(texto, acao, classe = "", icone = "") {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = classe;

    if (icone !== "") {
        const elementoIcone = document.createElement("i");
        elementoIcone.className = `bi ${icone} me-1`;
        botao.appendChild(elementoIcone);
    }
    botao.appendChild(document.createTextNode(texto));
    botao.addEventListener("click", acao);
    return botao;
}

function formatarValor(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarData(valor) {
    if (!valor) {
        return "";
    }

    const temFusoHorario = valor.endsWith("Z") || /[+-]\d{2}:\d{2}$/.test(valor);
    const data = new Date(temFusoHorario ? valor : valor + "Z");

    if (isNaN(data)) {
        return valor;
    }

    return data.toLocaleString("pt-BR");
}

function marcarCampoObrigatorio(campo) {
    campo.classList.add("is-invalid");

    const aviso = document.createElement("div");
    aviso.className = "invalid-feedback";
    aviso.textContent = "Campo obrigatório.";
    campo.after(aviso);
}

function desmarcarCampo(campo) {
    campo.classList.remove("is-invalid");

    const proximo = campo.nextElementSibling;
    if (proximo && proximo.classList.contains("invalid-feedback")) {
        proximo.remove();
    }
}

function limparCamposObrigatorios(formulario) {
    for (const campo of formulario.querySelectorAll(".is-invalid")) {
        desmarcarCampo(campo);
    }
}

function validarCamposObrigatorios(campos) {
    let todosPreenchidos = true;

    for (const campo of campos) {
        if (campo.value.trim() === "") {
            marcarCampoObrigatorio(campo);
            todosPreenchidos = false;
        }
    }

    return todosPreenchidos;
}

async function baixarArquivo(caminho, nomeArquivo) {
    const resposta = await fetch(`${urlApi}/${caminho}`);

    if (!resposta.ok) {
        const texto = await resposta.text();
        let json = null;

        try {
            json = texto ? JSON.parse(texto) : null;
        } catch {
            json = null;
        }

        throw new Error(lerMensagemErro(json));
    }

    const conteudo = await resposta.blob();
    const endereco = URL.createObjectURL(conteudo);

    const link = document.createElement("a");
    link.href = endereco;
    link.download = nomeArquivo;
    link.click();

    URL.revokeObjectURL(endereco);
}
function criarBarraProgresso(percentual, concluida) {
    const grupo = document.createElement("div");
    grupo.className = "d-flex align-items-center gap-2";
    const containerBarra = document.createElement("div");
    containerBarra.className = "progress flex-grow-1 barra-progresso";
    const barra = document.createElement("div");
    barra.className = concluida ? "progress-bar bg-success" : "progress-bar";
    barra.style.width = `${percentual}%`;
    barra.setAttribute("role", "progressbar");
    barra.setAttribute("aria-valuenow", percentual);
    barra.setAttribute("aria-valuemin", "0");
    barra.setAttribute("aria-valuemax", "100");
    containerBarra.appendChild(barra);
    const rotulo = document.createElement("small");
    rotulo.className = "text-nowrap";
    rotulo.textContent = concluida ? "Concluída" : `${percentual}%`;
    grupo.appendChild(containerBarra);
    grupo.appendChild(rotulo);
    return grupo;
}

function confirmarExclusao(texto) {
    return new Promise((resolver) => {
        const modalElemento = document.getElementById("modalConfirmacao");
        const botaoConfirmar = document.getElementById("botaoConfirmarExclusao");
        const modal = bootstrap.Modal.getOrCreateInstance(modalElemento);
        document.getElementById("modalConfirmacaoTexto").textContent = texto;
        const aoConfirmar = () => {
            resolver(true);
            modal.hide();
        };
        const aoFechar = () => {
            botaoConfirmar.removeEventListener("click", aoConfirmar);
            modalElemento.removeEventListener("hidden.bs.modal", aoFechar);
            resolver(false);
        };
        botaoConfirmar.addEventListener("click", aoConfirmar);
        modalElemento.addEventListener("hidden.bs.modal", aoFechar);
        modal.show();
    });
}