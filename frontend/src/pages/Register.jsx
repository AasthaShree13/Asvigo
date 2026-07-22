import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  EyeIcon,
  EyeSlashIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  PhotoIcon,
} from "@heroicons/react/24/outline";
import api from "../utils/api";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    userName: "",
    email: "",
    password: "",
    address: "",
    phone: "",
    userType: "",
    restaurantCode: "",
    adminId: "",
    licenseNo: "",
    answer: "",
  });

  const [profile, setProfile] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const hc = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleFile = (e) => {
    if (e.target.files[0])
      setProfile(e.target.files[0]);
  };

  const removeImage = () => {
    setProfile(null);

    const fileInput = document.getElementById("profile-upload");
    if (fileInput) {
      fileInput.value = "";
    }
  };

  const hs = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      if (profile) {
        formData.append("profile", profile);
      }

      await api.post("/auth/register", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setSuccess(
        "Account created successfully! Redirecting to login..."
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-700 bg-slate-800 shadow-2xl">

        <div className="grid lg:grid-cols-2">

          {/* Left Side */}
          <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-[#FF6B35] to-orange-600 p-10">

            <h1
              style={{ fontFamily: "'Alex Brush', cursive" }}
              className="text-7xl text-white"
            >
              Asvigo
            </h1>

            <h2 className="mt-6 text-4xl font-bold text-white">
              Join The Food Journey
            </h2>

            <p className="mt-4 text-orange-100 text-lg">
              Discover delicious food, explore restaurants and enjoy
              seamless ordering with Asvigo.
            </p>

            <div className="mt-10">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200"
                alt="food"
                className="rounded-3xl shadow-xl"
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="p-8 lg:p-10">

            <div className="text-center lg:hidden">
              <h1
                style={{ fontFamily: "'Alex Brush', cursive" }}
                className="text-5xl text-[#FF6B35]"
              >
                Asvigo
              </h1>
            </div>

            <h2 className="mt-4 text-center text-3xl font-bold text-white">
              Create Account
            </h2>

            <p className="mt-2 text-center text-slate-400">
              Start your food journey with us
            </p>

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

            <form
              onSubmit={hs}
              className="mt-8 grid gap-5 md:grid-cols-2"
            >

              {/* Username */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Username
                </label>

                <input
                  type="text"
                  name="userName"
                  value={form.userName}
                  onChange={hc}
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={hc}
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
                />
              </div>

              {/* Password */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={hc}
                    required
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 pr-12 text-white focus:border-[#FF6B35] focus:outline-none"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-3.5 text-slate-400"
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="h-5 w-5" />
                    ) : (
                      <EyeIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Address
                </label>

                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={hc}
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Phone Number
                </label>

                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={hc}
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
                />
              </div>

              {/* Profile Upload */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Profile Picture
                </label>

                <div className="rounded-xl border border-dashed border-slate-600 bg-slate-900 p-4">

                  <input
                    id="profile-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFile}
                    className="
        text-sm
        text-slate-300
        file:mr-4
        file:rounded-lg
        file:border-0
        file:bg-[#FF6B35]
        file:px-4
        file:py-2
        file:text-white
        hover:file:bg-orange-600
      "
                  />

                  {profile && (
                    <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-800 p-3">
                      <p className="text-sm text-green-400 truncate">
                        ✓ {profile.name}
                      </p>
                      <img
                        src={URL.createObjectURL(profile)}
                        alt="preview"
                        className="h-24 w-24 rounded-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="
            rounded-lg
            bg-red-500/20
            px-3
            py-1
            text-sm
            text-red-400
            hover:bg-red-500/30
          "
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* User Type */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  User Type
                </label>

                <select
                  name="userType"
                  value={form.userType}
                  onChange={hc}
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
                >
                  <option value="">Select User Type</option>
                  <option value="client">Client</option>
                  <option value="vendor">Vendor</option>
                  <option value="admin">Admin</option>
                  <option value="driver">Driver</option>
                </select>
              </div>

              {form.userType === "vendor" && (
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Restaurant Code
                  </label>

                  <input
                    type="text"
                    name="restaurantCode"
                    value={form.restaurantCode}
                    onChange={hc}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white"
                  />
                </div>
              )}

              {form.userType === "admin" && (
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Admin ID
                  </label>

                  <input
                    type="text"
                    name="adminId"
                    value={form.adminId}
                    onChange={hc}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white"
                  />
                </div>
              )}

              {form.userType === "driver" && (
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    License Number
                  </label>

                  <input
                    type="text"
                    name="licenseNo"
                    value={form.licenseNo}
                    onChange={hc}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white"
                  />
                </div>
              )}

              {/* Security Question */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Security Question
                </label>

                <p className="mb-2 text-sm text-[#FBBF24]">
                  Who is the most important person in your life?
                </p>

                <input
                  type="text"
                  name="answer"
                  value={form.answer}
                  onChange={hc}
                  required
                  placeholder="Enter your answer"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className="md:col-span-2 rounded-xl bg-[#FF6B35] py-3 font-semibold text-white transition hover:bg-orange-600 disabled:opacity-60"
              >
                {loading
                  ? "Creating Account..."
                  : "Create Account"}
              </button>
            </form>

            <div className="mt-6 text-center text-slate-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-[#FF6B35] hover:text-orange-400"
              >
                Login
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

// import React, { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom';
// import {
//   UserIcon,
//   EnvelopeIcon,
//   LockClosedIcon,
//   PhoneIcon,
//   MapPinIcon,
//   EyeIcon,
//   EyeSlashIcon,
//   CheckCircleIcon,
//   ExclamationCircleIcon,
// } from "@heroicons/react/24/outline";
// import api from '../utils/api';


// const Register = () => {
//   const [form, setForm] = useState({
//     userName: "",
//     email: "",
//     password: "",
//     address: "",
//     phone: "",
//     userType: "",
//     restaurantCode: "",
//     adminId: "",
//     licenseNo: "",
//     profile: "",
//     answer: ""
//   });
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const navigate = useNavigate();

//   //handle change
//   const hc = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   }

//   const hs = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);
//       setError("");
//       setSuccess("");

//       await api.post(
//         "/auth/register",
//         form
//       );

//       setSuccess(
//         "Registration Successful! Redirecting to Login..."
//       );

//       setTimeout(() => {
//         navigate("/login");
//       }, 1500);

//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//         "Registration Failed"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#0F172A] flex items-center justify-center px-4 py-10">
//       <div className="w-full max-w-2xl rounded-3xl border border-slate-700 bg-slate-800 p-8 shadow-2xl">

//         {/* Logo */}
//         <div className="text-center">
//           <h1
//             style={{ fontFamily: "'Alex Brush', cursive" }}
//             className="text-5xl text-[#FF6B35]"
//           >
//             Asvigo
//           </h1>

//           <h2 className="mt-4 text-3xl font-bold text-white">
//             Create Account
//           </h2>

//           <p className="mt-2 text-slate-400">
//             Join Asvigo and start your food journey
//           </p>
//         </div>

//         {/* Error */}
//         {error && (
//           <div className="mt-6 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
//             <ExclamationCircleIcon className="h-5 w-5" />
//             {error}
//           </div>
//         )}

//         {/* Success */}
//         {success && (
//           <div className="mt-6 flex items-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">
//             <CheckCircleIcon className="h-5 w-5" />
//             {success}
//           </div>
//         )}

//         <form
//           onSubmit={hs}
//           className="mt-8 grid gap-5 md:grid-cols-2"
//         >

//           {/* Username */}
//           <input
//             type="text"
//             name="userName"
//             placeholder="Username"
//             value={form.userName}
//             onChange={hc}
//             required
//             className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
//           />

//           {/* Email */}
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={hc}
//             required
//             className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
//           />

//           {/* Password */}
//           <div className="relative md:col-span-2">
//             <input
//               type={showPassword ? "text" : "password"}
//               name="password"
//               placeholder="Password"
//               value={form.password}
//               onChange={hc}
//               required
//               className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 pr-12 text-white focus:border-[#FF6B35] focus:outline-none"
//             />

//             <button
//               type="button"
//               onClick={() =>
//                 setShowPassword(!showPassword)
//               }
//               className="absolute right-4 top-3.5 text-slate-400"
//             >
//               {showPassword ? (
//                 <EyeSlashIcon className="h-5 w-5" />
//               ) : (
//                 <EyeIcon className="h-5 w-5" />
//               )}
//             </button>
//           </div>

//           {/* Address */}
//           <input
//             type="text"
//             name="address"
//             placeholder="Address"
//             value={form.address}
//             onChange={hc}
//             required
//             className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
//           />

//           {/* Phone */}
//           <input
//             type="text"
//             name="phone"
//             placeholder="Phone Number"
//             value={form.phone}
//             onChange={hc}
//             required
//             className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
//           />

//           {/* Security Answer */}
//           <input
//             type="text"
//             name="answer"
//             placeholder="Security Answer"
//             value={form.answer}
//             onChange={hc}
//             required
//             className="md:col-span-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
//           />

//           {/* User Type */}
//           <select
//             name="userType"
//             value={form.userType}
//             onChange={hc}
//             className="md:col-span-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
//           >
//             <option value="">Select User Type</option>
//             <option value="client">Client</option>
//             <option value="vendor">Vendor</option>
//             <option value="admin">Admin</option>
//             <option value="driver">Driver</option>
//           </select>

//           {/* Vendor */}
//           {form.userType === "vendor" && (
//             <input
//               type="text"
//               name="restaurantCode"
//               placeholder="Restaurant Code"
//               value={form.restaurantCode}
//               onChange={hc}
//               className="md:col-span-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
//             />
//           )}

//           {/* Admin */}
//           {form.userType === "admin" && (
//             <input
//               type="text"
//               name="adminId"
//               placeholder="Admin ID"
//               value={form.adminId}
//               onChange={hc}
//               className="md:col-span-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
//             />
//           )}

//           {/* Driver */}
//           {form.userType === "driver" && (
//             <input
//               type="text"
//               name="licenseNo"
//               placeholder="License Number"
//               value={form.licenseNo}
//               onChange={hc}
//               className="md:col-span-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
//             />
//           )}

//           {/* Submit */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="
//             md:col-span-2
//             rounded-xl
//             bg-[#FF6B35]
//             py-3
//             font-semibold
//             text-white
//             transition
//             hover:bg-orange-600
//           "
//           >
//             {loading
//               ? "Creating Account..."
//               : "Register"}
//           </button>
//         </form>

//         {/* Login Link */}
//         <div className="mt-6 text-center text-slate-400">
//           Already have an account?{" "}
//           <Link
//             to="/login"
//             className="font-medium text-[#FF6B35] hover:text-orange-400"
//           >
//             Login
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Register