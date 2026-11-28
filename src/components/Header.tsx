'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  PieChart,
  BarChart3,
  LineChart,
  CircleDot,
  ScatterChart as ScatterIcon,
  ChevronDown,
  ShieldCheck,
  ArrowRight,
  Menu,
  X,
  Sparkles,
  Zap,
  BookOpen,
} from 'lucide-react';

const CHART_TOOLS = [
  {
    name: 'Pie Chart Maker',
    shortName: 'Pie Chart',
    href: '/',
    icon: PieChart,
    badge: 'Popular',
    desc: 'Classic circular slices showing proportions of a whole',
    color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
  },
  {
    name: 'Doughnut Chart Maker',
    shortName: 'Doughnut Chart',
    href: '/doughnut-chart-maker',
    icon: CircleDot,
    badge: 'Trending',
    desc: 'Modern ring cutout with customizable center KPI metric',
    color: 'text-cyan-600 bg-cyan-50 border-cyan-200',
  },
  {
    name: 'Bar Graph Maker',
    shortName: 'Bar Graph',
    href: '/bar-graph-maker',
    icon: BarChart3,
    badge: 'Essential',
    desc: 'Vertical columns and horizontal comparison bars',
    color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  },
  {
    name: 'Line Graph Maker',
    shortName: 'Line Graph',
    href: '/line-graph-maker',
    icon: LineChart,
    badge: 'Time-Series',
    desc: 'Smooth Bézier curves and area gradients for trends',
    color: 'text-amber-600 bg-amber-50 border-amber-200',
  },
  {
    name: 'Scatter Chart Maker',
    shortName: 'Scatter Plot',
    href: '/scatter-chart-maker',
    icon: ScatterIcon,
    badge: 'Statistics',
    desc: 'XY coordinates with linear regression trendlines & R²',
    color: 'text-rose-600 bg-rose-50 border-rose-200',
  },
];

