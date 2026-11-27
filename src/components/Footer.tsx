import React from 'react';
import { PieChart, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 pb-12 border-b border-slate-800">
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4 md:col-span-2">
            <a href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                <PieChart className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Pie Chart Maker<span className="text-indigo-400">.org</span>
              </span>
            </a>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
              The premier free online <strong>pie chart maker with no sign up</strong> required. Create, customize, and download publication-ready pie and donut charts in vector SVG or high-resolution PNG with zero watermarks.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>100% Client-Side Privacy: Your data never leaves your browser.</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#tool-builder" className="hover:text-white transition">
                  Pie Chart Tool
                </a>
              </li>
              <li>
                <a href="#what-is-pie-chart-maker" className="hover:text-white transition">
                  What is a Pie Chart?
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition">
                  Features & Benefits
                </a>
              </li>
              <li>
                <a href="#how-to-use" className="hover:text-white transition">
                  How to Use Guide
                </a>
              </li>
              <li>
                <a href="#best-practices" className="hover:text-white transition">
                  Best Practices
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition">
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Tools & Keywords */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Chart Formats
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#tool-builder" className="hover:text-white transition">
                  Classic 2D Pie Chart
                </a>
              </li>
              <li>
                <a href="#tool-builder" className="hover:text-white transition">
                  Modern Donut Chart Maker
                </a>
              </li>
              <li>
                <a href="#tool-builder" className="hover:text-white transition">
                  Semi-Circle 180° Gauge
                </a>
              </li>
              <li>
                <a href="#tool-builder" className="hover:text-white transition">
                  3D Soft Shadow Pie Chart
                </a>
              </li>
              <li>
                <a href="#tool-builder" className="hover:text-white transition">
                  High-Res PNG & Vector SVG Export
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © 2026 <span className="text-slate-400 font-semibold">Pie Chart Maker</span> (pie-chart-maker.org). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>No Cookies • No Tracker • Instant Generation</span>
            <a href="/sitemap.xml" className="hover:text-slate-400 transition">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
