import { useEffect, useState } from "react";

import { Link } from "react-router-dom";
import api from "../utils/api";

export default function CategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await api.get(
                    "/category/getAll"
                );

                setCategories(res.data.categories || []);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    return (
        <div className="min-h-screen bg-[#0F172A] text-white">

            {/* Header */}
            <section className="max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-4xl font-bold">
                    Explore <span className="text-[#FF6B35]">Categories</span>
                </h1>

                <p className="mt-3 text-slate-300">
                    Browse all food categories and discover your cravings.
                </p>
            </section>

            {/* Content */}
            <section className="max-w-7xl mx-auto px-6 pb-16">

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-[#FF6B35]" />
                    </div>
                ) : categories.length === 0 ? (
                    <p className="text-center text-slate-400">
                        No Categories Found
                    </p>
                ) : (
                    <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {categories.map((cat) => (
                            <Link
                                key={cat._id}
                                to={`/category/${cat._id}`}
                                className="
                  group
                  rounded-3xl
                  border border-slate-700
                  bg-slate-800
                  p-5
                  text-center
                  transition

                  hover:-translate-y-2
                  hover:border-[#FF6B35]
                  hover:shadow-xl
                "
                            >
                                {/* Image */}
                                <div
                                    className="
                    mx-auto
                    h-32 w-32
                    overflow-hidden
                    rounded-full
                    border-4 border-slate-700
                    transition

                    group-hover:scale-105
                    group-hover:border-[#FF6B35]
                  "
                                >
                                    <img
                                        src={`http://localhost:8888/${cat.image}`}
                                        alt={cat.title}
                                        className="
                      h-full
                      w-full
                      object-cover
                      transition

                      group-hover:scale-110
                    "
                                    />
                                </div>

                                {/* Title */}
                                <h2 className="mt-4 text-lg font-semibold text-white">
                                    {cat.title}
                                </h2>

                                {/* Description */}
                                <p className="mt-2 text-sm text-slate-400 line-clamp-2">
                                    {cat.description || "Delicious food category"}
                                </p>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}