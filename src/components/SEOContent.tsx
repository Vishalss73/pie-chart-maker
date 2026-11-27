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
  FileSpreadsheet,
  Palette,
  Eye,
  Sliders,
  ChevronDown,
  Layers,
  BarChart3,
  Lightbulb,
  Lock,
  Share2,
} from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: 'What is a Pie Chart Maker and how does it work?',
    answer:
      'A Pie Chart Maker is a specialized online data visualization tool that converts numerical data and categories into proportional, circular statistical graphics (pie and donut charts). By entering your categories and values, the tool automatically calculates the percentage of each segment relative to the total sum and draws accurate circular arc slices using vector mathematics.',
  },
  {
    question: 'Is this pie chart maker really free with no sign up required?',
    answer:
      'Yes, absolutely. Our pie chart maker requires no sign up, no email address, and no account creation. You can open the page, enter your data, customize your colors and typography, and download your finished charts immediately. There are zero hidden fees, trial periods, or credit card requirements.',
  },
  {
    question: 'Will there be any watermark on my downloaded charts?',
    answer:
      'No. All exported charts—whether downloaded as high-resolution PNG images or scalable vector SVG files—are 100% clean and free of watermarks or branding. You have complete commercial and personal usage rights for pitch decks, academic journals, blogs, social media, and client deliverables.',
  },
  {
    question: 'Is my data secure and private when using this online tool?',
    answer:
      'Yes. Unlike traditional cloud tools that upload your sensitive spreadsheets to external servers, pie-chart-maker.org operates entirely client-side inside your browser runtime. None of your categories, financial figures, or confidential figures ever leave your local computer or smartphone.',
  },
  {
    question: 'How do I turn my pie chart into a modern donut chart?',
    answer:
      'To switch from a standard pie chart to a donut chart, click on the "Style & 3D" tab above the editor and select "Donut Chart". You can adjust the cutout inner radius slider (from 20% to 75%) and configure a custom center metric, such as total sum or revenue target.',
  },
  {
    question: 'Can I export my chart with a transparent background?',
    answer:
      'Yes. In the "Style & 3D" settings tab, simply toggle on "Transparent Background". When you download the chart as PNG or SVG, the background will be fully transparent, allowing seamless integration over dark slides, presentation templates, or website hero sections.',
  },
  {
    question: 'Can I import data directly from Microsoft Excel or Google Sheets?',
    answer:
      'Yes! Click the "Paste CSV / Excel" button in the Data Slices tab. You can copy two columns (Category and Value) directly from Excel, Google Sheets, or Apple Numbers, paste them into the import box, and our parser will instantly generate your chart.',
  },
  {
    question: 'How are percentages calculated if my values do not add up to 100?',
    answer:
      'You do not need to worry about manual percentage calculations. The generator sums up all entered numeric values automatically to find the total, and then computes each slice proportional percentage using the formula: (Slice Value / Total Sum) × 100%. You can enter raw dollar amounts, hour counts, metric tons, or population figures.',
  },
  {
    question: 'How many slices should I ideally include in a readable pie chart?',
    answer:
      'Data visualization best practices recommend keeping pie charts between 3 and 7 slices. If you have more than 7 categories, human visual perception struggles to compare slice angles accurately. For datasets with numerous small categories, group the smallest ones into an "Other" or "Miscellaneous" slice, or consider using a horizontal bar chart.',
  },
  {
    question: 'What resolution are the downloaded PNG files?',
    answer:
      'You can select between 1x (600px standard), 2x HD (1200px Retina display ready), and 4x Ultra HD (2400px print ready). For infinite resolution without pixelation at any scale, choose the "Download SVG" vector option.',
  },
];

