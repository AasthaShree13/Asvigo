import { useEffect, useState } from "react";
import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
    Menu,
    MenuButton,
    MenuItem,
    MenuItems,
} from "@headlessui/react";

import {
    Bars3Icon,
    XMarkIcon,
    ShoppingCartIcon,
    MagnifyingGlassIcon,
    UserCircleIcon,
} from "@heroicons/react/24/outline";

import { Link, useNavigate } from "react-router-dom";

export default function DynamicNavbar() {
    const navigate = useNavigate();

    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("theme")
            ? localStorage.getItem("theme") === "dark"
            : true
    );

    const [userType, setUserType] = useState(null);
    const [profile, setProfile] = useState("");

    useEffect(() => {
        setUserType(localStorage.getItem("userType"));

        const user = JSON.parse(localStorage.getItem("user"));

        if (user?.profile) {
            setProfile(user.profile);
        }
    }, []);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode]);

    const logoutHandler = () => {
        localStorage.clear();
        navigate("/login");
    };

    const guestLinks = [
        { name: "Home", to: "/home" },
        { name: "Categories", to: "/categories" },
        { name: "Restaurants", to: "/restaurants" },
    ];

    const clientLinks = [
        { name: "Home", to: "/home" },
        { name: "Categories", to: "/categories" },
        { name: "Restaurants", to: "/restaurants" },
        { name: "Orders", to: "/myOrders" },
    ];

    const vendorLinks = [
        { name: "Dashboard", to: "/vendor" },
        { name: "Foods", to: "/viewFood" },
        { name: "New Orders", to: "/vendorNewOrders" },
        { name: "Order History", to: "/vendorOrderHistory" },
    ];

    const adminLinks = [
        { name: "Dashboard", to: "/admin" },
        { name: "Categories", to: "/adminCategories" },
        { name: "Restaurants", to: "/restroList" },
    ];

    const driverLinks = [
        { name: "Dashboard", to: "/driver" },
        { name: "New Orders", to: "/driverNewOrders" },
        { name: "Order History", to: "/driverOrders" },
    ];

    const getLinks = () => {
        switch (userType) {
            case "client":
                return clientLinks;

            case "vendor":
                return vendorLinks;

            case "admin":
                return adminLinks;

            case "driver":
                return driverLinks;

            default:
                return guestLinks;
        }
    };

    const navigation = getLinks();

    return (
        <Disclosure
            as="nav"
            className="
      sticky top-0 z-50
      bg-[#F8FAFC]
      border-b border-slate-200
      shadow-sm

      dark:bg-[#0F172A]
      dark:border-slate-700
    "
        >
            <div className="mx-auto max-w-7xl px-4">
                <div className="flex h-16 items-center justify-between">

                    {/* Mobile Button */}
                    <div className="md:hidden">
                        <DisclosureButton className="rounded-lg p-2 text-black dark:text-white">
                            <Bars3Icon className="h-6 w-6" />
                        </DisclosureButton>
                    </div>

                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <div className="h-10 w-10 rounded-full bg-[#FF6B35] flex items-center justify-center text-white font-bold">
                            A
                        </div>

                        <Link
                            to="/home"
                            style={{ fontFamily: "'Alex Brush', cursive" }}
                            className="text-3xl text-[#FF6B35]"
                        >
                            Asvigo
                        </Link>
                    </div>

                    {/* Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                to={item.to}
                                className="
                  font-medium
                  text-slate-800
                  hover:text-[#FF6B35]

                  dark:text-white
                "
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Right Side */}
                    <div className="hidden md:flex items-center gap-4">

                        {/* Search Bar - Guest + Client */}
                        {(userType === null || userType === "client") && (
                            <div className="flex-1 max-w-xl mx-8">
                                <div className="relative">
                                    <MagnifyingGlassIcon
                                        className="
          absolute
          left-3
          top-2.5
          h-5
          w-5
          text-slate-400
        "
                                    />

                                    <input
                                        type="text"
                                        placeholder="Search food or restaurant..."
                                        className="
          w-full
          rounded-xl
          border
          border-slate-300
          bg-white
          py-2
          pl-10
          pr-4
          text-sm

          focus:border-[#FF6B35]
          focus:outline-none
          focus:ring-2
          focus:ring-[#FF6B35]/20

          dark:bg-slate-800
          dark:border-slate-700
          dark:text-white
        "
                                    />
                                </div>
                            </div>
                        )}

                        {/* Cart */}
                        {userType === "client" && (
                            <Link to="/cart">
                                <ShoppingCartIcon className="h-6 w-6 text-[#FF6B35]" />
                            </Link>
                        )}

                        {/* Dark Mode */}
                        {/* <button
                            onClick={() => setDarkMode(!darkMode)}
                            className="
                rounded-xl
                bg-white
                border
                border-slate-300
                px-3
                py-2

                dark:bg-slate-800
                dark:border-slate-700
                dark:text-white
              "
                        >
                            {darkMode ? "☀️" : "🌙"}
                        </button> */}

                        {/* Guest */}
                        {!userType && (
                            <Link
                                to="/login"
                                className="
                  rounded-xl
                  bg-[#FF6B35]
                  px-5
                  py-2
                  text-white
                  font-medium
                "
                            >
                                Get Started
                            </Link>
                        )}

                        {/* Profile */}
                        {userType && (
                            <Menu as="div" className="relative">
                                <MenuButton>
                                    {profile ? (
                                        <img
                                            src={`http://localhost:8888/${profile}`}
                                            alt=""
                                            className="
                        h-10
                        w-10
                        rounded-full
                        object-cover
                        border-2
                        border-[#FF6B35]
                      "
                                        />
                                    ) : (
                                        <UserCircleIcon className="h-10 w-10 text-[#FF6B35]" />
                                    )}
                                </MenuButton>

                                <MenuItems
                                    anchor="bottom end"
                                    className="
                    mt-2
                    w-48
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    p-2
                    shadow-lg

                    dark:bg-slate-800
                    dark:border-slate-700
                  "
                                >
                                    <MenuItem>
                                        <Link
                                            to="/profile"
                                            className="
                        block
                        rounded-lg
                        px-3
                        py-2
                        text-sm

                        hover:bg-slate-100
                        dark:text-white
                        dark:hover:bg-slate-700
                      "
                                        >
                                            Settings
                                        </Link>
                                    </MenuItem>

                                    <MenuItem>
                                        <button
                                            onClick={logoutHandler}
                                            className="
                        w-full
                        rounded-lg
                        px-3
                        py-2
                        text-left
                        text-red-500

                        hover:bg-red-50
                      "
                                        >
                                            Logout
                                        </button>
                                    </MenuItem>
                                </MenuItems>
                            </Menu>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile */}
            <DisclosurePanel className="md:hidden border-t border-slate-200 bg-[#F8FAFC] dark:bg-[#0F172A] dark:border-slate-700">
                <div className="space-y-3 px-4 py-4">

                    {/* Search Bar */}
                    {(userType === "client" || !userType) && (
                        <div className="relative">
                            <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />

                            <input
                                type="text"
                                placeholder="Search food or restaurant..."
                                className="
                        w-full
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        py-2
                        pl-10
                        pr-4
                        text-sm

                        dark:bg-slate-800
                        dark:border-slate-700
                        dark:text-white
                    "
                            />
                        </div>
                    )}

                    {/* Navigation */}
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            to={item.to}
                            className="
                    block
                    rounded-lg
                    px-3
                    py-2
                    text-slate-800
                    hover:bg-slate-100

                    dark:text-white
                    dark:hover:bg-slate-800
                "
                        >
                            {item.name}
                        </Link>
                    ))}

                    {/* Cart */}
                    {userType === "client" && (
                        <Link
                            to="/cart"
                            className="
                    block
                    rounded-lg
                    px-3
                    py-2
                    text-slate-800
                    hover:bg-slate-100

                    dark:text-white
                    dark:hover:bg-slate-800
                "
                        >
                            🛒 Cart
                        </Link>
                    )}

                    {/* Profile */}
                    {userType && (
                        <>
                            {/* <Link
                                to="/profile"
                                className="
                        block
                        rounded-lg
                        px-3
                        py-2
                        text-slate-800
                        hover:bg-slate-100

                        dark:text-white
                        dark:hover:bg-slate-800
                    "
                            >
                                👤 Profile
                            </Link> */}

                            <Link
                                to="/settings"
                                className="
                        block
                        rounded-lg
                        px-3
                        py-2
                        text-slate-800
                        hover:bg-slate-100

                        dark:text-white
                        dark:hover:bg-slate-800
                    "
                            >
                                ⚙️ Settings
                            </Link>
                        </>
                    )}

                    {/* Dark Mode */}
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="
                w-full
                rounded-xl
                border
                border-slate-300
                py-2

                dark:border-slate-700
                dark:text-white
            "
                    >
                        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
                    </button>

                    {/* Guest Button */}
                    {!userType && (
                        <Link
                            to="/login"
                            className="
                    block
                    rounded-xl
                    bg-[#FF6B35]
                    px-4
                    py-2
                    text-center
                    text-white
                "
                        >
                            Get Started
                        </Link>
                    )}

                    {/* Logout */}
                    {userType && (
                        <button
                            onClick={logoutHandler}
                            className="
                    w-full
                    rounded-xl
                    bg-red-500
                    px-4
                    py-2
                    text-white
                    hover:bg-red-600
                "
                        >
                            Logout
                        </button>
                    )}
                </div>
            </DisclosurePanel>
        </Disclosure>
    );
}