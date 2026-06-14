"use client";

import React from "react";
import { Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Journey() {
  const { experiences } = portfolioData;

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#050508]">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-violet-900/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold text-white tracking-tight"
          >
            Professional Journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-sm mt-2"
          >
            A timeline of roles, engineering, and data science impact
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative border-l border-white/5 ml-4 md:ml-32 pl-8 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={`${exp.role}-${exp.company}`}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#050508] border border-violet-500 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-violet-400 timeline-glow animate-pulse" />
              </div>

              {/* Card Container */}
              <div className="glass-panel p-6 sm:p-8 rounded-2xl relative overflow-hidden group hover:border-violet-500/20 transition-all duration-300">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-violet-500/20 group-hover:bg-violet-500 transition-colors" />

                {/* Date Badge (Desktop Left Absolute Position Mock) */}
                <div className="hidden md:block absolute -left-32 top-6 text-right w-24">
                  <span className="text-xs font-semibold text-violet-400 tracking-wider">
                    {exp.period.split(" - ")[0]}
                  </span>
                  <span className="block text-[10px] text-gray-500">
                    {exp.period.split(" - ")[1]}
                  </span>
                </div>

                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-wide">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400 mt-1">
                      <span className="font-semibold text-violet-300">
                        {exp.company}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-600" />
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Mobile Period Badge */}
                  <div className="md:hidden flex items-center gap-1.5 text-xs text-violet-400 font-semibold bg-violet-950/20 border border-violet-800/20 px-2.5 py-1 rounded-lg w-max">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </div>
                </div>

                {/* Achievements Bullet List */}
                <ul className="space-y-2.5 text-gray-400 text-sm leading-relaxed mb-6 list-disc list-inside">
                  {exp.achievements.map((ach, aIdx) => (
                    <li key={aIdx} className="text-gray-300">
                      <span className="text-gray-400 ml-1">{ach}</span>
                    </li>
                  ))}
                </ul>

                {/* Applied Skills Pills */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-[#100f1c] border border-violet-950 text-violet-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
