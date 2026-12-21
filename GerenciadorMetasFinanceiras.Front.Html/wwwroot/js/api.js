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
    const elemento = document.getElementById("mensagem");
    elemento.textContent = texto;

    if (texto === "") {
        elemento.className = "";
        return;
    }
    const tipo = cor === "green" ? "success" : cor === "red" ? "danger" : "info";
    elemento.className = `alert alert-${tipo}`;
}

function adicionarCelula(linha, texto) {
    const celula = document.createElement("td");
    celula.textContent = texto;
    linha.appendChild(celula);
    return celula;
}

function criarBotao(texto, acao, classe = "") {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = texto;
    botao.className = classe;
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
    campo.classList.add("campo-invalido");

    const aviso = document.createElement("small");
    aviso.className = "aviso-campo";
    aviso.textContent = "Campo obrigatório.";
    campo.after(aviso);
}

function desmarcarCampo(campo) {
    campo.classList.remove("campo-invalido");

    const proximo = campo.nextElementSibling;
    if (proximo && proximo.classList.contains("aviso-campo")) {
        proximo.remove();
    }
}

function limparCamposObrigatorios(formulario) {
    for (const campo of formulario.querySelectorAll(".campo-invalido")) {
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