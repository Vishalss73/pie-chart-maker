import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import LineGraphMaker from '@/components/LineGraphMaker';
import LineGraphSEO from '@/components/LineGraphSEO';
import Footer from '@/components/Footer';
import { LineChart as LineChartIcon, CheckCircle, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Line Graph Maker – Free Online Line Chart Generator (No Sign Up)',
  description:
    'Free online line graph maker with no sign up required. Plot trends over time, customize smooth Bézier curves, enable gradient area fills, and download high-res PNG & SVG with no watermarks.',
  keywords: [
    'line graph maker',
    'line chart maker',
    'line graph generator',
    'free line chart creator',
    'line graph maker no sign up',
    'area chart maker',
    'trend graph generator',
    'online line graph tool',
  ],
  alternates: {
    canonical: 'https://pie-chart-maker.org/line-graph-maker',
  },
  openGraph: {
    title: 'Line Graph Maker – Free Online Line Chart Generator (No Sign Up)',
    description:
      'Plot and export publication-ready line graphs and area charts in seconds with zero sign up required. 100% free with clean vector SVG and PNG downloads.',
    url: 'https://pie-chart-maker.org/line-graph-maker',
    siteName: 'Pie Chart Maker',
    locale: 'en_US',
    type: 'website',
  },
};

export default function LineGraphPage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Line Graph Maker',
    url: 'https://pie-chart-maker.org/line-graph-maker',
    description:
      'Free online line graph maker with no sign up required. Create smooth line charts and area charts with vector SVG export.',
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
              <span>Line Graph Maker No Sign Up — 100% Free & Private</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight">
              Free Online <span className="text-indigo-600">Line Graph Maker</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Plot trends, revenues, and time-series data with smooth Bézier splines, area gradient fills, and watermark-free SVG & PNG downloads.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-700">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                No Sign Up Required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                Smooth Bézier Curves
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

        <LineGraphMaker />
        <LineGraphSEO />
      </main>

      <Footer />
    </div>
  );
}
