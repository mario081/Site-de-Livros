# 📚 Livraria Página Virada

Site estático de uma livraria fictícia, desenvolvido com **HTML**, **CSS** e **JavaScript puro** (sem frameworks ou dependências). Exibe um catálogo de livros em destaque, com busca por título, categorias e formulário de newsletter.

## Funcionalidades

- **Listagem de livros** com capa, título, autor, categoria e estoque disponível.
- **Busca em tempo real** por título do livro.
- **Dark mode** com alternância via botão no cabeçalho.
- **Seção de categorias** (Ficção Científica, Romance, Fantasia, Negócios, Autoajuda).
- **Formulário de newsletter** para captura de nome e e-mail.
- Layout **responsivo**, adaptado para telas menores e maiores (breakpoint em 768px).

## Estrutura do projeto

\`\`\`
Site-de-Livros/
├── index.html      # Estrutura da página (header, seções de destaques, categorias e newsletter)
├── style.css        # Estilos, incluindo o tema escuro (dark mode)
├── script.js         # Dados dos livros e lógica (renderização, busca, dark mode)
├── img/               # Imagens das capas dos livros
│   ├── 1984.jpg
│   ├── Harry_Potter_Pedra_Filosofal.jpg
│   ├── O-pequeno-príncipe.jpg
│   ├── dom-casmurro.jpg
│   ├── jujutsu.jpg
│   ├── one-piece.jpg
│   └── orgulho.jpg
└── .vscode/
    └── settings.json
\`\`\`

## Como funciona

- Os livros são definidos como um array de objetos em `script.js` (título, capa, autor, categoria, estoque).
- A função `criarCardLivro` monta dinamicamente o card de cada livro e `renderizarLivros` insere os cards na página.
- O campo de busca (`#campo-busca`) filtra a lista pelo título digitado, atualizando a exibição em tempo real.
- O botão de tema (`#botao-tema`) alterna a classe `dark-mode` no `<body>`, ativando o CSS do tema escuro.

## Como executar

Por ser um projeto 100% estático (sem build ou dependências), basta abrir o arquivo `index.html` diretamente no navegador, ou servir a pasta com um servidor local, por exemplo:

\`\`\`bash
# Usando Python
python3 -m http.server 8000

# Ou usando a extensão Live Server do VS Code
\`\`\`

Depois acesse `http://localhost:8000` no navegador.

## Tecnologias

- HTML5
- CSS3 (Flexbox, media queries)
- JavaScript (Vanilla JS, manipulação de DOM)
