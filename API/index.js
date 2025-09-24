const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API Techman2025 rodando pela src/index.js!');
});

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});



module.exports = {
    };