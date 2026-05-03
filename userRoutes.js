const express = require('express');
const router = express.Router();
const user = require('../controllers/userController');

router.get('/', user.getAllUsers);
router.get('/search/:nama', user.searchUser);
router.get('/count', user.countUser);
router.get('/:id', user.getUserById);

router.post('/', user.createUser);
router.put('/:id', user.updateUser);
router.delete('/:id', user.deleteUser);

module.exports = router;