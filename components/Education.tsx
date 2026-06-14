"use client";

import React from "react";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Education() {
  const { education, certifications } = portfolioData;

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#050508]">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-900/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Education Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-violet-400" />
              </div>
              <h2 className="text-2xl font-extrabold text-white tracking-tight">
                Education
              </h2>
            </div>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-panel p-6 sm:p-8 rounded-2xl relative overflow-hidden group hover:border-violet-500/20 transition-all duration-300"
                >
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-violet-500/20 group-hover:bg-violet-500 transition-colors" />

                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <span className="text-xs font-semibold text-violet-400 tracking-wider">
                        {edu.period}
                      </span>
                      <h3 className="text-xl font-bold text-white mt-1 tracking-wide">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-semibold text-violet-300 mt-1">
                        {edu.field}
                      </p>
                      <p className="text-sm text-gray-400 mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  {edu.details && (
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5 mt-4">
                      {edu.details.gpa && (
                        <div className="bg-white/[0.02] border border-white/[0.04] p-3 rounded-xl">
                          <span className="block text-[10px] text-gray-500 uppercase tracking-wider">
                            GPA
                          </span>
                          <span className="text-lg font-bold text-white">
                            {edu.details.gpa}
                          </span>
                        </div>
                      )}
                      {edu.details.focus && (
                        <div className="bg-white/[0.02] border border-white/[0.04] p-3 rounded-xl">
                          <span className="block text-[10px] text-gray-500 uppercase tracking-wider">
                            Focus
                          </span>
                          <span className="text-sm font-bold text-white truncate block">
                            {edu.details.focus}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center">
                <Award className="w-5 h-5 text-violet-400" />
              </div>
              <h2 className="text-2xl font-extrabold text-white tracking-tight">
                Certifications
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="glass-panel p-5 rounded-2xl flex items-start gap-4 hover:border-violet-500/20 transition-all duration-300 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-violet-600/10 border border-violet-500/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-violet-600/20 transition-colors">
                    <BookOpen className="w-4.5 h-4.5 text-violet-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-violet-300 transition-colors leading-snug tracking-wide">
                      {cert.name}
                    </h3>
                    <span className="text-[10px] text-gray-500 block mt-1 tracking-wider uppercase">
                      {cert.issuer}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
