import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'

const AddRestro = () => {
    const navigate = useNavigate();

    const [resturant, SetResturant] = useState({
        title: "",
        imageUrl: null,
        time: "",
        pickup: true,
        delivery: true,
        isOpen: true,
        logoUrl: null,
        rating: 1,
        ratingCount: "",
        code: "",
        coords: {
            latitude: "",
            longitude: "",
            latitudeDelta: "",
            longitudeDelta: "",
            address: "",
        },
    });

    const hc = (e) => {
        SetResturant({
            ...resturant,
            [e.target.name]: e.target.value
        });
    };

    const handleCoords = (e) => {
        SetResturant({
            ...resturant,
            coords: {
                ...resturant.coords,
                [e.target.name]: e.target.value,
            },
        });
    };

    const hf = (e) => {
        SetResturant({
            ...resturant,
            [e.target.name]: e.target.files[0],
        })
    }

    const hs = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();

            Object.keys(resturant).forEach(key => {
                if (key !== "coords") {
                    formData.append(key, resturant[key]);
                }
            });

            formData.append("coords", JSON.stringify(resturant.coords));

            await api.post('/restro/createRestro', formData);

            alert('Restaurant added successfully');
            navigate('/restroList');

        } catch (err) {
            console.log(err.response?.data?.message);
        }
    };

    const removeImage = (field) => {
        SetResturant({
            ...resturant,
            [field]: null
        });
    };

    return (
        <div className="min-h-screen bg-[#0b1c2c] flex items-center justify-center px-4">
            <div className="w-full max-w-3xl bg-[#1f2f46] rounded-2xl p-8 shadow-lg">

                {/* Heading */}
                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-white">Add New Restaurant</h2>
                    <p className="text-gray-400 text-sm">Create a new restaurant</p>
                </div>

                <form onSubmit={hs} className="space-y-4">

                    {/* Title */}
                    <div>
                        <label className="block text-gray-300 mb-1">Restaurant Title</label>
                        <input
                            type="text"
                            name="title"
                            placeholder="Enter title"
                            value={resturant.title}
                            onChange={hc}
                            className="input-dark"
                            required
                        />
                    </div>

                    {/* Image Upload */}
                    <div>
                        <label className="block text-gray-300 mb-1">Restaurant Image</label>

                        {!resturant.imageUrl ? (
                            <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
                                <input type="file" name="imageUrl" onChange={hf} className="hidden" id="imageUpload" />
                                <label htmlFor="imageUpload" className="text-gray-400 cursor-pointer">
                                    📤 Click to upload image
                                </label>
                            </div>
                        ) : (
                            <div className="relative">
                                <img
                                    src={URL.createObjectURL(resturant.imageUrl)}
                                    alt="preview"
                                    className="w-full h-40 object-cover rounded-lg"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeImage("imageUrl")}
                                    className="absolute top-2 right-2 bg-black/60 text-white px-2 py-1 rounded"
                                >
                                    ✕
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Time */}
                    <div>
                        <label className="block text-gray-300 mb-1">Opening Time</label>
                        <input
                            type="text"
                            name="time"
                            placeholder="10am - 10pm"
                            value={resturant.time}
                            onChange={hc}
                            className="input-dark"
                        />
                    </div>

                    {/* Selects */}
                    <div className="grid grid-cols-3 gap-3">
                        <div>
                            <label className="block text-gray-300 mb-1">Pickup</label>
                            <select name="pickup" onChange={hc} className="input-dark">
                                <option value={true}>Available</option>
                                <option value={false}>Not Available</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-gray-300 mb-1">Delivery</label>
                            <select name="delivery" onChange={hc} className="input-dark">
                                <option value={true}>Available</option>
                                <option value={false}>Not Available</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-gray-300 mb-1">Status</label>
                            <select name="isOpen" onChange={hc} className="input-dark">
                                <option value={true}>Open</option>
                                <option value={false}>Closed</option>
                            </select>
                        </div>
                    </div>

                    {/* Logo Upload */}
                    <div>
                        <label className="block text-gray-300 mb-1">Restaurant Logo</label>

                        {!resturant.logoUrl ? (
                            <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center">
                                <input type="file" name="logoUrl" onChange={hf} className="hidden" id="logoUpload" />
                                <label htmlFor="logoUpload" className="text-gray-400 cursor-pointer">
                                    Upload Logo
                                </label>
                            </div>
                        ) : (
                            <div className="relative w-32">
                                <img
                                    src={URL.createObjectURL(resturant.logoUrl)}
                                    alt="logo"
                                    className="w-32 h-32 object-cover rounded-lg"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeImage("logoUrl")}
                                    className="absolute top-1 right-1 bg-black/60 text-white px-2 rounded"
                                >
                                    ✕
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Rating */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-gray-300 mb-1">Rating</label>
                            <input
                                type="number"
                                name="rating"
                                value={resturant.rating}
                                onChange={hc}
                                className="input-dark"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-300 mb-1">Rating Count</label>
                            <input
                                type="number"
                                name="ratingCount"
                                value={resturant.ratingCount}
                                onChange={hc}
                                className="input-dark"
                            />
                        </div>
                    </div>

                    {/* Code */}
                    <div>
                        <label className="block text-gray-300 mb-1">Restaurant Code</label>
                        <input
                            type="text"
                            name="code"
                            value={resturant.code}
                            onChange={hc}
                            className="input-dark"
                        />
                    </div>

                    {/* Address */}
                    <div>
                        <label className="block text-gray-300 mb-1">Address</label>
                        <input
                            type="text"
                            name="address"
                            value={resturant.coords.address}
                            onChange={handleCoords}
                            className="input-dark"
                            required
                        />
                    </div>

                    {/* Coordinates */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-gray-300 mb-1">Latitude</label>
                            <input type="number" name="latitude" onChange={handleCoords} className="input-dark" />
                        </div>

                        <div>
                            <label className="block text-gray-300 mb-1">Longitude</label>
                            <input type="number" name="longitude" onChange={handleCoords} className="input-dark" />
                        </div>

                        <div>
                            <label className="block text-gray-300 mb-1">Latitude Delta</label>
                            <input type="number" name="latitudeDelta" onChange={handleCoords} className="input-dark" />
                        </div>

                        <div>
                            <label className="block text-gray-300 mb-1">Longitude Delta</label>
                            <input type="number" name="longitudeDelta" onChange={handleCoords} className="input-dark" />
                        </div>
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
                            Add Restaurant
                        </button>
                    </div>

                </form>
            </div>

            {/* Reusable class */}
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

export default AddRestro;
// import React from 'react'
// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import api from '../utils/api';


// const AddRestro = () => {
//     const navigate = useNavigate();
//     const [resturant, SetResturant] = useState({

//         title: "",
//         imageUrl: null,

//         time: "",
//         pickup: true,
//         delivery: true,
//         isOpen: true,
//         logoUrl: null,
//         rating: 1,
//         ratingCount: "",
//         code: "",
//         coords: {
//             latitude: "",
//             longitude: "",
//             latitudeDelta: "",
//             longitudeDelta: "",
//             address: "",
//         },
//     });

//     //handle change
//     const hc = (e) => {
//         SetResturant({
//             ...resturant,
//             [e.target.name]: e.target.value
//         });
//     };
//     //handle coords change
//     const handleCoords = (e) => {
//         SetResturant({
//             ...resturant,
//             coords: {
//                 ...resturant.coords,
//                 [e.target.name]: e.target.value,
//             },
//         });
//     };
//     //handle upload
//     const hf = (e) => {
//         SetResturant({
//             ...resturant,
//             [e.target.name]: e.target.files[0],

//         })
//     }

//     //handle submission
//     const hs = async (e) => {
//         e.preventDefault();
//         try {

//             const formData = new FormData();

//             formData.append("title", resturant.title);
//             formData.append("imageUrl", resturant.imageUrl);
//             //formData.append("foods", resturant.foods);
//             formData.append("time", resturant.time);
//             formData.append("pickup", resturant.pickup);
//             formData.append("delivery", resturant.delivery);
//             formData.append("isOpen", resturant.isOpen);
//             formData.append("logoUrl", resturant.logoUrl);
//             formData.append("rating", resturant.rating);
//             formData.append("ratingCount", resturant.ratingCount);
//             formData.append("code", resturant.code);

//             // Nested coords object
//             const coords = {
//                 latitude: resturant.coords.latitude,
//                 longitude: resturant.coords.longitude,
//                 latitudeDelta: resturant.coords.latitudeDelta,
//                 longitudeDelta: resturant.coords.longitudeDelta,
//                 address: resturant.coords.address,
//                 title: resturant.coords.title,
//             };

//             formData.append("coords", JSON.stringify(coords));

//             const res = await api.post(
//                 '/restro/createRestro',
//                 formData
//             );
//             alert('resturant added sucessfully');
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
//             <h2 className='text-3x1 font-bold text-center mb-6'>Add Resturant</h2>
//             <form onSubmit={hs} className='space-y-4'>
//                 {/* Title */}
//                 <input
//                     type="text"
//                     name="title"
//                     placeholder="Restaurant Title"
//                     value={resturant.title}
//                     onChange={hc}
//                     className="w-full border px-4 py-2 rounded"
//                     required
//                 />

//                 {/* Restaurant Image */}
//                 <input
//                     type="file"
//                     name="imageUrl"
//                     accept='image/*'
//                     onChange={hf}
//                     className="w-full border px-4 py-2 rounded"
//                 />

//                 {/* Foods
//                 <input
//                     type="text"
//                     name="foods"
//                     placeholder="Food IDs (comma separated)"
//                     value={resturant.foods}
//                     onChange={hc}
//                     className="w-full border px-4 py-2 rounded"
//                 /> */}

//                 {/* Opening Time */}
//                 <input
//                     type="text"
//                     name="time"
//                     placeholder="Opening Time (e.g. 10am to 10pm)"
//                     value={resturant.time}
//                     onChange={hc}
//                     className="w-full border px-4 py-2 rounded"
//                 />

//                 {/* Pickup */}
//                 <select
//                     name="pickup"
//                     value={resturant.pickup}
//                     onChange={hc}
//                     className="w-full border px-4 py-2 rounded"
//                 >
//                     <option value={true}>Available</option>
//                     <option value={false}>Not Available</option>
//                 </select>

//                 {/* Delivery */}
//                 <select
//                     name="delivery"
//                     value={resturant.delivery}
//                     onChange={hc}
//                     className="w-full border px-4 py-2 rounded"
//                 >
//                     <option value={true}>Available</option>
//                     <option value={false}>Not Available</option>
//                 </select>

//                 {/* Open Status */}
//                 <select
//                     name="isOpen"
//                     value={resturant.isOpen}
//                     onChange={hc}
//                     className="w-full border px-4 py-2 rounded"
//                 >
//                     <option value={true}>Open</option>
//                     <option value={false}>Closed</option>
//                 </select>

//                 {/* Logo */}
//                 <input
//                     type="file"
//                     name="logoUrl"
//                     accept='image/*'
//                     onChange={hf}
//                     className="w-full border px-4 py-2 rounded"
//                 />

//                 {/* Rating */}
//                 <input
//                     type="number"
//                     name="rating"
//                     placeholder='Rating (from 1 to 5)'
//                     min="1"
//                     max="5"
//                     value={resturant.rating}
//                     onChange={hc}
//                     className="w-full border px-4 py-2 rounded"
//                 />

//                 {/* Rating Count */}
//                 <input
//                     type="number"
//                     name="ratingCount"
//                     placeholder="Rating Count"
//                     value={resturant.ratingCount}
//                     onChange={hc}
//                     className="w-full border px-4 py-2 rounded"
//                 />

//                 {/* Restaurant Code */}
//                 <input
//                     type="text"
//                     name="code"
//                     placeholder="Restaurant Code"
//                     value={resturant.code}
//                     onChange={hc}
//                     className="w-full border px-4 py-2 rounded"
//                 />

//                 {/* Address */}
//                 <input
//                     type="text"
//                     name="address"
//                     placeholder="Address"
//                     value={resturant.coords.address}
//                     onChange={handleCoords}
//                     className="w-full border px-4 py-2 rounded"
//                     required
//                 />

//                 {/* Latitude */}
//                 <input
//                     type="number"
//                     step="any"
//                     name="latitude"
//                     placeholder="Latitude"
//                     value={resturant.coords.latitude}
//                     onChange={handleCoords}
//                     className="w-full border px-4 py-2 rounded"
//                 />

//                 {/* Longitude */}
//                 <input
//                     type="number"
//                     step="any"
//                     name="longitude"
//                     placeholder="Longitude"
//                     value={resturant.coords.longitude}
//                     onChange={handleCoords}
//                     className="w-full border px-4 py-2 rounded"
//                 />

//                 {/* Latitude Delta */}
//                 <input
//                     type="number"
//                     step="any"
//                     name="latitudeDelta"
//                     placeholder="Latitude Delta"
//                     value={resturant.coords.latitudeDelta}
//                     onChange={handleCoords}
//                     className="w-full border px-4 py-2 rounded"
//                 />

//                 {/* Longitude Delta */}
//                 <input
//                     type="number"
//                     step="any"
//                     name="longitudeDelta"
//                     placeholder="Longitude Delta"
//                     value={resturant.coords.longitudeDelta}
//                     onChange={handleCoords}
//                     className="w-full border px-4 py-2 rounded"
//                 />


//                 <button
//                     type='submit'
//                     className='w-full bg-blue-700 text-white py-2 rounded'
//                 >
//                     Add Resturant
//                 </button>
//             </form>
//         </div>
//     )
// }

// export default AddRestro