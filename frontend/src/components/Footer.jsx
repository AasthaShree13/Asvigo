import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-[#0F172A] text-white">
            <div className="max-w-7xl mx-auto px-6 py-12">

                <div className="grid gap-10 md:grid-cols-3">

                    {/* Brand */}
                    <div>
                        <h2
                            style={{ fontFamily: "'Alex Brush', cursive" }}
                            className="text-4xl text-[#FF6B35]"
                        >
                            Asvigo
                        </h2>

                        <p className="mt-4 text-slate-300">
                            Delivering delicious food from your favorite
                            restaurants straight to your doorstep.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-4 text-lg font-semibold text-[#FBBF24]">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-2">
                            <Link
                                to="/"
                                className="text-slate-300 hover:text-[#FF6B35]"
                            >
                                Home
                            </Link>

                            <Link
                                to="/categories"
                                className="text-slate-300 hover:text-[#FF6B35]"
                            >
                                Categories
                            </Link>

                            <Link
                                to="/foods"
                                className="text-slate-300 hover:text-[#FF6B35]"
                            >
                                Foods
                            </Link>

                            <Link
                                to="/login"
                                className="text-slate-300 hover:text-[#FF6B35]"
                            >
                                Login
                            </Link>
                        </div>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="mb-4 text-lg font-semibold text-[#FBBF24]">
                            Support
                        </h3>

                        <div className="flex flex-col gap-2">
                            <Link
                                to="/contact"
                                className="text-slate-300 hover:text-[#FF6B35]"
                            >
                                Contact Us
                            </Link>

                            <Link
                                to="/privacy"
                                className="text-slate-300 hover:text-[#FF6B35]"
                            >
                                Privacy Policy
                            </Link>

                            <Link
                                to="/terms"
                                className="text-slate-300 hover:text-[#FF6B35]"
                            >
                                Terms & Conditions
                            </Link>
                        </div>
                    </div>

                </div>

                {/* Bottom */}
                <div className="mt-10 border-t border-slate-700 pt-6 text-center text-slate-400">
                    © 2026 Asvigo. All rights reserved.
                </div>

            </div>
        </footer>
    );
}