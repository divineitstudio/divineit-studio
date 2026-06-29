"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export interface PortfolioItem {
  id: string;
  name: string;
  category: string;
  image_url: string;
  order_index: number;
  is_active: boolean;
}

interface PortoCardProps {
  project: PortfolioItem;
}

export function PortoCard({ project }: PortoCardProps) {
  return (
    <Link href={`/portofolio/${project.id}`} className="block">
      <motion.div
        whileHover={{ y: -10, borderColor: "rgba(124, 58, 237, 0.8)" }}
        style={{ borderColor: "rgba(255, 255, 255, 0.05)" }}
        className="group relative h-72 bg-[#040224]/60 rounded-2xl border backdrop-blur-xl overflow-hidden flex flex-col justify-end p-6 transition-all shadow-lg cursor-pointer"
      >
        {/* Background Image */}
        {project.image_url && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 group-hover:opacity-60 transition-all duration-500"
            style={{ backgroundImage: `url(${project.image_url})` }}
          />
        )}

        {/* Decorative cyber-line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        <h3 className="text-2xl font-bold text-white z-10">{project.name}</h3>
        <p className="text-purple-300 text-sm z-10 mt-1">{project.category}</p>

        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#040224] via-transparent to-transparent z-0" />
      </motion.div>
    </Link>
  );
}
