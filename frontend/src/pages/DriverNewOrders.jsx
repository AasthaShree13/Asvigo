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

const NewDriverOrder = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch Available Orders
    const getOrders = async () => {
        try {
            const res = await api.get("/order/getNewDriverrOrders");

            if (res.data.success) {
                setOrders(res.data.orders);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);

            await getOrders();

            setLoading(false);
        };

        loadData();
    }, []);

    // Accept Order
    const acceptOrder = async (id) => {
        try {
            const res = await api.put(`/order/changeOrderStatus/${id}`, {
                status: "accepted",
            });

            if (res.data.success) {
                alert("Order Accepted Successfully");
                getOrders();
            }
        } catch (error) {
            console.log(error);
            alert("Unable to accept order");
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
                            New Orders
                        </h1>

                        <p className="mt-2 text-slate-400">
                            Accept a prepared order and start delivery.
                        </p>

                    </div>

                    <div className="rounded-2xl bg-slate-800 p-4">

                        <TruckIcon className="h-10 w-10 text-[#FF6B35]" />

                    </div>

                </div>

                {/* Empty State */}

                {orders.length === 0 ? (

                    <div className="rounded-3xl border border-slate-700 bg-slate-800 py-20 text-center">

                        <TruckIcon className="mx-auto h-16 w-16 text-slate-500" />

                        <h2 className="mt-5 text-2xl font-bold text-white">
                            No New Orders
                        </h2>

                        <p className="mt-2 text-slate-400">
                            All prepared orders have been assigned.
                        </p>

                    </div>

                ) : (

                    <div className="grid gap-6 lg:grid-cols-2">{orders.map((order) => (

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
                                    className="
                  flex
                  items-center
                  gap-2
                  rounded-full
                  bg-green-500/20
                  px-4
                  py-2
                  text-sm
                  font-semibold
                  text-green-400
                "
                                >
                                    <CheckCircleIcon className="h-5 w-5" />
                                    {order.status}
                                </span>

                                <button
                                    onClick={() => acceptOrder(order._id)}
                                    className="
                  rounded-xl
                  bg-[#FF6B35]
                  px-6
                  py-3
                  font-semibold
                  text-white
                  transition
                  hover:bg-orange-600
                "
                                >
                                    Accept Order
                                </button>

                            </div>

                        </div>

                    ))}

                    </div>

                )}

            </div>

        </div>
    );
};

export default NewDriverOrder;