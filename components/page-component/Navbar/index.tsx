"use client";

import React, { useState } from "react";
import Link from "next/link";

export interface NavLink {
    label: string;
    href: string;
}

export const navLinks: NavLink[] = [
    { label: "Home", href: "/" },
    { label: "Portofolio", href: "/portofolio" },
    { label: "Contact Us", href: "/contact" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-white/5 bg-[#040224]/30 backdrop-blur-md transition-all duration-300">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10 relative">
                {/* Left: Logo */}
                <div className="flex-1 md:flex-initial">
                    <Link href="/" className="flex items-center gap-2 group select-none">
                        <span className="text-2xl font-semibold tracking-tight text-white">
                            Divine<span className="italic font-extrabold text-purple-400 group-hover:text-purple-300 transition-colors">IT</span>
                        </span>
                    </Link>
                </div>

                {/* Center: Desktop Navigation Links (Absolute Centered) */}
                <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-10">
                    {navLinks.map((link, idx) => (
                        <Link
                            key={idx}
                            href={link.href}
                            className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative py-2"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Right: Desktop CTA & Mobile Toggle */}
                <div className="flex items-center gap-4">
                    {/* Desktop CTA */}
                    <Link
                        href="#contact"
                        className="hidden md:inline-flex items-center justify-center px-6 py-2 bg-[#1C005E]/80 text-sm text-purple-100 font-medium rounded-full border border-purple-500/50 hover:bg-purple-800 hover:text-white transition-all duration-200 backdrop-blur-md shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                    >
                        Initialize
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden hover:bg-white/10 transition-colors"
                        aria-label="Toggle Menu"
                    >
                        {isOpen ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="3" y1="12" x2="21" y2="12"></line>
                                <line x1="3" y1="6" x2="21" y2="6"></line>
                                <line x1="3" y1="18" x2="21" y2="18"></line>
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            {isOpen && (
                <div className="md:hidden border-t border-white/5 bg-[#040224]/95 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-200">
                    <nav className="flex flex-col gap-4 p-6">
                        {navLinks.map((link, idx) => (
                            <Link
                                key={idx}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-base font-medium text-gray-300 hover:text-white transition-colors py-2 border-b border-white/5 last:border-0"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="mt-2 w-full py-3 bg-[#1C005E] text-center text-sm text-purple-100 font-medium rounded-xl border border-purple-500/50 hover:bg-purple-800 transition-colors"
                        >
                            Initialize
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
