"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { PortoCard, PortfolioItem } from "./porto-card";

export { PortfolioCarouselSection } from "./portfolio-carousel";

export function PortfolioSection() {

    const [projects, setProjects] = useState<PortfolioItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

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

    return (
        <section id="portfolio" className="py-24 px-6 md:px-10 w-full max-w-7xl">
            <h2 className="text-4xl font-semibold mb-12 text-center tracking-wide">
                Our Previous <span className="text-purple-500">Project</span>
            </h2>

            {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <PortoCard key={project.id} project={project} />
                    ))}
                </div>
            )}
        </section>
    );
}
