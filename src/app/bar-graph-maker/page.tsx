import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import BarGraphMaker from '@/components/BarGraphMaker';
import BarGraphSEO from '@/components/BarGraphSEO';
import Footer from '@/components/Footer';
import { BarChart3, CheckCircle, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Bar Graph Maker – Free Online Bar Chart Generator (No Sign Up)',
  description:
    'Free online bar graph maker with no sign up required. Create vertical column charts and horizontal bar graphs, customize colors, and export high-res PNG & SVG with no watermarks.',
  keywords: [
    'bar graph maker',
    'bar chart maker',
    'bar graph generator',
    'free bar chart creator',
    'bar graph maker no sign up',
    'horizontal bar chart maker',
    'column chart generator',
    'online bar graph tool',
  ],
  alternates: {
    canonical: 'https://pie-chart-maker.org/bar-graph-maker',
  },
  openGraph: {
    title: 'Bar Graph Maker – Free Online Bar Chart Generator (No Sign Up)',
    description:
      'Create and download professional vertical and horizontal bar graphs in seconds with zero sign up required. 100% free with clean SVG and PNG exports.',
    url: 'https://pie-chart-maker.org/bar-graph-maker',
    siteName: 'Pie Chart Maker',
    locale: 'en_US',
    type: 'website',
  },
};

export default function BarGraphPage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Bar Graph Maker',
    url: 'https://pie-chart-maker.org/bar-graph-maker',
    description:
      'Free online bar graph maker with no sign up required. Build vertical and horizontal bar charts with vector SVG export.',
    applicationCategory: 'DesignApplication',
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'USD',
    },
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <Header />

      <main className="flex-1 bg-slate-50">
        <div className="relative overflow-hidden bg-gradient-to-b from-indigo-50/60 via-slate-50 to-slate-50 pt-8 pb-2 sm:pt-12 sm:pb-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs sm:text-sm font-semibold border border-indigo-200/60 shadow-xs">
              <Zap className="w-4 h-4 text-indigo-600" />
              <span>Bar Graph Maker No Sign Up — 100% Free & Private</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight">
              Free Online <span className="text-indigo-600">Bar Graph Maker</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Design publication-ready vertical column and horizontal bar charts in seconds.
              No account creation, no watermarks, and 100% private in-browser generation.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-700">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                No Sign Up Required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                Vertical & Horizontal Modes
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                Zero Watermarks
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                Vector SVG & PNG Export
              </span>
            </div>
          </div>
        </div>

        <BarGraphMaker />
        <BarGraphSEO />
      </main>

      <Footer />
    </div>
  );
}
