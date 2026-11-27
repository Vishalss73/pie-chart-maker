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
  ScatterChart as ScatterIcon,
  Lightbulb,
} from 'lucide-react';

const SCATTER_FAQS = [
  {
    question: 'What is a Scatter Chart Maker and what does it display?',
    answer:
      'A Scatter Chart Maker (also known as a scatter plot generator or XY plot tool) plots pairs of numerical observations on horizontal (X) and vertical (Y) axes. It is the fundamental statistical graphic used to discover relationships, patterns, clusters, and correlations between two continuous variables.',
  },
  {
    question: 'What does the linear regression trendline show?',
    answer:
      'The linear regression trendline calculates the "line of best fit" mathematically using the formula y = mx + b. It indicates the general directional relationship between your X and Y variables, accompanied by the R² coefficient of determination showing how closely the data adheres to the trend.',
  },
  {
    question: 'Is this scatter chart maker free with no sign up required?',
    answer:
      'Yes! There is zero sign up, no email capture, and no fee. You can enter coordinate pairs, adjust dot sizing and colors, calculate trendlines, and export watermark-free PNG and vector SVG graphics immediately.',
  },
  {
    question: 'Can I import XY coordinates from Microsoft Excel or CSV?',
    answer:
      'Yes. Click the "Paste CSV / Excel" button in the Data tab. You can paste two or three columns (X, Y, and optional Label) directly from your spreadsheet to plot all points instantly.',
  },
  {
    question: 'How do I know if my data shows a positive or negative correlation?',
    answer:
      'In a positive correlation, as X increases, Y also increases (the trendline slopes upward to the right, e.g. ad spend vs revenue). In a negative correlation, as X increases, Y decreases (the trendline slopes downward, e.g. speed vs commute time). If points are randomly dispersed, there is no correlation.',
  },
  {
    question: 'Can I download the chart as an SVG vector or transparent PNG?',
    answer:
      'Yes. You can export scalable vector SVG files that remain crystal clear at any zoom level, or download high-resolution 2x PNG images with transparent backgrounds for PowerPoint, Keynote, or research papers.',
  },
  {
    question: 'Are there any watermarks or usage restrictions on exported scatter plots?',
    answer:
      'Zero watermarks. Every exported image and vector graphic is 100% clean and free for commercial and academic publications.',
  },
];

export default function ScatterChartSEO() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <article className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 text-slate-800">
      {/* What is Scatter Chart Maker */}
      <section className="space-y-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Statistical Correlation Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            What is a Scatter Chart Maker?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            A <strong>Scatter Chart Maker</strong> (or scatter plot creator) plots two numerical variables against each other as independent points on Cartesian coordinates. By analyzing the dispersion and direction of points, researchers, economists, and data analysts can immediately identify correlations, outliers, and distribution clusters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <ScatterIcon className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">XY Correlation Detection</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Visualize whether an independent variable on the X-axis exerts a measurable influence on a dependent variable on the Y-axis.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              y=mx+b
            </div>
            <h3 className="text-base font-bold text-slate-900">Live Regression & R²</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Automatic mathematical calculation of the line of best fit and R² goodness-of-fit indicator in real time.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              ⚡
            </div>
            <h3 className="text-base font-bold text-slate-900">No Sign Up Required</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Instant in-browser plotting with complete privacy. No account creation, passwords, or watermarks.
            </p>
          </div>
        </div>
      </section>

      {/* Understanding Correlations */}
      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Interpreting Scatter Plot Correlation Patterns
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-2">
            <h3 className="text-base font-bold text-emerald-950">Positive Correlation</h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              As the X variable increases, the Y variable also increases. Points slope from bottom-left to top-right (e.g. Study Time vs Test Score, Marketing Spend vs Sales).
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-rose-50/50 border border-rose-200 space-y-2">
            <h3 className="text-base font-bold text-rose-950">Negative Correlation</h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              As the X variable increases, the Y variable decreases. Points slope downward from top-left to bottom-right (e.g. Vehicle Weight vs Fuel Efficiency).
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 className="text-base font-bold text-slate-900">Zero / No Correlation</h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Points are scattered randomly across the chart with no discernable slope (e.g. Shoe Size vs Intelligence Quotient), indicating independence.
            </p>
          </div>
        </div>
      </section>

      {/* Step by Step */}
      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          How to Plot a Scatter Chart Online
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 1</span>
            <h4 className="font-bold text-slate-900 text-sm">Add Coordinates (X, Y)</h4>
            <p className="text-xs text-slate-600">Enter numbers for X and Y paired variables or paste two columns from Excel.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 2</span>
            <h4 className="font-bold text-slate-900 text-sm">Enable Trendline</h4>
            <p className="text-xs text-slate-600">Turn on the regression line to view slope and R² fit statistics.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 3</span>
            <h4 className="font-bold text-slate-900 text-sm">Label Axes</h4>
            <p className="text-xs text-slate-600">Add descriptive titles for your X-axis and Y-axis units.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Step 4</span>
            <h4 className="font-bold text-slate-900 text-sm">Export Crisp Image</h4>
            <p className="text-xs text-slate-600">Download clean vector SVG or high-res PNG without watermarks.</p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3 max-w-4xl">
          {SCATTER_FAQS.map((faq, index) => {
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
