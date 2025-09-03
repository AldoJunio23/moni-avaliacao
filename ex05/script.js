document.addEventListener('DOMContentLoaded', () => {

    const estados = [
        { "nome": "São Paulo", "sigla": "SP" },
        { "nome": "Rio de Janeiro", "sigla": "RJ" },
        { "nome": "Minas Gerais", "sigla": "MG" },
        { "nome": "Espírito Santo", "sigla": "ES" }
    ];

    const selectElement = document.getElementById('estados-select');

    estados.forEach(estado => {
        const option = document.createElement('option');
        // Atribui a sigla ao atributo VALUE
        option.value = estado.sigla;
        // Atribui o nome ao texto visível
        option.textContent = estado.nome;
        selectElement.appendChild(option);
    });
});