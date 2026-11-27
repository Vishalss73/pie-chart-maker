import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import DoughnutChartMaker from '@/components/DoughnutChartMaker';
import DoughnutChartSEO from '@/components/DoughnutChartSEO';
import Footer from '@/components/Footer';
import { CircleDot, CheckCircle, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Doughnut Chart Maker – Free Online Donut Chart Generator (No Sign Up)',
  description:
    'Free online doughnut chart maker with no sign up required. Create modern donut charts with custom center metrics, adjust cutout radius, and download high-res PNG & vector SVG with no watermarks.',
  keywords: [
    'doughnut chart maker',
    'donut chart maker',
    'doughnut chart generator',
    'donut chart generator no sign up',
    'free donut chart creator',
    'online doughnut chart tool',
    'create donut chart online',
    'donut chart transparent background',
  ],
  alternates: {
    canonical: 'https://pie-chart-maker.org/doughnut-chart-maker',
  },
  openGraph: {
    title: 'Doughnut Chart Maker – Free Online Donut Chart Generator (No Sign Up)',
    description:
      'Generate stunning doughnut charts in seconds with zero sign up required. 100% private in-browser tool with watermark-free SVG and PNG downloads.',
    url: 'https://pie-chart-maker.org/doughnut-chart-maker',
    siteName: 'Pie Chart Maker',
    locale: 'en_US',
    type: 'website',
  },
};

export default function DoughnutChartPage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Doughnut Chart Maker',
    url: 'https://pie-chart-maker.org/doughnut-chart-maker',
    description:
      'Free online doughnut chart generator with no sign up required. Create custom donut charts with center metrics and vector SVG export.',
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
              <span>Doughnut Chart Maker No Sign Up — 100% Free & Private</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight">
              Free Online <span className="text-indigo-600">Doughnut Chart Maker</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Build modern donut charts with custom center KPIs, adjustable hole cutout ratios, and instant watermark-free PNG & vector SVG downloads.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-700">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                No Sign Up Required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                Custom Center Metric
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

        <DoughnutChartMaker />
        <DoughnutChartSEO />
      </main>

      <Footer />
    </div>
  );
}
