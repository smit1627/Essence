const express = require('express');
const { ProductCreate, getAllProducts, getProductById } = require('../Controller/productController');
const { createCategory, getAllCategories, getCategoryById } = require('../Controller/CategoryController');
const { jwtAuthMiddleware } = require('../jwt');
const { register, login } = require('../Controller/UserController');
const { addToCart, getCart, decreaseItemQuantity, removeFromCart, increaseItemQuantity } = require('../Controller/CartController');
const router = express.Router();

// Product Routes

router.post('/productAdd', jwtAuthMiddleware, ProductCreate)
router.get('/products', getAllProducts)
router.get('/product/:id', getProductById)

// Category Routes

router.post('/createCategory', jwtAuthMiddleware, createCategory)
router.get('/getCategories', getAllCategories)
router.get('/getCategory/:id', getCategoryById)

// User Routes

router.post('/register', register)
router.post('/login', login)

// Cart Routes

router.post('/addToCart', jwtAuthMiddleware, addToCart);
router.get('/getCart', jwtAuthMiddleware, getCart);
router.post('/decreaseItemQuantity', jwtAuthMiddleware, decreaseItemQuantity);
router.post('/increaseItemQuantity', jwtAuthMiddleware, increaseItemQuantity);
router.post('/removeFromCart', jwtAuthMiddleware, removeFromCart);

module.exports = router;