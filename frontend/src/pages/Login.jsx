import React, { useState } from "react";

import { useNavigate, Link } from "react-router-dom";
import {
  EnvelopeIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/outline";
import api from "../utils/api";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  // Handle Change
  const hc = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const hs = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const res = await api.post(
        "/auth/login",
        form
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userType", res.data.user.userType);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setSuccess("Login Successful! Redirecting...");

      setTimeout(() => {
        switch (res.data.user.userType) {
          case "admin":
            navigate("/admin");
            break;

          case "vendor":
            navigate("/vendor");
            break;

          case "driver":
            navigate("/driver");
            break;

          default:
            navigate("/home");
        }
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#020617] via-[#0F172A] to-[#1E293B]">

      {/* Background Blur */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#FF6B35]/20 blur-[120px]" />
      <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-orange-500/10 blur-[120px]" />

      {/* Continue as Guest */}
      {/* <div className="absolute left-5 top-5 z-20">
        <Link
          to="/"
          className="
          flex
          items-center
          gap-2
          rounded-xl
          border
          border-slate-700
          bg-slate-900/70
          px-4
          py-2
          text-sm
          font-medium
          text-slate-200
          backdrop-blur-md
          transition-all
          hover:border-[#FF6B35]
          hover:text-[#FF6B35]
        "
        >
          ← Continue as Guest
        </Link>
      </div> */}

      <div className="flex min-h-screen items-center justify-center px-4 py-4">

        <div
          className="
          w-full
          max-w-6xl
          overflow-hidden
          rounded-3xl
          border
          border-slate-700
          bg-slate-800/90
          shadow-[0_20px_80px_rgba(0,0,0,0.45)]
          backdrop-blur-xl
          lg:grid
          lg:grid-cols-2
        "
        >

          {/* LEFT SIDE */}
          <div
            className="
            relative
            hidden
            lg:flex
            flex-col
            justify-center
            items-center
            overflow-hidden
            bg-gradient-to-br
            from-[#FF6B35]
            via-orange-500
            to-orange-600
            p-12
          "
          >

            {/* Decorative Circles */}
            <div className="absolute -top-16 -left-16 h-52 w-52 rounded-full bg-white/10" />
            <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-white/10" />

            <h1
              style={{ fontFamily: "'Alex Brush', cursive" }}
              className="z-10 text-7xl text-white drop-shadow-lg"
            >
              Asvigo
            </h1>

            <h2 className="z-10 mt-6 text-center text-4xl font-bold text-white">
              Fresh Food,
              <br />
              Fast Delivery
            </h2>

            <p className="z-10 mt-5 max-w-md text-center text-lg leading-8 text-orange-100">
              Discover your favourite restaurants, explore delicious meals,
              and enjoy seamless ordering with secure online payments —
              all in one place.
            </p>

            {/* <img
              src="/images/login-food.png"
              alt="Food Delivery"
              className="
              z-10
              mt-10
              w-[430px]
              object-contain
              drop-shadow-2xl
              transition-transform
              duration-500
              hover:scale-105
            "
            /> */}

            <div className="z-10 mt-10 flex gap-6">

              <div className="rounded-2xl bg-white/15 px-5 py-3 backdrop-blur-md">
                <h3 className="text-2xl font-bold text-white">
                  100+
                </h3>
                <p className="text-sm text-orange-100">
                  Restaurants
                </p>
              </div>

              <div className="rounded-2xl bg-white/15 px-5 py-3 backdrop-blur-md">
                <h3 className="text-2xl font-bold text-white">
                  500+
                </h3>
                <p className="text-sm text-orange-100">
                  Foods
                </p>
              </div>

              <div className="rounded-2xl bg-white/15 px-5 py-3 backdrop-blur-md">
                <h3 className="text-2xl font-bold text-white">
                  24×7
                </h3>
                <p className="text-sm text-orange-100">
                  Service
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="bg-slate-800 p-8 sm:p-10 lg:p-12">

            {/* Logo (Mobile Only) */}
            <div className="text-center lg:hidden">
              <h1
                style={{ fontFamily: "'Alex Brush', cursive" }}
                className="text-5xl text-[#FF6B35]"
              >
                Asvigo
              </h1>
            </div>

            <div className="mt-4 text-center lg:mt-0">

              <h2 className="text-4xl font-bold text-white">
                Welcome Back
              </h2>

              <p className="mt-3 text-slate-400">
                Login to continue your delicious journey.
              </p>

            </div>

            {/* Error Message */}
            {error && (
              <div
                className="
                mt-6
                flex
                items-center
                gap-2
                rounded-xl
                border
                border-red-500/30
                bg-red-500/10
                px-4
                py-3
                text-sm
                text-red-400
              "
              >
                <ExclamationCircleIcon className="h-5 w-5" />
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div
                className="
                mt-6
                flex
                items-center
                gap-2
                rounded-xl
                border
                border-green-500/30
                bg-green-500/10
                px-4
                py-3
                text-sm
                text-green-400
              "
              >
                <CheckCircleIcon className="h-5 w-5" />
                {success}
              </div>
            )}

            <form onSubmit={hs} className="mt-8 space-y-5">
              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Email Address
                </label>

                <div className="relative">
                  <EnvelopeIcon
                    className="
        absolute
        left-3
        top-1/2
        h-5
        w-5
        -translate-y-1/2
        text-slate-500
      "
                  />

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={hc}
                    placeholder="Enter your email"
                    required
                    className="
        w-full
        rounded-xl
        border
        border-slate-700
        bg-slate-900
        py-3
        pl-11
        pr-4
        text-white
        placeholder:text-slate-500
        transition-all
        focus:border-[#FF6B35]
        focus:ring-2
        focus:ring-[#FF6B35]/30
        focus:outline-none
      "
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Password
                </label>

                <div className="relative">
                  <LockClosedIcon
                    className="
        absolute
        left-3
        top-1/2
        h-5
        w-5
        -translate-y-1/2
        text-slate-500
      "
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={hc}
                    placeholder="Enter your password"
                    required
                    className="
        w-full
        rounded-xl
        border
        border-slate-700
        bg-slate-900
        py-3
        pl-11
        pr-12
        text-white
        placeholder:text-slate-500
        transition-all
        focus:border-[#FF6B35]
        focus:ring-2
        focus:ring-[#FF6B35]/30
        focus:outline-none
      "
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="
        absolute
        right-3
        top-1/2
        -translate-y-1/2
        text-slate-400
        transition
        hover:text-[#FF6B35]
      "
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="h-5 w-5" />
                    ) : (
                      <EyeIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember + Forgot */}
              <div className="flex items-center justify-between">

                {/* <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-400">
                  <input
                    type="checkbox"
                    className="accent-[#FF6B35]"
                  />
                  Remember me
                </label> */}

                <Link
                  to="/forgot-password"
                  className="
      text-sm
      font-medium
      text-[#FF6B35]
      transition
      hover:text-orange-400
    "
                >
                  Forgot Password?
                </Link>

              </div>

              {/* Login */}
              <button
                type="submit"
                disabled={loading}
                className="
    w-full
    rounded-xl
    bg-gradient-to-r
    from-[#FF6B35]
    to-orange-500
    py-3.5
    text-lg
    font-semibold
    text-white
    shadow-lg
    shadow-orange-500/20
    transition-all
    duration-300
    hover:scale-[1.02]
    hover:shadow-orange-500/40
    disabled:cursor-not-allowed
    disabled:opacity-70
  "
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            {/* Divider */}
            <div className="my-8 flex items-center">
              <div className="h-px flex-1 bg-slate-700" />

              <span className="px-4 text-sm text-slate-500">
                OR
              </span>

              <div className="h-px flex-1 bg-slate-700" />
            </div>

            {/* Guest Button */}
            <Link
              to="/"
              className="
    flex
    w-full
    items-center
    justify-center
    rounded-xl
    border
    border-slate-700
    py-3
    font-medium
    text-slate-300
    transition
    hover:border-[#FF6B35]
    hover:text-[#FF6B35]
  "
            >
              Continue as Guest
            </Link>

            {/* Register */}
            <div className="mt-8 text-center text-slate-400">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="
      font-semibold
      text-[#FF6B35]
      transition
      hover:text-orange-400
    "
              >
                Create Account
              </Link>
            </div>

            {/* Footer */}
            <p className="mt-10 text-center text-xs text-slate-500">
              © {new Date().getFullYear()} Asvigo.
              <br />
              Fresh Food • Fast Delivery • Secure Payments
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;


// import React, { useState } from 'react'
// import axios from 'axios'
// import { useNavigate } from 'react-router-dom';


// const Login = () => {
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });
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
//       const res = await axios.post('http://localhost:8888/api/v1/auth/login', form);
//       localStorage.setItem('token', res.data.token);
//       localStorage.setItem("userType", res.data.user.userType);
//       alert('login sucessfully');

//       navigate('/home')
//     } catch (err) {
//       console.log(err.response.data.message);
//     }

//   }

//   return (

//     <div>
//       <h2 className='text-3x1 font-bold text-center mb-6'>Login</h2>
//       <form onSubmit={hs} className='space-y-4'>

//         <input
//           type="text"
//           name="email"
//           placeholder='email'
//           value={form.email}
//           onChange={hc}
//           className='w-full border px-4 py-2 rounded'
//           required
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder='password'
//           value={form.password}
//           onChange={hc}
//           className='w-full border px-4 py-2 rounded'
//           required
//         />


//         <button
//           type='submit'
//           className='w-full bg-blue-700 text-white py-2 rounded'
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   )
// }

// export default Login