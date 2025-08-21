// 1. Importar o Express
const express = require('express');

// 2. Cria uma instância do Express
const app = express();

// 3. Define a porta onde a API irá rodar
const port = 3000;

// Array para armazenar os dados em memória
let dados = [];

// 4. Middleware para permitir que o servidor lide com requisições no formato Json
app.use(express.json());

// 5. Criação da rota GET na raiz ('/') que responde com uma mensagem simples
app.get('/', (req, res) => {
    res.send('Bem Vindo a minha API');
});


// Rota POST para receber e armazenar dados
app.post('/cadastro', (req, res) => {
    const { nomeprod, qtde } = req.body;

    // Validação para garantir que os campos foram enviados
    if (!nomeprod || !qtde) {
        return res.status(400).json({ error: 'Informe nomeprod e qtde' });
    }

    const novo = { nomeprod, qtde };
    
    // Adiciona o novo objeto ao array 'dados'
    dados.push(novo); 

    // Envia uma resposta de sucesso
    res.status(201).json({ message: 'Dados salvos com sucesso!', cadastro: novo });
    
    // Opcional: Mostra no console do servidor os dados atuais
    console.log(dados);
});

// ROTA GET PARA CONSULTAR TODOS OS DADOS SALVOS
app.get('/cadastroprod', (req, res) => {
    // Simplesmente retorna o array 'dados' completo em formato JSON
    res.status(200).json(dados);
});

// 6. Inicia o Servidor e define que ele deva rodar na porta especificada
app.listen(port, () => {
    // CORREÇÃO: Usar crases (`) para a interpolação da variável 'port'
    console.log(`Servidor rodando na porta ${port}`);
});