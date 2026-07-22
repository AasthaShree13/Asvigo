import axios from 'axios';
import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../utils/api';


const EditFood = () => {
  const navigate = useNavigate();
  const { id } = useParams();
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

  const getFood = async () => {
    const res = await api.get(`/food/get/${id}`);
    SetFood({
      ...res.data.food,
      categoryName: res.data.food.category?.title || "",
    });
  };

  useEffect(() => {
    getFood();
  }, [id]);



  //handle change
  const hc = (e) => {
    SetFood({
      ...food,
      [e.target.name]: e.target.value
    });
  };

  //handle upload
  const hf = (e) => {
    SetFood({
      ...food,
      imgUrl: e.target.files[0]
    })
  }

  //handle submission
  const hs = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", food.title);
      formData.append("description", food.description);
      if (food.imgUrl instanceof File) {
        formData.append("imgUrl", food.imgUrl);
      } // file
      formData.append("price", food.price);
      formData.append("foodTags", food.foodTags);
      formData.append("categoryName", food.categoryName);
      formData.append("code", food.code);
      formData.append("isAvailable", food.isAvailable);

      const res = await api.put(`/food/update/${id}`, formData);
      alert('food updated sucessfully');
      // SetFood({
      //   title: "",
      //   description: "",
      //   imgUrl: null,
      //   price: "",
      //   resturant: ""
      // });
      console.log(res.data.message);
      navigate('/viewFood')
    } catch (err) {
      console.log(err.response.data.message);
    }

  }

  return (
    <div className="min-h-screen bg-[#0b1c2c] flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-[#1f2f46] rounded-2xl p-8 shadow-lg">

        {/* Heading */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white">Edit Food</h2>
          <p className="text-gray-400 text-sm">Update food details</p>
        </div>

        <form onSubmit={hs} className="space-y-4">

          {/* Title */}
          <div>
            <label className="block text-gray-300 mb-1">Food Title</label>
            <input
              type="text"
              name="title"
              value={food.title || ""}
              onChange={hc}
              className="input-dark"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-300 mb-1">Description</label>
            <input
              type="text"
              name="description"
              value={food.description || ""}
              onChange={hc}
              className="input-dark"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-gray-300 mb-1">Price</label>
            <input
              type="number"
              name="price"
              value={food.price || ""}
              onChange={hc}
              className="input-dark"
              required
            />
          </div>

          {/* Image Upload with Preview */}
          <div>
            <label className="block text-gray-300 mb-1">Food Image</label>

            {!food.imgUrl || typeof food.imgUrl === "string" ? (
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
                <input
                  type="file"
                  name="imgUrl"
                  onChange={hf}
                  className="hidden"
                  id="foodImageUpload"
                />
                <label htmlFor="foodImageUpload" className="text-gray-400 cursor-pointer">
                  📤 Click to upload image
                </label>

                {/* Existing Image */}
                {typeof food.imgUrl === "string" && (
                  <img
                    src={`http://localhost:5000/${food.imgUrl}`}
                    alt="food"
                    className="mt-3 w-full h-40 object-cover rounded"
                  />
                )}
              </div>
            ) : (
              <div className="relative">
                <img
                  src={URL.createObjectURL(food.imgUrl)}
                  alt="preview"
                  className="w-full h-40 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeImage()}
                  className="absolute top-2 right-2 bg-black/60 text-white px-2 py-1 rounded"
                >
                  ✕
                </button>
              </div>
            )}
          </div>

          {/* Tags */}
          <div>
            <label className="block text-gray-300 mb-1">Food Tags</label>
            <input
              type="text"
              name="foodTags"
              value={food.foodTags || ""}
              onChange={hc}
              className="input-dark"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-gray-300 mb-1">Category</label>
            <input
              type="text"
              name="categoryName"
              value={food.categoryName || ""}
              onChange={hc}
              className="input-dark"
            />
          </div>

          {/* Code */}
          <div>
            <label className="block text-gray-300 mb-1">Food Code</label>
            <input
              type="text"
              name="code"
              value={food.code || ""}
              onChange={hc}
              className="input-dark"
            />
          </div>

          {/* Availability */}
          <div>
            <label className="block text-gray-300 mb-1">Availability</label>
            <select
              name="isAvailable"
              value={food.isAvailable}
              onChange={hc}
              className="input-dark"
            >
              <option value={true}>Available</option>
              <option value={false}>Not Available</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-full border border-gray-500 text-gray-300 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-semibold"
            >
              Update Food
            </button>
          </div>

        </form>
      </div>

      {/* Reusable styles */}
      <style>
        {`
        .input-dark {
          width: 100%;
          background: #0b1c2c;
          color: white;
          border: 1px solid #4b5563;
          padding: 8px 12px;
          border-radius: 8px;
          outline: none;
        }
        .input-dark:focus {
          border-color: #f97316;
        }
      `}
      </style>
    </div>
  );
}

export default EditFood