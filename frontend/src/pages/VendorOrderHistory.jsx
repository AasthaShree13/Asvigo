import React, { useEffect, useState } from "react";
import api from "../utils/api";

import {
    ClipboardDocumentListIcon,
    UserIcon,
    PhoneIcon,
    CurrencyRupeeIcon,
    CreditCardIcon,
    CalendarDaysIcon,
} from "@heroicons/react/24/outline";

const VendorOrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // ==========================
    // Get Restaurant Orders
    // ==========================

    const getOrders = async () => {
        try {
            const res = await api.get("/order/getAllRestroOrders");

            if (res.data.success) {
                setOrders(res.data.orders);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        const fetchOrders = async () => {
            setLoading(true);
            await getOrders();
            setLoading(false);
        };

        fetchOrders();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#FF6B35] border-t-transparent"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0F172A] px-5 py-8">

            <div className="mx-auto max-w-7xl">

                {/* Header */}

                <div className="mb-10 flex items-center justify-between">

                    <div>

                        <h1 className="text-4xl font-bold text-white">
                            Order History
                        </h1>

                        <p className="mt-2 text-slate-400">
                            View all orders received by your restaurant.
                        </p>

                    </div>

                    <div className="rounded-2xl bg-slate-800 p-4">

                        <ClipboardDocumentListIcon className="h-10 w-10 text-[#FF6B35]" />

                    </div>

                </div>

                {/* Empty */}

                {orders.length === 0 ? (

                    <div className="rounded-3xl border border-slate-700 bg-slate-800 py-20 text-center">

                        <ClipboardDocumentListIcon className="mx-auto h-16 w-16 text-slate-500" />

                        <h2 className="mt-5 text-2xl font-bold text-white">
                            No Orders Found
                        </h2>

                        <p className="mt-2 text-slate-400">
                            Orders received by your restaurant will appear here.
                        </p>

                    </div>

                ) : (

                    <div className="space-y-8">{orders.map((order) => (

                        <div
                            key={order._id}
                            className="
      rounded-3xl
      border
      border-slate-700
      bg-slate-800
      p-6
      shadow-lg
    "
                        >

                            {/* Customer Details */}

                            <div className="flex items-center justify-between">

                                <div>

                                    <h2 className="text-xl font-bold text-white">
                                        Customer Details
                                    </h2>

                                    <div className="mt-4 space-y-3">

                                        <div className="flex items-center gap-3">

                                            <UserIcon className="h-5 w-5 text-[#FF6B35]" />

                                            <span className="text-slate-300">
                                                {order.buyer?.userName}
                                            </span>

                                        </div>

                                        <div className="flex items-center gap-3">

                                            <PhoneIcon className="h-5 w-5 text-[#FF6B35]" />

                                            <span className="text-slate-300">
                                                {order.buyer?.phone}
                                            </span>

                                        </div>

                                    </div>

                                </div>

                                {/* Status Badge */}

                                <span
                                    className={`
          rounded-full
          px-4
          py-2
          text-sm
          font-semibold

          ${order.status === "placed"
                                            ? "bg-gray-500/20 text-gray-300"
                                            : order.status === "preparing"
                                                ? "bg-yellow-500/20 text-yellow-400"
                                                : order.status === "prepared"
                                                    ? "bg-orange-500/20 text-orange-400"
                                                    : order.status === "accepted"
                                                        ? "bg-blue-500/20 text-blue-400"
                                                        : order.status === "on the way"
                                                            ? "bg-purple-500/20 text-purple-400"
                                                            : "bg-green-500/20 text-green-400"
                                        }
        `}
                                >
                                    {order.status}
                                </span>

                            </div>

                            <div className="my-6 border-t border-slate-700"></div>

                            {/* Ordered Items */}

                            <h3 className="mb-5 text-lg font-semibold text-white">
                                Ordered Items
                            </h3>

                            <div className="space-y-4">

                                {order.foods.map((food) => (

                                    <div
                                        key={food._id}
                                        className="
            flex
            items-center
            justify-between
            rounded-2xl
            bg-slate-900
            p-4
          "
                                    >

                                        <div className="flex items-center gap-4">

                                            <img
                                                src={`http://localhost:8888/${food.imgUrl}`}
                                                alt={food.title}
                                                className="h-16 w-16 rounded-xl object-cover"
                                            />

                                            <div>

                                                <h4 className="font-semibold text-white">
                                                    {food.title}
                                                </h4>

                                                <p className="text-sm text-slate-400">
                                                    ₹ {food.price}
                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                ))}

                            </div>

                            <div className="my-6 border-t border-slate-700"></div>

                            {/* Order Summary */}

                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

                                <div className="rounded-2xl bg-slate-900 p-4">

                                    <div className="flex items-center gap-2">

                                        <CurrencyRupeeIcon className="h-5 w-5 text-[#FF6B35]" />

                                        <span className="text-sm text-slate-400">
                                            Total
                                        </span>

                                    </div>

                                    <h3 className="mt-2 text-2xl font-bold text-[#FF6B35]">
                                        ₹ {order.total}
                                    </h3>

                                </div>

                                <div className="rounded-2xl bg-slate-900 p-4">

                                    <div className="flex items-center gap-2">

                                        <CreditCardIcon className="h-5 w-5 text-[#FF6B35]" />

                                        <span className="text-sm text-slate-400">
                                            Payment Mode
                                        </span>

                                    </div>

                                    <h3 className="mt-2 text-lg font-semibold text-white">
                                        {order.paymentMode}
                                    </h3>

                                </div>

                                <div className="rounded-2xl bg-slate-900 p-4">

                                    <div className="flex items-center gap-2">

                                        <CreditCardIcon className="h-5 w-5 text-[#FF6B35]" />

                                        <span className="text-sm text-slate-400">
                                            Payment Status
                                        </span>

                                    </div>

                                    <h3
                                        className={`mt-2 text-lg font-semibold ${order.paymentStatus === "Paid"
                                            ? "text-green-400"
                                            : "text-yellow-400"
                                            }`}
                                    >
                                        {order.paymentStatus}
                                    </h3>

                                </div>

                                <div className="rounded-2xl bg-slate-900 p-4">

                                    <div className="flex items-center gap-2">

                                        <CalendarDaysIcon className="h-5 w-5 text-[#FF6B35]" />

                                        <span className="text-sm text-slate-400">
                                            Ordered On
                                        </span>

                                    </div>

                                    <h3 className="mt-2 text-sm text-white">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </h3>

                                    <p className="text-sm text-slate-400">
                                        {new Date(order.createdAt).toLocaleTimeString()}
                                    </p>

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

export default VendorOrderHistory;