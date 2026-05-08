require('dotenv').config();
const express = require('express'); //Importa o framework Express para criar o servidor web
const { connect } = require('./src/config/database'); //Realiza a conexão com o arquivo de config do DB
const userRoutes = require('./src/routes/userRoutes'); //Importa as rotas de usuário. URL e requisições
const teamRoutes = require('./src/routes/teamRoutes');
const playerRoutes = require('./src/routes/playerRoutes');
const gameRoutes = require('./src/routes/gameRoutes');


const app = express(); //Define a variável app como uma instância do Express, que será usada para configurar o servidor e as rotas

app.use(express.json()); //Configura o Express para usar o middleware express.json(), que permite que o servidor entenda e processe requisições com corpo em formato JSON. Isso é essencial para lidar com dados enviados pelo cliente, como informações de usuários, em formato JSON.

// Conectar ao banco de dados
connect();

// Rotas
app.use(userRoutes); //Configura o Express para usar as rotas definidas no arquivo userRoutes. Isso significa que todas as requisições que correspondem às rotas definidas em userRoutes serão tratadas por esse middleware. Por exemplo, se userRoutes define uma rota GET para '/users', então quando uma requisição GET for feita para '/users', ela será processada pelo controlador correspondente definido em userController.js.
app.use(teamRoutes);
app.use(playerRoutes);
app.use(gameRoutes);

// Iniciar o servidor
const PORT = 3000; //Por que essa variável foi definida? Não é mais comum usar o listen(,3000)?
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});