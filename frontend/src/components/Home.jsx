import { Link } from "react-router-dom";
import { useEffect, useState } from "react";


import {
  BoltIcon,
  ShieldCheckIcon,
  TruckIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/outline";
import api from "../utils/api";






const Home = () => {
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [foods, setFoods] = useState([]);
const [loadingFoods, setLoadingFoods] = useState(true);

  const fetchCategories = async () => {
    try {
      const res = await api.get(
        "/category/getAll"
      );

      setCategories(res.data.categories || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingCategories(false);
    }
  };

  const fetchFoods = async () => {
    try {
      const res = await api.get("/food/getAll"); // replace if needed

      setFoods(res.data.foods || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingFoods(false);
    }
  };
  

useEffect(() => {
  fetchFoods();
}, []);

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Craving Something{" "}
              <span className="text-[#FF6B35]">Delicious?</span>
            </h1>

            <p className="mt-6 text-lg text-slate-300">
              Discover amazing food from your favorite restaurants and get it
              delivered straight to your doorstep. Not sure what to eat? Let our
              AI Food Assistant help you find the perfect meal.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/chatBot"
                className="
                  rounded-2xl
                  bg-[#FF6B35]
                  px-8 py-4
                  font-semibold
                  text-white
                  shadow-lg
                  transition
                  hover:scale-105
                  hover:bg-orange-600
                "
              >
                🤖 Ask AI Chatbot
              </Link>

              <Link
                to="/categories"
                className="
                  rounded-2xl
                  border
                  border-slate-700
                  bg-slate-800
                  px-8 py-4
                  font-semibold
                  text-white
                  transition
                  hover:border-[#FF6B35]
                "
              >
                Explore Categories
              </Link>
            </div>

            {/* Popular Tags
            <div className="mt-8 flex flex-wrap gap-3">
              {["Pizza", "Burger", "Biryani", "Dessert"].map((item) => (
                <span
                  key={item}
                  className="
                    rounded-full
                    bg-slate-800
                    px-4 py-2
                    text-sm
                    text-slate-300
                    border border-slate-700
                  "
                >
                  {item}
                </span>
              ))}
            </div>*/}
          </div> 

          {/* Right */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="Food"
              className="
                h-[450px]
                w-full
                max-w-lg
                rounded-3xl
                object-cover
                shadow-2xl
              "
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
<section className="max-w-7xl mx-auto px-6 py-14">
  <div className="flex items-center justify-between">
    <h2 className="text-3xl font-bold text-white">
      Popular Categories
    </h2>

    <Link
      to="/categories"
      className="font-medium text-[#FF6B35] hover:text-orange-400"
    >
      View All
    </Link>
  </div>

  {loadingCategories ? (
    <div className="mt-12 flex justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-[#FF6B35]" />
    </div>
  ) : categories.length === 0 ? (
    <div className="mt-10 text-center text-slate-400">
      No Categories Found
    </div>
  ) : (
    <div className="mt-12 flex flex-wrap justify-center gap-10">
      {categories.slice(0, 8).map((category) => (
        <Link
          key={category._id}
          to={`/category/${category._id}`}
          className="group text-center"
        >
          {/* Image Circle */}
          <div
            className="
              h-32
              w-32
              overflow-hidden
              rounded-full
              border-4
              border-slate-700
              bg-slate-800
              shadow-lg
              transition-all
              duration-300

              group-hover:scale-105
              group-hover:border-[#FF6B35]
            "
          >
            <img
              src={`http://localhost:8888/${category.image}`}
              alt={category.title}
              className="
                h-full
                w-full
                object-cover
                transition-transform
                duration-300

                group-hover:scale-110
              "
            />
          </div>

          <h3
            className="
              mt-4
              text-sm
              font-semibold
              text-slate-200
            "
          >
            {category.title}
          </h3>
        </Link>
      ))}
    </div>
  )}
</section>

      {/* Popular Foods */}
<section className="max-w-7xl mx-auto px-6 py-14">
  <div className="flex items-center justify-between">
    <h2 className="text-3xl font-bold text-white">
      Popular Foods
    </h2>

    <Link
      to="/viewFood"
      className="font-medium text-[#FF6B35]"
    >
      View All
    </Link>
  </div>

  {loadingFoods ? (
    <div className="flex justify-center py-12">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-[#FF6B35]" />
    </div>
  ) : foods.length === 0 ? (
    <p className="mt-8 text-center text-slate-400">
      No Foods Found
    </p>
  ) : (
    <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

      {foods.slice(0, 8).map((food) => (
        <div
          key={food._id}
          className="
            group
            overflow-hidden
            rounded-3xl
            border border-slate-700
            bg-slate-800
            transition-all

            hover:-translate-y-2
            hover:border-[#FF6B35]

             flex flex-col
          "
        >
          {/* Food Image */}
          <img
            src={`http://localhost:8888/${food.imgUrl}`}
            alt={food.title}
            className="
              h-52
              w-full
              object-cover
              transition

              group-hover:scale-105
            "
          />

          {/* Content */}
          <div className="p-5 flex flex-col flex-1">

            <h3 className="text-lg font-semibold text-white">
              {food.title}
            </h3>

            {/* <p className="mt-2 text-sm text-slate-400 line-clamp-2">
              {food.description}
            </p> */}

            {/* Category */}
            {food.category && (
              <div className="mt-3">
                <span className="rounded-full bg-[#FF6B35]/20 px-3 py-1 text-xs text-[#FF6B35]">
                  {food.category.title}
                </span>
              </div>
            )}

            {/* Price + Rating */}
            <div className="mt-4 flex items-center justify-between">
              <p className="font-bold text-[#FBBF24]">
                ₹{food.price}
              </p>

              <p className="text-sm text-slate-300">
                ⭐ {food.rating || 5}
              </p>
            </div>

            {/* Food Tags */}
            {food.foodTags && (
              <p className="mt-3 text-xs text-slate-400">
                #{food.foodTags}
              </p>
            )}

            {/* Restaurant Address */}
            {food.resturant && (
              <p className="mt-2 text-xs text-slate-500 line-clamp-2">
                📍 {food.resturant?.title || "Restaurant"} , {food.resturant?.coords.address || ""}
              </p>
            )}

            {/* View Details */}
            <Link
              to={`/food/${food._id}`}
              className="
                mt-4
    block
    w-full
    rounded-xl
    bg-[#FF6B35]
    py-2
    text-center
    font-medium
    text-white
    transition
    hover:bg-orange-600
              "
            >
              View Details
            </Link>
          </div>
        </div>
      ))}

    </div>
  )}
</section>

      {/* Why Choose Asvigo */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-center text-3xl font-bold text-white">
          Why Choose Asvigo?
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div
            className="
              rounded-2xl
              border
              border-slate-700
              bg-slate-800
              p-6
              text-center
            "
          >
            <TruckIcon className="mx-auto h-12 w-12 text-[#FF6B35]" />
            <h3 className="mt-4 font-semibold">
              Fast Delivery
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Get your favorite meals delivered quickly.
            </p>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-slate-700
              bg-slate-800
              p-6
              text-center
            "
          >
            <ShoppingBagIcon className="mx-auto h-12 w-12 text-[#FF6B35]" />
            <h3 className="mt-4 font-semibold">
              Fresh Food
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Quality ingredients from trusted restaurants.
            </p>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-slate-700
              bg-slate-800
              p-6
              text-center
            "
          >
            <ShieldCheckIcon className="mx-auto h-12 w-12 text-[#FF6B35]" />
            <h3 className="mt-4 font-semibold">
              Secure Payments
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Safe and reliable payment experience.
            </p>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-slate-700
              bg-slate-800
              p-6
              text-center
            "
          >
            <BoltIcon className="mx-auto h-12 w-12 text-[#FF6B35]" />
            <h3 className="mt-4 font-semibold">
              Easy Ordering
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Simple and seamless ordering process.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#FF6B35] py-20">
        <div className="mx-auto max-w-4xl px-6 text-center text-white">
          <h2 className="text-4xl font-bold">
            Ready to Explore Delicious Food?
          </h2>

          <p className="mt-4 text-lg">
            Join Asvigo today and discover your next favorite meal.
          </p>

          <Link
            to="/login"
            className="
              mt-8
              inline-block
              rounded-2xl
              bg-white
              px-8
              py-3
              font-semibold
              text-[#FF6B35]
              transition

              hover:scale-105
            "
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home



// // // 'use client'

// // import { useState } from 'react'
// // //import { Dialog, DialogPanel } from '@headlessui/react'
// // //import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
// // import { Link } from 'react-router-dom'

// // // const navigation = [
// // //   { name: 'Product', href: '#' },
// // //   { name: 'Features', href: '#' },
// // //   { name: 'Marketplace', href: '#' },
// // //   { name: 'Company', href: '#' },
// // // ]

// // export default function Home() {
// //   //const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

// //   return (
// //     <div className="bg-gray-900">
// //       <header className="absolute inset-x-0 top-0 z-50">
// //         {/* <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8">
// //           <div className="flex lg:flex-1">
// //             <a href="#" className="-m-1.5 p-1.5">
// //               <span className="sr-only">Zaikora</span>
// //               <img
// //                 alt=""
// //                 src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
// //                 className="h-8 w-auto"
// //               />
// //             </a>
// //           </div>
// //           <div className="flex lg:hidden">
// //             <button
// //               type="button"
// //               onClick={() => setMobileMenuOpen(true)}
// //               className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-200"
// //             >
// //               <span className="sr-only">Open main menu</span>
// //               <Bars3Icon aria-hidden="true" className="size-6" />
// //             </button>
// //           </div>
// //           <div className="hidden lg:flex lg:gap-x-12">
// //             {navigation.map((item) => (
// //               <a key={item.name} href={item.href} className="text-sm/6 font-semibold text-white">
// //                 {item.name}
// //               </a>
// //             ))}
// //           </div>
// //           <div className="hidden lg:flex lg:flex-1 lg:justify-end">
// //             <a href="#" className="text-sm/6 font-semibold text-white">
// //               Log in <span aria-hidden="true">&rarr;</span>
// //             </a>
// //           </div>
// //         </nav> */}
// //         <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
// //           <div className="fixed inset-0 z-50" />
// //           <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900 p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-100/10">
// //             <div className="flex items-center justify-between">
// //               <a href="#" className="-m-1.5 p-1.5">
// //                 <span className="sr-only">Your Company</span>
// //                 <img
// //                   alt=""
// //                   src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
// //                   className="h-8 w-auto"
// //                 />
// //               </a>
// //               <button
// //                 type="button"
// //                 onClick={() => setMobileMenuOpen(false)}
// //                 className="-m-2.5 rounded-md p-2.5 text-gray-200"
// //               >
// //                 <span className="sr-only">Close menu</span>
// //                 <XMarkIcon aria-hidden="true" className="size-6" />
// //               </button>
// //             </div>
// //             <div className="mt-6 flow-root">
// //               <div className="-my-6 divide-y divide-white/10">
// //                 {/* <div className="space-y-2 py-6">
// //                   {navigation.map((item) => (
// //                     <Link
// //                       key={item.name}
// //                       to={item.to}
// //                       className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-white hover:bg-white/5"
// //                     >
// //                       {item.name}
// //                     </Link>
// //                   ))}
// //                 </div> */}
// //                 <div className="py-6">
// //                   <a
// //                     href="#"
// //                     className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-white hover:bg-white/5"
// //                   >
// //                     Log in
// //                   </a>
// //                 </div>
// //               </div>
// //             </div>
// //           </DialogPanel>
// //         </Dialog>
// //       </header>

// //       <div className="relative isolate px-6 pt-14 lg:px-8">
// //         <div
// //           aria-hidden="true"
// //           className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
// //         >
// //           <div
// //             style={{
// //               clipPath:
// //                 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
// //             }}
// //             className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
// //           />
// //         </div>
// //         <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
// //           <div className="hidden sm:mb-8 sm:flex sm:justify-center">
// //             <div className="relative rounded-full px-3 py-1 text-sm/6 text-gray-400 ring-1 ring-white/10 hover:ring-white/20">
// //               Announcing our next round of funding.{' '}
// //               <a href="#" className="font-semibold text-indigo-400">
// //                 <span aria-hidden="true" className="absolute inset-0" />
// //                 Read more <span aria-hidden="true">&rarr;</span>
// //               </a>
// //             </div>
// //           </div>
// //           <div className="text-center">
// //             <h1 className="text-balance text-5xl font-semibold tracking-tight text-white sm:text-7xl">
// //               Data to enrich your online business
// //             </h1>
// //             <p className="mt-8 text-pretty text-lg font-medium text-gray-400 sm:text-xl/8">
// //               Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit sunt amet
// //               fugiat veniam occaecat.
// //             </p>
// //             <div className="mt-10 flex items-center justify-center gap-x-6">
// //               <a
// //                 href="#"
// //                 className="rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
// //               >
// //                 Get started
// //               </a>
// //               <a href="#" className="text-sm/6 font-semibold text-white">
// //                 Learn more <span aria-hidden="true">→</span>
// //               </a>
// //             </div>
// //           </div>
// //         </div>
// //         <div
// //           aria-hidden="true"
// //           className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
// //         >
// //           <div
// //             style={{
// //               clipPath:
// //                 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
// //             }}
// //             className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
// //           />
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }


// import { Link } from "react-router-dom";

// export default function Home() {
//   return (
//     <div className="bg-gray-900 min-h-screen">
//       {/* Hero Content */}
//       <div className="mx-auto max-w-3xl py-28 sm:py-36 lg:py-44">
//         <div className="hidden sm:mb-8 sm:flex sm:justify-center">
//           <div className="relative rounded-full px-4 py-2 text-sm text-gray-400 ring-1 ring-white/10">
//             Welcome to our course management system.{" "}
//             <Link
//               to="/course-details"
//               className="font-semibold text-indigo-400"
//             >
//               View Courses →
//             </Link>
//           </div>
//         </div>

//         <div className="text-center">
//           <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
//             Manage Your Online Courses Easily
//           </h1>

//           <p className="mt-8 text-lg font-medium text-gray-400 sm:text-xl">
//             Add courses, view course details, update course information and
//             manage your learning platform in a simple way.
//           </p>

//           <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">
//             <Link
//               to="/add"
//               className="rounded-md bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-indigo-400"
//             >
//               Add Course
//             </Link>

            
//             <Link
//               to="/cd"
//               className="text-sm font-semibold text-white hover:text-indigo-400"
//             >
//               Learn More →
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Gradient */}
//       <div
//         aria-hidden="true"
//         className="absolute inset-x-0 bottom-0 -z-10 transform-gpu overflow-hidden blur-3xl"
//       >
//         <div
//           style={{
//             clipPath:
//               "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
//           }}
//           className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 bg-gradient-to-tr from-pink-400 to-indigo-500 opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72rem]"
//         />
//       </div>
//     </div>
//   );
// }