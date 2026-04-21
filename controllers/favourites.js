import User from "../models/User.js";

export const addFavorite = async (req, res) => {
    const user = await User.findById(req.user.id);

    if (!user.favorites.includes(req.body.gameId)) {
        user.favorites.push(req.body.gameId);
    }

    await user.save();
    res.json(user.favorites);
};

export const getFavorites = async (req, res) => {
    const user = await User.findById(req.user.id);
    res.json(user.favorites);
};