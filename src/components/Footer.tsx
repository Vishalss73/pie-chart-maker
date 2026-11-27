import React from 'react';
import Link from 'next/link';
import { PieChart, ShieldCheck, BookOpen, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blogPosts';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                <PieChart className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Pie Chart Maker<span className="text-indigo-400">.org</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              The premier free online <strong>pie chart maker with no sign up</strong> required. Create, customize, and download publication-ready pie and donut charts in vector SVG or high-resolution PNG with zero watermarks.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>100% Client-Side Privacy: Your data never leaves your browser.</span>
            </div>
          </div>

          {/* Column 2: Free Chart Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Free Chart Generators
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition flex items-center gap-1.5">
                  <span>Pie Chart Maker (No Sign Up)</span>
                </Link>
              </li>
              <li>
                <Link href="/doughnut-chart-maker/" className="hover:text-white transition">
                  Doughnut Chart Maker
                </Link>
              </li>
              <li>
                <Link href="/bar-graph-maker/" className="hover:text-white transition">
                  Bar Graph Maker
                </Link>
              </li>
              <li>
                <Link href="/line-graph-maker/" className="hover:text-white transition">
                  Line Graph Maker
                </Link>
              </li>
              <li>
                <Link href="/scatter-chart-maker/" className="hover:text-white transition">
                  Scatter Chart Maker
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Blog & Educational Guides */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Guides & Articles
              </h4>
              <Link href="/blog/" className="text-[11px] text-indigo-400 hover:text-indigo-300 font-semibold">
                View All →
              </Link>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              {BLOG_POSTS.slice(0, 5).map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="hover:text-white transition line-clamp-1"
                    title={post.title}
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/blog/"
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1 mt-1"
                >
                  <BookOpen className="w-3 h-3" />
                  <span>Browse All Visualization Guides</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Navigation & Help */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Resources & FAQs
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <Link href="/#tool-builder" className="hover:text-white transition">
                  Instant Tool Builder
                </Link>
              </li>
              <li>
                <Link href="/#what-is-pie-chart-maker" className="hover:text-white transition">
                  What is a Pie Chart?
                </Link>
              </li>
              <li>
                <Link href="/#features" className="hover:text-white transition">
                  Features & Vector Exports
                </Link>
              </li>
              <li>
                <Link href="/#how-to-use" className="hover:text-white transition">
                  3-Step Tutorial
                </Link>
              </li>
              <li>
                <Link href="/#best-practices" className="hover:text-white transition">
                  Data Viz Best Practices
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white transition">
                  Frequently Asked Questions
                </Link>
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
            <span>No Cookies • No Tracker • Instant Client-Side Generation</span>
            <Link href="/sitemap.xml" className="hover:text-slate-400 transition">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
