"use client";

import React from "react";
import { Brain, Code2, Cloud } from "lucide-react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Competencies() {
  const { competencies } = portfolioData;

  const categoryIcons = [
    <Brain key="0" className="w-6 h-6 text-violet-400" />,
    <Code2 key="1" className="w-6 h-6 text-violet-400" />,
    <Cloud key="2" className="w-6 h-6 text-violet-400" />,
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  } as const;

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#030305]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-violet-900/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold text-white tracking-tight"
          >
            Core Competencies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-sm mt-2"
          >
            Specialized skillsets for modern software engineering
          </motion.p>
        </div>

        {/* Competencies Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {competencies.map((comp, idx) => (
            <motion.div
              key={comp.category}
              variants={cardVariants}
              className="glass-panel glass-panel-hover p-8 rounded-2xl relative overflow-hidden flex flex-col h-full"
            >
              {/* Decorative top glow border */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

              {/* Icon & Category Name */}
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center shadow-inner">
                  {categoryIcons[idx]}
                </div>
                <h3 className="text-lg font-bold text-white tracking-wide">
                  {comp.category}
                </h3>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {comp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/[0.03] border border-white/[0.05] hover:border-violet-500/20 hover:bg-violet-500/5 text-gray-400 hover:text-white transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
