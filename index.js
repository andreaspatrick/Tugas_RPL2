const express = require('express');
const app = express();
const PORT = 3000;

const userRoutes = require('./routes/userRoutes');
const produkRoutes = require('./routes/produkRoutes');

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: "API Express jalan!" });
});

app.get('/about', (req, res) => {
    res.json({ nama: "API Mahasiswa", versi: "1.0" });
});

app.get('/status', (req, res) => {
    res.json({ status: "OK", waktu: new Date() });
});

app.use('/users', userRoutes);
app.use('/produk', produkRoutes);

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "123") {
        res.json({ message: "Login berhasil" });
    } else {
        res.json({ message: "Login gagal" });
    }
});

app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});