document.addEventListener('DOMContentLoaded', () => {

    const produtos = [
        { "id": 1, "nome": "Camiseta Branca", "preco": 39.90, "imagem": "camiseta.png" },
        { "id": 2, "nome": "Calça Jeans", "preco": 89.90, "imagem": "calca.png" }
    ];

    const searchButton = document.getElementById('search-btn');
    const nameInput = document.getElementById('product-name');

    searchButton.addEventListener('click', () => {
        // .trim() -> tira os espaços 
        // .toLowerCase() -> deixa todas as letras em minisculo
        
        const searchTerm = nameInput.value.trim().toLowerCase();

        const produtoEncontrado = produtos.find(produto =>
            produto.nome.toLowerCase() === searchTerm
        );

        if (produtoEncontrado) {
            alert(`Valor: R$ ${produtoEncontrado.preco}`);
        } else {
            alert('Produto não encontrado.');
        }
    });
});