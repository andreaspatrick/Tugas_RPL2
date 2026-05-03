const data = require('../data/data');

exports.getAllUsers = (req, res) => {
    res.json(data.users);
};

exports.getUserById = (req, res) => {
    const user = data.users.find(u => u.id == req.params.id);
    res.json(user || { message: "User tidak ditemukan" });
};

exports.createUser = (req, res) => {
    const newUser = {
        id: data.users.length + 1,
        nama: req.body.nama,
        umur: req.body.umur
    };
    data.users.push(newUser);
    res.json(newUser);
};

exports.updateUser = (req, res) => {
    const user = data.users.find(u => u.id == req.params.id);
    if (user) {
        user.nama = req.body.nama;
        user.umur = req.body.umur;
        res.json(user);
    } else {
        res.json({ message: "User tidak ditemukan" });
    }
};

exports.deleteUser = (req, res) => {
    data.users = data.users.filter(u => u.id != req.params.id);
    res.json({ message: "User dihapus" });
};

exports.searchUser = (req, res) => {
    const hasil = data.users.filter(u =>
        u.nama.toLowerCase().includes(req.params.nama.toLowerCase())
    );
    res.json(hasil);
};

exports.countUser = (req, res) => {
    res.json({ total: data.users.length });
};