export default function Header() {
  const pathname = usePathname();
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Helper to check active route
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 group transition-transform duration-200 hover:scale-[1.01] shrink-0"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-indigo-100 group-hover:shadow-indigo-200 transition shrink-0">
              <PieChart className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:rotate-45" />
            </div>
            <div>
              <span className="text-base sm:text-xl font-black tracking-tight text-slate-900 flex items-center whitespace-nowrap">
                Pie Chart Maker<span className="text-indigo-600">.org</span>
              </span>
              <span className="hidden sm:block text-[11px] font-semibold text-slate-500 -mt-0.5">
                Free Online Chart & Graph Generators
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-semibold text-slate-600">
            {/* All Tools Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setToolsDropdownOpen(true)}
              onMouseLeave={() => setToolsDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setToolsDropdownOpen(!toolsDropdownOpen)}
                className={`flex items-center gap-1.5 py-2 px-3 rounded-xl transition cursor-pointer font-bold ${
                  toolsDropdownOpen
                    ? 'text-indigo-600 bg-indigo-50/70'
                    : 'text-slate-700 hover:text-indigo-600 hover:bg-slate-50'
                }`}
                aria-expanded={toolsDropdownOpen}
              >
                <span>All Chart Tools</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    toolsDropdownOpen ? 'rotate-180 text-indigo-600' : ''
                  }`}
                />
              </button>

              {/* Desktop Dropdown Panel */}
              {toolsDropdownOpen && (
                <div className="absolute top-full left-0 w-84 bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-2.5 space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 flex items-center justify-between">
                    <span>Available Free Generators</span>
                    <span className="text-emerald-600 font-semibold lowercase">no sign up</span>
                  </div>

                  {CHART_TOOLS.map((tool) => {
                    const Icon = tool.icon;
                    const active = isActive(tool.href);
                    return (
                      <Link
                        key={tool.href}
                        href={tool.href}
                        onClick={() => setToolsDropdownOpen(false)}
                        className={`flex items-start gap-3 p-2.5 rounded-xl transition group ${
                          active
                            ? 'bg-indigo-50/80 text-indigo-700 border border-indigo-100'
                            : 'hover:bg-slate-50 text-slate-700 hover:text-indigo-600'
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition ${
                            active
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-slate-100 text-slate-600 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 truncate">
                              {tool.name}
                            </span>
                            <span className="text-[10px] font-medium px-1.5 py-0.2 rounded bg-slate-100 text-slate-500">
                              {tool.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-tight mt-0.5 line-clamp-1">
                            {tool.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/blog/"
              className={`hover:text-indigo-600 transition ${
                pathname.startsWith('/blog') ? 'text-indigo-600 font-bold' : ''
              }`}
            >
              Blog & Guides
            </Link>
            <Link href="/#how-to-use" className="hover:text-indigo-600 transition">
              How to Use
            </Link>
            <Link href="/#features" className="hover:text-indigo-600 transition">
              Features
            </Link>
            <Link href="/#faq" className="hover:text-indigo-600 transition">
              FAQ
            </Link>
          </nav>

          {/* Action Area & Mobile Hamburger Button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Free Badge */}
            <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200/80">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% Free • No Sign Up</span>
            </div>

            {/* Create CTA (Hidden on tiny mobile screens to avoid wrapping, visible in mobile drawer & on sm+) */}
            <Link
              href="/#tool-builder"
              className="hidden sm:inline-flex items-center gap-1.5 sm:gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl shadow-md shadow-indigo-100 transition-all hover:shadow-indigo-200 whitespace-nowrap"
            >
              <span>Create Chart</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:text-indigo-600 hover:bg-slate-100 transition cursor-pointer shrink-0"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Tools Pills Bar (Visible on all devices, scrollable horizontally on mobile) */}
      <div className="border-t border-slate-100 bg-slate-50/70 py-2 px-4 sm:px-6 lg:px-8 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 sm:gap-2 min-w-max">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1 hidden sm:inline">
            Quick Tools:
          </span>

          {CHART_TOOLS.map((tool) => {
            const Icon = tool.icon;
            const active = isActive(tool.href);
            return (
              <Link
                key={`sub-${tool.href}`}
                href={tool.href}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'bg-indigo-600 text-white shadow-xs font-bold'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-indigo-600'}`} />
                <span>{tool.shortName}</span>
              </Link>
            );
          })}

          <Link
            href="/blog/"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              pathname.startsWith('/blog')
                ? 'bg-indigo-600 text-white shadow-xs font-bold'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80 hover:border-slate-300'
            }`}
          >
            <BookOpen className={`w-3.5 h-3.5 ${pathname.startsWith('/blog') ? 'text-white' : 'text-indigo-600'}`} />
            <span>Blog & Guides</span>
          </Link>
        </div>
      </div>

      {/* Mobile Drawer Menu (When Hamburger is Clicked) */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/98 backdrop-blur-lg px-4 pt-3 pb-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200 shadow-2xl">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 pt-1">
            Choose a Free Chart Maker
          </div>

          <div className="space-y-1.5">
            {CHART_TOOLS.map((tool) => {
              const Icon = tool.icon;
              const active = isActive(tool.href);
              return (
                <Link
                  key={`mob-${tool.href}`}
                  href={tool.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 p-2.5 rounded-xl transition ${
                    active
                      ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200'
                      : 'text-slate-800 hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      active ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-indigo-600'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold">{tool.name}</div>
                    <div className="text-[11px] text-slate-500 truncate">{tool.desc}</div>
                  </div>
                  {active && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                      Active
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2 text-xs font-semibold text-slate-600 px-2">
            <Link
              href="/blog/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-indigo-600 flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-600" />
                <span>Blog & Educational Guides</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                6 Guides
              </span>
            </Link>
            <Link
              href="/#how-to-use"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-indigo-600"
            >
              How to Use Guide
            </Link>
            <Link
              href="/#features"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-indigo-600"
            >
              Features & Benefits
            </Link>
            <Link
              href="/#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-indigo-600"
            >
              Frequently Asked Questions (FAQ)
            </Link>
          </div>

          <div className="pt-2">
            <Link
              href="/#tool-builder"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold text-xs py-3 rounded-xl shadow-md"
            >
              <span>Start Making Chart (No Sign Up)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
