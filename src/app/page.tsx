import React from 'react';
import Header from '@/components/Header';
import PieChartMaker from '@/components/PieChartMaker';
import SEOContent from '@/components/SEOContent';
import Footer from '@/components/Footer';
import {
  ShieldCheck,
  Zap,
  Download,
  Sparkles,
  PieChart as PieIcon,
  CheckCircle,
} from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      {/* Top Header Navigation */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1 bg-slate-50">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-b from-indigo-50/60 via-slate-50 to-slate-50 pt-8 pb-2 sm:pt-12 sm:pb-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            {/* Top Keyword Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs sm:text-sm font-semibold border border-indigo-200/60 shadow-xs">
              <Zap className="w-4 h-4 text-indigo-600" />
              <span>Pie Chart Maker No Sign Up — Instant Free Generator</span>
            </div>

            {/* Main H1 */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight">
              Free Online <span className="text-indigo-600">Pie Chart Maker</span> & Donut Generator
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Design, customize, and export high-resolution pie and donut charts in seconds.
              No account creation, no watermarks, and 100% private in-browser generation.
            </p>

            {/* Trust Highlights Checklist */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-700">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                No Sign Up Required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                100% Free Forever
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                Zero Watermarks
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                SVG & Ultra-HD PNG Export
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                Excel / CSV Import
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Tool Section */}
        <PieChartMaker />

        {/* Detailed High-Quality SEO Content & FAQs */}
        <SEOContent />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
