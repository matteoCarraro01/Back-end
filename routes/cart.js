import express from "express";
import {
    addToCart,
    getCart,
    removeFromCart
} from "../controllers/cart.js";
import verifyToken from "../middleware/authentication.js";

const router = express.Router();

router.post("/", verifyToken, addToCart);
router.get("/", verifyToken, getCart);
router.delete("/:gameId", verifyToken, removeFromCart);

export default router;