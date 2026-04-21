const cartSchema = new mongoose.Schema({
    userId: String,
    items: [
        {
            gameId: String,
            quantity: Number
        }
    ]
});