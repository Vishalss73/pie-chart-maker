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
  Layers,
  CircleDot,
  Lightbulb,
  Lock,
} from 'lucide-react';

const DOUGHNUT_FAQS = [
  {
    question: 'What is a Doughnut Chart Maker and how is it used?',
    answer:
      'A Doughnut Chart Maker (also spelled donut chart maker) is an online data visualization tool that renders proportional categories as arc segments around a hollow circular ring. The center cutout provides a dedicated space to display key metrics such as total sum, primary percentage, or target indicators.',
  },
  {
    question: 'What is the main difference between a pie chart and a doughnut chart?',
    answer:
      'While both charts display parts of a whole, a doughnut chart de-emphasizes the center angle and directs the viewer’s eye along the perimeter arc length. Furthermore, the hollow center allows you to display summary figures or total metrics directly inside the graphic, improving information density without cluttering.',
  },
  {
    question: 'Is this doughnut chart maker really free with no sign up?',
    answer:
      'Yes, 100% free with no sign up, email, or registration required. You can customize slice categories, adjust inner hole size, change color themes, and export high-resolution PNG or vector SVG files with zero watermarks.',
  },
  {
    question: 'Can I customize the size of the center cutout hole?',
    answer:
      'Yes! Use the inner hole size slider in the "Center & 3D" settings tab to adjust the cutout radius from 25% (thin center hole) up to 78% (slender ring). You can also toggle the center KPI title and subtitle on or off.',
  },
  {
    question: 'How do I download my doughnut chart with a transparent background?',
    answer:
      'In the "Center & 3D" tab, toggle on "Transparent Background". When you download the chart as a PNG or SVG, the background will be transparent, allowing you to embed it cleanly on dark presentation slides or landing pages.',
  },
  {
    question: 'Can I import data from Excel or Google Sheets into this doughnut chart generator?',
    answer:
      'Yes. Click the "Paste CSV / Excel" button in the Data tab. You can paste two columns (Category, Value) directly from Microsoft Excel, Google Sheets, or CSV files to generate your doughnut chart immediately.',
  },
  {
    question: 'Are there any watermarks or copyright restrictions on exported charts?',
    answer:
      'None. Every exported image and vector graphic is 100% watermark-free and completely licensed for your personal and commercial use in pitch decks, books, blogs, and reports.',
  },
];

export default function DoughnutChartSEO() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <article className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 text-slate-800">
      {/* What is Doughnut Chart Maker */}
      <section className="space-y-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Data Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            What is a Doughnut Chart Maker?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            A <strong>Doughnut Chart Maker</strong> is a specialized online graphic generator that turns categorical datasets into modern ring-shaped visual charts. By creating a hollow center inside a standard pie chart, doughnut charts focus reader attention on the proportional length of each outer arc while freeing up central real estate for primary KPI totals, completion percentages, or icons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <CircleDot className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Center Metric Hub</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Display total revenue, target attainment, or user counts right in the middle of the chart for immediate executive understanding.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              ✓
            </div>
            <h3 className="text-base font-bold text-slate-900">Lower Cognitive Fatigue</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Research in data perception shows viewers judge arc lengths more accurately than center angles, making doughnut charts easy to read.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              ⚡
            </div>
            <h3 className="text-base font-bold text-slate-900">No Sign Up Required</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Build and download professional doughnut charts in under 30 seconds with no account registration or watermarks.
            </p>
          </div>
        </div>
      </section>

      {/* Doughnut vs Pie Chart */}
      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Pie Chart vs Doughnut Chart: When to Use Each
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-indigo-50/50 border border-indigo-200 space-y-3">
            <h3 className="text-lg font-bold text-indigo-950">Choose a Doughnut Chart When:</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• You want to showcase an overall metric (e.g. $1.2M Total) in the middle.</li>
              <li>• You are designing modern executive dashboards or SaaS reporting cards.</li>
              <li>• You have 2 to 6 cleanly differentiated categories.</li>
              <li>• You want to layer multiple indicators or progress rings.</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h3 className="text-lg font-bold text-slate-900">Choose a Classic Pie Chart When:</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Comparing the visual wedge angle is critical to your presentation.</li>
              <li>• You have very few slices (2 or 3) where the entire circular surface area helps communicate volume.</li>
              <li>• Preparing traditional academic research papers and printed text textbooks.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Step by Step */}
      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          How to Create a Doughnut Chart (Step-by-Step)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 1</span>
            <h4 className="font-bold text-slate-900 text-sm">Enter Data Slices</h4>
            <p className="text-xs text-slate-600">Type category names and numerical values or paste tabular data directly from Excel.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 2</span>
            <h4 className="font-bold text-slate-900 text-sm">Tune Hole Cutout</h4>
            <p className="text-xs text-slate-600">Adjust the cutout percentage slider to create a thick or slender ring layout.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 3</span>
            <h4 className="font-bold text-slate-900 text-sm">Add Center KPI</h4>
            <p className="text-xs text-slate-600">Enter your total sum or headline goal directly in the center metric box.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 4</span>
            <h4 className="font-bold text-slate-900 text-sm">Download Free</h4>
            <p className="text-xs text-slate-600">Export high-resolution PNG or vector SVG with zero watermark.</p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3 max-w-4xl">
          {DOUGHNUT_FAQS.map((faq, index) => {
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
