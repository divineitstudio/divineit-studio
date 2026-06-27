"use client";

import React from "react";
import Link from "next/link";
import { ContactUsSection } from "@/components/page-component/contact-us";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="min-h-screen text-white w-full flex flex-col items-center py-12">
      {/* Top spacing for header */}
      <div className="h-8" />

      {/* Back to Home */}
      <div className="w-full max-w-7xl px-6 md:px-10 mb-8 self-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Home
        </Link>
      </div>

      <div className="w-full max-w-6xl px-6 md:px-10 flex flex-col gap-8 items-center">
        {/* Form (spans full width of container) */}
        <div className="w-full">
          <ContactUsSection />
        </div>

        {/* Direct Channels (Side-by-side except on phone) */}
        <div className="w-full p-8 border border-white/5 bg-[#040224]/80 backdrop-blur-xl rounded-3xl space-y-6 shadow-[0_0_50px_rgba(124,58,237,0.05)]">
          <h3 className="text-xl font-bold border-b border-white/5 pb-4 text-purple-300">
            Direct Channels
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* WhatsApp Card */}
            <motion.a
              href="https://wa.me/6285156145571"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, borderColor: "rgba(34, 197, 94, 0.4)" }}
              className="flex items-center gap-3 p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all cursor-pointer min-w-0"
            >
              <div className="w-10 h-10 rounded-full bg-green-500/10 text-green-400 flex items-center justify-center shrink-0">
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
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-wider block">
                  WhatsApp
                </span>
                <span className="text-xs md:text-sm font-medium text-white hover:text-green-400 transition-colors block whitespace-nowrap" title="0851-5614-5571">
                  0851-5614-5571
                </span>
              </div>
            </motion.a>

            {/* Email Card */}
            <motion.a
              href="mailto:divineitstudio@gmail.com"
              whileHover={{ scale: 1.02, borderColor: "rgba(168, 85, 247, 0.4)" }}
              className="flex items-center gap-3 p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all cursor-pointer min-w-0"
            >
              <div className="w-10 h-10 rounded-full bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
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
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-wider block">
                  Email
                </span>
                <span className="text-xs md:text-sm font-medium text-white hover:text-purple-400 transition-colors block whitespace-nowrap" title="divineitstudio@gmail.com">
                  divineitstudio@gmail.com
                </span>
              </div>
            </motion.a>

            {/* Location Info */}
            <div className="flex items-center gap-3 p-4 rounded-xl border border-white/5 bg-white/5 min-w-0">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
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
                  <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-wider block">
                  Base Station
                </span>
                <span className="text-xs md:text-sm font-medium text-white block whitespace-nowrap" title="Semarang, Central Java, ID">
                  Semarang, Central Java, ID
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
