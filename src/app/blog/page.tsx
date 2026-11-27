import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BLOG_POSTS } from '@/data/blogPosts';
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  PieChart,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog – Pie Chart Maker Guides, Tutorials & Data Visualization Tips',
  description:
    'Explore in-depth tutorials, guides, and best practices for creating accurate pie charts, donut charts, and statistical graphics. Free tips for presentations and research.',
  alternates: {
    canonical: 'https://pie-chart-maker.org/blog',
  },
  openGraph: {
    title: 'Blog – Pie Chart Maker Guides & Tutorials',
    description:
      'Learn how to design clear, accurate pie and donut charts with percentages, avoid common visual errors, and export presentation-ready graphics.',
    url: 'https://pie-chart-maker.org/blog',
    siteName: 'Pie Chart Maker',
    locale: 'en_US',
    type: 'website',
  },
};

export default function BlogIndexPage() {
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Pie Chart Maker Blog',
    url: 'https://pie-chart-maker.org/blog',
    description:
      'Guides, tutorials, and best practices for creating accurate pie charts and data graphics.',
    blogPost: BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.metaDescription,
      url: `https://pie-chart-maker.org/blog/${post.slug}`,
      datePublished: post.publishDate,
      author: {
        '@type': 'Person',
        name: post.author.name,
      },
    })),
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <Header />

      <main className="flex-1 bg-slate-50">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-b from-indigo-50/60 via-slate-50 to-slate-50 pt-10 pb-8 sm:pt-14 sm:pb-12 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs sm:text-sm font-semibold border border-indigo-200/60 shadow-xs">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>Data Storytelling & Visualization Insights</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight max-w-3xl mx-auto leading-tight">
              Pie Chart Maker <span className="text-indigo-600">Blog & Guides</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Master the art of circular data visualization. Learn percentage calculations, best practices, and how to create clean, presentation-ready charts.
            </p>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group hover:border-indigo-300"
              >
                {/* Card Header Banner */}
                <div className="h-44 bg-gradient-to-br from-indigo-50 via-slate-50 to-sky-50 p-6 flex flex-col justify-between border-b border-slate-100 relative overflow-hidden">
                  <div className="flex items-center justify-between z-10">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-indigo-700 shadow-xs border border-indigo-100">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-slate-500 bg-white/80 px-2 py-0.5 rounded-md">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Decorative Icon */}
                  <div className="absolute -bottom-6 -right-6 text-indigo-200/60 group-hover:text-indigo-300/80 transition-colors">
                    <PieChart className="w-32 h-32" />
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 z-10">
                    <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{post.publishDate}</span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Footer Meta */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="block font-bold text-slate-800">{post.author.name}</span>
                      <span className="block text-slate-400 text-[11px]">{post.author.role}</span>
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 font-bold text-indigo-600 hover:text-indigo-800 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Fast CTA Box */}
          <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/30 text-indigo-200 text-xs font-bold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Ready to Create Your Chart?</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Make Your Pie Chart Online in Seconds
              </h3>
              <p className="text-sm text-indigo-200 max-w-xl">
                No sign up required, zero watermarks, and 100% private in-browser generation.
              </p>
            </div>

            <Link
              href="/#tool-builder"
              className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition shrink-0"
            >
              <span>Launch Free Tool</span>
              <ArrowRight className="w-4 h-4 text-indigo-600" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
