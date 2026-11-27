'use client';

import React, { useState } from 'react';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Sparkles,
  Shield,
  Zap,
  Download,
  ChevronDown,
  LineChart as LineChartIcon,
  Lightbulb,
} from 'lucide-react';

const LINE_FAQS = [
  {
    question: 'What is a Line Graph Maker and what is it used for?',
    answer:
      'A Line Graph Maker is an online visualization tool that connects a series of ordered data points using straight segments or smooth Bézier curves. It is the gold standard for displaying trends, performance trajectories, revenue growth, and patterns across continuous time intervals (days, months, quarters, or years).',
  },
  {
    question: 'When should I choose a line graph over a bar chart?',
    answer:
      'Choose a line graph when your data is continuous and time-dependent (such as daily temperatures, quarterly sales growth, or stock prices), as human eyes naturally perceive line slopes as rates of change. Use a bar chart for discrete, non-temporal categories like departments or product types.',
  },
  {
    question: 'Is this line graph maker really free with no sign up required?',
    answer:
      'Yes, 100% free with no sign up, email address, or payment required. You can plot your data points, customize curve smoothness and gradient fills, and export high-resolution PNG or vector SVG files with zero watermarks.',
  },
  {
    question: 'What is the difference between a line graph and an area chart?',
    answer:
      'An area chart is simply a line graph with the region below the line filled with a color or gradient. Area charts emphasize the overall cumulative volume or magnitude of values beneath the trendline.',
  },
  {
    question: 'Can I export my line graph as a vector SVG or transparent PNG?',
    answer:
      'Yes! You can download clean SVG vector code that scales losslessly to any resolution (ideal for Adobe Illustrator, Figma, or print) or export 2x HD PNG images with transparent backgrounds.',
  },
  {
    question: 'Can I copy-paste data directly from Excel or Google Sheets?',
    answer:
      'Yes. Click the "Paste CSV / Excel" button in the Data tab. You can paste two columns (Time/Label, Value) copied directly from your spreadsheet, and the tool will plot your points instantly.',
  },
  {
    question: 'Can I use the generated line graphs for commercial reports and pitch decks?',
    answer:
      'Yes, absolutely. All generated graphs and charts are completely watermark-free and cleared for unrestricted personal, academic, and commercial use.',
  },
];

export default function LineGraphSEO() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <article className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 text-slate-800">
      {/* What is Line Graph Maker */}
      <section className="space-y-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Time-Series Visualization Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            What is a Line Graph Maker?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            A <strong>Line Graph Maker</strong> (also known as a line chart generator or trend graph creator) plots numeric observations along a chronological X-axis, joining markers with continuous lines. It allows executives, researchers, and students to quickly detect seasonality, acceleration, plateaus, and downturns across time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <LineChartIcon className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Bézier Wave Smoothing</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Toggle between mathematical straight segments and smooth natural cubic curves for modern aesthetic presentation.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              📈
            </div>
            <h3 className="text-base font-bold text-slate-900">Gradient Area Fills</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Convert any line chart into an area graph with soft gradient opacity highlights beneath the curve in 1 click.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              ⚡
            </div>
            <h3 className="text-base font-bold text-slate-900">No Sign Up Friction</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              100% in-browser generation with complete client-side data privacy and zero watermarks.
            </p>
          </div>
        </div>
      </section>

      {/* Best Practices */}
      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Line Graph Best Practices & Design Principles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-3">
            <h3 className="text-lg font-bold text-emerald-950">Recommended Practices:</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Maintain equal chronological time intervals along the horizontal axis.</li>
              <li>• Show distinct data points/dots so viewers can pinpoint exact measurements.</li>
              <li>• Use area fills when communicating total volume or volume under the curve.</li>
              <li>• Add value prefixes (e.g. $, €) to provide instant financial context.</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-rose-50/50 border border-rose-200 space-y-3">
            <h3 className="text-lg font-bold text-rose-950">Mistakes to Avoid:</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Plotting unordered categorical data (e.g. apple, banana, orange) on a line chart.</li>
              <li>• Overcrowding with more than 30 data points without adequate spacing.</li>
              <li>• Using confusing non-linear axis scaling that distorts slope perception.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Step by Step */}
      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          How to Plot a Line Graph Online
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 1</span>
            <h4 className="font-bold text-slate-900 text-sm">Input Coordinates</h4>
            <p className="text-xs text-slate-600">Enter chronological labels (months, dates) and corresponding numbers.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 2</span>
            <h4 className="font-bold text-slate-900 text-sm">Choose Smoothness</h4>
            <p className="text-xs text-slate-600">Toggle between straight line segments or smooth Bézier spline waves.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 3</span>
            <h4 className="font-bold text-slate-900 text-sm">Add Area Gradient</h4>
            <p className="text-xs text-slate-600">Optionally enable a modern translucent gradient fill beneath the curve.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 4</span>
            <h4 className="font-bold text-slate-900 text-sm">Download Lossless</h4>
            <p className="text-xs text-slate-600">Export high-res PNG or vector SVG with zero watermarks or branding.</p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3 max-w-4xl">
          {LINE_FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={index} className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-900 text-sm sm:text-base cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-indigo-600' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </article>
  );
}
