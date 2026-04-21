import express from "express";
import { addFavorite, getFavorites } from "../controllers/favourites.js";
import verifyToken from "../middleware/authentication.js";

const router = express.Router();


router.post("/", verifyToken, addFavorite);
router.get("/", verifyToken, getFavorites);

export default router;