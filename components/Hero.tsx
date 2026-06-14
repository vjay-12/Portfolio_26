"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Download, Briefcase, Brain, MapPin, Code2 } from "lucide-react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  const { name, title, subtitle, stats } = portfolioData;

  const statIcons = [
    <Briefcase key="0" className="w-5 h-5 text-violet-400" />,
    <Brain key="1" className="w-5 h-5 text-violet-400" />,
    <MapPin key="2" className="w-5 h-5 text-violet-400" />,
    <Code2 key="3" className="w-5 h-5 text-violet-400" />,
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  } as const;

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center items-center overflow-hidden grid-bg"
    >
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-fuchsia-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 w-full flex flex-col items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full flex flex-col items-center text-center"
        >
          {/* Avatar Section */}
          <motion.div variants={itemVariants} className="relative mb-8 group">
            <div className="relative w-36 h-36 rounded-full overflow-hidden border-2 border-violet-500/30 p-1.5 bg-gradient-to-b from-violet-600/20 to-transparent">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0a0a0f]">
                <Image
                  src="/images/profile.png"
                  alt={name}
                  fill
                  sizes="144px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  priority
                />
              </div>
            </div>
            {/* Status Badge */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass-panel px-3 py-1 rounded-full border border-green-500/30 flex items-center gap-1.5 shadow-lg shadow-black/40">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-semibold text-green-400 tracking-wider uppercase whitespace-nowrap">
                Available for hire
              </span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-4"
          >
            {name}
          </motion.h1>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-lg sm:text-xl font-bold bg-gradient-to-r from-violet-400 via-fuchsia-300 to-violet-400 bg-clip-text text-transparent mb-6 uppercase tracking-wider"
          >
            {title}
          </motion.h2>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-gray-400 text-sm sm:text-base leading-relaxed mb-8"
          >
            {subtitle}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-20 w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-violet-600/20 hover:shadow-violet-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              View My Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="px-6 py-3.5 rounded-xl border border-white/10 hover:border-violet-500/30 hover:bg-violet-500/5 text-gray-300 hover:text-white font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full"
          >
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="glass-panel glass-panel-hover p-5 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-12 h-12 bg-violet-600/5 rounded-bl-3xl flex items-center justify-center transition-colors group-hover:bg-violet-600/10">
                  {statIcons[idx]}
                </div>
                <span className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">
                  {stat.label}
                </span>
                <span className="text-xl sm:text-2xl font-extrabold text-white">
                  {stat.value}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Floating Widget */}
      <div className="hidden lg:block absolute right-10 bottom-24 animate-bounce duration-1000">
        <div className="glass-panel p-3 rounded-full border border-violet-500/20 shadow-xl shadow-violet-500/5 hover:scale-110 transition-transform cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-violet-600 to-fuchsia-600 flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
          </div>
        </div>
      </div>
    </section>
  );
}