export default function SEOContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <article className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20 text-slate-800">
      {/* SECTION 1: WHAT IS A PIE CHART MAKER */}
      <section id="what-is-pie-chart-maker" className="scroll-mt-24 space-y-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Comprehensive Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            What is a Pie Chart Maker?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            A <strong>Pie Chart Maker</strong> (also referred to as a <strong>pie chart generator</strong> or circular chart creator) is an intuitive digital visualization tool designed to transform raw tabular metrics into visually appealing, proportional circular graphs. Each slice of the circle illustrates a numerical proportion of the whole, providing immediate visual comprehension of market shares, budget distributions, survey responses, and resource allocations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-lg">
              360°
            </div>
            <h3 className="text-base font-bold text-slate-900">Proportional Arc Geometry</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every slice represents an arc angle calculated as{' '}
              <code className="text-xs bg-white px-1.5 py-0.5 rounded border border-slate-200">
                θ = (Value / Total) × 360°
              </code>
              . The generator handles this trigonometry in real time using vector math.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-lg">
              %
            </div>
            <h3 className="text-base font-bold text-slate-900">Automatic Percentage Normalization</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Whether your dataset adds up to 100, $50,000, or 8.4 million units, the tool automatically computes percentage contributions down to one decimal place.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-lg">
              ⚡
            </div>
            <h3 className="text-base font-bold text-slate-900">Zero Signup Friction</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Forget bloated enterprise spreadsheet software. Build production-grade presentation graphics directly in your browser without creating an account or paying a subscription.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: FEATURES OF PIE CHART MAKER */}
      <section id="features" className="scroll-mt-24 space-y-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>Why Choose pie-chart-maker.org</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Features of Our Pie Chart Maker
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Engineered for professionals, researchers, students, and content creators, our generator combines rapid editing with sophisticated design controls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Pie Chart Maker No Sign Up
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Time is precious. You should not have to provide your email address, confirm passwords, or endure promotional marketing just to create a chart. Our tool provides instant, unhindered access.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              100% Client-Side Privacy
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your sensitive business figures, salary breakdowns, and market metrics stay strictly within your browser. No data is stored, cached, or transmitted to remote servers.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              No Watermarks & 100% Free
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Export immaculate charts free of intrusive logos or watermarks. Every asset you generate is 100% yours to publish in academic journals, books, slide decks, and print.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Donut & Semi-Circle Modes
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Switch effortlessly between traditional 2D pie slices, modern donut cutout rings with customizable center metrics, and 180° semi-circle gauge visualizations.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Palette className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Curated Designer Palettes
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Choose from professionally calibrated color themes—including Modern Vibrant, Executive Navy, Pastel Dream, Warm Sunset, and Cyber Neon—or customize every slice individually.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              SVG, High-Res PNG & Clipboard
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Download lossless vector SVG files for design workflows, export 4x Ultra HD PNGs with optional transparent backgrounds, or copy the image directly to your clipboard in 1 click.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW TO USE THE PIE CHART GENERATOR */}
      <section id="how-to-use" className="scroll-mt-24 space-y-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Step-by-Step Tutorial</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            How to Use the Pie Chart Generator
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Creating a high-resolution pie chart takes less than 60 seconds. Follow these 4 straightforward steps:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Step 1 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden space-y-3">
            <span className="text-5xl font-black text-indigo-100 absolute -top-1 right-3 select-none">
              01
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
              1
            </div>
            <h3 className="text-base font-bold text-slate-900">Enter Your Data Slices</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Input category names and numeric values into the data table. Alternatively, click <strong>Paste CSV / Excel</strong> to import two columns of tabular data directly from your spreadsheets.
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden space-y-3">
            <span className="text-5xl font-black text-indigo-100 absolute -top-1 right-3 select-none">
              02
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
              2
            </div>
            <h3 className="text-base font-bold text-slate-900">Select Style & Colors</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Choose between Classic Pie, Donut Chart, or Semi-Circle. Select one of our harmonic color palettes or manually fine-tune the hex code color for each slice.
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden space-y-3">
            <span className="text-5xl font-black text-indigo-100 absolute -top-1 right-3 select-none">
              03
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
              3
            </div>
            <h3 className="text-base font-bold text-slate-900">Adjust Labels & Title</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Add your chart title and subtitle. Toggle between showing percentages, raw values, or both. Choose whether labels sit inside the slices or outside with leader lines.
            </p>
          </div>

          {/* Step 4 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden space-y-3">
            <span className="text-5xl font-black text-indigo-100 absolute -top-1 right-3 select-none">
              04
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
              4
            </div>
            <h3 className="text-base font-bold text-slate-900">Download Without Watermark</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Download as a crisp 2x or 4x PNG, grab the scalable vector SVG for Adobe Illustrator / Figma, or click <strong>Copy Image</strong> to paste directly into your presentation slides.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: BEST PRACTICES (WHEN TO USE & WHEN TO AVOID) */}
      <section id="best-practices" className="scroll-mt-24 space-y-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider mb-3">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Data Visualization Tips</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            When to Use a Pie Chart (and When to Avoid It)
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            While pie charts are among the most recognized data graphics in the world, applying them correctly ensures your audience grasps your insights instantly without cognitive overload.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Best Practices: DOs */}
          <div className="p-6 sm:p-8 rounded-2xl bg-emerald-50/40 border border-emerald-200 space-y-4">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-xl bg-emerald-600 text-white">
                <CheckCircle2 className="w-5 h-5" />
              </span>
              <h3 className="text-xl font-bold text-emerald-950">When You Should Use a Pie Chart</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span>
                  <strong>Parts-of-a-Whole Relationships:</strong> When categories naturally represent fractions of an absolute 100% total (e.g. departmental budget, demographic shares).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span>
                  <strong>Limited Categories (3 to 7 Slices):</strong> When you have between three and seven distinct segments so viewer eyes can easily discern slice proportions.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span>
                  <strong>Clear Asymmetry:</strong> When one or two dominant categories stand out clearly against smaller supporting categories.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span>
                  <strong>Executive & Pitch Summaries:</strong> When viewers need an intuitive, fast snapshot without reading granular axis tables.
                </span>
              </li>
            </ul>
          </div>

          {/* Best Practices: DONTs */}
          <div className="p-6 sm:p-8 rounded-2xl bg-rose-50/40 border border-rose-200 space-y-4">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-xl bg-rose-600 text-white">
                <XCircle className="w-5 h-5" />
              </span>
              <h3 className="text-xl font-bold text-rose-950">When to Avoid a Pie Chart</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <span className="text-rose-600 font-bold shrink-0">✗</span>
                <span>
                  <strong>Too Many Categories (Over 8 Slices):</strong> Having 15 tiny slices creates visual clutter and tiny unreadable slices. Consider a horizontal bar chart instead.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-600 font-bold shrink-0">✗</span>
                <span>
                  <strong>Time-Series Evolution:</strong> To show changes over months or years, use a line graph or stacked area chart, as human brains cannot track rotating slice angles across time periods.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-600 font-bold shrink-0">✗</span>
                <span>
                  <strong>Negative Values:</strong> Proportions cannot be less than zero. If your dataset contains negative profits or losses, use a waterfall or bar chart.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-600 font-bold shrink-0">✗</span>
                <span>
                  <strong>Multiple Responses in Surveys:</strong> If respondents could select multiple options and totals exceed 100%, a pie chart is mathematically invalid.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 5: HEAD-TO-HEAD COMPARISON TABLE */}
      <section className="space-y-6">
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Comparison: pie-chart-maker.org vs Other Tools
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            See how our dedicated, no-friction generator compares against mainstream alternatives:
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold">
              <tr>
                <th className="p-4 sm:p-5">Feature / Metric</th>
                <th className="p-4 sm:p-5 text-indigo-700 bg-indigo-50/50">pie-chart-maker.org</th>
                <th className="p-4 sm:p-5 text-slate-600">Microsoft Excel</th>
                <th className="p-4 sm:p-5 text-slate-600">Canva</th>
                <th className="p-4 sm:p-5 text-slate-600">Generic Online Tools</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-slate-900">Sign Up Required?</td>
                <td className="p-4 sm:p-5 font-bold text-emerald-600 bg-indigo-50/20">No (Instant)</td>
                <td className="p-4 sm:p-5 text-rose-500">Yes (MS Account)</td>
                <td className="p-4 sm:p-5 text-rose-500">Yes (Account mandatory)</td>
                <td className="p-4 sm:p-5 text-slate-500">Varies (Often requires email)</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-slate-900">Cost & Pricing</td>
                <td className="p-4 sm:p-5 font-bold text-emerald-600 bg-indigo-50/20">100% Free Forever</td>
                <td className="p-4 sm:p-5 text-slate-600">Paid ($69+/yr M365)</td>
                <td className="p-4 sm:p-5 text-slate-600">Freemium ($120/yr Pro)</td>
                <td className="p-4 sm:p-5 text-slate-600">Freemium or Ad-Heavy</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-slate-900">Watermark on Downloads</td>
                <td className="p-4 sm:p-5 font-bold text-emerald-600 bg-indigo-50/20">None (100% Clean)</td>
                <td className="p-4 sm:p-5 text-emerald-600">None</td>
                <td className="p-4 sm:p-5 text-slate-500">Free tier limited</td>
                <td className="p-4 sm:p-5 text-rose-500">Often watermarked</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-slate-900">Client-Side Privacy</td>
                <td className="p-4 sm:p-5 font-bold text-emerald-600 bg-indigo-50/20">100% In-Browser</td>
                <td className="p-4 sm:p-5 text-slate-600">Desktop / Cloud</td>
                <td className="p-4 sm:p-5 text-rose-500">Saved to Cloud DB</td>
                <td className="p-4 sm:p-5 text-rose-500">Processed on Server</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-slate-900">Direct SVG Vector Export</td>
                <td className="p-4 sm:p-5 font-bold text-emerald-600 bg-indigo-50/20">Included Free</td>
                <td className="p-4 sm:p-5 text-rose-500">Complex / Difficult</td>
                <td className="p-4 sm:p-5 text-rose-500">Requires Paid Pro Plan</td>
                <td className="p-4 sm:p-5 text-rose-500">Paywalled or Raster only</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-slate-900">Time to First Chart</td>
                <td className="p-4 sm:p-5 font-bold text-emerald-600 bg-indigo-50/20">&lt; 15 Seconds</td>
                <td className="p-4 sm:p-5 text-slate-600">3 - 5 Minutes</td>
                <td className="p-4 sm:p-5 text-slate-600">2 - 4 Minutes</td>
                <td className="p-4 sm:p-5 text-slate-600">1 - 2 Minutes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 6: REAL-WORLD INDUSTRY USE CASES */}
      <section className="space-y-6">
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Popular Use Cases Across Industries
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Discover how professionals use our pie chart generator daily:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900">💼 Business & Financial Pitch Decks</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Showcase addressable market size (TAM/SAM/SOM), revenue distribution across product lines, operating expense allocations, and round capitalization tables to investors.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900">🎓 Academic & Thesis Research</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Illustrate survey participant demographics, experimental outcome distributions, and study cohort statistics for academic papers, theses, and university lectures.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900">📈 Marketing & Social Media</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Produce engaging graphics displaying website traffic sources, customer acquisition channels, advertising spend attribution, and social engagement shares for LinkedIn and blog posts.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 7: FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section id="faq" className="scroll-mt-24 space-y-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Everything you need to know about our free online pie chart maker, privacy policies, data formats, and export capabilities.
          </p>
        </div>

        <div className="space-y-3 max-w-4xl">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={`faq-${index}`}
                className="border border-slate-200 rounded-2xl bg-white overflow-hidden transition shadow-sm hover:border-slate-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-900 text-sm sm:text-base gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180 text-indigo-600' : ''
                    }`}
                  />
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
