import { useEffect, useState } from "react";

import { useParams, Link } from "react-router-dom";
import api from "../utils/api";

export default function ViewFoodByCategory() {
    const { id } = useParams();

    const [foods, setFoods] = useState([]);
    const [category, setCategory] = useState(null);
    const [loading, setLoading] = useState(true);


    const fetchFoods = async () => {
        try {

            const foodRes = await api.get(
                `/food/getByCat/${id}`
            );
            setFoods(foodRes.data.food || []);

            const catRes = await api.get(`/category/get/${id}`);
            setCategory(catRes.data.category);

        } catch (error) {
            console.log(error.respense.data.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFoods();
    }, [id]);

    return (
        <div className="min-h-screen bg-[#0F172A] text-white">

            {/* Header */}
            <section className="max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-4xl font-bold">
                    {category?.title || "Category"}{" "}
                    <span className="text-[#FF6B35]">Foods</span>
                </h1>

                <p className="mt-3 text-slate-300">
                    Explore delicious items from this category.
                </p>
            </section>

            {/* Content */}
            <section className="max-w-7xl mx-auto px-6 pb-16">

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-[#FF6B35]" />
                    </div>
                ) : foods.length === 0 ? (
                    <p className="text-center text-slate-400">
                        No Foods Found in this Category
                    </p>
                ) : (
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

                        {foods.map((food) => (
                            <div
                                key={food._id}
                                className="
                  group
                  overflow-hidden
                  rounded-3xl
                  border border-slate-700
                  bg-slate-800
                  transition

                  hover:-translate-y-2
                  hover:border-[#FF6B35]
                "
                            >

                                {/* Image */}
                                <img
                                    src={
                                        food.imgUrl?.startsWith("http")
                                            ? food.imgUrl
                                            : `http://localhost:8888/${food.imgUrl}`
                                    }
                                    alt={food.title}
                                    className="
                    h-52 w-full
                    object-cover
                    transition

                    group-hover:scale-105
                  "
                                />

                                {/* Content */}
                                <div className="p-5">

                                    <h3 className="text-lg font-semibold text-white">
                                        {food.title}
                                    </h3>

                                    <p className="mt-1 text-sm text-slate-400 line-clamp-2">
                                        {food.description}
                                    </p>

                                    {/* Price + Rating */}
                                    <div className="mt-3 flex items-center justify-between">
                                        <p className="text-[#FBBF24] font-bold">
                                            ₹{food.price}
                                        </p>

                                        <p className="text-sm text-slate-300">
                                            ⭐ {food.rating || 5}
                                        </p>
                                    </div>

                                    {/* Tags */}
                                    {food.foodTags && (
                                        <p className="mt-2 text-xs text-slate-500">
                                            #{food.foodTags}
                                        </p>
                                    )}

                                    {/* Restaurant Address */}
                                    {food.resturant && (
                                        <p className="mt-2 text-xs text-slate-500 line-clamp-2">
                                            📍 {food.resturant?.title || "Restaurant"} , {food.resturant?.coords.address || ""}
                                        </p>
                                    )}

                                    {/* Button */}
                                    <Link
                                        to={`/food/${food._id}`}
                                        className="
                      mt-4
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