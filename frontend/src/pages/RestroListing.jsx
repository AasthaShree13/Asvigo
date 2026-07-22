import React, { useEffect, useState } from "react";
import api from "../utils/api";
import { Link } from "react-router-dom";

import {
    BuildingStorefrontIcon,
    PlusIcon,
} from "@heroicons/react/24/outline";

const RestroListing = () => {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);

    // ==========================
    // Get All Restaurants
    // ==========================

    const getRestaurants = async () => {
        try {
            const res = await api.get("/restro/getAll");

            if (res.data.success) {
                setRestaurants(res.data.resturants);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        const fetchRestaurants = async () => {
            setLoading(true);
            await getRestaurants();
            setLoading(false);
        };

        fetchRestaurants();
    }, []);

    // ==========================
    // Delete Restaurant
    // ==========================

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this restaurant?"
        );

        if (!confirmDelete) return;

        try {
            const res = await api.delete(`/restro/deleteRestro/${id}`);

            if (res.data.success) {
                alert("Restaurant deleted successfully");
                getRestaurants();
            }
        } catch (error) {
            console.log(error);
            alert("Unable to delete restaurant");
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
        <div className="min-h-screen bg-[#0F172A] px-6 py-8">

            <div className="mx-auto max-w-7xl">

                {/* Header */}

                <div className="mb-10 flex items-center justify-between">

                    <div className="flex items-center gap-4">

                        <div className="rounded-2xl bg-slate-800 p-4">

                            <BuildingStorefrontIcon className="h-10 w-10 text-[#FF6B35]" />

                        </div>

                        <div>

                            <h1 className="text-4xl font-bold text-white">
                                Restaurants
                            </h1>

                            <p className="mt-1 text-slate-400">
                                Manage all restaurants registered on Asvigo.
                            </p>

                        </div>

                    </div>

                    <Link
                        to="/addRestro"
                        className="
              flex
              items-center
              gap-2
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
                        <PlusIcon className="h-5 w-5" />
                        Add Restaurant
                    </Link>

                </div>

                {/* Empty State */}

                {restaurants.length === 0 ? (

                    <div className="rounded-3xl border border-slate-700 bg-slate-800 py-20 text-center">

                        <BuildingStorefrontIcon className="mx-auto h-16 w-16 text-slate-500" />

                        <h2 className="mt-5 text-2xl font-bold text-white">
                            No Restaurants Found
                        </h2>

                        <p className="mt-2 text-slate-400">
                            Add your first restaurant to get started.
                        </p>

                    </div>

                ) : (

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {restaurants.map((restaurant) => (

                            <div
                                key={restaurant._id}
                                className="
      overflow-hidden
      rounded-3xl
      border
      border-slate-700
      bg-slate-800
      shadow-lg
      transition
      hover:border-[#FF6B35]
      hover:shadow-xl
    "
                            >

                                {/* Cover Image */}

                                <div className="relative h-52">

                                    <img
                                        src={`http://localhost:8888/${restaurant.imageUrl}`}
                                        alt={restaurant.title}
                                        className="h-full w-full object-cover"
                                    />

                                    {/* Logo */}

                                    <div
                                        className="
          absolute
          -bottom-8
          left-6
          h-16
          w-16
          overflow-hidden
          rounded-full
          border-4
          border-slate-800
          bg-white
        "
                                    >
                                        <img
                                            src={`http://localhost:8888/${restaurant.logoUrl}`}
                                            alt="logo"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                </div>

                                {/* Body */}

                                <div className="p-6 pt-12">

                                    <div className="flex items-center justify-between">

                                        <h2 className="text-2xl font-bold text-white">
                                            {restaurant.title}
                                        </h2>

                                        <span className="rounded-lg bg-slate-900 px-3 py-1 text-sm text-slate-300">
                                            {restaurant.code}
                                        </span>

                                    </div>

                                    {/* Badges */}

                                    <div className="mt-5 flex flex-wrap gap-2">

                                        <span
                                            className={`rounded-full px-3 py-1 text-sm font-medium ${restaurant.pickup
                                                ? "bg-green-500/20 text-green-400"
                                                : "bg-red-500/20 text-red-400"
                                                }`}
                                        >
                                            {restaurant.pickup ? "Pickup" : "No Pickup"}
                                        </span>

                                        <span
                                            className={`rounded-full px-3 py-1 text-sm font-medium ${restaurant.delivery
                                                ? "bg-green-500/20 text-green-400"
                                                : "bg-red-500/20 text-red-400"
                                                }`}
                                        >
                                            {restaurant.delivery ? "Delivery" : "No Delivery"}
                                        </span>

                                        <span
                                            className={`rounded-full px-3 py-1 text-sm font-medium ${restaurant.isOpen
                                                ? "bg-[#FF6B35]/20 text-[#FF6B35]"
                                                : "bg-slate-700 text-slate-300"
                                                }`}
                                        >
                                            {restaurant.isOpen ? "Open" : "Closed"}
                                        </span>

                                    </div>

                                    {/* Details */}

                                    <div className="mt-6 space-y-3">

                                        <div className="flex justify-between">

                                            <span className="text-slate-400">
                                                Rating
                                            </span>

                                            <span className="font-semibold text-yellow-400">
                                                ⭐ {restaurant.rating}
                                            </span>

                                        </div>

                                        <div className="flex justify-between">

                                            <span className="text-slate-400">
                                                Foods
                                            </span>

                                            <span className="font-semibold text-white">
                                                {restaurant.foods?.length || 0}
                                            </span>

                                        </div>

                                        <div className="flex justify-between">

                                            <span className="text-slate-400">
                                                Delivery Time
                                            </span>

                                            <span className="font-semibold text-white">
                                                {restaurant.time}
                                            </span>

                                        </div>

                                    </div>

                                    <div className="mt-6 border-t border-slate-700"> </div>     {/* Delete Button */}

                                    <button
                                        onClick={() => handleDelete(restaurant._id)}
                                        className="
          mt-6
          w-full
          rounded-xl
          bg-red-600
          py-3
          font-semibold
          text-white
          transition
          hover:bg-red-700
        "
                                    >
                                        Delete Restaurant
                                    </button>

                                </div>

                            </div>

                        ))};

                    </div>

                )}

            </div>

        </div>

    );
};

export default RestroListing;
