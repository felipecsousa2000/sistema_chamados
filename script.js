const form = document.getElementById("formChamado");

const lista = document.getElementById("listaChamados");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const titulo = document.getElementById("titulo").value;

    const descricao = document.getElementById("descricao").value;

    const chamado = document.createElement("div");

    chamado.classList.add("chamado");

    chamado.innerHTML = `
        <h3>${titulo}</h3>
        <p>${descricao}</p>
        <strong>Status: Aberto</strong>
    `;

    lista.appendChild(chamado);

    form.reset();

});