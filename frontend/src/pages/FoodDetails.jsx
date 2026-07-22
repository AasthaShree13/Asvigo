import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../utils/api";

const FoodDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [food, setFood] = useState(null);

    const getFood = async () => {
        try {
            const res = await api.get(`/food/get/${id}`);
            setFood(res.data.food);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getFood();
    }, [id]);

    if (!food) {
        return (
            <div className="min-h-screen bg-[#0F172A] flex items-center justify-center text-white">
                Loading Food Details...
            </div>
        );
    }

    const addToCart = async () => {
        try {

            const res = await api.post("/cart/add", {
                foodId: food._id
            });

            alert(res.data.message);

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Unable to add to cart"
            );

        }
    };

    return (
        <div className="min-h-screen bg-[#0F172A] text-white py-10 px-4">
            <div className="max-w-6xl mx-auto">

                {/* Back Button
                <button
                    onClick={() => navigate(-1)}
                    className="
            mb-6
            rounded-xl
            border border-slate-700
            bg-slate-800
            px-5 py-2
            hover:border-[#FF6B35]
          "
                >
                    ← Back
                </button> */}

                <div
                    className="
            grid
            lg:grid-cols-2
            gap-10

            rounded-3xl
            border border-slate-700
            bg-slate-800
            p-6
          "
                >
                    {/* Image */}
                    <div>
                        {food?.imgUrl && (
                            <img
                                src={`http://localhost:8888/${food.imgUrl}`}
                                alt={food.title}
                                className="
                  h-[450px]
                  w-full
                  rounded-3xl
                  object-cover
                "
                            />
                        )}
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-between">
                        <div>
                            <h1 className="text-4xl font-bold">
                                {food.title}
                            </h1>

                            <p className="mt-4 text-slate-300 leading-relaxed">
                                {food.description}
                            </p>

                            {/* Price */}
                            <div className="mt-6">
                                <span className="text-3xl font-bold text-[#FBBF24]">
                                    ₹{food.price}
                                </span>
                            </div>

                            {/* Details */}
                            <div className="mt-8 space-y-3">

                                <p>
                                    <span className="font-semibold text-[#FF6B35]">
                                        Rating:
                                    </span>{" "}
                                    ⭐ {food.rating || 5}
                                </p>

                                <p>
                                    <span className="font-semibold text-[#FF6B35]">
                                        Reviews:
                                    </span>{" "}
                                    {food.ratingCount || 0}
                                </p>

                                {food.foodTags && (
                                    <p>
                                        <span className="font-semibold text-[#FF6B35]">
                                            Tags:
                                        </span>{" "}
                                        {food.foodTags}
                                    </p>
                                )}

                                {food.code && (
                                    <p>
                                        <span className="font-semibold text-[#FF6B35]">
                                            Code:
                                        </span>{" "}
                                        {food.code}
                                    </p>
                                )}

                                {food.category && (
                                    <p>
                                        <span className="font-semibold text-[#FF6B35]">
                                            Category:
                                        </span>{" "}
                                        {food.category?.title || "Category"}
                                    </p>
                                )}

                                {food.resturant && (
                                    <p>
                                        <span className="font-semibold text-[#FF6B35]">
                                            Restaurant:
                                        </span>{" "}
                                        {food.resturant?.title || "Restaurant"},  {food.resturant?.coords.address || ""}
                                    </p>
                                )}

                                <div>
                                    <span className="font-semibold text-[#FF6B35]">
                                        Availability:
                                    </span>{" "}
                                    {food.isAvailable ? (
                                        <span className="text-green-400">
                                            Available
                                        </span>
                                    ) : (
                                        <span className="text-red-400">
                                            Out of Stock
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="mt-10 flex gap-4">

                            <button
                                onClick={addToCart}
                                className="
                  flex-1
                  rounded-xl
                  bg-[#FF6B35]
                  py-3
                  font-semibold
                  text-white
                  transition
                  hover:bg-orange-600
                "
                            >
                                Add To Cart
                            </button>

                            <button
                                onClick={() => navigate(-1)}
                                className="
                  rounded-xl
                  border border-slate-700
                  px-6 py-3
                  hover:border-[#FF6B35]
                "
                            >
                                Close
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FoodDetails;

// import axios from 'axios';
// import React from 'react'
// import { useState, useEffect } from 'react'
// import { Link, useParams } from 'react-router-dom'
// import api from '../utils/api';


// const FoodDetails = () => {
//     const { id } = useParams();
//     const [food, SetFood] = useState(null);

//     const getFood = async () => {
//         const res = await api.get(`/food/get/${id}`);
//         SetFood(res.data.food);
//     }

//     useEffect(() => {
//         getFood();
//     }, [id]);

//     if (!food) {
//         return <h2>Loading Food details</h2>
//     }

//     return <>
//         <div>
//             <div>
//                 <h2> Foods Details</h2>
//                 <div>
//                     <div>
//                         {food?.imgUrl && (
//                             <img
//                                 src={`http://localhost:8888/${food.imgUrl}`}
//                                 alt="image"
//                                 className='w-full h-40 px-3 py-1 object-cover'
//                             />
//                         )}
//                     </div>
//                     <h3>{food?.title}</h3>
//                     <p>{food?.description}</p>
//                     <p>{food?.price}</p>
//                     <Link
//                         to="/viewFood"
//                         className="px-4 py-2 bg-blue-600 text-white rounded"
//                     >
//                         Back
//                     </Link>
//                 </div>
//             </div>
//         </div>
//     </>
// }

// export default FoodDetails
