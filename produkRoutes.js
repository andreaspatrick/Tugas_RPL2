const express = require('express');
const router = express.Router();
const produk = require('../controllers/produkController');

router.get('/', produk.getAllProduk);
router.get('/:id', produk.getProdukById);
router.post('/', produk.createProduk);

module.exports = router;