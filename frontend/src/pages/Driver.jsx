import React, { useEffect, useState } from "react";
import api from "../utils/api";

import {
    TruckIcon,
    UserCircleIcon,
    EnvelopeIcon,
    PhoneIcon,
    IdentificationIcon,
    MapPinIcon,
    BuildingStorefrontIcon,
    CheckCircleIcon,
} from "@heroicons/react/24/outline";

const Driver = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Get Available Orders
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

    const acceptOrder = async (id, status) => {
        try {
            await api.put(`/order/changeOrderStatus/${id}`, {
                status,
            });

            alert("Order Accepted Successfully");

            getOrders();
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

                {/* Hero */}

                <div
                    className="
            overflow-hidden
            rounded-3xl
            border
            border-slate-700
            bg-slate-800
            shadow-xl
          "
                >

                    <div className="grid lg:grid-cols-2">

                        {/* Left */}

                        <div className="flex flex-col justify-center p-8">

                            <span className="font-semibold text-[#FF6B35]">
                                Driver Dashboard
                            </span>

                            <h1 className="mt-3 text-4xl font-bold text-white">
                                Welcome,
                                <span className="text-[#FF6B35]">
                                    {" "}
                                    {user.userName}
                                </span>
                            </h1>

                            <p className="mt-4 leading-7 text-slate-400">
                                Deliver orders safely and on time.
                                Thank you for being an important part
                                of Asvigo.
                            </p>

                            <div className="mt-8 space-y-5">

                                <div className="flex items-center gap-3">

                                    <EnvelopeIcon className="h-6 w-6 text-[#FF6B35]" />

                                    <span className="text-slate-300">
                                        {user.email}
                                    </span>

                                </div>

                                <div className="flex items-center gap-3">

                                    <PhoneIcon className="h-6 w-6 text-[#FF6B35]" />

                                    <span className="text-slate-300">
                                        {user.phone}
                                    </span>

                                </div>

                                <div className="flex items-center gap-3">

                                    <IdentificationIcon className="h-6 w-6 text-[#FF6B35]" />

                                    <span className="text-slate-300">
                                        {user.licenseNo}
                                    </span>

                                </div>

                            </div>

                        </div>
                        {/* Right */}

                        <div className="flex items-center justify-center bg-slate-900 p-8">

                            <div
                                className="
                  w-full
                  max-w-md
                  rounded-3xl
                  border
                  border-slate-700
                  bg-slate-800
                  p-8
                "
                            >

                                <div className="flex justify-center">

                                    <div className="rounded-full bg-[#FF6B35]/20 p-5">

                                        <UserCircleIcon className="h-16 w-16 text-[#FF6B35]" />

                                    </div>

                                </div>

                                <h2 className="mt-5 text-center text-2xl font-bold text-white">
                                    Driver Details
                                </h2>

                                <div className="mt-8 space-y-5">

                                    <div className="flex items-center justify-between border-b border-slate-700 pb-3">

                                        <span className="text-slate-400">
                                            Name
                                        </span>

                                        <span className="font-medium text-white">
                                            {user.userName}
                                        </span>

                                    </div>

                                    <div className="flex items-center justify-between border-b border-slate-700 pb-3">

                                        <span className="text-slate-400">
                                            Phone
                                        </span>

                                        <span className="font-medium text-white">
                                            {user.phone}
                                        </span>

                                    </div>

                                    <div className="flex items-center justify-between border-b border-slate-700 pb-3">

                                        <span className="text-slate-400">
                                            License
                                        </span>

                                        <span className="font-medium text-white">
                                            {user.licenseNo}
                                        </span>

                                    </div>

                                    <div className="flex items-center justify-between">

                                        <span className="text-slate-400">
                                            Status
                                        </span>

                                        <span
                                            className="
                        rounded-full
                        bg-green-500/20
                        px-4
                        py-1
                        text-sm
                        font-semibold
                        text-green-400
                      "
                                        >
                                            Available
                                        </span>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div >

                </div >

                {/* Orders */}

                < div className="mt-10" >

                    <div className="mb-8">

                        <h2 className="text-3xl font-bold text-white">
                            Available Orders
                        </h2>

                        <p className="mt-2 text-slate-400">
                            Accept an order and start your delivery.
                        </p>

                    </div>

                    {
                        orders.length === 0 ? (

                            <div
                                className="
                rounded-3xl
                border
                border-slate-700
                bg-slate-800
                p-10
                text-center
              "
                            >

                                <TruckIcon className="mx-auto h-14 w-14 text-slate-500" />

                                <h3 className="mt-4 text-2xl font-semibold text-white">
                                    No Orders Available
                                </h3>

                                <p className="mt-2 text-slate-400">
                                    Please check again later.
                                </p>

                            </div>

                        ) : (

                            <div className="grid gap-6 lg:grid-cols-2">
                                {
                                    orders.map((order) => (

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

                                            <div className="flex items-center gap-3">

                                                <BuildingStorefrontIcon className="h-6 w-6 text-[#FF6B35]" />

                                                <div>

                                                    <p className="text-sm text-slate-400">
                                                        Restaurant
                                                    </p>

                                                    <h3 className="text-lg font-semibold text-white">
                                                        {order.restaurant?.title}, {order.restaurant?.coords.address}
                                                    </h3>

                                                </div>

                                            </div>

                                            {/* Address */}

                                            <div className="mt-5 flex items-start gap-3">

                                                <MapPinIcon className="mt-1 h-6 w-6 text-[#FF6B35]" />

                                                <div>

                                                    <p className="text-sm text-slate-400">
                                                        Delivery Address
                                                    </p>

                                                    <p className="text-white">
                                                        {order.buyer?.address?.[0] || "Address not available"}
                                                    </p>

                                                </div>

                                            </div>

                                            {/* Details */}

                                            <div className="mt-6 grid grid-cols-2 gap-4">

                                                <div className="rounded-2xl bg-slate-900 p-4">

                                                    <p className="text-sm text-slate-400">
                                                        Items
                                                    </p>

                                                    <h4 className="mt-1 text-xl font-bold text-white">
                                                        {order.foods.length}
                                                    </h4>

                                                </div>

                                                <div className="rounded-2xl bg-slate-900 p-4">

                                                    <p className="text-sm text-slate-400">
                                                        Amount
                                                    </p>

                                                    <h4 className="mt-1 text-xl font-bold text-[#FF6B35]">
                                                        ₹ {order.total}
                                                    </h4>

                                                </div>

                                            </div>

                                            {/* Status */}

                                            <div className="mt-6 flex items-center justify-between">

                                                <div className="flex items-center gap-2">

                                                    <CheckCircleIcon className="h-5 w-5 text-green-400" />

                                                    <span className="font-medium text-green-400">
                                                        {order.status}
                                                    </span>

                                                </div>

                                                <button
                                                    onClick={() => acceptOrder(order._id, "accepted")}
                                                    className="
                        rounded-xl
                        bg-[#FF6B35]
                        px-6
                        py-2.5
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

                                    ))
                                }

                            </div >

                        )
                    }

                </div >

            </div >

        </div >
    );
};

export default Driver;