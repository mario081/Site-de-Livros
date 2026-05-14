// Dados de livros da livraria
const livros = [
  { 
    titulo: "Dom Casmurro", 
    capa: "img/dom-casmurro.jpg", 
    autor: "Machado de Assis", 
    categoria: "Romance", 
    estoque: 4 
  },
  { 
    titulo: "1984", 
    capa: "img/1984.jpg", 
    autor: "George Orwell", 
    categoria: "Ficção Científica", 
    estoque: 6 
  },
  { 
    titulo: "Harry Potter e a Pedra Filosofal", 
    capa: "img/harry_potter_pedra_filosofal.jpg", 
    autor: "J.K. Rowling", 
    categoria: "Fantasia", 
    estoque: 8 
  },
  { 
    titulo: "O Pequeno Príncipe", 
    capa: "img/O-pequeno-príncipe.jpg", 
    autor: "Antoine de Saint-Exupéry", 
    categoria: "Fantasia", 
    estoque: 5 
  },
  { 
    titulo: "Jujutsu Kaisen 0", 
    capa: "img/Jujutsu.jpg", 
    autor: "Gege Akutami", 
    categoria: "Negócios", 
    estoque: 3 
  },
  { 
    titulo: "One Piece", 
    capa: "img/one-piece.jpg", 
    autor: "Eiichiro Oda", 
    categoria: "Autoajuda", 
    estoque: 2 
  },
];

const listaLivrosElemento = document.getElementById("lista-livros");
const campoBusca = document.getElementById("campo-busca");
const mensagemNenhum = document.getElementById("mensagem-nenhum");
const botaoTema = document.getElementById("botao-tema");

function criarCardLivro(livro) {
  const card = document.createElement("article");
  card.classList.add("card-livro");

  const capa = document.createElement("img");
  capa.src = livro.capa;
  capa.alt = `Capa do livro ${livro.titulo}`;
  capa.classList.add("capa-livro");

  const titulo = document.createElement("h3");
  titulo.textContent = livro.titulo;

  const autor = document.createElement("p");
  autor.textContent = `Autor: ${livro.autor}`;

  const categoria = document.createElement("p");
  categoria.textContent = `Categoria: ${livro.categoria}`;

  const estoque = document.createElement("p");
  estoque.textContent =
    livro.estoque > 0 ? `Em estoque: ${livro.estoque}` : "Esgotado";

  card.appendChild(capa);
  card.appendChild(titulo);
  card.appendChild(autor);
  card.appendChild(categoria);
  card.appendChild(estoque);

  return card;
}

function renderizarLivros(lista) {
  listaLivrosElemento.innerHTML = "";

  lista.forEach((livro) => {
    const card = criarCardLivro(livro);
    listaLivrosElemento.appendChild(card);
  });

  if (lista.length === 0) {
    mensagemNenhum.classList.remove("oculto");
  } else {
    mensagemNenhum.classList.add("oculto");
  }
}

// Renderiza todos os livros ao carregar
renderizarLivros(livros);

// Filtro de busca por título
campoBusca.addEventListener("input", (evento) => {
  const termo = evento.target.value.toLowerCase();

  const livrosFiltrados = livros.filter((livro) =>
    livro.titulo.toLowerCase().includes(termo)
  );

  renderizarLivros(livrosFiltrados);
});

// Dark mode
botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const modoAtivo = document.body.classList.contains("dark-mode");
  botaoTema.textContent = modoAtivo
    ? "Desativar Dark Mode"
    : "Ativar Dark Mode";
});

