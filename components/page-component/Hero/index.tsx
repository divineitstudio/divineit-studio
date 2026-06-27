"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BlurFade } from "@/components/ui/blur-fade";
import { supabase } from "@/lib/supabase";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { Particles } from "@/components/ui/particles";

export interface FloatingNode {
  label: string;
  value: string;
  positionClass: string;
  iconType: "triangle" | "network" | "circle" | "layers";
}

export const floatingNodes: FloatingNode[] = [
  {
    label: "UI/UX Design",
    value: "20.945",
    positionClass: "top-[30%] left-[8%]",
    iconType: "triangle",
  },
  {
    label: "Mechatronics",
    value: "19.346",
    positionClass: "bottom-[30%] left-[10%]",
    iconType: "network",
  },
  {
    label: "Quant",
    value: "2.945",
    positionClass: "top-[32%] right-[8%]",
    iconType: "circle",
  },
  {
    label: "Architecture",
    value: "440",
    positionClass: "bottom-[32%] right-[10%]",
    iconType: "layers",
  },
];

const renderIcon = (type: string) => {
  switch (type) {
    case "triangle":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 2 2 22 22 22 12 2" />
        </svg>
      );
    case "network":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
      );
    case "circle":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 8l4 4-4 4M8 12h8"></path>
        </svg>
      );
    case "layers":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
        </svg>
      );
    default:
      return null;
  }
};

export function HeroSection() {
  const [hero, setHero] = useState({
    title: "DivineIT",
    subtitle: "Architecting the future of East Java's digital ecosystem.",
    cta_text: "Initialize Project",
  });

  useEffect(() => {
    async function fetchHeroSettings() {
      try {
        const { data, error } = await supabase
          .from("hero_settings")
          .select("*")
          .limit(1)
          .single();

        if (error) {
          console.error("Error fetching hero settings:", error.message);
        } else if (data) {
          setHero({
            title: data.title,
            subtitle: data.subtitle,
            cta_text: data.cta_text,
          });
        }
      } catch (err) {
        console.error("Failed to fetch hero settings:", err);
      }
    }

    fetchHeroSettings();
  }, []);

  const getCtaLink = (text: string) => {
    const t = text.toLowerCase();
    if (t.includes("service") || t.includes("packages") || t.includes("tier")) {
      return "#packages";
    }
    if (t.includes("portfolio") || t.includes("work") || t.includes("project")) {
      return "#portfolio";
    }
    return "#contact";
  };

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center px-4 bg-[radial-gradient(ellipse_at_center,_rgba(28,0,94,0.3)_0%,_transparent_75%)]">
      {/* Particles Background */}
      <Particles
        className="absolute inset-0 size-full pointer-events-none"
        quantity={300}
        ease={80}
        color="#ffffff"
        refresh
      />

      {/* Glow Effects */}
      <div className="absolute top-12 right-12 w-[600px] h-[600px] rounded-full bg-teal-500/[0.04] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-12 left-12 w-[550px] h-[550px] rounded-full bg-purple-500/[0.04] blur-[100px] pointer-events-none" />

      {/* Falling Beams */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-end gap-16 h-80 w-full max-w-4xl pointer-events-none justify-center opacity-30">
        <div className="w-[1px] h-48 bg-gradient-to-t from-white/30 via-white/5 to-transparent" />
        <div className="w-[1px] h-64 bg-gradient-to-t from-white/40 via-white/10 to-transparent" />
        <div className="w-[1px] h-56 bg-gradient-to-t from-white/30 via-white/5 to-transparent" />
      </div>

      {/* Floating Nodes (Desktop Only) */}
      {floatingNodes.map((node, idx) => (
        <div
          key={idx}
          className={`absolute ${node.positionClass} hidden xl:flex items-center gap-3 select-none`}
        >
          <div className="w-9 h-9 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-white shadow-lg">
            {renderIcon(node.iconType)}
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-white/90">{node.label}</span>
            <span className="text-[10px] text-gray-500 font-mono">{node.value}</span>
          </div>
        </div>
      ))}



      {/* Dynamic Mockup Body */}
      <div className="flex flex-col items-center max-w-4xl text-center z-10">
        {/* Spark tag pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/5 bg-white/5 backdrop-blur-md text-xs text-gray-300 select-none mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          build Your Ideas!
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </div>

        <div className="flex flex-wrap justify-center max-w-4xl px-4">
          {hero.title.split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ filter: "blur(10px)", opacity: 0, y: 5 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: "easeOut" }}
              className="inline-block mr-3 last:mr-0 text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1] drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]"
            >
              {word}
            </motion.span>
          ))}
        </div>

        {hero.subtitle && (
          <TypingAnimation
            className="text-base md:text-lg text-gray-400 mt-6 max-w-2xl px-4 leading-relaxed font-normal"
            as="p"
            duration={35}
            showCursor={false}
          >
            {hero.subtitle}
          </TypingAnimation>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 font-medium hover:bg-white/10 transition-colors flex items-center gap-2 cursor-pointer"
            >
              Open App
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </motion.button>
          </Link>

          <Link href={getCtaLink(hero.cta_text)}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 rounded-full bg-white text-[#040224] text-sm font-semibold hover:bg-gray-200 transition-colors cursor-pointer"
            >
              {hero.cta_text}
            </motion.button>
          </Link>
        </div>
      </div>



    </section>
  );
}
