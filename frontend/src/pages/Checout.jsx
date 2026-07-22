import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../utils/api";
import {
    CreditCardIcon,
    BanknotesIcon,
    MapPinIcon,
    UserIcon,
    PhoneIcon,
    ShoppingBagIcon,
} from "@heroicons/react/24/outline";

const Checkout = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Receive Cart Data


    const foods = location.state?.foods || [];
    const total = location.state?.total || 0;


    // Logged In User


    const user = JSON.parse(localStorage.getItem("user"));


    // States


    const [paymentMethod, setPaymentMethod] =
        useState("COD");

    const [loading, setLoading] =
        useState(false);


    // Food IDs


    const foodIds = useMemo(() => {
        return foods.map((f) => f._id);
    }, [foods]);


    // COD Order


    const placeCODOrder = async () => {
        try {
            setLoading(true);

            const res = await api.post(
                "/order/placeOrder",
                {
                    cart: foodIds,
                    paymentMode: "COD",
                }
            );

            alert(res.data.message);

            // clear cart

            await api.delete("/cart/clear");

            navigate("/myOrders");
        } catch (err) {
            console.log(err);

            alert(
                err.response?.data?.message ||
                "Unable to place order."
            );
        } finally {
            setLoading(false);
        }
    };

    // ===========================
    // Razorpay
    // ===========================

    const payWithRazorpay = async () => {
        try {
            setLoading(true);

            // Create Razorpay Order

            const { data } = await api.post(
                "/payment/create-order",
                {
                    foods: foodIds,
                }
            );

            const options = {
                key: data.key,

                amount: data.order.amount,

                currency: data.order.currency,

                name: "Asvigo",

                description: "Food Order",

                order_id: data.order.id,

                handler: async function (response) {
                    try {
                        await api.post(
                            "/payment/verify-payment",
                            {
                                buyer: user._id,

                                foods: foodIds,

                                total,

                                razorpay_order_id:
                                    response.razorpay_order_id,

                                razorpay_payment_id:
                                    response.razorpay_payment_id,

                                razorpay_signature:
                                    response.razorpay_signature,
                            }
                        );

                        await api.delete("/cart/clear");

                        alert(
                            "Payment Successful!"
                        );

                        navigate("/myOrders");
                    } catch (err) {
                        console.log(err);

                        alert(
                            "Payment verification failed."
                        );
                    }
                },

                prefill: {
                    name: user.userName,

                    email: user.email,

                    contact: user.phone,
                },

                theme: {
                    color: "#FF6B35",
                },
            };

            const razor = new window.Razorpay(
                options
            );

            razor.open();
        } catch (err) {
            console.log(err);

            alert(
                err.response?.data?.message ||
                "Unable to start payment."
            );
        } finally {
            setLoading(false);
        }
    };

    // ===========================
    // Place Order
    // ===========================

    const placeOrder = () => {
        if (foods.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        if (paymentMethod === "COD") {
            placeCODOrder();
        } else {
            payWithRazorpay();
        }
    };

    return (
        <div className="min-h-screen bg-[#0F172A] px-4 py-8 text-white">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}

                <div className="mb-8 flex items-center gap-3">
                    <ShoppingBagIcon className="h-10 w-10 text-[#FF6B35]" />

                    <div>
                        <h1 className="text-4xl font-bold">
                            Checkout
                        </h1>

                        <p className="text-slate-400 mt-1">
                            Review your order before placing it.
                        </p>
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">

                    {/* LEFT */}

                    <div className="space-y-6 lg:col-span-2">

                        {/* Delivery Address */}

                        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6 shadow-xl">

                            <h2 className="mb-5 flex items-center gap-2 text-2xl font-bold">

                                <MapPinIcon className="h-6 w-6 text-[#FF6B35]" />

                                Delivery Address

                            </h2>

                            <div className="space-y-5">

                                <div>

                                    <label className="mb-2 block text-sm text-slate-400">
                                        Full Name
                                    </label>

                                    <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3">

                                        <UserIcon className="h-5 w-5 text-[#FF6B35]" />

                                        <span>{user.userName}</span>

                                    </div>

                                </div>

                                <div>

                                    <label className="mb-2 block text-sm text-slate-400">
                                        Phone Number
                                    </label>

                                    <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3">

                                        <PhoneIcon className="h-5 w-5 text-[#FF6B35]" />

                                        <span>{user.phone}</span>

                                    </div>

                                </div>

                                <div>

                                    <label className="mb-2 block text-sm text-slate-400">
                                        Delivery Address
                                    </label>

                                    <div className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3">

                                        {user.address}

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* Payment Method */}

                        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6 shadow-xl">

                            <h2 className="mb-6 text-2xl font-bold">
                                Select Payment Method
                            </h2>

                            <div className="space-y-4">

                                {/* COD */}

                                <label
                                    className={`
                    flex
                    cursor-pointer
                    items-center
                    justify-between
                    rounded-2xl
                    border
                    p-5
                    transition

                    ${paymentMethod === "COD"
                                            ? "border-[#FF6B35] bg-[#FF6B35]/10"
                                            : "border-slate-700 bg-slate-900"
                                        }
                  `}
                                >

                                    <div className="flex items-center gap-4">

                                        <BanknotesIcon className="h-8 w-8 text-green-400" />

                                        <div>

                                            <h3 className="font-semibold">
                                                Cash On Delivery
                                            </h3>

                                            <p className="text-sm text-slate-400">
                                                Pay when your food arrives.
                                            </p>

                                        </div>

                                    </div>

                                    <input
                                        type="radio"
                                        checked={paymentMethod === "COD"}
                                        onChange={() =>
                                            setPaymentMethod("COD")
                                        }
                                    />

                                </label>

                                {/* Razorpay */}

                                <label
                                    className={`
                    flex
                    cursor-pointer
                    items-center
                    justify-between
                    rounded-2xl
                    border
                    p-5
                    transition

                    ${paymentMethod === "Razorpay"
                                            ? "border-[#FF6B35] bg-[#FF6B35]/10"
                                            : "border-slate-700 bg-slate-900"
                                        }
                  `}
                                >

                                    <div className="flex items-center gap-4">

                                        <CreditCardIcon className="h-8 w-8 text-blue-400" />

                                        <div>

                                            <h3 className="font-semibold">
                                                Razorpay
                                            </h3>

                                            <p className="text-sm text-slate-400">
                                                UPI • Card • Wallet • Net Banking
                                            </p>

                                        </div>

                                    </div>

                                    <input
                                        type="radio"
                                        checked={paymentMethod === "Razorpay"}
                                        onChange={() =>
                                            setPaymentMethod("Razorpay")
                                        }
                                    />

                                </label>

                            </div>

                        </div>

                    </div>
                    {/* RIGHT */}

                    <div>

                        <div
                            className="
                sticky
                top-24
                rounded-3xl
                border
                border-slate-700
                bg-slate-800
                p-6
                shadow-xl
              "
                        >

                            <h2 className="text-2xl font-bold">
                                Order Summary
                            </h2>

                            <div className="mt-6 space-y-5">

                                {/* Foods */}

                                <div className="max-h-80 space-y-4 overflow-y-auto pr-2">

                                    {foods.map((food) => (

                                        <div
                                            key={food._id}
                                            className="flex items-center gap-4"
                                        >

                                            <img
                                                src={`http://localhost:8888/${food.imgUrl}`}
                                                alt={food.title}
                                                className="
                          h-16
                          w-16
                          rounded-xl
                          object-cover
                        "
                                            />

                                            <div className="flex-1">

                                                <h3 className="font-semibold">
                                                    {food.title}
                                                </h3>

                                                <p className="text-sm text-slate-400">
                                                    {food.resturant?.title}
                                                </p>

                                            </div>

                                            <span className="font-bold text-[#FF6B35]">
                                                ₹{food.price}
                                            </span>

                                        </div>

                                    ))}

                                </div>

                                <hr className="border-slate-700" />

                                {/* Price Details */}

                                <div className="space-y-3">

                                    <div className="flex justify-between text-slate-300">
                                        <span>Items</span>
                                        <span>{foods.length}</span>
                                    </div>

                                    <div className="flex justify-between text-slate-300">
                                        <span>Subtotal</span>
                                        <span>₹{total - 40}</span>
                                    </div>

                                    <div className="flex justify-between text-slate-300">
                                        <span>Delivery Fee</span>
                                        <span>₹40</span>
                                    </div>

                                    <hr className="border-slate-700" />

                                    <div className="flex justify-between text-2xl font-bold">

                                        <span>Total</span>

                                        <span className="text-[#FF6B35]">
                                            ₹{total}
                                        </span>

                                    </div>

                                </div>

                                {/* Place Order */}

                                <button
                                    onClick={placeOrder}
                                    disabled={loading}
                                    className="
                    mt-6
                    w-full
                    rounded-xl
                    bg-[#FF6B35]
                    py-4
                    text-lg
                    font-semibold
                    transition
                    hover:bg-orange-600
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                                >
                                    {loading
                                        ? "Processing..."
                                        : paymentMethod === "COD"
                                            ? "Place Order"
                                            : "Pay with Razorpay"}
                                </button>

                                <p className="text-center text-sm text-slate-400">

                                    By placing this order you agree to our
                                    Terms & Conditions.

                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default Checkout;