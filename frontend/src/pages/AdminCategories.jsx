import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/api";

import {
    PlusIcon,
    PencilSquareIcon,
    TrashIcon,
    MagnifyingGlassIcon,
    FolderOpenIcon,
    ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

const AdminCategories = () => {
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [filteredCategories, setFilteredCategories] = useState([]);

    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");


    const getCategories = async () => {
        try {
            setLoading(true);

            const res = await api.get("/category/getAll");

            const data =
                res.data.categories || [];
            setCategories(data);
            setFilteredCategories(data);
        } catch (error) {
            console.log(error);

            setMessage("Unable to load categories.");
            setMessageType("error");
        } finally {
            setLoading(false);
        }
    };
    const getImage = (image) => {
        if (!image) {
            return "https://placehold.co/600x400?text=Category";
        }

        if (image.startsWith("http")) {
            return image;
        }

        return `http://localhost:8888/${image}`;
    };

    useEffect(() => {
        getCategories();
    }, []);


    //Search
    useEffect(() => {
        if (!search.trim()) {
            setFilteredCategories(categories);
            return;
        }

        const filtered = categories.filter((cat) => {
            return (
                cat.title
                    ?.toLowerCase()
                    .includes(search.toLowerCase()) ||
                cat.description
                    ?.toLowerCase()
                    .includes(search.toLowerCase())
            );
        });

        setFilteredCategories(filtered);
    }, [search, categories]);


    //delete confirmation
    const openDeleteModal = (category) => {
        setSelectedCategory(category);
        setShowDeleteModal(true);
    };

    const closeDeleteModal = () => {
        setSelectedCategory(null);
        setShowDeleteModal(false);
    };


    //delete
    const deleteCategory = async () => {
        if (!selectedCategory) return;

        try {
            await api.delete(
                `/category/delete/${selectedCategory._id}`
            );

            setCategories((prev) =>
                prev.filter(
                    (cat) => cat._id !== selectedCategory._id
                )
            );

            setFilteredCategories((prev) =>
                prev.filter(
                    (cat) => cat._id !== selectedCategory._id
                )
            );

            setMessage("Category deleted successfully.");
            setMessageType("success");

            closeDeleteModal();
        } catch (error) {
            console.log(error);

            setMessage("Unable to delete category.");
            setMessageType("error");
        }
    };

    //auto hide message

    useEffect(() => {
        if (!message) return;

        const timer = setTimeout(() => {
            setMessage("");
            setMessageType("");
        }, 3000);

        return () => clearTimeout(timer);
    }, [message]);

    //totalCategories

    const totalCategories = useMemo(() => {
        return categories.length;
    }, [categories]);




    return (
        <div className="min-h-screen bg-[#0F172A] px-6 py-8">

            {/* Header */}
            <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                <div>
                    <h1 className="text-4xl font-bold text-white">
                        Category Management
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Manage all food categories from one place.
                    </p>
                </div>

                <Link
                    to="/addCategory"
                    className="
            inline-flex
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
                    Add Category
                </Link>

            </div>

            {/* Alert */}

            {message && (
                <div
                    className={`
            mb-6
            rounded-xl
            border
            px-5
            py-4
            font-medium

            ${messageType === "success"
                            ? "border-green-600 bg-green-500/10 text-green-400"
                            : "border-red-600 bg-red-500/10 text-red-400"
                        }
          `}
                >
                    {message}
                </div>
            )}

            {/* Top Cards */}

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                <div
                    className="
            rounded-2xl
            border
            border-slate-700
            bg-slate-800
            p-6
          "
                >
                    <p className="text-slate-400">
                        Total Categories
                    </p>

                    <h2 className="mt-2 text-4xl font-bold text-[#FF6B35]">
                        {totalCategories}
                    </h2>
                </div>

            </div>

            {/* Search */}

            <div className="mt-8">

                <div className="relative max-w-lg">

                    <MagnifyingGlassIcon
                        className="
              absolute
              left-4
              top-3.5
              h-5
              w-5
              text-slate-500
            "
                    />

                    <input
                        type="text"
                        placeholder="Search Categories..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        className="
              w-full
              rounded-xl
              border
              border-slate-700
              bg-slate-800
              py-3
              pl-12
              pr-4
              text-white

              focus:border-[#FF6B35]
              focus:outline-none
            "
                    />

                </div>

            </div>

            {/* Loading */}

            {loading && (

                <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

                    {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                        <div
                            key={item}
                            className="
                animate-pulse
                overflow-hidden
                rounded-3xl
                border
                border-slate-700
                bg-slate-800
              "
                        >

                            <div className="h-52 bg-slate-700"></div>

                            <div className="space-y-3 p-5">

                                <div className="h-5 rounded bg-slate-700"></div>

                                <div className="h-4 rounded bg-slate-700"></div>

                                <div className="h-10 rounded-xl bg-slate-700"></div>

                            </div>

                        </div>
                    ))}

                </div>

            )}

            {/* Empty */}

            {!loading && filteredCategories.length === 0 && (

                <div
                    className="
            mt-20
            flex
            flex-col
            items-center
            justify-center
          "
                >

                    <FolderOpenIcon
                        className="
              h-24
              w-24
              text-slate-600
            "
                    />

                    <h2
                        className="
              mt-6
              text-2xl
              font-bold
              text-white
            "
                    >
                        No Categories Found
                    </h2>

                    <p className="mt-2 text-slate-400">
                        Try changing your search or create a new category.
                    </p>

                </div>

            )}

            {/* Categories */}

            {!loading && filteredCategories.length > 0 && (

                <div
                    className="
            mt-10
            grid
            gap-8

            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
                >

                    {filteredCategories.map((category) => (

                        <div
                            key={category._id}
                            className="
                group
                overflow-hidden
                rounded-3xl
                border
                border-slate-700
                bg-slate-800
                transition-all

                hover:-translate-y-2
                hover:border-[#FF6B35]
              "
                        >

                            <img
                                src={getImage(category.image)}
                                alt={category.title}
                                className="
                  h-56
                  w-full
                  object-cover
                  transition

                  group-hover:scale-105
                "
                            />

                            <div className="p-5">

                                <h2
                                    className="
                    text-xl
                    font-bold
                    text-white
                  "
                                >
                                    {category.title}
                                </h2>

                                <p
                                    className="
                    mt-3
                    line-clamp-3
                    text-sm
                    text-slate-400
                  "
                                >
                                    {category.description || "No description available."}
                                </p>

                                <div
                                    className="
                    mt-6
                    flex
                    gap-3
                  "
                                >

                                    <button
                                        onClick={() =>
                                            navigate(`/editCategory/${category._id}`)
                                        }
                                        className="
                      flex-1
                      rounded-xl
                      bg-blue-600
                      py-2
                      font-medium
                      text-white

                      transition

                      hover:bg-blue-700
                    "
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            openDeleteModal(category)
                                        }
                                        className="
                      flex-1
                      rounded-xl
                      bg-red-600
                      py-2
                      font-medium
                      text-white

                      transition

                      hover:bg-red-700
                    "
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}
            {/* Delete Confirmation Modal */}

            {showDeleteModal && (
                <div
                    className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/60
            backdrop-blur-sm
          "
                >
                    <div
                        className="
              w-full
              max-w-md
              rounded-3xl
              border
              border-slate-700
              bg-slate-800
              p-7
              shadow-2xl
            "
                    >
                        <div className="flex justify-center">
                            <div
                                className="
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-full
                  bg-red-500/10
                "
                            >
                                <ExclamationTriangleIcon className="h-9 w-9 text-red-500" />
                            </div>
                        </div>

                        <h2 className="mt-5 text-center text-2xl font-bold text-white">
                            Delete Category?
                        </h2>

                        <p className="mt-3 text-center text-slate-400">
                            Are you sure you want to delete
                            <span className="font-semibold text-[#FF6B35]">
                                {" "}
                                {selectedCategory?.title}
                            </span>
                            ?
                        </p>

                        <p className="mt-2 text-center text-sm text-slate-500">
                            This action cannot be undone.
                        </p>

                        <div className="mt-8 flex gap-4">
                            <button
                                onClick={closeDeleteModal}
                                className="
                  flex-1
                  rounded-xl
                  border
                  border-slate-600
                  py-3
                  font-semibold
                  text-slate-300
                  transition
                  hover:bg-slate-700
                "
                            >
                                Cancel
                            </button>

                            <button
                                onClick={deleteCategory}
                                className="
                  flex-1
                  rounded-xl
                  bg-red-600
                  py-3
                  font-semibold
                  text-white
                  transition
                  hover:bg-red-700
                "
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default AdminCategories;