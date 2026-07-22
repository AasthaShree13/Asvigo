import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";

import {
  CakeIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/outline";

const ViewFood = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);

  const userType = localStorage.getItem("userType");
  const user = JSON.parse(localStorage.getItem("user"));

  const isVendor = userType === "vendor";
  let res;

  // ============================
  // Fetch Foods
  // ============================

  const getFoods = async () => {
    try {
      setLoading(true);
      if (isVendor) {
        res = await api.get(`/food/getByRestro/${user.restaurant?._id}`)
      } else {
        res = await api.get("/food/getAll");
      }

      setFoods(res.data.foods || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to fetch foods."
      );
      console.log(err)
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getFoods();
  }, []);

  // ============================
  // Image Helper
  // ============================

  const getImage = (img) => {
    if (!img)
      return "https://via.placeholder.com/400x300";

    if (img.startsWith("http"))
      return img;

    return `http://localhost:8888/${img}`;
  };

  //delete confirmation
  const openDeleteModal = (food) => {
    setSelectedFood(food);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setSelectedFood(null);
    setShowDeleteModal(false);
  };

  //delete
  const deleteFood = async () => {
    if (!selectedFood) return;

    try {
      await api.delete(
        `/food/delete/${selectedFood._id}`
      );

      setFoods((prev) =>
        prev.filter(
          (food) => food._id !== selectedFood._id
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

  return (
    <div className="min-h-screen bg-[#0F172A] px-4 py-10">

      {/* Header */}
      {/* Header */}
      <div className="mb-10 flex flex-col items-center justify-center relative">

        {isVendor && (
          <Link
            to="/addFood"
            className="
        absolute
        right-0
        top-0
        rounded-xl
        bg-[#FF6B35]
        px-5
        py-2.5
        font-semibold
        text-white
        shadow-lg
        transition
        hover:bg-orange-600
      "
          >
            + Add Food
          </Link>
        )}

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FF6B35]/20">
          <CakeIcon className="h-10 w-10 text-[#FF6B35]" />
        </div>

        <h1 className="mt-5 text-4xl font-bold text-white">
          All Foods
        </h1>

        <p className="mt-2 text-slate-400">
          Explore delicious foods available on Asvigo
        </p>

      </div>



      {/* Error */}
      {error && (
        <div className="mx-auto mb-8 max-w-4xl rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-400">
          <div className="flex items-center gap-2">
            <ExclamationCircleIcon className="h-5 w-5" />
            {error}
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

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
              <div className="h-56 bg-slate-700"></div>

              <div className="space-y-3 p-5">
                <div className="h-5 rounded bg-slate-700"></div>
                <div className="h-4 rounded bg-slate-700"></div>
                <div className="h-4 rounded bg-slate-700"></div>
              </div>
            </div>
          ))}

        </div>
      )}

      {/* Empty State */}
      {!loading && foods.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">

          <CakeIcon className="h-24 w-24 text-slate-600" />

          <h2 className="mt-5 text-2xl font-bold text-white">
            No Foods Found
          </h2>

          <p className="mt-2 text-slate-400">
            Foods will appear here once added.
          </p>
        </div>
      )}

      {/* Food Cards */}

      {!loading && foods.length > 0 && (

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {foods.map((food) => (

            <div
              key={food._id}
              className="
                group
                flex
                flex-col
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

              {/* Image */}

              <img
                src={getImage(food.imgUrl)}
                alt={food.title}
                className="
                  h-56
                  w-full
                  object-cover
                  transition

                  group-hover:scale-105
                "
              />

              {/* Content */}

              <div className="flex flex-1 flex-col p-5">

                <h2 className="text-xl font-bold text-white">
                  {food.title}
                </h2>

                <p className="mt-3 line-clamp-3 text-sm text-slate-400">
                  {food.description}
                </p>

                {/* Category */}

                {food.category && (
                  <div className="mt-4">
                    <span className="rounded-full bg-[#FF6B35]/20 px-3 py-1 text-xs text-[#FF6B35]">
                      {food.category?.title}
                    </span>
                  </div>
                )}

                {/* Price & Rating */}

                <div className="mt-4 flex items-center justify-between">

                  <p className="text-lg font-bold text-[#FBBF24]">
                    ₹{food.price}
                  </p>

                  <p className="text-sm text-slate-300">
                    ⭐ {food.rating || 5}
                  </p>

                </div>

                {/* Tags */}

                {food.foodTags && (
                  <p className="mt-3 text-xs text-slate-400">
                    #{food.foodTags}
                  </p>
                )}

                {/* Restaurant */}

                {food.resturant && (
                  <p className="mt-2 line-clamp-2 text-xs text-slate-500">
                    📍 {food.resturant?.title || "Restaurant"}
                  </p>
                )}

                {/* Availability */}

                <div className="mt-3">
                  <span
                    className={`
                      rounded-full
                      px-3
                      py-1
                      text-xs
                      font-medium

                      ${food.isAvailable
                        ? "bg-green-500/20 text-green-400"
                        : "bg-red-500/20 text-red-400"
                      }
                    `}
                  >
                    {food.isAvailable
                      ? "Available"
                      : "Unavailable"}
                  </span>
                </div>

                {/* Button Area */}

                <div className="mt-auto pt-5"></div>
                {(userType === "client" ||
                  !userType) && (
                    <Link
                      to={`/food/${food._id}`}
                      className="
                        block
                        w-full
                        rounded-xl
                        bg-[#FF6B35]
                        py-3
                        text-center
                        font-medium
                        text-white
                        transition

                        hover:bg-orange-600
                      "
                    >
                      View Details
                    </Link>
                  )}
                {isVendor && (

                  <>
                    <Link
                      to={`/editFood/${food._id}`}
                      className="
                    flex-1
                    rounded-xl
                    bg-blue-600
                    py-3
                    text-center
                    font-semibold
                    text-white
                    transition
                    hover:bg-blue-700
                "
                    >
                      Edit
                    </Link>
                    <button
                      onClick={deleteFood}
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
                  </>

                )}

              </div>

            </div>



          ))}

        </div>

      )
      }

    </div >
  );
};

export default ViewFood;

