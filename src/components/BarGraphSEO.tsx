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
  Palette,
  ChevronDown,
  BarChart3,
  Lightbulb,
} from 'lucide-react';

const BAR_FAQS = [
  {
    question: 'What is a Bar Graph Maker and what can I create with it?',
    answer:
      'A Bar Graph Maker is an online visualization tool that renders discrete categorical metrics as rectangular bars with lengths proportional to their values. You can create both vertical column graphs and horizontal bar charts with custom colors, rounded corners, and gridlines.',
  },
  {
    question: 'Should I choose a vertical column chart or a horizontal bar chart?',
    answer:
      'Choose a vertical column chart when presenting time-ordered data (e.g. Q1 to Q4, months, or years). Choose a horizontal bar chart when comparing many items (8 or more) or when category names are long sentences or titles, as horizontal bars leave ample room for readable text along the Y-axis.',
  },
  {
    question: 'Is this bar graph generator completely free with no sign up required?',
    answer:
      'Yes! There is zero sign up, no email verification, and no account creation. You can enter your figures, customize formatting, and download high-resolution PNG or vector SVG charts instantly.',
  },
  {
    question: 'Can I export my bar chart as an SVG vector or transparent PNG?',
    answer:
      'Yes. You can download crisp vector SVG files (lossless at any display resolution) or 2x HD PNG images with transparent backgrounds for seamless embedding in PowerPoint, Keynote, Google Slides, or Figma.',
  },
  {
    question: 'Can I import data from Microsoft Excel or CSV spreadsheets?',
    answer:
      'Yes! Click the "Paste CSV / Excel" button in the Data tab, paste two columns of data (Category, Value) copied directly from your spreadsheet, and the chart will update automatically.',
  },
  {
    question: 'Why is it important for the numerical axis to start at zero?',
    answer:
      'In bar charts, the viewer visualizes value by comparing the total physical length of each bar. If the baseline does not start at zero (a truncated axis), small differences appear artificially exaggerated, misleading your audience.',
  },
  {
    question: 'Are there any watermarks or branding on downloaded charts?',
    answer:
      'No. Every exported bar graph is 100% clean and free of watermarks or logos, fully cleared for commercial and academic publishing.',
  },
];

export default function BarGraphSEO() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <article className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 text-slate-800">
      {/* What is Bar Graph Maker */}
      <section className="space-y-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Comprehensive Bar Chart Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            What is a Bar Graph Maker?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            A <strong>Bar Graph Maker</strong> (also called a bar chart generator or column graph creator) is an intuitive tool that plots categorical data using rectangular bars. The height or width of each bar corresponds directly to its numerical quantity, making it the world standard for comparing distinct items, ranking leaders, and measuring growth milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Dual Orientations</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Switch in 1 click between vertical columns and horizontal bars depending on your label length and data structure.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              0-100
            </div>
            <h3 className="text-base font-bold text-slate-900">Truthful Scaling</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Automatic zero-baseline scaling prevents distorted optical illusions, presenting honest comparisons to stakeholders.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              ⚡
            </div>
            <h3 className="text-base font-bold text-slate-900">Zero Sign Up Friction</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Instant in-browser rendering with zero email requirements, subscriptions, or watermarks.
            </p>
          </div>
        </div>
      </section>

      {/* Horizontal vs Vertical */}
      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Vertical Column Charts vs Horizontal Bar Graphs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-indigo-50/50 border border-indigo-200 space-y-3">
            <h3 className="text-lg font-bold text-indigo-950">Use Vertical Columns When:</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Showing chronological time periods (Q1, Q2, Q3, Q4 or months).</li>
              <li>• Category labels are concise (e.g. 1-2 words).</li>
              <li>• You have fewer than 8 categories to compare.</li>
              <li>• Communicating positive and negative change around a baseline.</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h3 className="text-lg font-bold text-slate-900">Use Horizontal Bars When:</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Category labels are lengthy phrases, survey questions, or person names.</li>
              <li>• Ranking lists (e.g. Top 10 countries, products, or languages).</li>
              <li>• You have 8 or more items to compare without overcrowding.</li>
              <li>• Viewing on mobile screens where vertical scrolling feels natural.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Step by Step */}
      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          How to Create a Bar Graph Online
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 1</span>
            <h4 className="font-bold text-slate-900 text-sm">Add Categories & Values</h4>
            <p className="text-xs text-slate-600">Enter labels and numerical amounts or import spreadsheet columns.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 2</span>
            <h4 className="font-bold text-slate-900 text-sm">Select Orientation</h4>
            <p className="text-xs text-slate-600">Toggle between vertical column chart or horizontal bar layout.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 3</span>
            <h4 className="font-bold text-slate-900 text-sm">Style & Format</h4>
            <p className="text-xs text-slate-600">Customize corner radius, bar gap, colors, and value prefixes.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 4</span>
            <h4 className="font-bold text-slate-900 text-sm">Export Without Watermark</h4>
            <p className="text-xs text-slate-600">Download PNG, vector SVG, or copy the image directly to your clipboard.</p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3 max-w-4xl">
          {BAR_FAQS.map((faq, index) => {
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
