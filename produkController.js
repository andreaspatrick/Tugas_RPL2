const data = require('../data/data');

exports.getAllProduk = (req, res) => {
    res.json(data.produk);
};

exports.getProdukById = (req, res) => {
    const p = data.produk.find(p => p.id == req.params.id);
    res.json(p || { message: "Produk tidak ditemukan" });
};

exports.createProduk = (req, res) => {
    const newProduk = {
        id: data.produk.length + 1,
        nama: req.body.nama
    };
    data.produk.push(newProduk);
    res.json(newProduk);
};