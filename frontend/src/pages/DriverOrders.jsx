import React, { useEffect, useState } from "react";
import api from "../utils/api";

import {
    TruckIcon,
    BuildingStorefrontIcon,
    UserIcon,
    PhoneIcon,
    MapPinIcon,
    CubeIcon,
    CurrencyRupeeIcon,
    CheckCircleIcon,
} from "@heroicons/react/24/outline";

const DriverOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // ==========================
    // Get Driver Orders
    // ==========================

    const getOrders = async () => {
        try {
            const res = await api.get("/order/getDriverOrders");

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

    // ==========================
    // Update Status
    // ==========================

    const updateStatus = async (id, status) => {
        try {
            const res = await api.put(`/order/changeOrderStatus/${id}`, {
                status,
            });

            if (res.data.success) {
                getOrders();
            }
        } catch (error) {
            console.log(error);
        }
    };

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
                            My Deliveries
                        </h1>

                        <p className="mt-2 text-slate-400">
                            Manage your accepted delivery orders.
                        </p>

                    </div>

                    <div className="rounded-2xl bg-slate-800 p-4">

                        <TruckIcon className="h-10 w-10 text-[#FF6B35]" />

                    </div>

                </div>

                {/* Empty */}

                {orders.length === 0 ? (

                    <div className="rounded-3xl border border-slate-700 bg-slate-800 py-20 text-center">

                        <TruckIcon className="mx-auto h-16 w-16 text-slate-500" />

                        <h2 className="mt-5 text-2xl font-bold text-white">
                            No Active Deliveries
                        </h2>

                        <p className="mt-2 text-slate-400">
                            Accepted delivery orders will appear here.
                        </p>

                    </div>

                ) : (

                    <div className="grid gap-6 lg:grid-cols-2">
                        {orders.map((order) => (

                            <div
                                key={order._id}
                                className="
      rounded-3xl
      border
      border-slate-700
      bg-slate-800
      p-6
      shadow-lg
      transition
      hover:border-[#FF6B35]
    "
                            >

                                {/* Restaurant */}

                                <div className="flex items-start gap-3">

                                    <BuildingStorefrontIcon className="mt-1 h-6 w-6 text-[#FF6B35]" />

                                    <div>

                                        <p className="text-sm text-slate-400">
                                            Restaurant
                                        </p>

                                        <h2 className="text-xl font-bold text-white">
                                            {order.restaurant?.title}
                                        </h2>

                                        <p className="mt-1 text-sm text-slate-300">
                                            {order.restaurant?.coords?.address}
                                        </p>

                                    </div>

                                </div>

                                <div className="my-5 border-t border-slate-700"></div>

                                {/* Customer */}

                                <h3 className="mb-4 text-lg font-semibold text-white">
                                    Customer Details
                                </h3>

                                <div className="space-y-4">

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

                                    <div className="flex items-start gap-3">

                                        <MapPinIcon className="mt-1 h-5 w-5 text-[#FF6B35]" />

                                        <span className="text-slate-300">
                                            {Array.isArray(order.buyer?.address)
                                                ? order.buyer.address.join(", ")
                                                : order.buyer?.address}
                                        </span>

                                    </div>

                                </div>

                                <div className="my-5 border-t border-slate-700"></div>

                                {/* Order Summary */}

                                <div className="grid grid-cols-2 gap-4">

                                    <div className="rounded-2xl bg-slate-900 p-4">

                                        <div className="flex items-center gap-2">

                                            <CubeIcon className="h-5 w-5 text-[#FF6B35]" />

                                            <span className="text-sm text-slate-400">
                                                Items
                                            </span>

                                        </div>

                                        <h3 className="mt-2 text-2xl font-bold text-white">
                                            {order.foods?.length}
                                        </h3>

                                    </div>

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

                                </div>
                                {/* Bottom Section */}

                                <div className="mt-6 flex items-center justify-between">

                                    <span
                                        className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold
                  ${order.status === "accepted"
                                                ? "bg-blue-500/20 text-blue-400"
                                                : order.status === "on the way"
                                                    ? "bg-yellow-500/20 text-yellow-400"
                                                    : "bg-green-500/20 text-green-400"
                                            }`}
                                    >
                                        <CheckCircleIcon className="h-5 w-5" />
                                        {order.status}
                                    </span>

                                    {/* Buttons */}

                                    {order.status === "accepted" && (

                                        <button
                                            onClick={() =>
                                                updateStatus(order._id, "on the way")
                                            }
                                            className="
                    rounded-xl
                    bg-yellow-500
                    px-6
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:bg-yellow-600
                  "
                                        >
                                            Start Delivery
                                        </button>

                                    )}

                                    {order.status === "on the way" && (

                                        <button
                                            onClick={() =>
                                                updateStatus(order._id, "delivered")
                                            }
                                            className="
                    rounded-xl
                    bg-green-500
                    px-6
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:bg-green-600
                  "
                                        >
                                            Mark Delivered
                                        </button>

                                    )}

                                    {order.status === "delivered" && (

                                        <span
                                            className="
                    rounded-xl
                    bg-green-500/20
                    px-6
                    py-3
                    font-semibold
                    text-green-400
                  "
                                        >
                                            ✔ Delivered
                                        </span>

                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
};

export default DriverOrders;
