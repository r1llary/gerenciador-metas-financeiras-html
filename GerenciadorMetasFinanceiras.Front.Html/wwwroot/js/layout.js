function montarMenu() {
    const links = [
        { endereco: "index.html", texto: "Início" },
        { endereco: "usuarios.html", texto: "Usuários" },
        { endereco: "metas.html", texto: "Metas" },
        { endereco: "transacoes.html", texto: "Transações" }
    ];

    const paginaAberta = location.pathname.split("/").pop() || "index.html";
    const menu = document.getElementById("menu");
    menu.className = "navbar navbar-expand-md navbar-dark bg-primary mb-4";

    const container = document.createElement("div");
    container.className = "container";

    const marca = document.createElement("a");
    marca.className = "navbar-brand fw-bold";
    marca.href = "index.html";
    marca.textContent = "Gerenciador de Metas";
    container.appendChild(marca);

    const navegacao = document.createElement("div");
    navegacao.className = "navbar-nav";

    for (const link of links) {
        const elemento = document.createElement("a");
        elemento.href = link.endereco;
        elemento.textContent = link.texto;
        elemento.className = "nav-link text-white";

        if (link.endereco === paginaAberta) {
            elemento.classList.add("active");
            elemento.classList.add("fw-semibold", "border-bottom", "border-2", "border-white");
            elemento.setAttribute("arial-current", "page");
        }

        navegacao.appendChild(elemento);
    }
    container.appendChild(navegacao)
    menu.appendChild(container);
}

montarMenu();