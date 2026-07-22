import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

import {
    PhotoIcon,
    XMarkIcon,
    CheckCircleIcon,
    ExclamationCircleIcon,
    ArrowUpTrayIcon,
} from "@heroicons/react/24/outline";

const AddCategory = () => {
    const navigate = useNavigate();

    const [category, setCategory] = useState({
        title: "",
        description: "",
        image: null,
    });

    const [preview, setPreview] = useState(null);

    const [loading, setLoading] = useState(false);

    const [success, setSuccess] = useState("");

    const [error, setError] = useState("");

    // handle change

    const hc = (e) => {
        setCategory({
            ...category,
            [e.target.name]: e.target.value,
        });
    };

    // handle image

    const hf = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        setCategory({
            ...category,
            image: file,
        });

        setPreview(URL.createObjectURL(file));
    };

    //remove image=

    const removeImage = () => {
        setCategory({
            ...category,
            image: null,
        });

        setPreview(null);

        document.getElementById("categoryImage").value = "";
    };

    //handle submit

    const hs = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const formData = new FormData();

            formData.append("title", category.title);
            formData.append("description", category.description);

            if (category.image) {
                formData.append("image", category.image);
            }

            const res = await api.post(
                "/category/create",
                formData
            );

            setSuccess("Category Added Successfully!");

            setCategory({
                title: "",
                description: "",
                image: null,
            });

            setPreview(null);

            setTimeout(() => {
                navigate("/adminCategories");
            }, 1500);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to Add Category"
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="min-h-screen bg-[#0F172A] flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-3xl rounded-3xl border border-slate-700 bg-slate-800 p-8 shadow-2xl">

                {/* Header */}
                <div className="text-center">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FF6B35]/20">
                        <PhotoIcon className="h-10 w-10 text-[#FF6B35]" />
                    </div>

                    <h1 className="mt-5 text-4xl font-bold text-white">
                        Add New Category
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Create a new food category for your restaurant.
                    </p>
                </div>

                {/* Error */}
                {error && (
                    <div className="mt-6 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-400">
                        <ExclamationCircleIcon className="h-5 w-5" />
                        {error}
                    </div>
                )}

                {/* Success */}
                {success && (
                    <div className="mt-6 flex items-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-green-400">
                        <CheckCircleIcon className="h-5 w-5" />
                        {success}
                    </div>
                )}

                <form onSubmit={hs} className="mt-8 space-y-6">

                    {/* Title */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Category Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            placeholder="Enter category title"
                            value={category.title}
                            onChange={hc}
                            required
                            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#FF6B35] focus:outline-none"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Description
                        </label>

                        <textarea
                            rows={5}
                            name="description"
                            placeholder="Write category description..."
                            value={category.description}
                            onChange={hc}
                            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#FF6B35] focus:outline-none"
                        />
                    </div>

                    {/* Upload */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Category Image
                        </label>

                        {!preview ? (
                            <label
                                htmlFor="categoryImage"
                                className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-600 bg-slate-900 p-10 transition hover:border-[#FF6B35]"
                            >
                                <ArrowUpTrayIcon className="h-12 w-12 text-[#FF6B35]" />

                                <p className="mt-3 text-white font-medium">
                                    Click to Upload Image
                                </p>

                                <p className="mt-1 text-sm text-slate-400">
                                    PNG, JPG, JPEG
                                </p>

                                <input
                                    id="categoryImage"
                                    type="file"
                                    accept="image/*"
                                    hidden
                                    onChange={hf}
                                />
                            </label>
                        ) : (
                            <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900">

                                <img
                                    src={preview}
                                    alt="preview"
                                    className="h-72 w-full object-cover"
                                />

                                <div className="flex items-center justify-between p-4">

                                    <p className="text-sm text-slate-300">
                                        {category.image?.name}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={removeImage}
                                        className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                                    >
                                        <XMarkIcon className="h-5 w-5" />
                                        Remove
                                    </button>

                                </div>

                            </div>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4">

                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="flex-1 rounded-xl border border-slate-600 py-3 font-semibold text-slate-300 transition hover:bg-slate-700"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 rounded-xl bg-[#FF6B35] py-3 font-semibold text-white transition hover:bg-orange-600 disabled:opacity-60"
                        >
                            {loading ? "Adding Category..." : "Add Category"}
                        </button>

                    </div>

                </form>

            </div>
        </div>
    );
};

export default AddCategory;

// import axios from 'axios';
// import React from 'react'
// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import api from '../utils/api';


// const AddCategory = () => {
//     const navigate = useNavigate();
//     const [category, SetCategory] = useState({
//         title: "",
//         description: "",
//         image: null,
//     });

//     //handle change
//     const hc = (e) => {
//         SetCategory({
//             ...category,
//             [e.target.name]: e.target.value
//         });
//     };

//     //handle upload
//     const hf = (e) => {
//         SetCategory({
//             ...category,
//             image: e.target.files[0]
//         })
//     }

//     //handle submission
//     const hs = async (e) => {
//         e.preventDefault();
//         try {
//             const formData = new FormData();
//             formData.append("title", category.title);
//             formData.append("description", category.description);
//             formData.append("image", category.image);
//             const res = await api.post(
//                 '/category/create',
//                 formData
//             );
//             alert('category added sucessfully');
//             // SetCategory({
//             //     title: "",
//             //     description: "",
//             // });
//             console.log(res.data.message);
//             navigate('/about')
//         } catch (err) {
//             console.log(err.response.data.message);
//         }

//     };

//     return (
//         <div>
//             <h2 className='text-3x1 font-bold text-center mb-6'>Add Category</h2>
//             <form onSubmit={hs} className='space-y-4'>

//                 <input
//                     type="text"
//                     name="title"
//                     placeholder='category title'
//                     value={category.title}
//                     onChange={hc}
//                     className='w-full border px-4 py-2 rounded'
//                     required
//                 />

//                 <input
//                     type="text"
//                     name="description"
//                     placeholder='category desc'
//                     value={category.description}
//                     onChange={hc}
//                     className='w-full border px-4 py-2 rounded'

//                 />

//                 <input
//                     type="file"
//                     name="image"
//                     accept='image/*'
//                     onChange={hf}
//                     className='w-full border px-4 py-2 rounded'
//                 />

//                 <button
//                     type='submit'
//                     className='w-full bg-blue-700 text-white py-2 rounded'
//                 >
//                     Add Category
//                 </button>
//             </form>
//         </div>
//     )
// }

// export default AddCategory