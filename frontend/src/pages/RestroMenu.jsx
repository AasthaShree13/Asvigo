import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../utils/api";

export default function RestroMenu() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [restaurant, setRestaurant] = useState(null);
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);

    const getRestaurantMenu = async () => {
        try {
            // Replace with your actual API
            const res = await api.get(`/food/getByRestro/${id}`);


            setFoods(res.data.foods || []);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const getRestaurantDetails = async () => {
        try {
            const res = await api.get(`restro/get/${id}`);
            setRestaurant(res.data.resturant);
        } catch (error) {

        }
    }

    useEffect(() => {
        getRestaurantDetails();
    }, [id]);

    useEffect(() => {
        getRestaurantMenu();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-[#FF6B35]" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0F172A] text-white">

            {/* Banner */}
            <div className="relative h-[320px] w-full overflow-hidden">
                <img
                    src={`http://localhost:8888/${restaurant?.imageUrl}`}
                    alt={restaurant?.title}
                    className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-black/50" />

                <button
                    onClick={() => navigate(-1)}
                    className="
            absolute
            left-6
            top-6
            rounded-xl
            bg-black/50
            px-4
            py-2
            backdrop-blur-sm
          "
                >
                    ← Back
                </button>
            </div>

            {/* Restaurant Details */}
            <section className="max-w-7xl mx-auto px-6 -mt-16 relative z-10">

                <div
                    className="
            rounded-3xl
            border border-slate-700
            bg-slate-800
            p-6
            shadow-xl
          "
                >
                    <div className="flex flex-col lg:flex-row gap-6">

                        {/* Logo */}
                        <div>
                            <img
                                src={`http://localhost:8888/${restaurant?.logoUrl}`}
                                alt={restaurant?.title}
                                className="
                  h-28
                  w-28
                  rounded-full
                  border-4 border-[#FF6B35]
                  object-cover
                "
                            />
                        </div>

                        {/* Info */}
                        <div className="flex-1">

                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <h1 className="text-4xl font-bold">
                                    {restaurant?.title}
                                </h1>

                                <div className="rounded-xl bg-[#FBBF24]/20 px-4 py-2 text-[#FBBF24]">
                                    ⭐ {restaurant?.rating || 1}
                                </div>
                            </div>

                            <p className="mt-2 text-slate-400">
                                {restaurant?.ratingCount || 0} reviews
                            </p>

                            <div className="mt-5 space-y-2">

                                <p className="text-slate-300">
                                    📍 {restaurant?.coords?.address}
                                </p>

                                <p className="text-slate-300">
                                    🕒 {restaurant?.time}
                                </p>

                            </div>

                            <div className="mt-5 flex flex-wrap gap-3">

                                {restaurant?.delivery && (
                                    <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-400">
                                        Delivery
                                    </span>
                                )}

                                {restaurant?.pickup && (
                                    <span className="rounded-full bg-blue-500/20 px-3 py-1 text-sm text-blue-400">
                                        Pickup
                                    </span>
                                )}

                                {restaurant?.isOpen ? (
                                    <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-400">
                                        Open Now
                                    </span>
                                ) : (
                                    <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-400">
                                        Closed
                                    </span>
                                )}

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Menu */}
            <section className="max-w-7xl mx-auto px-6 py-14">

                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold">
                        Menu
                    </h2>

                    <p className="text-slate-400">
                        {foods.length} Items
                    </p>
                </div>

                {foods.length === 0 ? (
                    <div className="py-16 text-center text-slate-400">
                        No Foods Available
                    </div>
                ) : (
                    <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

                        {foods.map((food) => (
                            <div
                                key={food._id}
                                className="
                  group
                  overflow-hidden
                  rounded-3xl
                  border border-slate-700
                  bg-slate-800
                  transition-all

                  hover:-translate-y-2
                  hover:border-[#FF6B35]
                "
                            >
                                <img
                                    src={`http://localhost:8888/${food.imgUrl}`}
                                    alt={food.title}
                                    className="
                    h-52
                    w-full
                    object-cover
                    transition

                    group-hover:scale-105
                  "
                                />

                                <div className="p-5 flex flex-col h-[260px]">

                                    <div>
                                        <h3 className="text-lg font-semibold">
                                            {food.title}
                                        </h3>

                                        <p className="mt-2 text-sm text-slate-400 line-clamp-2">
                                            {food.description}
                                        </p>

                                        <div className="mt-4 flex items-center justify-between">
                                            <p className="font-bold text-[#FBBF24]">
                                                ₹{food.price}
                                            </p>

                                            <p className="text-sm">
                                                ⭐ {food.rating || 5}
                                            </p>
                                        </div>

                                        {food.foodTags && (
                                            <p className="mt-3 text-xs text-slate-500">
                                                #{food.foodTags}
                                            </p>
                                        )}
                                    </div>

                                    <Link
                                        to={`/food/${food._id}`}
                                        className="
                      mt-auto
                      block
                      w-full
                      rounded-xl
                      bg-[#FF6B35]
                      py-2
                      text-center
                      font-medium
                      text-white
                      transition

                      hover:bg-orange-600
                    "
                                    >
                                        View Details
                                    </Link>

                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}