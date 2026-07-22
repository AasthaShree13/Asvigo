import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Squares2X2Icon,
    BuildingStorefrontIcon,
    CakeIcon,
    UsersIcon,
    PlusCircleIcon,
} from "@heroicons/react/24/outline";
import api from "../utils/api";


const Admin = () => {
    const [user, setUser] = useState(null);

    const [stats, setStats] = useState({
        categories: 0,
        restaurants: 0,
        foods: 0,
        users: 0,
    });

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        setUser(storedUser);


        getDashboardStats();


    }, []);

    const getDashboardStats = async () => {
        try {
            // Replace with your actual APIs


            const categoryRes = await api.get("/category/getAll");
            console.log(categoryRes.config.url);
            const restaurantRes = await api.get("/restro/getAll");
            const foodRes = await api.get("/food/getAll");
            const userRes = await api.get("/user/getAll");
            console.log(userRes.config.url);
            // console.log(userRes);
            // console.log(categoryRes);

            setStats({
                categories: categoryRes?.data?.categoryCount || 0,
                restaurants: restaurantRes?.data?.resturants?.length || 0,
                foods: foodRes?.data?.foods?.length || 0,
                users: userRes?.data?.users.length || 0, // Replace later
            });
        } catch (error) {
            console.log(error);
        }


    };

    return (<div className="min-h-screen bg-[#0F172A] px-6 py-10"> <div className="mx-auto max-w-7xl">

        ```
        {/* Heading */}
        <div className="mb-8">
            <h1 className="text-4xl font-bold text-white">
                Admin Dashboard
            </h1>

            <p className="mt-2 text-slate-400">
                Manage your Asvigo platform efficiently.
            </p>
        </div>

        {/* Profile Card */}
        <div
            className="
        mb-10
        rounded-3xl
        border
        border-slate-700
        bg-slate-800
        p-6
      "
        >
            <div className="flex flex-col gap-5 md:flex-row md:items-center">
                <img
                    src={
                        user?.profile
                            ? `http://localhost:8888/${user.profile}`
                            : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    }
                    alt="Profile"
                    className="
            h-24
            w-24
            rounded-full
            border-2
            border-[#FF6B35]
            object-cover
          "
                />

                <div>
                    <h2 className="text-2xl font-bold text-white">
                        {user?.userName}
                    </h2>

                    <p className="text-slate-400">
                        {user?.email}
                    </p>

                    <p className="mt-2 text-slate-500">
                        {user?.address}
                    </p>

                    <span
                        className="
              mt-3
              inline-block
              rounded-full
              bg-[#FF6B35]/20
              px-4
              py-1
              text-sm
              text-[#FF6B35]
            "
                    >
                        Administrator
                    </span>
                </div>
            </div>
        </div>

        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
                <Squares2X2Icon className="h-10 w-10 text-[#FF6B35]" />

                <p className="mt-4 text-slate-400">
                    Categories
                </p>

                <h3 className="mt-2 text-4xl font-bold text-white">
                    {stats.categories}
                </h3>
            </div>

            <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
                <BuildingStorefrontIcon className="h-10 w-10 text-[#FF6B35]" />

                <p className="mt-4 text-slate-400">
                    Restaurants
                </p>

                <h3 className="mt-2 text-4xl font-bold text-white">
                    {stats.restaurants}
                </h3>
            </div>

            <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
                <CakeIcon className="h-10 w-10 text-[#FF6B35]" />

                <p className="mt-4 text-slate-400">
                    Foods
                </p>

                <h3 className="mt-2 text-4xl font-bold text-white">
                    {stats.foods}
                </h3>
            </div>

            <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
                <UsersIcon className="h-10 w-10 text-[#FF6B35]" />

                <p className="mt-4 text-slate-400">
                    Users
                </p>

                <h3 className="mt-2 text-4xl font-bold text-white">
                    {stats.users}
                </h3>
            </div>

        </div>

        {/* Quick Actions */}
        <div className="mt-12">

            <h2 className="mb-6 text-2xl font-bold text-white">
                Quick Actions
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                <Link
                    to="/addCategory"
                    className="
            group
            rounded-3xl
            bg-[#FF6B35]
            p-6
            text-white
            transition
            hover:scale-105
          "
                >
                    <PlusCircleIcon className="h-12 w-12" />

                    <h3 className="mt-4 text-xl font-semibold">
                        Add Category
                    </h3>

                    <p className="mt-2 text-sm text-orange-100">
                        Create new food categories
                    </p>
                </Link>

                <Link
                    to="/addRestro"
                    className="
            rounded-3xl
            border
            border-slate-700
            bg-slate-800
            p-6
            transition
            hover:border-[#FF6B35]
          "
                >
                    <BuildingStorefrontIcon className="h-12 w-12 text-[#FF6B35]" />

                    <h3 className="mt-4 text-xl font-semibold text-white">
                        Add Restaurant
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                        Register new restaurants
                    </p>
                </Link>

                <Link
                    to="/viewFood"
                    className="
            rounded-3xl
            border
            border-slate-700
            bg-slate-800
            p-6
            transition
            hover:border-[#FF6B35]
          "
                >
                    <CakeIcon className="h-12 w-12 text-[#FF6B35]" />

                    <h3 className="mt-4 text-xl font-semibold text-white">
                        Manage Foods
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                        View and manage foods
                    </p>
                </Link>

                <Link
                    to="/users"
                    className="
            rounded-3xl
            border
            border-slate-700
            bg-slate-800
            p-6
            transition
            hover:border-[#FF6B35]
          "
                >
                    <UsersIcon className="h-12 w-12 text-[#FF6B35]" />

                    <h3 className="mt-4 text-xl font-semibold text-white">
                        Users
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                        Manage platform users
                    </p>
                </Link>

            </div>
        </div>

        {/* Recent Activity */}
        <div
            className="
        mt-12
        rounded-3xl
        border
        border-slate-700
        bg-slate-800
        p-6
      "
        >
            <h2 className="mb-4 text-2xl font-bold text-white">
                Recent Activity
            </h2>

            <div className="space-y-4">

                <div className="rounded-xl bg-slate-900 p-4 text-slate-300">
                    New restaurant added recently.
                </div>

                <div className="rounded-xl bg-slate-900 p-4 text-slate-300">
                    New category created.
                </div>

                <div className="rounded-xl bg-slate-900 p-4 text-slate-300">
                    Food items updated.
                </div>

            </div>
        </div>

    </div>
    </div>


    );
};

export default Admin;
