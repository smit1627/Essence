const { default: mongoose } = require("mongoose");

const cartItemSchema = new mongoose.Schema({
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true, default: 1 }
})

const cartUserSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    items: [cartItemSchema]
})

const CartItem = mongoose.model('CartItem', cartItemSchema);
const CartUser = mongoose.model('CartUser', cartUserSchema);

module.exports = { CartItem, CartUser };