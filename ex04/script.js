document.addEventListener('DOMContentLoaded', () => {
    const alunos = [
        { ra: "20230001", nome: "Ana Beatriz Souza" },
        { ra: "20230002", nome: "Bruno Henrique Lima" },
        { ra: "20230003", nome: "Carla Mendes Oliveira" },
        { ra: "20230004", nome: "Diego Santos Ferreira" },
        { ra: "20230005", nome: "Eduarda Lima Costa" },
        { ra: "20230006", nome: "Felipe Martins Rocha" }
    ];

    const listContainer = document.getElementById('student-list');

    alunos.forEach((aluno, index) => {
        listContainer.innerHTML += `<div id="aluno-${index}"
        class="student-item ${index % 2 ? 'even-row' : ''}">${aluno.nome}</div>`;
    });
});