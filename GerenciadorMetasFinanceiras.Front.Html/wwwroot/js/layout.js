function montarMenu() {
    const links = [
        { endereco: "index.html", texto: "Início" },
        { endereco: "usuarios.html", texto: "Usuários" },
        { endereco: "metas.html", texto: "Metas" },
        { endereco: "transacoes.html", texto: "Transações" }
    ];

    const paginaAberta = location.pathname.split("/").pop() || "index.html";
    const menu = document.getElementById("menu");

    const titulo = document.createElement("span");
    titulo.className = "titulo-sistema";
    titulo.textContent = "Gerenciador de Metas";
    menu.appendChild(titulo);

    const navegacao = document.createElement("nav");

    for (const link of links) {
        const elemento = document.createElement("a");
        elemento.href = link.endereco;
        elemento.textContent = link.texto;

        if (link.endereco === paginaAberta) {
            elemento.classList.add("ativo");
        }

        navegacao.appendChild(elemento);
    }

    menu.appendChild(navegacao);
}

montarMenu();