"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { navLinks } from "@/components/page-component/Navbar";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#040224]/95 border-t border-purple-500/10 backdrop-blur-md relative z-20">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="md:col-span-2 flex flex-col justify-between">
          <div>
            <span className="text-2xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-400">
              DivineIT
            </span>
            <p className="mt-4 text-sm text-gray-400 max-w-sm leading-relaxed">
              Codified by Heaven, Engineered for Earth.
            </p>
          </div>
          <p className="mt-8 text-xs text-gray-500 font-mono hidden md:block">
            &copy; {currentYear} DivineIT. All protocols reserved.
          </p>
        </div>

        {/* Navigation Link Column */}
        <div>
          <h4 className="text-sm font-semibold tracking-widest text-purple-400 uppercase font-mono mb-4">
            Navigation
          </h4>
          <ul className="space-y-3 text-sm text-gray-400">
            {navLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>
                  <motion.span
                    whileHover={{ x: 4, color: "#c084fc" }}
                    className="transition-colors inline-block cursor-pointer text-gray-400 hover:text-white"
                  >
                    {item.label}
                  </motion.span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact / Node Column */}
        <div>
          <h4 className="text-sm font-semibold tracking-widest text-purple-400 uppercase font-mono mb-4">
            Connect
          </h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>
              <motion.a
                href="mailto:divineitstudio@gmail.com"
                whileHover={{ color: "#c084fc" }}
                className="transition-colors block font-mono text-xs break-all"
              >
                divineitstudio@gmail.com
              </motion.a>
            </li>
            <li className="text-xs text-gray-500 leading-relaxed">
              Semarang, Central Java <br />
              Indonesia
            </li>
          </ul>
        </div>

        {/* Mobile Copyright placement */}
        <div className="md:hidden pt-6 border-t border-white/5">
          <p className="text-xs text-gray-500 font-mono">
            &copy; {currentYear} DivineIT. All protocols reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}