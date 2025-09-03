document.addEventListener('DOMContentLoaded', () => {

    const cursos = [
        {
            "nome": "Desenv. Sistemas",
            "codigo": "39"
        },
        {
            "nome": "Informática",
            "codigo": "19"
        },
        {
            "nome": "Alimentos",
            "codigo": "16"
        },
        {
            "nome": "Enfermagem",
            "codigo": "18"
        }
    ];

    // Seleciona o elemento <select>
    const selectElement = document.getElementById('cursos-select');

    // Itera sobre o array de cursos
    cursos.forEach(curso => {
        const option = document.createElement('option');

        // Define o valor da opção (o que é enviado para o servidor)
        option.value = curso.codigo;
        
        // Define o texto visível da opção (o que o usuário vê)
        option.textContent = curso.nome;

        // Adiciona a nova opção ao <select>
        selectElement.appendChild(option);
    });
});