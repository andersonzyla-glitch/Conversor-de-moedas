// Desafio: converter qualquer moeda para qualquer moeda, com Bitcoin.
//
// O truque é guardar quanto vale 1 unidade de cada moeda em Real.
// Aí a conta é sempre a mesma:
// valor em Real = valor digitado x preço da moeda de origem
// valor final    = valor em Real / preço da moeda de destino
//
// Exemplo: 100 Dólar para Euro
// 100 x 5,25 = 525 Reais, depois 525 / 5,90 = 88,98 Euros

const convertButton = document.querySelector(".convert-button");
const selectFrom = document.querySelector(".currency-select-from");
const selectTo = document.querySelector(".currency-select-to");

// Quanto vale 1 de cada moeda em Real. Atualize os preços aqui.
const moedas = {
    real: {
        nome: "Real",
        precoEmReal: 1,
        imagem: "./assets/Real.png",
        formato: { local: "pt-BR", moeda: "BRL" }
    },
    dolar: {
        nome: "Dólar Americano",
        precoEmReal: 5.25,
        imagem: "./assets/USD.png",
        formato: { local: "en-US", moeda: "USD" }
    },
    euro: {
        nome: "Euro",
        precoEmReal: 5.90,
        imagem: "./assets/Euro.png",
        formato: { local: "de-DE", moeda: "EUR" }
    },
    bitcoin: {
        nome: "Bitcoin",
        precoEmReal: 550000,
        imagem: "./assets/Bitcoin.png",
        formato: null // Bitcoin não tem formato de moeda, formatamos na mão
    }
};

function formatar(valor, moeda) {
    if (moeda.formato === null) {
        // Bitcoin: mostra até 8 casas depois da vírgula
        return "₿ " + valor.toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 8
        });
    }

    return new Intl.NumberFormat(moeda.formato.local, {
        style: "currency",
        currency: moeda.formato.moeda
    }).format(valor);
}

function convertValues() {
    const inputValue = document.querySelector(".input-currency").value;
    const moedaDe = moedas[selectFrom.value];
    const moedaPara = moedas[selectTo.value];

    const valorEmReal = inputValue * moedaDe.precoEmReal;
    const valorConvertido = valorEmReal / moedaPara.precoEmReal;

    document.querySelector(".currency-value-to-convert").innerHTML =
        formatar(Number(inputValue), moedaDe);
    document.querySelector(".currency-value").innerHTML =
        formatar(valorConvertido, moedaPara);
}

// Quando trocar qualquer seletor, troca nome e imagem e já converte
function changeCurrency() {
    const moedaDe = moedas[selectFrom.value];
    const moedaPara = moedas[selectTo.value];

    document.querySelector(".currency-name-from").innerHTML = moedaDe.nome;
    document.querySelector(".currency-img-from").src = moedaDe.imagem;
    document.querySelector(".currency-name-to").innerHTML = moedaPara.nome;
    document.querySelector(".currency-img-to").src = moedaPara.imagem;

    convertValues();
}

convertButton.addEventListener("click", convertValues);
selectFrom.addEventListener("change", changeCurrency);
selectTo.addEventListener("change", changeCurrency);
