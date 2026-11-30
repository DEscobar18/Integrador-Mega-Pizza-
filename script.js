
const pizzas = [
    {nome: "Alho e Óleo", imagem: "alho-e-oleo.webp"},
    {nome: "AlhoBresa", imagem: "alhobresa.webp"},
    {nome: "Atum", imagem: "atum.webp"},
    {nome: "Baiana", imagem: "baiana.webp"},
    {nome: "Bacon c/ Catupiry", imagem: "bacon-c-catupiry.webp"},
    {nome: "Bacon", imagem: "bacon.webp"},
    {nome: "Bolonhesa", imagem: "bolonhesa.webp"},
    {nome: "Calabresa", imagem: "calabresa.webp"},
    {nome: "Catupiry", imagem: "catupiry.webp"},
    {nome: "Coração", imagem: "coracao.webp"},
    {nome: "Napolitana", imagem: "napolitana.webp"},
    {nome: "Palmito", imagem: "palmito.webp"},
    {nome: "Paulista", imagem: "paulista.webp"},
    {nome: "Peperoni", imagem: "peperoni.webp"},
    {nome: "Crocante", imagem: "crocante.webp"},
    {nome: "Da Casa", imagem: "da-casa.webp"},
    {nome: "Filé Bovino", imagem: "file-bovino.webp"},
    {nome: "Frango c/ Catupiry", imagem: "frango-c-catupiry.webp"},
    {nome: "Italiana", imagem: "italiana.webp"},
    {nome: "Lombo c/ Catupiry", imagem: "lombo-c-catupiry.webp"},
    {nome: "Marguerita", imagem: "marguerita.webp"},
    {nome: "Mega Pizza", imagem: "mega-pizza.webp"},
    {nome: "Milho", imagem: "milho.webp"},
    {nome: "Muzzarela", imagem: "muzzarela.webp"},
    {nome: "Salaminho Italiano", imagem: "salaminho-italiano.webp"},
    {nome: "Siciliana", imagem: "siciliana.webp"},
    {nome: "Strogonoff de Filé", imagem: "strogonoff-de-file.webp"},
    {nome: "Strogonoff de Frango", imagem: "strogonoff-de-frango.webp"},
    {nome: "Filé c/ Tomate", imagem: "file-c-tomate.webp"},
    {nome: "Portuguesa", imagem: "portuguesa.webp"},
    {nome: "Peru c/ Bacon", imagem: "peru-c-bacon.webp"},
    {nome: "Quatro Queijos", imagem: "quatro-queijos.webp"},
    {nome: "Tomate Seco c/ Rúcula", imagem: "tomate-seco-c-rucula.webp"},
    {nome: "Três Décadas", imagem: "tres-decadas.webp"},
    {nome: "Vegetariana", imagem: "vegetariana.webp"}
];

const doces = [
    {nome: "Banana c/ Canela", imagem: "banana-c-canela.webp"},
    {nome: "Califórnia", imagem: "california.webp"},
    {nome: "Chocolate", imagem: "chocolate.webp"},
    {nome: "Prestígio", imagem: "prestigio.webp"},
    {nome: "Coco", imagem: "coco.webp"},
    {nome: "Chokito", imagem: "chokito.webp"},
    {nome: "Sensação", imagem: "sensacao.webp"},
    {nome: "Confete", imagem: "confete.webp"}
];

const porcoes = [
    {
        nome: "Porção de Frango",
        preco: 57,
        meia: 43,
        imagem: "frango-frito.webp"
    },

    {
        nome: "Porção de Tilápia",
        preco: 75,
        meia: 0,
        imagem: "tilapia.webp"
    },

    {
        nome: "Porção de Calabresa",
        preco: 52,
        meia: 36,
        imagem: "calabresa-acebolada.webp"
    },

    {
        nome: "Porção de Batata Frita",
        preco: 40,
        meia: 28,
        imagem: "batata-frita.webp"
    },

    {
        nome: "Porção de Polenta",
        preco: 35,
        meia: 26,
        imagem: "polenta-frita.webp"
    },

    {
        nome: "Porção de Mandioca",
        preco: 35,
        meia: 26,
        imagem: "mandioca-frita.webp"
    },

    {
        nome: "Espaguete à Bolonhesa",
        preco: 35,
        meia: 26,
        imagem: "espaguete-bolonhesa.webp"
    },

    {
        nome: "Espaguete ao Alho e Óleo",
        preco: 32,
        meia: 27,
        imagem: "espaguete-alho-e-oleo.webp"
    },

    {
        nome: "Rúcula com Tomate Seco",
        preco: 25,
        meia: 0,
        imagem: "salada.webp"
    }
];

