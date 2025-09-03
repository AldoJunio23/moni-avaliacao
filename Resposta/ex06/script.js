document.addEventListener('DOMContentLoaded', () => {

    const atletas = [
        { "id": 1, "nome": "Ana Souza", "modalidade": "Atletismo" },
        { "id": 2, "nome": "Carlos Mendes", "modalidade": "Natação" }
    ];

    const searchButton = document.getElementById('search-btn');
    const nameInput = document.getElementById('athlete-name');

    searchButton.addEventListener('click', () => {
        // .trim() -> tira os espaços 
        // .toLowerCase() -> deixa todas as letras em minisculo
        const searchTerm = nameInput.value.trim().toLowerCase();

        const atletaEncontrado = atletas.find(atleta =>
            atleta.nome.toLowerCase() === searchTerm
        );

        if (atletaEncontrado) {
            alert(`Atleta cadastrado. Modalidade: ${atletaEncontrado.modalidade}`);
        } else {
            alert('Atleta não cadastrado.');
        }
    });
});