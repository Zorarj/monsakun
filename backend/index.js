const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
    res.json({ pesan: 'Halo dari server!' });
});

app.listen(5000, () => {
    console.log('Server jalan di port 5000');
});