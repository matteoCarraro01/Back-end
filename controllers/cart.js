import Cart from "../models/Cart.js";

export const addToCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user.id });


        if (!cart) {
            cart = new Cart({
                userId: req.user.id,
                items: []
            });
        }

        const existingItem = cart.items.find(
            item => item.gameId === req.body.gameId
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.items.push({
                gameId: req.body.gameId,
                quantity: 1
            });
        }

        await cart.save();

        res.json(cart);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user.id });
        res.json(cart || { items: [] });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const removeFromCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user.id });

        cart.items = cart.items.filter(
            item => item.gameId !== req.params.gameId
        );

        await cart.save();

        res.json(cart);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};