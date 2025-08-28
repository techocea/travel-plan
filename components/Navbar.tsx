"use client";

import { Heart, MapPin, Menu } from "lucide-react";
import React, { useState } from "react";

const Navbar = ({ wishlistCount }: { wishlistCount: number }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-[#36d399] to-[#0292f2] opacity-50 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <h1 className="text-xl font-bold bg-gradient-to-r from-[#36d399] to-[#0292f2] bg-clip-text text-transparent">
                        Lanka Journey
                    </h1>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                    {/* Wishlist */}
                    <button className="relative">
                        <Heart className="w-5 h-5" />
                        {wishlistCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                {wishlistCount}
                            </span>
                        )}
                    </button>

                    {/* Mobile Menu */}
                    <button
                        className="md:hidden"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <Menu className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