const bebidas = [
    {
        nome: "Coca-Cola 2L",
        preco: 16,
        imagem: "coca-cola-2l.webp"
    },

    {
        nome: "Kuat 2L",
        preco: 13,
        imagem: "kuat-2l.webp"
    },

    {
        nome: "Fanta 2L",
        preco: 13,
        imagem: "fanta-2l.webp"
    },

    {
        nome: "Sprite 2L",
        preco: 13,
        imagem: "sprite-2l.webp"
    },

    {
        nome: "Energético lata",
        preco: 12,
        imagem: "energetico-lata.webp"
    },

    {
        nome: "Coca-Cola lata",
        preco: 8,
        imagem: "coca-cola-lata.webp"
    },

    {
        nome: "Guaraná lata",
        preco: 8,
        imagem: "guarana-lata.webp"
    }
];

const tamanhos = [
    {
        nome: "Pequena",
        fatias: 4,
        limite: 2,
        preco: 50,
        borda: 10
    },

    {
        nome: "Grande",
        fatias: 8,
        limite: 3,
        preco: 83,
        borda: 12
    },

    {
        nome: "Gigante",
        fatias: 12,
        limite: 4,
        preco: 95,
        borda: 15
    }
];

const produtos = document.querySelector("#products");
const pesquisa = document.querySelector("#search");
const tituloCategoria = document.querySelector("#categoryTitle");
const botoesCategoria = document.querySelectorAll(".categoria");

const pizzaDialog = document.querySelector("#pizzaDialog");
const pizzaForm = document.querySelector("#pizzaForm");
const tamanhoPizza = document.querySelector("#size");
const saboresPizza = document.querySelector("#flavors");
const bordaPizza = document.querySelector("#edge");

const limitePizza = document.querySelector("#limit");
const precoBorda = document.querySelector("#edgePrice");
const totalPizza = document.querySelector("#pizzaTotal");
const erroPizza = document.querySelector("#error");

const listaCarrinho = document.querySelector("#cartItems");
const totalCarrinho = document.querySelector("#total");
const contadorCarrinho = document.querySelector("#count");

const resumoPedido = document.querySelector("#summary");
const totalPagamento = document.querySelector("#paymentTotal");
const formularioPagamento = document.querySelector("#payment");

const botaoPagamento = document.querySelector("#checkout");
const botaoCancelar = document.querySelector("#closeDialog");

const sucessoPedido = document.querySelector("#successDialog");
const voltarInicio = document.querySelector("#backHome");

let categoriaAtual = "Pizzas";
let listaAtual = pizzas;
let imagemPizza = "";

let carrinho = [];

const dadosSalvos = localStorage.getItem("megaPizzaCarrinho");

if (dadosSalvos) {
    try {
        const dados = JSON.parse(dadosSalvos);

        if (Array.isArray(dados)) {
            carrinho = dados;
        }
    } catch {
        carrinho = [];
    }
}

function formatarPreco(valor) {

    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}

function mostrarProdutos() {

    produtos.innerHTML = "";

    tituloCategoria.textContent = categoriaAtual;

    const busca = pesquisa.value.toLowerCase();

    for (let i = 0; i < listaAtual.length; i++) {

        const produto = listaAtual[i];

        if (produto.nome.toLowerCase().includes(busca)) {

            const card = document.createElement("div");

            card.classList.add("product");

            card.innerHTML = `
                <img src="imagens/${produto.imagem}" alt="${produto.nome}">
                <h2>${produto.nome}</h2>
            `;

            const preco = document.createElement("strong");

            const botaoAdicionar = document.createElement("button");

            if (categoriaAtual === "Pizzas" || categoriaAtual === "Doces") {

                preco.textContent = "A partir de R$ 50,00";

                botaoAdicionar.textContent = "Escolher tamanho";

                botaoAdicionar.addEventListener("click", function() {

                    abrirPizza(produto);

                });

                card.appendChild(preco);
                card.appendChild(botaoAdicionar);

            } else {

                preco.textContent = formatarPreco(produto.preco);

                if (categoriaAtual === "Porções" && produto.meia > 0) {

                    botaoAdicionar.textContent =
                        "Inteira - " + formatarPreco(produto.preco);

                    botaoAdicionar.addEventListener("click", function() {

                        adicionarPedido(
                            produto.nome + " (inteira)",
                            produto.preco,
                            produto.imagem
                        );

                    });

                    const botaoMeia = document.createElement("button");

                    botaoMeia.textContent =
                        "Meia - " + formatarPreco(produto.meia);

                    botaoMeia.addEventListener("click", function() {

                        adicionarPedido(
                            produto.nome + " (meia)",
                            produto.meia,
                            produto.imagem
                        );

                    });

                    card.appendChild(preco);
                    card.appendChild(botaoAdicionar);
                    card.appendChild(botaoMeia);

                } else {

                    botaoAdicionar.textContent = "Adicionar";

                    botaoAdicionar.addEventListener("click", function() {

                        adicionarPedido(
                            produto.nome,
                            produto.preco,
                            produto.imagem
                        );

                    });

                    card.appendChild(preco);
                    card.appendChild(botaoAdicionar);

                }

            }

            produtos.appendChild(card);

        }

    }

    if (produtos.innerHTML === "") {

        produtos.textContent = "Nenhum produto encontrado.";

    }

}

