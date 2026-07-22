import { useEffect, useState } from "react";

import { Link } from "react-router-dom";
import api from "../utils/api";

export default function Restaurants() {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRestaurants = async () => {
            try {
                const res = await api.get(
                    "/restro/getAll"
                );

                setRestaurants(res.data.resturants || []);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchRestaurants();
    }, []);

    return (
        <div className="min-h-screen bg-[#0F172A] text-white">

            {/* Header */}
            <section className="max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-4xl font-bold">
                    Explore <span className="text-[#FF6B35]">Restaurants</span>
                </h1>

                <p className="mt-3 text-slate-300">
                    Discover amazing restaurants near you.
                </p>
            </section>

            {/* Restaurant List */}
            <section className="max-w-7xl mx-auto px-6 pb-16">

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-[#FF6B35]" />
                    </div>
                ) : restaurants.length === 0 ? (
                    <p className="text-center text-slate-400">
                        No Restaurants Found
                    </p>
                ) : (
                    <div className="space-y-8">

                        {restaurants.map((restaurant) => (
                            <div
                                key={restaurant._id}
                                className="
                  overflow-hidden
                  rounded-3xl
                  border border-slate-700
                  bg-slate-800
                  transition-all

                  hover:border-[#FF6B35]
                  hover:shadow-lg
                "
                            >
                                <div className="flex flex-col lg:flex-row">

                                    {/* Restaurant Image */}
                                    <div className="lg:w-[320px]">
                                        <img
                                            src={`http://localhost:8888/${restaurant.imageUrl}`}
                                            alt={restaurant.title}
                                            className="
                        h-64
                        w-full
                        object-cover
                      "
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-1 flex-col p-6">

                                        {/* Top */}
                                        <div>
                                            <div className="flex flex-wrap items-center justify-between gap-3">

                                                <div className="flex items-center gap-4">

                                                    {restaurant.logoUrl && (
                                                        <img
                                                            src={`http://localhost:8888/${restaurant.logoUrl}`}
                                                            alt={restaurant.title}
                                                            className="
                                                                h-14
                                                                w-14
                                                                rounded-full
                                                                border-2 border-[#FF6B35]
                                                                object-cover
                                                                "
                                                        />
                                                    )}

                                                    <div>
                                                        <h2 className="text-2xl font-bold">
                                                            {restaurant.title}
                                                        </h2>


                                                    </div>

                                                </div>

                                                <div className="rounded-xl bg-[#FBBF24]/20 px-3 py-2 text-[#FBBF24]">
                                                    ⭐ {restaurant.rating || 1}
                                                </div>

                                            </div>



                                            {/* Address */}
                                            <div className="mt-4">
                                                <p className="text-slate-300">
                                                    📍 {restaurant.coords?.address}
                                                </p>
                                            </div>

                                            {/* Timing */}
                                            <div className="mt-3">
                                                <p className="text-slate-300">
                                                    🕒 {restaurant.time}
                                                </p>
                                            </div>

                                            {/* Services */}
                                            <div className="mt-5 flex flex-wrap gap-3">

                                                {restaurant.delivery && (
                                                    <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-400">
                                                        Delivery
                                                    </span>
                                                )}

                                                {restaurant.pickup && (
                                                    <span className="rounded-full bg-blue-500/20 px-3 py-1 text-sm text-blue-400">
                                                        Pickup
                                                    </span>
                                                )}

                                                {restaurant.isOpen ? (
                                                    <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-400">
                                                        Open
                                                    </span>
                                                ) : (
                                                    <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-400">
                                                        Closed
                                                    </span>
                                                )}

                                            </div>

                                            {/* Stats */}
                                            <div className="mt-5 flex flex-wrap gap-6 text-sm text-slate-400">
                                                <p>
                                                    ⭐ {restaurant.ratingCount || 0} Reviews
                                                </p>

                                                <p>
                                                    🍽️ {restaurant.foods?.length || 0} Foods
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-auto pt-6">

                                            <Link
                                                to={`/restaurant/${restaurant._id}/menu`}
                                                className="
                                                    block
                                                    w-fit
                                                    rounded-xl
                                                    bg-[#FF6B35]
                                                    px-6 py-3
                                                    font-medium
                                                    text-white
                                                    transition

                                                    hover:bg-orange-600
                                                "
                                            >
                                                View Menu
                                            </Link>

                                        </div>





                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                )}
            </section>
        </div>
    );
}