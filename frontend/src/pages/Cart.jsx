import React, { useEffect, useMemo, useState } from "react";
import api from "../utils/api";
import { Link, useNavigate } from "react-router-dom";
import {
    ShoppingCartIcon,
    TrashIcon,
    ArrowLeftIcon,
} from "@heroicons/react/24/outline";

const Cart = () => {
    const navigate = useNavigate();

    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const [removing, setRemoving] = useState("");


    // Fetch Cart


    const getCart = async () => {
        try {
            setLoading(true);

            const res = await api.get("/cart/get");

            setCart(res.data.cart?.foods || []);
        } catch (err) {
            console.log(err);
            setCart([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getCart();
    }, []);


    // Remove Item


    const removeFood = async (id) => {
        const confirmDelete = window.confirm(
            "Remove this item from cart?"
        );

        if (!confirmDelete) return;

        try {
            setRemoving(id);

            const res = await api.delete(`/cart/remove/${id}`);

            alert(res.data.message);

            getCart();
        } catch (err) {
            console.log(err);

            alert(
                err.response?.data?.message ||
                "Unable to remove item."
            );
        } finally {
            setRemoving("");
        }
    };


    // Total Price


    const total = useMemo(() => {
        return cart.reduce(
            (sum, item) => sum + Number(item.price),
            0
        );
    }, [cart]);


    // Delivery Charge


    const deliveryCharge = cart.length > 0 ? 40 : 0;


    // Grand Total


    const grandTotal = total + deliveryCharge;


    // Checkout


    const proceedToCheckout = () => {
        navigate("/checkout", {
            state: {
                foods: cart,
                total: grandTotal,
            },
        });
    };
    return (
        <div className="min-h-screen bg-[#0F172A] px-4 py-8 text-white">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}

                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="flex items-center gap-3 text-4xl font-bold">
                            <ShoppingCartIcon className="h-10 w-10 text-[#FF6B35]" />
                            My Cart
                        </h1>

                        <p className="mt-2 text-slate-400">
                            {cart.length} {cart.length === 1 ? "Item" : "Items"} in your cart
                        </p>
                    </div>

                    <Link
                        to="/home"
                        className="
              flex items-center gap-2
              rounded-xl
              border border-slate-700
              px-5 py-3
              transition
              hover:border-[#FF6B35]
              hover:text-[#FF6B35]
            "
                    >
                        <ArrowLeftIcon className="h-5 w-5" />
                        Continue Shopping
                    </Link>
                </div>

                {/* Loading */}

                {loading ? (

                    <div className="grid gap-6 lg:grid-cols-3">

                        <div className="space-y-5 lg:col-span-2">

                            {[1, 2, 3].map((x) => (

                                <div
                                    key={x}
                                    className="
                    h-40
                    animate-pulse
                    rounded-2xl
                    bg-slate-800
                  "
                                />

                            ))}

                        </div>

                        <div
                            className="
                h-80
                animate-pulse
                rounded-2xl
                bg-slate-800
              "
                        />

                    </div>

                ) : cart.length === 0 ? (

                    /* Empty Cart */

                    <div
                        className="
              flex
              flex-col
              items-center
              justify-center
              rounded-3xl
              border
              border-dashed
              border-slate-700
              py-24
            "
                    >
                        <ShoppingCartIcon className="h-24 w-24 text-slate-500" />

                        <h2 className="mt-6 text-3xl font-bold">
                            Your Cart is Empty
                        </h2>

                        <p className="mt-2 text-slate-400">
                            Looks like you haven't added any food yet.
                        </p>

                        <Link
                            to="/restaurants"
                            className="
                mt-8
                rounded-xl
                bg-[#FF6B35]
                px-8
                py-3
                font-semibold
                transition
                hover:bg-orange-600
              "
                        >
                            Browse Restaurants
                        </Link>
                    </div>

                ) : (

                    <div className="grid gap-8 lg:grid-cols-3">

                        {/* LEFT */}

                        <div className="space-y-6 lg:col-span-2">

                            {cart.map((food) => (

                                <div
                                    key={food._id}
                                    className="
                    flex
                    flex-col
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-700
                    bg-slate-800
                    shadow-xl

                    md:flex-row
                  "
                                >

                                    {/* IMAGE */}

                                    <img
                                        src={`http://localhost:8888/${food.imgUrl}`}
                                        alt={food.title}
                                        className="
                      h-60
                      w-full
                      object-cover

                      md:h-52
                      md:w-60
                    "
                                    />

                                    {/* CONTENT */}

                                    <div
                                        className="
                      flex
                      flex-1
                      flex-col
                      justify-between
                      p-6
                    "
                                    >

                                        <div>

                                            <h2 className="text-2xl font-bold">
                                                {food.title}
                                            </h2>

                                            <p className="mt-2 text-slate-400">
                                                {food.description}
                                            </p>

                                            <p className="mt-3 text-sm text-slate-500">
                                                Restaurant
                                            </p>

                                            <h4 className="font-semibold text-[#FF6B35]">
                                                {food.resturant?.title}
                                            </h4>

                                        </div>

                                        <div className="mt-6 flex items-center justify-between">

                                            <span className="text-3xl font-bold text-green-400">
                                                ₹{food.price}
                                            </span>

                                            <button
                                                onClick={() => removeFood(food._id)}
                                                disabled={removing === food._id}
                                                className="
                          flex
                          items-center
                          gap-2
                          rounded-xl
                          bg-red-500
                          px-5
                          py-3
                          font-semibold
                          transition
                          hover:bg-red-600
                          disabled:opacity-60
                        "
                                            >
                                                <TrashIcon className="h-5 w-5" />

                                                {removing === food._id
                                                    ? "Removing..."
                                                    : "Remove"}
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))}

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

                                <div className="mt-6 space-y-4">

                                    <div className="flex justify-between text-slate-300">
                                        <span>Items</span>
                                        <span>{cart.length}</span>
                                    </div>

                                    <div className="flex justify-between text-slate-300">
                                        <span>Subtotal</span>
                                        <span>₹{total}</span>
                                    </div>

                                    <div className="flex justify-between text-slate-300">
                                        <span>Delivery Fee</span>
                                        <span>₹{deliveryCharge}</span>
                                    </div>

                                    <hr className="border-slate-700" />

                                    <div className="flex justify-between text-2xl font-bold">

                                        <span>Total</span>

                                        <span className="text-[#FF6B35]">
                                            ₹{grandTotal}
                                        </span>

                                    </div>

                                </div>

                                <button
                                    onClick={proceedToCheckout}
                                    className="
                    mt-8
                    w-full
                    rounded-xl
                    bg-[#FF6B35]
                    py-4
                    text-lg
                    font-semibold
                    text-white
                    transition
                    hover:bg-orange-600
                  "
                                >
                                    Proceed to Checkout
                                </button>

                                <p className="mt-4 text-center text-sm text-slate-400">
                                    Secure Checkout • COD & Razorpay Supported
                                </p>

                            </div>

                        </div>

                    </div>

                )}

            </div>
        </div>
    );
};

export default Cart;