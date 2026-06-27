"use client";

import React, { useEffect, useState } from "react";
import { Marquee } from "@/components/ui/marquee";
import { supabase } from "@/lib/supabase";

export interface TestimonialItem {
  id: string;
  quote: string;
  author_name: string;
  author_role: string;
  order_index: number;
  is_active: boolean;
}

const AVATAR_GRADIENTS = [
  "from-yellow-400 to-green-400",
  "from-purple-500 to-pink-500",
  "from-blue-400 to-purple-600",
  "from-orange-400 to-red-500",
  "from-teal-400 to-blue-500",
];

export function TestimonialSection() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        const { data, error } = await supabase
          .from("testimonials")
          .select("*")
          .eq("is_active", true)
          .order("order_index", { ascending: true });

        if (error) {
          console.error("Error fetching testimonials:", error.message);
        } else if (data) {
          setTestimonials(data);
        }
      } catch (err) {
        console.error("Failed to fetch testimonials:", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchTestimonials();
  }, []);

  const getUsername = (name: string) => {
    return `@${name.toLowerCase().replace(/\s+/g, "")}`;
  };

  return (
    <section className="w-full py-24 border-t border-white/5 bg-[#040224]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-12 text-center">
        <h2 className="text-4xl font-semibold tracking-wide">
          Client <span className="text-purple-500">Reviews</span>
        </h2>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-10">
          <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : testimonials.length === 0 ? (
        <p className="text-center text-gray-400">No active reviews found.</p>
      ) : (
        <Marquee className="[--duration:40s]">
          {testimonials.map((t, idx) => (
            <div
              key={t.id}
              className="w-[330px] p-5 rounded-2xl bg-[#1c1c1e]/90 border border-white/5 flex flex-col mx-4 select-none"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-tr ${
                    AVATAR_GRADIENTS[idx % AVATAR_GRADIENTS.length]
                  } shrink-0`}
                />
                <div className="flex flex-col">
                  <span className="font-semibold text-white text-sm leading-none">
                    {t.author_name}
                  </span>
                  <span className="text-xs text-neutral-400 mt-1 leading-none">
                    {getUsername(t.author_name)}
                  </span>
                </div>
              </div>
              <p className="text-sm text-neutral-200 mt-3 leading-relaxed">
                "{t.quote}"
              </p>
            </div>
          ))}
        </Marquee>
      )}
    </section>
  );
}
