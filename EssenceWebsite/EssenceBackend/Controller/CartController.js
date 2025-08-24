const { CartUser } = require("../Schema/CartSchema");

exports.addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const userId = req.user.id;
        console.log("Add to cart route hit", userId, productId, quantity);

        // Check if the user already has a cart
        let cart = await CartUser.findOne({ userId });

        if (cart) {
            // Cart exists, check if product already in cart
            const existingItem = cart.items.find(item => item.productId.toString() === productId);
            if (existingItem) {
                // Decide on the behavior you want:
                // Option 1: Replace quantity completely
                existingItem.quantity = quantity;

                // Option 2: Add specified quantity to existing
                // existingItem.quantity += quantity;

                // Option 3: If you want to set a maximum quantity
                // existingItem.quantity = Math.min(existingItem.quantity + quantity, MAX_QUANTITY);
            } else {
                // Product not in cart, add new item
                cart.items.push({ productId, quantity });
            }
        } else {
            // No cart exists, create new cart
            cart = new CartUser({
                userId,
                items: [{ productId, quantity }]
            });
        }

        // Save the cart (whether new or updated)
        const updatedCart = await cart.save();

        // Populate the cart with user and product details
        const populatedCart = await CartUser.findById(updatedCart._id)
            .populate('userId')
            .populate('items')

        res.status(200).json(populatedCart);
    } catch (error) {
        console.error("Error adding to cart:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

exports.getCart = async (req, res) => {
    try {
        const userId = req.user.id;
        console.log("Get cart route hit", userId);

        const cart = await CartUser.findOne({ userId })
            .populate('userId')

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        res.status(200).json({
            message: "Cart fetched successfully",
            cart
        });

    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
        console.log(error.message);
    }
}