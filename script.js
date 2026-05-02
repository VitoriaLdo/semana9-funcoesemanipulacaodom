const data = {
  produtos: [
    { id: 1, nome: "Dom Casmurro", preco: 29.90, categoria: "Romance", imagem: "img/dom-casmurgo.webp", descricao: "Um clássico sobre Capitu e Bentinho.", emEstoque: true },
    { id: 2, nome: "1984", preco: 59.90, categoria: "Ficção", imagem: "img/1984.jpg", descricao: "O grande irmão está de olho.", emEstoque: true },
    { id: 3, nome: "Harry Potter", preco: 39.90, categoria: "Ficção", imagem: "img/harry-potter.jpg", descricao: "O menino que sobreviveu.", emEstoque: false },
    { id: 4, nome: "Novembro 9", preco: 29.90, categoria: "Romance", imagem: "img/novembro-9.jpg", descricao: "Uma história de amor e datas.", emEstoque: true },
    { id: 5, nome: "O Hobbit", preco: 59.90, categoria: "Ficção", imagem: "img/o-hobbit.jpg", descricao: "Lá e de volta outra vez.", emEstoque: true },
    { id: 6, nome: "O Morro dos Ventos Uivantes", preco: 39.90, categoria: "Romance", imagem: "img/o-morro-dos-ventos-uivantes.jpg", descricao: "Paixão e vingança.", emEstoque: true },
    { id: 7, nome: "Os Miseráveis", preco: 39.90, categoria: "Romance", imagem: "img/os-miseraveis.jpg", descricao: "A luta de Jean Valjean.", emEstoque: true },
    { id: 8, nome: "O Alquimista", preco: 39.90, categoria: "Ficção", imagem: "img/o-alquimista.jpg", descricao: "Siga sua lenda pessoal.", emEstoque: false }
  ]
};

function formatPrice(preco) {
  return `R$ ${preco.toFixed(2)}`;
}

function createProductCard(produto) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.setAttribute("data-id", produto.id);
  
  card.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";

  card.innerHTML = `
    <img src="${produto.imagem}" alt="${produto.nome}">
    <h3>${produto.nome}</h3>
    <p><strong>Categoria:</strong> ${produto.categoria}</p>
    <p>${formatPrice(produto.preco)}</p>
  `;

  const btnDetails = document.createElement("button");
  btnDetails.innerText = "Ver Detalhes";
  btnDetails.addEventListener("click", () => showProductDetails(produto));

  const btnHighlight = document.createElement("button");
  btnHighlight.innerText = "Destacar";
  btnHighlight.addEventListener("click", () => card.classList.toggle("highlight"));

  card.appendChild(btnDetails);
  card.appendChild(btnHighlight);

  return card;
}

function renderProducts(lista) {
  const container = document.getElementById("product-list");
  container.innerHTML = ""; 
  
  lista.forEach(produto => {
    container.appendChild(createProductCard(produto));
  });

  const allCards = document.querySelectorAll(".card");
  allCards.forEach(card => {
    console.log("Card ID renderizado:", card.getAttribute("data-id"));
  });
}

function renderCategories() {
  const select = document.querySelector("#category");
  const categoriasUnicas = ["Todas", ...new Set(data.produtos.map(p => p.categoria))];
  
  select.innerHTML = categoriasUnicas.map(cat => `<option value="${cat}">${cat}</option>`).join("");
}

function showProductDetails(produto) {
  const detailsArea = document.getElementById("product-details");
  const status = produto.emEstoque ? "Em estoque" : "Esgotado";
  
  detailsArea.innerHTML = `
    <h3>Detalhes: ${produto.nome}</h3>
    <p><strong>Categoria:</strong> ${produto.categoria}</p>
    <p><strong>Descrição:</strong> ${produto.descricao}</p>
    <p><strong>Status:</strong> ${status}</p>
    <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>
  `;
}

function filterProducts() {
  const searchInput = document.querySelector("#search").value.toLowerCase();
  const categorySelect = document.querySelector("#category").value;

  const filtrados = data.produtos.filter(p => {
    const buscaOk = p.nome.toLowerCase().includes(searchInput);
    const categoriaOk = categorySelect === "Todas" || p.categoria === categorySelect;
    return buscaOk && categoriaOk;
  });

  renderProducts(filtrados);
}

document.querySelector("#search").addEventListener("input", filterProducts);
document.querySelector("#category").addEventListener("change", filterProducts);
document.querySelector("#btnRender").addEventListener("click", () => renderProducts(data.produtos));

renderCategories();
renderProducts(data.produtos);