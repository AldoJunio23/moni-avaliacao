// Aguarda o DOM ser completamente carregado para executar o script
document.addEventListener('DOMContentLoaded', () => {

    // Dados do usuário em um objeto Javascript
    const usuario = {
        nome: "Pedro da Silva",
        email: "pedro@gmail.com",
        idade: 15
    };

    //Seleciona os elementos do formulário pelos seus IDs
    const campoNome = document.getElementById('nome');
    const campoEmail = document.getElementById('email');
    const campoIdade = document.getElementById('idade');

    // Atribui os valores do objeto aos campos do formulário
    campoNome.value = usuario.nome;
    campoEmail.value = usuario.email;
    campoIdade.value = usuario.idade;

    console.log(campoEmail.value, campoEmail.value, campoIdade.value)
});