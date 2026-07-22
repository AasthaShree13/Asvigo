const express = require('express');
const router = express.Router();
const RazorPay = require('razorpay');
const crypto = require("crypto");
const dotenv = require('dotenv');
const orderModel = require('../models/orderModel');
const foodModel = require('../models/foodModel');
dotenv.config()

const razorpay = new RazorPay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

router.post('/create-order', async (req, res) => {
    try {
        const { foods } = req.body;
        const buyer = req.body.id; // middleware se
        let sameResto = null;
        let total = 0;
        for (const id of foods) {
            const food = await foodModel.findById(id);
            if (!food) {
                return res.status(500).send({
                    success: false,
                    message: "food not found",
                });
            }
            if (sameResto && String(food.resturant) !== sameResto) {
                return res.status(500).send({
                    success: false,
                    message: "use foods from one restaurant only",
                });
            }
            sameResto = String(food.resturant);
            total += food.price;
        }
        total += 40;
        const option = {
            amount: total * 100,
            currency: "INR",
            receipt: "receipt_" + Date.now(),
            notes: {
                buyer,
                restaurant: sameResto
            }
        };
        const order = await razorpay.orders.create(option);
        res.json({
            key: process.env.RAZORPAY_KEY_ID,
            order,
            total
        });
    } catch (err) {
        console.log("error in payment creation", err);
        res.status(500).send({
            success: false,
            message: "error in payment creation api",
            err
        })
    }
});

//verify payment and save order
router.post('/verify-payment', async (req, res) => {
    try {
        const {
            buyer,
            foods,

            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;
        //const buyer = req.body.id;
        let total = 0;

        let restaurant = null;

        for (const id of foods) {
            const food = await foodModel.findById(id);
            total += food.price;
            if (!restaurant) {
                restaurant = food.resturant;
            }
        }
        total += 40

        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const existingOrder = await orderModel.findOne({
            razorpayPaymentId: razorpay_payment_id
        });

        if (existingOrder) {
            return res.status(400).json({
                success: false,
                message: "Payment already verified."
            });
        }

        //signature verify
        const expectedsignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");

        if (expectedsignature !== razorpay_signature) {
            return res.status(400).json({ message: "payment fail" });
        }

        const order = await orderModel.create({
            buyer,
            foods,
            total,
            paymentMode: "Razorpay",
            paymentStatus: "Paid",
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
            restaurant
        });
        res.status(200).json({
            success: true,
            message: "payment successfull",
            order
        });
    } catch (err) {
        console.log(err);
        return res.status(500).send({
            sucess: false,
            message: 'error in verify payment api',
            err
        })
    }
});

module.exports = router;