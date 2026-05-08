const mongoose = require('mongoose'); //Importa a biblioteca Mongoose, que é um ODM (Object Data Modeling) para MongoDB. Ele facilita a interação com o banco de dados MongoDB, permitindo definir esquemas e modelos para os dados.

async function connect() {
    await mongoose.connect(process.env.DB_URI); //Estabelece uma conexão com o banco de dados MongoDB usando a URL fornecida. A URL inclui o endereço do servidor MongoDB (
    console.log('Connected to MongoDB');
}

module.exports = { connect }; //Exporta a função connect para que ela possa ser usada em outros arquivos, como em server.js, onde a conexão com o banco de dados é estabelecida antes de iniciar o servidor.