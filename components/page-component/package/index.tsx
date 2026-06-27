"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";

export interface PackageItem {
    id: string;
    title: string;
    price: number;
    description: string;
    order_index: number;
    is_active: boolean;
    is_highlight?: boolean;
}

export function PackageSection() {
    const [packages, setPackages] = useState<PackageItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchPackages() {
            try {
                const { data, error } = await supabase
                    .from("packages")
                    .select("*")
                    .eq("is_active", true)
                    .order("order_index", { ascending: true });

                if (error) {
                    console.error("Error fetching packages:", error.message);
                } else if (data) {
                    setPackages(data);
                }
            } catch (err) {
                console.error("Failed to fetch packages:", err);
            } finally {
                setIsLoading(false);
            }
        }

        fetchPackages();
    }, []);

    const formatPrice = (price: number) => {
        return price.toLocaleString("id-ID");
    };

    return (
        <section id="packages" className="py-24 w-full bg-gradient-to-b from-transparent via-[#1C005E]/5 to-transparent">
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <h2 className="text-4xl font-semibold mb-12 text-center">
                    Our <span className="text-purple-500">Package</span>
                </h2>

                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((n) => (
                            <div
                                key={n}
                                className="h-[380px] bg-[#040224]/30 rounded-3xl border border-white/5 animate-pulse"
                            />
                        ))}
                    </div>
                ) : packages.length === 0 ? (
                    <p className="text-center text-gray-400">No active packages found.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {packages.map((pkg) => (
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                key={pkg.id}
                                className={`relative p-8 border rounded-3xl bg-[#040224]/80 backdrop-blur-lg transition-all flex flex-col justify-between min-h-[380px] ${pkg.is_highlight
                                        ? "border-purple-500 shadow-[0_0_35px_rgba(168,85,247,0.2)]"
                                        : "border-purple-500/20 shadow-[0_0_30px_rgba(0,0,0,0.5)]"
                                    }`}
                            >
                                <div>
                                    {pkg.is_highlight && (
                                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-purple-600 text-[10px] font-extrabold tracking-widest text-white uppercase rounded-full border border-purple-400/50 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                                            Most Popular
                                        </div>
                                    )}
                                    <div className={`absolute top-6 right-6 w-3 h-3 rounded-full animate-pulse ${pkg.is_highlight ? "bg-purple-400" : "bg-purple-500/50"
                                        }`} />
                                    <div className="h-20 flex items-center border-b border-white/10 pb-3">
                                        <h3 className="text-2xl font-bold tracking-wide">{pkg.title}</h3>
                                    </div>
                                    <div className="my-6 flex items-baseline gap-1.5">
                                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">IDR</span>
                                        <span className="text-3xl font-extrabold tracking-tight text-purple-400">
                                            {formatPrice(pkg.price)}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-300 leading-relaxed">{pkg.description}</p>
                                </div>

                                <button className={`mt-8 w-full py-3 rounded-xl text-sm font-medium transition-colors ${pkg.is_highlight
                                        ? "bg-purple-600 text-white hover:bg-purple-700 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                                        : "border border-white/10 text-gray-300 hover:bg-white/5"
                                    }`}>
                                    What do you get?
                                </button>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
