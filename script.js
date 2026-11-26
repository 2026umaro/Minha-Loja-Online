
const WHATSAPP = "351900000000";

const produtos = [
    {
        id: 1,
        nome: "Batom Rosa",
        descricao: "Batom para realçar os teus lábios.",
        preco: 8.50,
        imagem: "https://placehold.co/400x300/fce7f3/be185d?text=Batom"
    },
    {
        id: 2,
        nome: "Perfume Feminino",
        descricao: "Fragrância elegante e delicada.",
        preco: 25,
        imagem: "https://placehold.co/400x300/fce7f3/be185d?text=Perfume"
    },
    {
        id: 3,
        nome: "Creme Facial",
        descricao: "Cuidados especiais para a pele.",
        preco: 12.90,
        imagem: "https://placehold.co/400x300/ede9fe/7e22ce?text=Creme"
    },
    {
        id: 4,
        nome: "Gloss Labial",
        descricao: "Brilho especial para os teus lábios.",
        preco: 6.50,
        imagem: "https://placehold.co/400x300/fce7f3/be185d?text=Gloss"
    }
];

let carrinho = [];

function mostrarProdutos() {
    const lista = document.getElementById("lista-produtos");

    lista.innerHTML = produtos.map(p => `
        <div class="produto">
            <img src="${p.imagem}" alt="${p.nome}">
            <h3>${p.nome}</h3>
            <p>${p.descricao}</p>
            <p class="preco">${p.preco.toFixed(2)} €</p>
            <button onclick="adicionar(${p.id})">
                Adicionar ao carrinho
            </button>
        </div>
    `).join("");
}

function adicionar(id) {
    const produto = produtos.find(p => p.id === id);
    const existente = carrinho.find(p => p.id === id);

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    atualizarCarrinho();
}

function remover(id) {
    carrinho = carrinho.filter(p => p.id !== id);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const itens = document.getElementById("itens");
    let total = 0;

    if (carrinho.length === 0) {
        itens.innerHTML = "O carrinho está vazio.";
    } else {
        itens.innerHTML = carrinho.map(p => {
            const subtotal = p.preco * p.quantidade;
            total += subtotal;

            return `
                <div class="item">
                    ${p.nome} x ${p.quantidade}
                    - ${subtotal.toFixed(2)} €
                    <button onclick="remover(${p.id})">
                        Remover
                    </button>
                </div>
            `;
        }).join("");
    }

    document.getElementById("total").innerText =
        total.toFixed(2).replace(".", ",");
}

function finalizar() {
    if (carrinho.length === 0) {
        alert("O carrinho está vazio!");
        return;
    }

    let total = 0;

    let mensagem =
        "Olá! Quero encomendar na You Cosmetic:%0A%0A";

    carrinho.forEach(p => {
        total += p.preco * p.quantidade;

        mensagem +=
            p.nome + " x " + p.quantidade + "%0A";
    });

    mensagem +=
        "%0ATotal: " + total.toFixed(2) +
        " EUR%0A%0APretendo pagar por transferência bancária. " +
        "Podem enviar os dados de pagamento?";

    window.open(
        "https://wa.me/" + WHATSAPP +
        "?text=" + mensagem,
        "_blank"
    );
}

mostrarProdutos();
atualizarCarrinho();
