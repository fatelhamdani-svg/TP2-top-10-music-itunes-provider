const express = require('express');

const app = express();
const PORT = 3000;

// Servir les fichiers HTML, CSS et JS
app.use(express.static('public'));

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Serveur lancé sur le port ${PORT}`);
});