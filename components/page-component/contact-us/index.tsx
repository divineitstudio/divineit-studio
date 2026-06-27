"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export function ContactUsSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Landing Page",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call / delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 w-full px-6 md:px-10 max-w-4xl mx-auto">
      <div className="border border-purple-500/20 rounded-3xl bg-[#040224]/80 backdrop-blur-xl p-8 md:p-12 shadow-[0_0_50px_rgba(124,58,237,0.1)]">
        <h2 className="text-4xl font-semibold mb-2 text-center">
          Initialize <span className="text-purple-500">Project</span>
        </h2>
        <p className="text-gray-400 text-center mb-10 text-sm md:text-base">
          Let's construct your digital architecture. Fill in the parameters to begin.
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 bg-purple-500/10 text-purple-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-purple-500/30">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Protocol Initialized</h3>
            <p className="text-gray-400 text-sm max-w-md mx-auto">
              Our engineering team has received your payload. We will establish connection within 24 standard cycles.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-purple-300">Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-purple-300">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-purple-300">Project Protocol</label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500/50 transition-colors appearance-none [&>option]:bg-[#040224] [&>option]:text-white"
              >
                <option value="Landing Page">High-Conversion Landing Page</option>
                <option value="Mobile App">Cross-Platform Mobile App</option>
                <option value="Competition">Competition Ready System</option>
                <option value="Other">Custom Architecture</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-purple-300">Message / Scope</label>
              <textarea
                required
                rows={4}
                placeholder="Describe your design and feature requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-[#1C005E] text-purple-100 font-semibold rounded-xl border border-purple-500/50 hover:bg-purple-800 transition-colors flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(124,58,237,0.2)] disabled:opacity-50"
            >
              {isSubmitting ? "Transmitting..." : "Initialize Connection"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
