"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase"; // Path to your Supabase configuration

export function ContactUsSection() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        projectType: "Landing Page",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage("");

        try {
            // Direct insertion into the project_requests table
            const { error } = await supabase
                .from("project_requests")
                .insert([
                    {
                        name: formData.name,
                        email: formData.email,
                        project_type: formData.projectType,
                        message: formData.message,
                    },
                ]);

            if (error) throw error;

            setSubmitted(true);
        } catch (error: any) {
            setErrorMessage("Something went wrong. Please try sending your message again.");
            console.error("Supabase submission error:", error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 w-full px-6 md:px-10 max-w-4xl mx-auto">
            <div className="border border-purple-500/20 rounded-3xl bg-[#040224]/80 backdrop-blur-xl p-8 md:p-12 shadow-[0_0_50px_rgba(124,58,237,0.1)]">
                <h2 className="text-4xl font-semibold mb-2 text-center">
                    Start Your <span className="text-purple-500">Project</span>
                </h2>
                <p className="text-gray-400 text-center mb-10 text-sm md:text-base">
                    Ready to grow your business online? Tell us about your idea below to get started.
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
                        <h3 className="text-2xl font-bold text-white mb-2">Message Sent Successfully!</h3>
                        <p className="text-gray-400 text-sm max-w-md mx-auto">
                            Thank you for reaching out. Our team has received your request, and we will get back to you within 24 hours.
                        </p>
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-semibold uppercase tracking-wider text-purple-300">Your Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Enter your full name"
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
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-semibold uppercase tracking-wider text-purple-300">What do you need help building?</label>
                            <div className="relative">
                                <select
                                    value={formData.projectType}
                                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500/50 transition-colors appearance-none [&>option]:bg-[#040224] [&>option]:text-white cursor-pointer"
                                >
                                    <option value="Landing Page">High-Conversion Landing Page</option>
                                    <option value="Mobile App">Cross-Platform Mobile App</option>
                                    <option value="Competition">Competition Ready System</option>
                                    <option value="Other">Custom Project / Something Else</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-purple-300">
                                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-semibold uppercase tracking-wider text-purple-300">Project Details</label>
                            <textarea
                                required
                                rows={4}
                                placeholder="Tell us briefly about your business, the core idea, or any specific features you want to include..."
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors resize-none"
                            />
                        </div>

                        {errorMessage && (
                            <p className="text-red-400 text-sm font-medium text-center">{errorMessage}</p>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-4 bg-[#1C005E] text-purple-100 font-semibold rounded-xl border border-purple-500/50 hover:bg-purple-800 transition-colors flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(124,58,237,0.2)] disabled:opacity-50 cursor-pointer"
                        >
                            {isSubmitting ? "Sending..." : "Submit Project Details"}
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
}