botoesCategoria.forEach(function(botao) {

    botao.addEventListener("click", function() {

        categoriaAtual = botao.value;

        botoesCategoria.forEach(function(outroBotao) {

            outroBotao.classList.remove("active");

        });

        botao.classList.add("active");

        if (categoriaAtual === "Pizzas") {

            listaAtual = pizzas;

        } else if (categoriaAtual === "Doces") {

            listaAtual = doces;

        } else if (categoriaAtual === "Porções") {

            listaAtual = porcoes;

        } else {

            listaAtual = bebidas;

        }

        pesquisa.value = "";

        mostrarProdutos();

    });

});

pesquisa.addEventListener("input", function() {

    mostrarProdutos();

});

function abrirPizza(produto) {

    pizzaForm.reset();

    saboresPizza.innerHTML = "";

    erroPizza.textContent = "";

    imagemPizza = produto.imagem;

    const todosSabores = pizzas.concat(doces);

    for (let i = 0; i < todosSabores.length; i++) {

        const sabor = todosSabores[i];

        const label = document.createElement("label");

        const input = document.createElement("input");

        input.type = "checkbox";

        input.name = "sabor";

        input.value = sabor.nome;

        if (sabor.nome === produto.nome) {

            input.checked = true;

        }

        label.appendChild(input);

        label.append(" " + sabor.nome);

        saboresPizza.appendChild(label);

    }

    atualizarPizza();

    pizzaDialog.showModal();

}

function atualizarPizza() {

    const tamanho = tamanhos[tamanhoPizza.value];

    const sabores = document.querySelectorAll('input[name="sabor"]');

    let quantidade = 0;

    for (let i = 0; i < sabores.length; i++) {

        if (sabores[i].checked) {

            quantidade++;

            if (quantidade > tamanho.limite) {

                sabores[i].checked = false;

                quantidade--;

            }

        }

    }

    for (let i = 0; i < sabores.length; i++) {

        if (quantidade >= tamanho.limite && sabores[i].checked === false) {

            sabores[i].disabled = true;

        } else {

            sabores[i].disabled = false;

        }

    }

    limitePizza.textContent =
        tamanho.fatias + " fatias | Até " +
        tamanho.limite + " sabores | " +
        quantidade + "/" + tamanho.limite + " selecionados";

    precoBorda.textContent = formatarPreco(tamanho.borda);

    let valor = tamanho.preco;

    if (bordaPizza.checked) {

        valor = valor + tamanho.borda;

    }

    totalPizza.textContent = formatarPreco(valor);

    erroPizza.textContent = "";

}

pizzaForm.addEventListener("change", function() {

    atualizarPizza();

});

botaoCancelar.addEventListener("click", function() {

    pizzaDialog.close();

});

pizzaForm.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const tamanho = tamanhos[tamanhoPizza.value];

    const selecionados = document.querySelectorAll('input[name="sabor"]:checked');

    const sabores = [];

    for (let i = 0; i < selecionados.length; i++) {

        sabores.push(selecionados[i].value);

    }

    if (sabores.length === 0) {

        erroPizza.textContent = "Selecione pelo menos um sabor.";

        return;

    }

    if (sabores.length > tamanho.limite) {

        erroPizza.textContent =
            "Escolha até " + tamanho.limite + " sabores.";

        return;

    }

    let nome = "Pizza " + tamanho.nome + " - " + sabores.join(" / ");

    let preco = tamanho.preco;

    if (bordaPizza.checked) {

        nome = nome + " + Borda recheada";

        preco = preco + tamanho.borda;

    }

    pizzaDialog.close();

    adicionarPedido(nome, preco, imagemPizza);

});

