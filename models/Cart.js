import mongoose from "mongoose";




const cartSchema = new mongoose.Schema({
    userId: String,
    items: [
        {
            gameId: String,
            quantity: Number
        }
    ]
});


export default mongoose.model("Cart", cartSchema);