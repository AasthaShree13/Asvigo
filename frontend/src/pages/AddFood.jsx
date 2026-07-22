import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

import {
  PhotoIcon,
  XMarkIcon,
  CakeIcon,
  CurrencyRupeeIcon,
  TagIcon,
  ClipboardDocumentListIcon,
} from "@heroicons/react/24/outline";

const AddFood = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [preview, setPreview] = useState(null);

  const [food, SetFood] = useState({
    title: "",
    description: "",
    imgUrl: null,
    price: "",
    foodTags: "",
    categoryName: "",
    code: "",
    isAvailable: true,
  });

  // Handle Input Change
  const hc = (e) => {
    SetFood({
      ...food,
      [e.target.name]:
        e.target.name === "isAvailable"
          ? e.target.value === "true"
          : e.target.value,
    });
  };

  // Handle Image Upload
  const hf = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    SetFood({
      ...food,
      imgUrl: file,
    });

    setPreview(URL.createObjectURL(file));
  };

  // Remove Image
  const removeImage = () => {
    SetFood({
      ...food,
      imgUrl: null,
    });

    setPreview(null);
  };

  // Handle Submit
  const hs = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", food.title);
      formData.append("description", food.description);
      formData.append("imgUrl", food.imgUrl);
      formData.append("price", food.price);
      formData.append("foodTags", food.foodTags);
      formData.append("categoryName", food.categoryName);
      formData.append("code", food.code);
      formData.append("isAvailable", food.isAvailable);

      const res = await api.post(
        "/food/create",
        formData
      );

      alert(res.data.message);

      navigate("/viewFoods");
    } catch (err) {
      console.log(err);

      alert(
        err?.response?.data?.message ||
        "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-[#0F172A] px-4 py-10">

      <div className="mx-auto max-w-4xl">

        {/* Header */}

        <div className="mb-10 text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FF6B35]/20">
            <CakeIcon className="h-10 w-10 text-[#FF6B35]" />
          </div>

          <h1 className="mt-5 text-4xl font-bold text-white">
            Add Food
          </h1>

          <p className="mt-2 text-slate-400">
            Create a new food item for your restaurant
          </p>

        </div>

        {/* Card */}

        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-8 shadow-xl">

          <form onSubmit={hs} className="space-y-6">

            {/* Food Title */}

            <div>

              <label className="mb-2 block text-sm font-medium text-slate-300">
                Food Title
              </label>

              <input
                type="text"
                name="title"
                value={food.title}
                onChange={hc}
                placeholder="Enter food title"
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
                rows={4}
                name="description"
                value={food.description}
                onChange={hc}
                placeholder="Enter food description..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#FF6B35] focus:outline-none"
              />

            </div>

            {/* Price */}

            <div>

              <label className="mb-2 block text-sm font-medium text-slate-300">
                Price
              </label>

              <div className="relative">

                <CurrencyRupeeIcon className="absolute left-3 top-3.5 h-5 w-5 text-slate-500" />

                <input
                  type="number"
                  name="price"
                  value={food.price}
                  onChange={hc}
                  placeholder="Price"
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 py-3 pl-10 pr-4 text-white placeholder:text-slate-500 focus:border-[#FF6B35] focus:outline-none"
                />

              </div>

            </div>

            {/* Upload */}

            <div>

              <label className="mb-3 block text-sm font-medium text-slate-300">
                Food Image
              </label>

              <label className="flex cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-slate-600 bg-slate-900 p-8 transition hover:border-[#FF6B35]">

                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={hf}
                />

                <div className="text-center">

                  <PhotoIcon className="mx-auto h-12 w-12 text-[#FF6B35]" />

                  <p className="mt-3 text-white font-medium">
                    Upload Food Image
                  </p>

                  <p className="text-sm text-slate-400">
                    PNG, JPG, JPEG
                  </p>

                </div>

              </label>

              {preview && (

                <div className="relative mt-5 overflow-hidden rounded-2xl">

                  <img
                    src={preview}
                    alt="preview"
                    className="h-64 w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute right-3 top-3 rounded-full bg-red-600 p-2 text-white hover:bg-red-700"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>

                </div>

              )}

            </div>
            {/* Two Column */}

            <div className="grid gap-6 md:grid-cols-2">

              <div>

                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Food Tags
                </label>

                <div className="relative">

                  <TagIcon className="absolute left-3 top-3.5 h-5 w-5 text-slate-500" />

                  <input
                    type="text"
                    name="foodTags"
                    value={food.foodTags}
                    onChange={hc}
                    placeholder="Veg, Spicy, Combo..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 py-3 pl-10 pr-4 text-white placeholder:text-slate-500 focus:border-[#FF6B35] focus:outline-none"
                  />

                </div>

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Category
                </label>

                <input
                  type="text"
                  name="categoryName"
                  value={food.categoryName}
                  onChange={hc}
                  placeholder="Pizza, Burger..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#FF6B35] focus:outline-none"
                />

              </div>

            </div>

            {/* Food Code */}

            <div>

              <label className="mb-2 block text-sm font-medium text-slate-300">
                Food Code
              </label>

              <div className="relative">

                <ClipboardDocumentListIcon className="absolute left-3 top-3.5 h-5 w-5 text-slate-500" />

                <input
                  type="text"
                  name="code"
                  value={food.code}
                  onChange={hc}
                  placeholder="Unique food code"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 py-3 pl-10 pr-4 text-white placeholder:text-slate-500 focus:border-[#FF6B35] focus:outline-none"
                />

              </div>

            </div>

            {/* Availability */}

            <div>

              <label className="mb-2 block text-sm font-medium text-slate-300">
                Availability
              </label>

              <select
                name="isAvailable"
                value={food.isAvailable}
                onChange={hc}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
              >
                <option value={true}>Available</option>
                <option value={false}>Not Available</option>
              </select>

            </div>

            {/* Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#FF6B35] py-3 text-lg font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Adding Food..." : "Add Food"}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}
export default AddFood;
// import axios from 'axios';
// import React from 'react'
// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import api from '../utils/api';


// const AddFood = () => {
//   const navigate = useNavigate();
//   const [food, SetFood] = useState({
//     title: "",
//     description: "",
//     imgUrl: null,
//     price: "",
//     foodTags: "",
//     categoryName: "",
//     code: "",
//     isAvailable: true,

//   });

//   //handle change
//   const hc = (e) => {
//     SetFood({
//       ...food,
//       [e.target.name]: e.target.value
//     });
//   };

//   //handle upload
//   const hf = (e) => {
//     SetFood({
//       ...food,
//       imgUrl: e.target.files[0]
//     })
//   }

//   //handle submission
//   const hs = async (e) => {
//     e.preventDefault();
//     try {
//       const formData = new FormData();
//       formData.append("title", food.title);
//       formData.append("description", food.description);
//       formData.append("imgUrl", food.imgUrl); // file
//       formData.append("price", food.price);
//       formData.append("foodTags", food.foodTags);
//       formData.append("categoryName", food.categoryName);
//       formData.append("code", food.code);
//       formData.append("isAvailable", food.isAvailable);

//       const res = await api.post('/food/create', formData);
//       alert('food added sucessfully');
//       // SetFood({
//       //   title: "",
//       //   description: "",
//       //   imgUrl: null,
//       //   price: "",
//       //   resturant: ""
//       // });
//       console.log(res.data.message);
//       navigate('/about')
//     } catch (err) {
//       console.log(err.response.data.message);
//     }

//   }

//   return (
//     <div>
//       <h2 className='text-3x1 font-bold text-center mb-6'>Add Food</h2>
//       <form onSubmit={hs} className='space-y-4'>

//         <input
//           type="text"
//           name="title"
//           placeholder="Food title"
//           value={food.title}
//           onChange={hc}
//           className="w-full border px-4 py-2 rounded"
//           required
//         />


//         <input
//           type="text"
//           name="description"
//           placeholder="Food description"
//           value={food.description}
//           onChange={hc}
//           className="w-full border px-4 py-2 rounded"

//         />

//         <input
//           type="number"
//           name="price"
//           placeholder="Price"
//           value={food.price}
//           onChange={hc}
//           className="w-full border px-4 py-2 rounded"
//           required
//         />

//         <input
//           type="file"
//           name="imgUrl"
//           accept='image/*'
//           onChange={hf}
//           className="w-full border px-4 py-2 rounded"
//         />

//         <input
//           type="text"
//           name="foodTags"
//           placeholder="Food tags (e.g. spicy, veg, combo)"
//           value={food.foodTags}
//           onChange={hc}
//           className="w-full border px-4 py-2 rounded"
//         />

//         <input
//           type="text"
//           name="categoryName"
//           placeholder="Category Name"
//           value={food.categoryName}
//           onChange={hc}
//           className="w-full border px-4 py-2 rounded"
//         />

//         <input
//           type="text"
//           name="code"
//           placeholder="Food code"
//           value={food.code}
//           onChange={hc}
//           className="w-full border px-4 py-2 rounded"
//         />

//         <select
//           name="isAvailable"
//           value={food.isAvailable}
//           onChange={hc}
//           className="w-full border px-4 py-2 rounded"
//         >
//           <option value={true}>Available</option>
//           <option value={false}>Not Available</option>
//         </select>



//         <button
//           type='submit'
//           className='w-full bg-blue-700 text-white py-2 rounded'
//         >
//           Add Food
//         </button>
//       </form>
//     </div>
//   )
// }

// export default AddFood