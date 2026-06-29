import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { id } = await params;

  // Fetch the project from Supabase
  const { data: project, error } = await supabase
    .from("portfolios")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !project) {
    notFound();
  }

  return (
    <main className="min-h-screen text-white w-full bg-[#040224]/50">
      {/* Immersive Cover Image Hero */}
      <section className="relative h-[55vh] w-full overflow-hidden flex items-end">
        {project.image_url ? (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40 scale-105 filter blur-[2px]"
            style={{ backgroundImage: `url(${project.image_url})` }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1C005E]/20 via-purple-950/20 to-transparent opacity-40" />
        )}
        {/* Gradients to blend banner with page background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#040224] via-[#040224]/60 to-transparent z-10" />

        {/* Content Overlays */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 pb-12 w-full z-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="flex flex-col">
            <Link
              href="/portofolio"
              className="inline-flex items-center gap-2 text-sm text-purple-300 hover:text-white transition-colors mb-6"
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
              Back to Portfolio
            </Link>
            <span className="text-sm font-semibold tracking-wider uppercase text-purple-400 mb-2">
              {project.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              {project.name}
            </h1>
          </div>

          {/* Inline CTA */}
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-[#1C005E] text-purple-100 font-medium rounded-full border border-purple-500/50 hover:bg-purple-800 transition-colors backdrop-blur-md self-start md:self-end cursor-pointer shadow-[0_0_20px_rgba(124,58,237,0.3)]"
          >
            Start Similar Project
          </Link>
        </div>
      </section>

      {/* Detail Content Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content (Left, spans 2 cols) */}
        <div className="lg:col-span-2 space-y-12">
          {/* Project Summary */}
          {project.description && (
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-purple-300">Overview</h2>
              <p className="text-gray-300 leading-relaxed text-lg text-justify">{project.description}</p>
            </div>
          )}

          {/* Solutions Implemented */}
          {(project.technical_challenges || project.technical_solutions) && (
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-purple-300">
                Technical Challenges & Solutions
              </h2>
              {project.technical_challenges && (
                <div className="mb-4">
                  <h3 className="text-lg font-medium text-white mb-2">Challenges</h3>
                  <p className="text-gray-300 leading-relaxed">{project.technical_challenges}</p>
                </div>
              )}
              {project.technical_solutions && (
                <div>
                  <h3 className="text-lg font-medium text-white mb-2">Solutions</h3>
                  <p className="text-gray-300 leading-relaxed">{project.technical_solutions}</p>
                </div>
              )}
            </div>
          )}

          {/* Scope of Work */}
          {project.scope_of_work && (
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-purple-300">Scope of Work</h2>
              {Array.isArray(project.scope_of_work) ? (
                <ul className="list-disc pl-5 text-gray-300 space-y-2">
                  {project.scope_of_work.map((item: string, idx: number) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-300 leading-relaxed">{project.scope_of_work}</p>
              )}
            </div>
          )}
        </div>

        {/* Technical Specification Sidebar (Right, spans 1 col) */}
        <div className="lg:col-span-1 space-y-8">
          <div className="p-8 border border-white/5 bg-[#040224]/80 backdrop-blur-xl rounded-2xl space-y-6">
            <h3 className="text-xl font-bold border-b border-white/5 pb-4 text-purple-300">
              System Parameters
            </h3>

            {/* Spec items */}
            <div className="space-y-4">
              <div>
                <span className="text-xs uppercase text-gray-400 font-semibold tracking-wider block mb-1">
                  Category
                </span>
                <span className="text-sm font-medium text-white">{project.category}</span>
              </div>

              {project.architecture_stack && (
                <div>
                  <span className="text-xs uppercase text-gray-400 font-semibold tracking-wider block mb-1">
                    Architecture stack
                  </span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {Array.isArray(project.architecture_stack) ? (
                      project.architecture_stack.map((tech: string, idx: number) => (
                        <span
                          key={idx}
                          className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-purple-200"
                        >
                          {tech}
                        </span>
                      ))
                    ) : (
                      <span className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-purple-200">
                        {project.architecture_stack}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
