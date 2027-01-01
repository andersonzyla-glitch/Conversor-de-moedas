# 💱 Convert Money

Conversor de moedas feito com HTML, CSS e JavaScript puro, desenvolvido durante os estudos de JavaScript Web no DevClub e evoluído com desafios próprios.

![Convert Money](preview.jpg)

## ✨ O que ele faz

- Converte **qualquer moeda para qualquer moeda**: Real, Dólar Americano, Euro e Bitcoin
- Dois seletores livres, um para a moeda de origem e outro para a de destino
- Valores formatados no padrão de cada moeda com `Intl.NumberFormat`
- Ícones e bandeiras que trocam conforme a moeda escolhida
- Logo animada com as moedas girando

## 🧠 Como a conversão funciona

Em vez de uma conta para cada par de moedas, o projeto guarda quanto vale 1 unidade de cada moeda em Real. A conversão passa pelo Real primeiro:

```
valor em Real  = valor digitado x preço da moeda de origem
valor final    = valor em Real / preço da moeda de destino
```

Assim, qualquer combinação funciona com a mesma conta.

## 🛠️ Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📂 Estrutura

```
Conversor-de-moedas/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── logo.png
    ├── Real.png
    ├── USD.png
    ├── Euro.png
    ├── Bitcoin.png
    └── seta.png
```

## 🚀 Como rodar

Baixe o projeto e abra o arquivo `index.html` no navegador. Não precisa instalar nada.

---

Feito por **Anderson Zyla** durante a jornada de estudos em desenvolvimento front-end. 🚀

