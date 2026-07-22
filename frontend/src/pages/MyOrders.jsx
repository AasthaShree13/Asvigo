import React, { useEffect, useState } from "react";
import api from "../utils/api";
import {
    ClockIcon,
    CheckCircleIcon,
    ShoppingBagIcon,
    CreditCardIcon,
    BuildingStorefrontIcon,
} from "@heroicons/react/24/outline";

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch Orders
    const getOrders = async () => {
        try {
            setLoading(true);

            const res = await api.get("/order/userOrders");

            if (res.data.success) {
                setOrders(res.data.orders);
            }
        } catch (error) {
            console.log(error);
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getOrders();
    }, []);

    // Status Badge Color
    const getStatusColor = (status) => {
        switch (status) {
            case "placed":
                return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";

            case "preparing":
                return "bg-orange-500/20 text-orange-400 border-orange-500/30";

            case "prepared":
                return "bg-blue-500/20 text-blue-400 border-blue-500/30";

            case "on the way":
                return "bg-purple-500/20 text-purple-400 border-purple-500/30";

            case "delivered":
                return "bg-green-500/20 text-green-400 border-green-500/30";

            default:
                return "bg-slate-700 text-slate-300";
        }
    };

    // Payment Badge
    const getPaymentColor = (status) => {
        if (status === "Paid") {
            return "bg-green-500/20 text-green-400 border-green-500/30";
        }

        return "bg-red-500/20 text-red-400 border-red-500/30";
    };

    return (
        <div className="min-h-screen bg-[#0F172A] px-4 py-10">

            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-10">

                    <h1 className="text-4xl font-bold text-white">
                        My Orders
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Track all your food orders and payment status.
                    </p>

                </div>

                {/* Loading */}

                {loading ? (
                    <div className="flex h-80 items-center justify-center">

                        <div
                            className="
                h-12
                w-12
                animate-spin
                rounded-full
                border-4
                border-[#FF6B35]
                border-t-transparent
              "
                        />

                    </div>
                ) : orders.length === 0 ? (
                    <div className="flex h-80 flex-col items-center justify-center">

                        <ShoppingBagIcon className="h-24 w-24 text-slate-600" />

                        <h2 className="mt-6 text-2xl font-bold text-white">
                            No Orders Yet
                        </h2>

                        <p className="mt-2 text-slate-400">
                            Looks like you haven't ordered anything yet.
                        </p>

                    </div>
                ) : (

                    <div className="space-y-8">

                        {orders.map((order) => (

                            <div
                                key={order._id}
                                className="
        overflow-hidden
        rounded-3xl
        border
        border-slate-700
        bg-slate-800
        shadow-xl
      "
                            >

                                {/* Header */}

                                <div
                                    className="
          flex
          flex-col
          gap-4
          border-b
          border-slate-700
          bg-slate-900
          p-6
          lg:flex-row
          lg:items-center
          lg:justify-between
        "
                                >

                                    <div>

                                        <div className="flex items-center gap-2">

                                            <BuildingStorefrontIcon className="h-6 w-6 text-[#FF6B35]" />

                                            <h2 className="text-xl font-bold text-white">
                                                {order.restaurant?.title}
                                            </h2>

                                        </div>

                                        <p className="mt-2 text-sm text-slate-400">
                                            Order ID :
                                            <span className="ml-2 text-slate-300">
                                                {order._id}
                                            </span>
                                        </p>

                                    </div>

                                    <div className="flex flex-wrap gap-3">

                                        {/* Order Status */}

                                        <span
                                            className={`
              rounded-full
              border
              px-4
              py-2
              text-sm
              font-semibold
              ${getStatusColor(order.status)}
            `}
                                        >
                                            {order.status}
                                        </span>

                                        {/* Payment */}

                                        <span
                                            className={`
              rounded-full
              border
              px-4
              py-2
              text-sm
              font-semibold
              ${getPaymentColor(order.paymentStatus)}
            `}
                                        >
                                            {order.paymentStatus}
                                        </span>

                                    </div>

                                </div>

                                {/* Details */}

                                <div className="grid gap-6 p-6 lg:grid-cols-3">

                                    {/* Left */}

                                    <div className="space-y-5">

                                        <div className="flex items-center gap-3">

                                            <CreditCardIcon className="h-6 w-6 text-[#FF6B35]" />

                                            <div>

                                                <p className="text-sm text-slate-400">
                                                    Payment Mode
                                                </p>

                                                <h3 className="font-semibold text-white">
                                                    {order.paymentMode}
                                                </h3>

                                            </div>

                                        </div>

                                        <div className="flex items-center gap-3">

                                            <ClockIcon className="h-6 w-6 text-[#FF6B35]" />

                                            <div>

                                                <p className="text-sm text-slate-400">
                                                    Ordered On
                                                </p>

                                                <h3 className="font-semibold text-white">
                                                    {new Date(order.createdAt).toLocaleString()}
                                                </h3>

                                            </div>

                                        </div>

                                        <div>

                                            <p className="text-sm text-slate-400">
                                                Total Amount
                                            </p>

                                            <h2 className="mt-1 text-3xl font-bold text-[#FF6B35]">
                                                ₹{order.total}
                                            </h2>

                                        </div>

                                    </div>

                                    {/* Foods */}

                                    <div className="lg:col-span-2">

                                        <h3 className="mb-5 text-xl font-bold text-white">
                                            Ordered Foods
                                        </h3>

                                        <div className="grid gap-5 sm:grid-cols-2"></div>
                                        {order.foods.map((food) => (

                                            <div
                                                key={food._id}
                                                className="
      flex
      gap-4
      rounded-2xl
      border
      border-slate-700
      bg-slate-900
      p-4
    "
                                            >

                                                <img
                                                    src={`http://localhost:8888/${food.imgUrl}`}
                                                    alt={food.title}
                                                    className="
        h-24
        w-24
        rounded-xl
        object-cover
      "
                                                />

                                                <div className="flex flex-1 flex-col justify-between">

                                                    <div>

                                                        <h4 className="font-semibold text-white">
                                                            {food.title}
                                                        </h4>

                                                        <p className="mt-1 line-clamp-2 text-sm text-slate-400">
                                                            {food.description}
                                                        </p>

                                                    </div>

                                                    <div className="mt-3 flex items-center justify-between">

                                                        <span className="font-bold text-[#FF6B35]">
                                                            ₹{food.price}
                                                        </span>

                                                        {order.status === "delivered" && (

                                                            <div className="flex items-center gap-1 text-green-400">

                                                                <CheckCircleIcon className="h-5 w-5" />

                                                                <span className="text-sm">
                                                                    Delivered
                                                                </span>

                                                            </div>

                                                        )}

                                                    </div>

                                                </div>

                                            </div>

                                        ))}

                                    </div>

                                </div>

                            </div>



                        ))}
                    </div>


                )}
            </div>
        </div>



    );
};

export default MyOrders;