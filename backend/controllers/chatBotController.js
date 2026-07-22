

const Groq = require('groq-sdk');
// const dotenv = require('dotenv');
// dotenv.config();
const foodModel = require("../models/foodModel");
// const { model, Model } = require('mongoose');

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

const chatBotController = async (req, res) => {
    try {
        console.log("Recommend route hit");
        const { message } = req.body;
        if (!message) {
            return res.status(400).json({ reply: "Please write your question." });
        }

        const foods = await foodModel.find().populate('resturant');
        if (foods.length === 0) {
            return res.json({ reply: "No foods are available right now." });
        }

        const foodList = foods
            .map((x, i) =>
                `${i + 1}. ${x.title} - Price: ₹${x.price} -  Restaurant:${x.resturant.title}`
            ).join("\n");

        const prompt = `
You are a Food Delivery and Restaurant Recommendation Chatbot.

Customer query: ${message}

Available food items:
${foodList}

Rules:
- Recommend only food items from the available food list.
- Do not generate SQL queries.
- Do not explain database structure.
- Reply in simple and friendly English.
- If the customer asks for breakfast, lunch, dinner, snacks, dessert, or drinks, suggest relevant items.
- If the customer asks for spicy, healthy, vegetarian, vegan, or budget-friendly food, recommend matching items only.
- Mention food name, category, price, and short description clearly.
- If multiple options match, recommend the top 3-5 items.
- If no matching food is available, politely inform the customer.
- Keep the response short and engaging.
`;

        const chat = await groq.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
        });
        res.json({
            reply: chat.choices[0].message.content,
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            reply: "Something went wrong. Please try again.",
        });
    }


};

module.exports = chatBotController;