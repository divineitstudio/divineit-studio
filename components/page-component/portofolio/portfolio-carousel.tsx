"use client";

import React, { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { PortoCard, PortfolioItem } from "./porto-card";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function PortfolioCarouselSection() {
    const [projects, setProjects] = useState<PortfolioItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentIndex, setCurrentIndex] = useState(0);
    const carouselRef = useRef<HTMLDivElement>(null);

    // Responsive items visible count
    const [visibleCount, setVisibleCount] = useState(3);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setVisibleCount(1);
            } else if (window.innerWidth < 1024) {
                setVisibleCount(2);
            } else {
                setVisibleCount(3);
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        async function fetchPortfolios() {
            try {
                const { data, error } = await supabase
                    .from("portfolios")
                    .select("*")
                    .eq("is_active", true)
                    .order("order_index", { ascending: true });

                if (error) {
                    console.error("Error fetching portfolios:", error.message);
                } else if (data) {
                    setProjects(data);
                }
            } catch (err) {
                console.error("Failed to fetch portfolios:", err);
            } finally {
                setIsLoading(false);
            }
        }

        fetchPortfolios();
    }, []);

    const maxIndex = Math.max(0, projects.length - visibleCount);

    const handlePrev = () => {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
    };

    return (
        <section id="portfolio" className="py-24 px-6 md:px-10 w-full max-w-7xl relative overflow-hidden flex flex-col items-center">
            <div className="w-full flex flex-col md:flex-row md:items-end justify-between mb-12">
                <div>
                    <h2 className="text-4xl font-semibold tracking-wide text-left">
                        Our Previous <span className="text-purple-500 font-extrabold">Projects</span>
                    </h2>
                    <p className="text-gray-400 mt-2 text-left">
                        Explore our top-performing digital assets and client success stories.
                    </p>
                </div>

                {/* Carousel Controls */}
                {projects.length > visibleCount && !isLoading && (
                    <div className="flex gap-4 mt-6 md:mt-0">
                        <button
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                            className={`p-3 rounded-full border transition-all duration-300 ${
                                currentIndex === 0
                                    ? "border-white/5 text-white/20 cursor-not-allowed"
                                    : "border-white/10 text-white hover:bg-purple-500/20 hover:border-purple-500 hover:scale-105 active:scale-95"
                            }`}
                            aria-label="Previous Project"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={handleNext}
                            disabled={currentIndex >= maxIndex}
                            className={`p-3 rounded-full border transition-all duration-300 ${
                                currentIndex >= maxIndex
                                    ? "border-white/5 text-white/20 cursor-not-allowed"
                                    : "border-white/10 text-white hover:bg-purple-500/20 hover:border-purple-500 hover:scale-105 active:scale-95"
                            }`}
                            aria-label="Next Project"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                )}
            </div>

            {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                    {[1, 2, 3].map((n) => (
                        <div
                            key={n}
                            className="h-72 bg-[#040224]/30 rounded-2xl border border-white/5 animate-pulse"
                        />
                    ))}
                </div>
            ) : projects.length === 0 ? (
                <p className="text-center text-gray-400">No active projects found in portfolio.</p>
            ) : (
                <div className="w-full overflow-hidden" ref={carouselRef}>
                    <motion.div
                        className="flex gap-8"
                        animate={{
                            x: `calc(-${currentIndex * (100 / visibleCount)}% - ${currentIndex * (32 / visibleCount)}px * ${visibleCount - 1})`
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        style={{
                            width: "100%",
                        }}
                    >
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="shrink-0"
                                style={{
                                    width: visibleCount === 1 
                                        ? "100%" 
                                        : visibleCount === 2 
                                        ? "calc(50% - 16px)" 
                                        : "calc(33.333% - 21.333px)"
                                }}
                            >
                                <PortoCard project={project} />
                            </div>
                        ))}
                    </motion.div>
                </div>
            )}

            {/* Pagination Dots Indicator */}
            {projects.length > visibleCount && !isLoading && (
                <div className="flex gap-2 mt-8">
                    {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentIndex(i)}
                            className={`h-2.5 rounded-full transition-all duration-300 ${
                                currentIndex === i ? "w-8 bg-purple-500" : "w-2.5 bg-white/20 hover:bg-white/40"
                            }`}
                            aria-label={`Go to slide page ${i + 1}`}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