function adicionarPedido(nome, preco, imagem) {

    let encontrado = false;

    for (let i = 0; i < carrinho.length; i++) {

        if (carrinho[i].nome === nome && carrinho[i].preco === preco) {

            carrinho[i].qtd++;

            carrinho[i].imagem = imagem;

            encontrado = true;

            break;

        }

    }

    if (encontrado === false) {

        carrinho.push({
            nome: nome,
            preco: preco,
            imagem: imagem,
            qtd: 1
        });

    }

    salvarCarrinho();

    window.location.hash = "carrinho";

}

function salvarCarrinho() {

    localStorage.setItem(
        "megaPizzaCarrinho",
        JSON.stringify(carrinho)
    );

    mostrarCarrinho();

}

function mostrarCarrinho() {

    listaCarrinho.innerHTML = "";

    resumoPedido.innerHTML = "";

    let total = 0;

    let quantidade = 0;

    for (let i = 0; i < carrinho.length; i++) {

        const item = carrinho[i];

        total = total + item.preco * item.qtd;

        quantidade = quantidade + item.qtd;

        const linha = document.createElement("div");

        linha.classList.add("cart-row");

        if (item.imagem) {

            const imagem = document.createElement("img");

            if (item.imagem.startsWith("imagens/")) {

                imagem.src = item.imagem;

            } else {

                imagem.src = "imagens/" + item.imagem;

            }

            imagem.alt = item.nome;

            linha.appendChild(imagem);

        }

        const informacao = document.createElement("span");

        informacao.textContent =
            item.nome + " | " +
            item.qtd + "x | " +
            formatarPreco(item.preco * item.qtd);

        const diminuir = document.createElement("button");

        diminuir.textContent = "-";

        diminuir.addEventListener("click", function() {

            diminuirQuantidade(i);

        });

        const aumentar = document.createElement("button");

        aumentar.textContent = "+";

        aumentar.addEventListener("click", function() {

            aumentarQuantidade(i);

        });

        const remover = document.createElement("button");

        remover.textContent = "Remover";

        remover.addEventListener("click", function() {

            removerProduto(i);

        });

        linha.appendChild(informacao);
        linha.appendChild(diminuir);
        linha.appendChild(aumentar);
        linha.appendChild(remover);

        listaCarrinho.appendChild(linha);

        const resumo = document.createElement("p");

        resumo.textContent =
            item.qtd + "x " + item.nome +
            " - " + formatarPreco(item.preco * item.qtd);

        resumoPedido.appendChild(resumo);

    }

    contadorCarrinho.textContent = quantidade;

    totalCarrinho.textContent = formatarPreco(total);

    totalPagamento.textContent = formatarPreco(total);

    if (carrinho.length === 0) {

        listaCarrinho.textContent = "Seu carrinho está vazio.";

        botaoPagamento.disabled = true;

    } else {

        botaoPagamento.disabled = false;

    }

}

function aumentarQuantidade(indice) {

    carrinho[indice].qtd++;

    salvarCarrinho();

}

function diminuirQuantidade(indice) {

    carrinho[indice].qtd--;

    if (carrinho[indice].qtd === 0) {

        carrinho.splice(indice, 1);

    }

    salvarCarrinho();

}

function removerProduto(indice) {

    carrinho.splice(indice, 1);

    salvarCarrinho();

}

botaoPagamento.addEventListener("click", function() {

    if (carrinho.length > 0) {

        window.location.hash = "pagamento";

    }

});

formularioPagamento.addEventListener("submit", function(evento) {

    evento.preventDefault();

    if (carrinho.length === 0) {

        alert("Adicione produtos ao pedido.");

        return;

    }

    const pagamento = document.querySelector('input[name="pagamento"]:checked');

    if (pagamento === null) {

        alert("Selecione uma forma de pagamento.");

        return;

    }

    carrinho = [];

    salvarCarrinho();

    formularioPagamento.reset();

    sucessoPedido.showModal();

});

voltarInicio.addEventListener("click", function() {

    sucessoPedido.close();

    window.location.hash = "home";

});

sucessoPedido.addEventListener("close", function() {

    window.location.hash = "home";

});

function mostrarPagina() {

    let pagina = window.location.hash.replace("#", "");

    const secoes = document.querySelectorAll("main > section");

    if (pagina === "" || document.querySelector("main > section[id='" + pagina.replace(/[^a-z]/g, "") + "']") === null) {

        pagina = "home";

    }

    if (pagina === "pagamento" && carrinho.length === 0) {

        pagina = "carrinho";

    }

    secoes.forEach(function(secao) {

        if (secao.id === pagina) {

            secao.hidden = false;

        } else {

            secao.hidden = true;

        }

    });

    window.scrollTo(0, 0);

}

window.addEventListener("hashchange", function() {

    mostrarPagina();

});

mostrarProdutos();

mostrarCarrinho();

mostrarPagina();
