const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
    {
        buyer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true,
            unique: true,
        },

        foods: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "food",
            },
        ],
    },
    { timestamps: true }
);

module.exports = mongoose.model("cart", cartSchema);