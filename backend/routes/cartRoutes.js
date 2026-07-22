const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { addToCartController, getCartController, removeFromCartController, clearCartController } = require('../controllers/cartController');
const router = express.Router();

router.post('/add', authMiddleware, addToCartController);

router.get('/get', authMiddleware, getCartController);

router.delete('/remove/:foodId', authMiddleware, removeFromCartController);

router.delete('/clear', authMiddleware, clearCartController);

module.exports = router;