"use client";

import React from "react";
import { Code2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  const { name, socials } = portfolioData;

  return (
    <footer className="border-t border-white/5 bg-[#030305] py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center justify-between gap-6 sm:flex-row">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-violet-600/10 border border-violet-500/20 flex items-center justify-center">
            <Code2 className="w-4.5 h-4.5 text-violet-400" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white group-hover:text-violet-300 transition-colors">
            {name}
          </span>
        </a>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LeetCode
          </a>
          <a
            href={socials.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            HackerRank
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-600">
          &copy; {new Date().getFullYear()} {name} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
