const cartModel = require("../models/cartModel");
const foodModel = require("../models/foodModel");

const addToCartController = async (req, res) => {
    try {
        const { foodId } = req.body;
        const userid = req.body.id;

        if (!foodId) {
            return res.status(500).send({
                success: false,
                message: "food id is required"
            });
        }

        const food = await foodModel.findById(foodId);
        if (!food) {
            return res.status(404).send({
                success: false,
                message: "Food not found"
            });
        }
        const cart = await cartModel.findOne({ buyer: userid });
        if (!cart) {
            cart = await cartModel.create({
                buyer: userid,
                foods: [foodId]
            });
            return res.status(200).send({
                success: true,
                message: "food added in cart",
                cart
            });
        }
        const alreadyInCart = cart.foods.some(
            (id) => id.toString() === foodId
        );
        if (alreadyInCart) {
            return res.status(400).send({
                success: false,
                message: "food already in cart"
            });
        }
        cart.foods.push(foodId);
        await cart.save();
        res.status(200).send({
            success: true,
            message: "food added to cart",
            cart
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "error in add to cart API"
        });
    }

};

const getCartController = async (req, res) => {

    try {

        const cart = await cartModel
            .findOne({
                buyer: req.body.id
            })
            .populate({
                path: "foods",
                populate: {
                    path: "resturant"
                }
            });

        res.status(200).send({
            success: true,
            cart
        });
    } catch (error) {

        console.log(error);

        res.status(500).send({
            success: false,
            message: "Error in get cart API",
            error
        });

    }

};

const removeFromCartController = async (req, res) => {

    try {

        const { foodId } = req.params;

        const cart = await cartModel.findOne({
            buyer: req.body.id
        });

        if (!cart) {
            return res.status(404).send({
                success: false,
                message: "Cart not found"
            });
        }

        cart.foods = cart.foods.filter(
            (id) => id.toString() !== foodId
        );

        await cart.save();

        res.status(200).send({
            success: true,
            message: "Food removed from cart"
        });
    } catch (error) {

        console.log(error);

        res.status(500).send({
            success: false,
            message: "Error in remove cart API",
            error
        });

    }

};

const clearCartController = async (req, res) => {

    try {

        const cart = await cartModel.findOne({
            buyer: req.body.id
        });

        if (!cart) {

            return res.status(404).send({
                success: false,
                message: "Cart not found"
            });

        }

        cart.foods = [];

        await cart.save();

        res.status(200).send({
            success: true,
            message: "Cart cleared successfully"
        });
    } catch (error) {

        console.log(error);

        res.status(500).send({
            success: false,
            message: "Error in clear cart API",
            error
        });

    }

};

module.exports = {
    addToCartController,
    getCartController,
    removeFromCartController,
    clearCartController
}