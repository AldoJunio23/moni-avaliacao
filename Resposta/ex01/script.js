document.getElementById('load-data').addEventListener('click', () => {
    // URL da API de onde vamos buscar os dados
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';
    const resultElement = document.getElementById('result');

    resultElement.textContent = 'Carregando...';

    // 1. A função fetch é chamada com a URL da API como argumento.
    // ela retorna uma Promise.
    fetch(apiUrl)
        // 2. O primeiro .then() e executado quando a Promise da requisição é resolvida.
        //ele recebe um objeto Response. Precisamos converter o corpo da resposta para JSON.
        //o método .json() também retorna uma Promise.
        .then(response => {
            // Se a resposta não for bem-sucedida (ex: erro 404, 500), lançamos um erro.
            if (!response.ok) {
                throw new Error('A requisição falhou com o status: ' + response.status);
            }
            return response.json();
        })
        // 3. o segundo .then() é executado quando a Promise do .json() é resolvida.
        // Agora temos os dados (neste caso, um array de usuários) prontos para serem usados.
        .then(data => {
            // Exibimos os dados formatados no elemento <pre>
            // JSON.stringify formata o objeto JSON para uma string legível.
            resultElement.textContent = JSON.stringify(data, null, 2);
        })
        // 4. O .catch() é executado se qualquer uma das Promises anteriores for rejeitada
        // (ex: erro de rede, falha na conversão para JSON).
        .catch(error => {
            console.error('Houve um problema com a requisição fetch:', error);
            resultElement.textContent = 'Erro ao buscar os dados: ' + error.message;
        });
});