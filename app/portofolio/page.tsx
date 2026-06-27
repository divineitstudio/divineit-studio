"use client";

import React from "react";
import Link from "next/link";
import { PortfolioSection } from "@/components/page-component/portofolio";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen text-white w-full flex flex-col items-center py-12">
      {/* Top spacing for fixed header */}
      <div className="h-8" />

      {/* Back to Home Button */}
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

      <PortfolioSection />
    </main>
  );
}
