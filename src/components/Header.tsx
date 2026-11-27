'use client';

import React from 'react';
import { PieChart, Zap, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <a
            href="/"
            className="flex items-center gap-2 sm:gap-2.5 group transition-transform duration-200 hover:scale-[1.01] shrink-0"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-indigo-100 group-hover:shadow-indigo-200 transition shrink-0">
              <PieChart className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:rotate-45" />
            </div>
            <div>
              <span className="text-base sm:text-xl font-extrabold tracking-tight text-slate-900 flex items-center whitespace-nowrap">
                Pie Chart Maker<span className="text-indigo-600 font-black">.org</span>
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-slate-500 -mt-1">
                Free Online Pie & Donut Chart Generator
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-semibold text-slate-600">
            <a href="#tool-builder" className="hover:text-indigo-600 transition">
              Chart Tool
            </a>
            <a href="#what-is-pie-chart-maker" className="hover:text-indigo-600 transition">
              What is it?
            </a>
            <a href="#features" className="hover:text-indigo-600 transition">
              Features
            </a>
            <a href="#how-to-use" className="hover:text-indigo-600 transition">
              How to Use
            </a>
            <a href="#best-practices" className="hover:text-indigo-600 transition">
              Best Practices
            </a>
            <a href="#faq" className="hover:text-indigo-600 transition">
              FAQ
            </a>
          </nav>

          {/* Action Badge & CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200/80">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>No Sign Up • 100% Free</span>
            </div>

            <a
              href="#tool-builder"
              className="inline-flex items-center gap-1.5 sm:gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl shadow-md shadow-indigo-100 transition-all hover:shadow-indigo-200 whitespace-nowrap"
            >
              <span>Create Chart</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
