
// Importa o módulo http do Node.js
const { createServer } = require('node:http');

// Cria o servidor
const app = createServer((request, response) => {
    response.writeHead(200, { "Content-Type": "text/plain" });
    response.end("Hello NodeJs");
});

// Define a porta e começa a escutar
app.listen(3000, () => {
    console.log("Servidor executando na porta 3000...");
});

