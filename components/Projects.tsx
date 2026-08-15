"use client";

import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const renderDescription = (text: string) => {
  if (!text) return null;
  const parts = text.split(/\*\*([\s\S]*?)\*\*/g);
  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return (
        <strong key={index} className="text-white font-semibold">
          {part}
        </strong>
      );
    }
    return part;
  });
};

export default function Projects() {
  const { projects } = portfolioData;
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#030305]">
      {/* Background radial gradient */}
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-violet-900/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
          <div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Selected Works
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              A collection of research and engineering projects
            </p>
          </div>
          <a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-bold text-violet-400 hover:text-violet-300 transition-colors uppercase tracking-wider w-max"
          >
            See All Projects
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Featured Projects */}
        {featuredProjects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="glass-panel rounded-3xl overflow-hidden border border-white/5 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-8 hover:border-violet-500/20 transition-all duration-300"
          >
            {/* Image Box */}
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:h-[350px] rounded-2xl overflow-hidden bg-[#0b0a12] border border-white/5 shadow-2xl">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/80 via-[#050508]/20 to-transparent pointer-events-none" />
            </div>

            {/* Content Box */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <span className="text-[10px] font-bold tracking-widest text-violet-400 uppercase mb-2 block">
                Featured Work
              </span>
              <h3 className="text-2xl lg:text-3xl font-extrabold text-white mb-4 tracking-tight leading-tight">
                {project.title}
              </h3>
              <p className="whitespace-pre-line text-gray-400 text-sm lg:text-base leading-relaxed mb-6">
                {renderDescription(project.description)}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-600/10 border border-violet-500/20 text-violet-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Links */}
              {(project.liveUrl || project.githubUrl) ? (
                <div className="flex items-center gap-6 mt-auto">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-semibold text-violet-400 hover:text-violet-300 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      {project.liveUrlLabel || "Live Demo"}
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-semibold text-gray-400 hover:text-white transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" />
                      Source Code
                    </a>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-4 mt-auto">
                  <span className="text-xs font-semibold text-gray-500 tracking-wider uppercase bg-white/[0.02] border border-white/[0.05] px-2.5 py-1 rounded-md">
                    Enterprise Project
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {/* Other Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherProjects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel rounded-2xl overflow-hidden flex flex-col hover:border-violet-500/20 transition-all duration-300 group"
            >
              {/* Image Box */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0b0a12] border-b border-white/5">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#050508]/10 group-hover:bg-transparent transition-colors duration-300" />
              </div>

              {/* Content Box */}
              <div className="p-6 flex flex-col flex-1">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider bg-white/[0.03] border border-white/[0.05] text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-violet-300 transition-colors tracking-wide">
                  {project.title}
                </h3>
                <p className="whitespace-pre-line text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {renderDescription(project.description)}
                </p>

                {/* Links */}
                {(project.liveUrl || project.githubUrl) ? (
                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        {project.liveUrlLabel || "Demo"}
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-white transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        Code
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                    <span className="text-[10px] font-bold text-gray-500 tracking-wider uppercase bg-white/[0.02] border border-white/[0.05] px-2 py-0.5 rounded-md">
                      Enterprise Project
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
