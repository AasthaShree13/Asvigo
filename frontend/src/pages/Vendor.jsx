import React, { useEffect, useState } from "react";
import {
    BuildingStorefrontIcon,
    MapPinIcon,
    ClockIcon,
    TruckIcon,
    ShoppingBagIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import api from "../utils/api";

const Vendor = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    const [restaurant, setRestaurant] = useState(user.restaurant);

    const [stats, setStats] = useState({
        foods: 0,
        orders: 0,
    });

    const [loading, setLoading] = useState(true);




    // Fetch Dashboard Stats
    const getStats = async () => {
        try {
            const foodRes = await api.get(`/food/getByRestro/${restaurant._id}`);
            const orderRes = await api.get("/order/getAllRestroOrders");

            setStats({
                foods: foodRes.data.foods.length,
                orders: orderRes.data.orders.length,
            });
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);

            await getStats();
            setLoading(false);
        };

        loadData();
    }, []);

    // Toggle Restaurant Status
    const handleToggle = async (field) => {
        try {
            const updatedRestaurant = {
                ...restaurant,
                [field]: !restaurant[field],
            };

            setRestaurant(updatedRestaurant);
            // setRestaurant(updatedRestaurant);

            const user = JSON.parse(localStorage.getItem("user"));

            user.restaurant = updatedRestaurant;

            localStorage.setItem("user", JSON.stringify(user));

            await api.put(
                `/restro/updateStatus/${restaurant._id}`,
                {
                    isOpen: updatedRestaurant.isOpen,
                    delivery: updatedRestaurant.delivery,
                    pickup: updatedRestaurant.pickup,
                }
            );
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

                        <div className="p-8 flex flex-col justify-center">

                            <span className="text-[#FF6B35] font-semibold">
                                Vendor Dashboard
                            </span>

                            <h1 className="mt-3 text-4xl font-bold text-white">
                                Welcome,
                                <span className="text-[#FF6B35]">
                                    {" "}
                                    {user.userName}
                                </span>
                            </h1>

                            <p className="mt-4 text-slate-400 leading-7">
                                Manage your restaurant, monitor orders,
                                update availability and keep serving
                                delicious food to your customers.
                            </p>

                            <div className="mt-8 space-y-4">

                                <div className="flex items-center gap-3">

                                    <BuildingStorefrontIcon className="h-6 w-6 text-[#FF6B35]" />

                                    <span className="text-white font-medium">
                                        {restaurant?.title}
                                    </span>

                                </div>

                                <div className="flex items-center gap-3">

                                    <MapPinIcon className="h-6 w-6 text-[#FF6B35]" />

                                    <span className="text-slate-300">
                                        {restaurant?.coords?.address}
                                    </span>

                                </div>

                                <div className="flex items-center gap-3">

                                    <ClockIcon className="h-6 w-6 text-[#FF6B35]" />

                                    <span className="text-slate-300">
                                        {restaurant?.time}
                                    </span>

                                </div>

                            </div>

                        </div>

                        {/* Right */}

                        <div className="relative">

                            <img
                                src={`http://localhost:8888/${restaurant?.logoUrl}`}
                                alt={restaurant?.title}
                                className="
                  h-full
                  w-full
                  object-cover
                  lg:min-h-[420px]
                "
                            />

                            <div
                                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/60
                  via-transparent
                  to-transparent
                "
                            ></div>
                        </div>

                    </div>

                </div>

                {/* Controls & Stats */}

                <div className="mt-8 grid gap-8 lg:grid-cols-3">

                    {/* Restaurant Controls */}

                    <div
                        className="
              rounded-3xl
              border
              border-slate-700
              bg-slate-800
              p-6
            "
                    >

                        <h2 className="text-2xl font-bold text-white">
                            Restaurant Controls
                        </h2>

                        <p className="mt-2 text-sm text-slate-400">
                            Update your restaurant availability.
                        </p>

                        <div className="mt-8 space-y-6">

                            {/* Open */}

                            <div className="flex items-center justify-between">

                                <div>

                                    <h3 className="font-semibold text-white">
                                        Restaurant Open
                                    </h3>

                                    <p className="text-sm text-slate-400">
                                        Accept customer orders
                                    </p>

                                </div>

                                <button
                                    onClick={() => handleToggle("isOpen")}
                                    className={`relative h-7 w-14 rounded-full transition ${restaurant?.isOpen
                                        ? "bg-green-500"
                                        : "bg-slate-600"
                                        }`}
                                >
                                    <span
                                        className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${restaurant?.isOpen
                                            ? "left-8"
                                            : "left-1"
                                            }`}
                                    />
                                </button>

                            </div>

                            {/* Delivery */}

                            <div className="flex items-center justify-between">

                                <div>

                                    <h3 className="font-semibold text-white">
                                        Delivery
                                    </h3>

                                    <p className="text-sm text-slate-400">
                                        Home delivery available
                                    </p>

                                </div>

                                <button
                                    onClick={() => handleToggle("delivery")}
                                    className={`relative h-7 w-14 rounded-full transition ${restaurant?.delivery
                                        ? "bg-green-500"
                                        : "bg-slate-600"
                                        }`}
                                >
                                    <span
                                        className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${restaurant?.delivery
                                            ? "left-8"
                                            : "left-1"
                                            }`}
                                    />
                                </button>

                            </div>

                            {/* Pickup */}

                            <div className="flex items-center justify-between">

                                <div>

                                    <h3 className="font-semibold text-white">
                                        Pickup
                                    </h3>

                                    <p className="text-sm text-slate-400">
                                        Customer self pickup
                                    </p>

                                </div>

                                <button
                                    onClick={() => handleToggle("pickup")}
                                    className={`relative h-7 w-14 rounded-full transition ${restaurant?.pickup
                                        ? "bg-green-500"
                                        : "bg-slate-600"
                                        }`}
                                >
                                    <span
                                        className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${restaurant?.pickup
                                            ? "left-8"
                                            : "left-1"
                                            }`}
                                    />
                                </button>

                            </div>

                        </div>

                    </div >

                    {/* Statistics */}

                    < div className="lg:col-span-2" >

                        <div className="grid gap-6 sm:grid-cols-2">

                            {/* Foods */}

                            <div
                                className="
                  rounded-3xl
                  border
                  border-slate-700
                  bg-slate-800
                  p-8
                "
                            >

                                <ShoppingBagIcon className="h-12 w-12 text-[#FF6B35]" />

                                <h2 className="mt-6 text-4xl font-bold text-white">
                                    {stats.foods}
                                </h2>

                                <p className="mt-2 text-slate-400">
                                    Total Foods
                                </p>

                            </div>

                            {/* Orders */}

                            <div
                                className="
                  rounded-3xl
                  border
                  border-slate-700
                  bg-slate-800
                  p-8
                "
                            >

                                <TruckIcon className="h-12 w-12 text-[#FF6B35]" />

                                <h2 className="mt-6 text-4xl font-bold text-white">
                                    {stats.orders}
                                </h2>

                                <p className="mt-2 text-slate-400">
                                    Total Orders
                                </p>

                            </div>

                        </div>
                        {/* Quick Actions */}

                        <div
                            className="
                mt-8
                rounded-3xl
                border
                border-slate-700
                bg-slate-800
                p-6
              "
                        >

                            <h2 className="text-2xl font-bold text-white">
                                Quick Actions
                            </h2>

                            <p className="mt-2 text-slate-400">
                                Manage your restaurant with one click.
                            </p>

                            <div className="mt-8 grid gap-5 md:grid-cols-2">

                                <Link
                                    to="/addFood"
                                    className="
                    rounded-2xl
                    bg-[#FF6B35]
                    px-6
                    py-5
                    text-center
                    font-semibold
                    text-white
                    transition
                    hover:bg-orange-600
                  "
                                >
                                    + Add Food
                                </Link>

                                <Link
                                    to="/viewFood"
                                    className="
                    rounded-2xl
                    border
                    border-slate-700
                    bg-slate-900
                    px-6
                    py-5
                    text-center
                    font-semibold
                    text-white
                    transition
                    hover:border-[#FF6B35]
                  "
                                >
                                    View Foods
                                </Link>

                                <Link
                                    to="/vendor/orders"
                                    className="
                    rounded-2xl
                    border
                    border-slate-700
                    bg-slate-900
                    px-6
                    py-5
                    text-center
                    font-semibold
                    text-white
                    transition
                    hover:border-[#FF6B35]
                  "
                                >
                                    Manage Orders
                                </Link>

                                <Link
                                    to={`/vendor/edit-restaurant/${restaurant?._id}`}
                                    className="
                    rounded-2xl
                    border
                    border-slate-700
                    bg-slate-900
                    px-6
                    py-5
                    text-center
                    font-semibold
                    text-white
                    transition
                    hover:border-[#FF6B35]
                  "
                                >
                                    Edit Restaurant
                                </Link>

                            </div>

                        </div>

                    </div >

                </div >

            </div >

        </div >
    );
};

export default Vendor;