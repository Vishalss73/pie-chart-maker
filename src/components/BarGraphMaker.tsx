'use client';

import React, { useState, useRef, useMemo } from 'react';
import {
  downloadSvg,
  downloadPng,
  copyChartImageToClipboard,
  exportToCsv,
  exportToJson,
} from '../utils/exportChart';
import { COLOR_PALETTES } from '../utils/presets';
import {
  BarChart3,
  Plus,
  Trash2,
  Download,
  Copy,
  Sliders,
  Type,
  Upload,
  Check,
  FileSpreadsheet,
  ArrowUpDown,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface BarItem {
  id: string;
  label: string;
  value: number;
  color: string;
}

const INITIAL_BARS: BarItem[] = [
  { id: '1', label: 'Q1 2026', value: 4200, color: '#4f46e5' },
  { id: '2', label: 'Q2 2026', value: 6800, color: '#06b6d4' },
  { id: '3', label: 'Q3 2026', value: 8900, color: '#10b981' },
  { id: '4', label: 'Q4 2026', value: 11400, color: '#f59e0b' },
];

const PRESETS = [
  {
    name: 'Quarterly Sales Revenue',
    bars: [
      { id: '1', label: 'Q1', value: 45000, color: '#4f46e5' },
      { id: '2', label: 'Q2', value: 58000, color: '#06b6d4' },
      { id: '3', label: 'Q3', value: 72000, color: '#10b981' },
      { id: '4', label: 'Q4', value: 94000, color: '#f59e0b' },
    ],
  },
  {
    name: 'Programming Language Popularity',
    bars: [
      { id: '1', label: 'Python', value: 28, color: '#3b82f6' },
      { id: '2', label: 'JavaScript', value: 24, color: '#f59e0b' },
      { id: '3', label: 'TypeScript', value: 19, color: '#0284c7' },
      { id: '4', label: 'Rust', value: 14, color: '#ea580c' },
      { id: '5', label: 'Go', value: 12, color: '#06b6d4' },
    ],
  },
  {
    name: 'Social Media Follower Growth',
    bars: [
      { id: '1', label: 'LinkedIn', value: 34000, color: '#0a66c2' },
      { id: '2', label: 'YouTube', value: 68000, color: '#e11d48' },
      { id: '3', label: 'Instagram', value: 52000, color: '#ec4899' },
      { id: '4', label: 'Twitter / X', value: 29000, color: '#1e293b' },
    ],
  },
];

export default function BarGraphMaker() {
  const [bars, setBars] = useState<BarItem[]>(INITIAL_BARS);
  const [orientation, setOrientation] = useState<'vertical' | 'horizontal'>('vertical');
  const [title, setTitle] = useState('Quarterly Revenue Growth');
  const [subtitle, setSubtitle] = useState('Bar Graph Maker (No Sign Up Required)');
  const [activeTab, setActiveTab] = useState<'data' | 'design' | 'labels' | 'export'>('data');
  const [cornerRadius, setCornerRadius] = useState(8);
  const [barGap, setBarGap] = useState(24);
  const [showValues, setShowValues] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [isTransparent, setIsTransparent] = useState(false);
  const [valuePrefix, setValuePrefix] = useState('$');
  const [valueSuffix, setValueSuffix] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const maxValue = useMemo(() => {
    const max = Math.max(...bars.map((b) => Number(b.value) || 0));
    return max > 0 ? max * 1.15 : 100;
  }, [bars]);

  const handleAddBar = () => {
    const palette = COLOR_PALETTES[0];
    const nextColor = palette.colors[bars.length % palette.colors.length];
    setBars([
      ...bars,
      {
        id: Date.now().toString(),
        label: `Item ${bars.length + 1}`,
        value: 5000,
        color: nextColor,
      },
    ]);
  };

  const handleUpdateBar = (id: string, field: keyof BarItem, value: any) => {
    setBars(bars.map((b) => (b.id === id ? { ...b, [field]: value } : b)));
  };

  const handleDeleteBar = (id: string) => {
    if (bars.length <= 1) {
      showToast('Graph must have at least one bar!');
      return;
    }
    setBars(bars.filter((b) => b.id !== id));
  };

  const handleLoadPreset = (name: string) => {
    const preset = PRESETS.find((p) => p.name === name);
    if (!preset) return;
    setBars(preset.bars);
    setTitle(preset.name);
    showToast(`Loaded "${preset.name}" preset`);
  };

  const handleImportSubmit = () => {
    if (!importText.trim()) return;
    const lines = importText.trim().split('\n');
    const parsed: BarItem[] = [];
    const palette = COLOR_PALETTES[0];

    lines.forEach((line, idx) => {
      const parts = line.split(/[,\t;]/).map((p) => p.trim());
      if (parts.length >= 2) {
        const label = parts[0].replace(/^["']|["']$/g, '');
        const val = parseFloat(parts[1].replace(/[^0-9.-]/g, ''));
        if (label && !isNaN(val)) {
          parsed.push({
            id: `bar-${idx}-${Date.now()}`,
            label,
            value: val,
            color: palette.colors[idx % palette.colors.length],
          });
        }
      }
    });

    if (parsed.length > 0) {
      setBars(parsed);
      setIsImportModalOpen(false);
      setImportText('');
      showToast(`Imported ${parsed.length} bars!`);
    }
  };

  const handleDownloadPng = async () => {
    if (!svgRef.current) return;
    try {
      setIsExporting(true);
      await downloadPng(
        svgRef.current,
        2,
        isTransparent,
        '#ffffff',
        `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'bar-graph'}.png`
      );
      showToast('Downloaded High-Res PNG without watermark!');
    } catch {
      showToast('Failed to export PNG');
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    downloadSvg(
      svgRef.current,
      `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'bar-graph'}.svg`
    );
    showToast('Downloaded clean vector SVG without watermark!');
  };

  const handleCopyClipboard = async () => {
    if (!svgRef.current) return;
    try {
      setIsExporting(true);
      const ok = await copyChartImageToClipboard(svgRef.current, 2, isTransparent, '#ffffff');
      if (ok) showToast('Bar graph image copied to clipboard!');
    } catch {
      showToast('Could not copy to clipboard. Try downloading PNG.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section id="tool-builder" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl border border-slate-700 animate-bounce">
          <Check className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* No Sign Up Highlight & Trust Header */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
              <BarChart3 className="h-5 w-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-600 text-white">
                  ⚡ Bar Graph Maker No Sign Up
                </span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  100% Free & No Watermark
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Create vertical column charts or horizontal bar graphs in seconds. Full control over colors, values, and vector SVG exports.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-semibold text-slate-600 whitespace-nowrap">Load Preset:</span>
            <select
              aria-label="Load Preset Dataset"
              onChange={(e) => handleLoadPreset(e.target.value)}
              defaultValue=""
              className="text-xs font-medium bg-white border border-slate-300 text-slate-800 rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-indigo-500 w-full md:w-56 cursor-pointer"
            >
              <option value="" disabled>Choose a template...</option>
              {PRESETS.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column Controls */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-100 overflow-hidden flex flex-col">
          {/* Tabs */}
          <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50/80 p-1 sm:p-1.5 gap-1">
            <button
              onClick={() => setActiveTab('data')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-2 sm:py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer truncate ${
                activeTab === 'data' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">Data ({bars.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('design')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-2 sm:py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer truncate ${
                activeTab === 'design' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">Orientation</span>
            </button>

            <button
              onClick={() => setActiveTab('labels')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-2 sm:py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer truncate ${
                activeTab === 'labels' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Type className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">Titles</span>
            </button>

            <button
              onClick={() => setActiveTab('export')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-2 sm:py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer truncate ${
                activeTab === 'export' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">Export</span>
            </button>
          </div>

          <div className="p-4 sm:p-6 space-y-6">
            {/* DATA TAB */}
            {activeTab === 'data' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Categories & Values
                  </span>
                  <button
                    onClick={() => setIsImportModalOpen(true)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1.5 rounded-lg transition"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Paste CSV / Excel</span>
                  </button>
                </div>

                <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {bars.map((bar) => (
                    <div
                      key={bar.id}
                      className="flex items-center gap-1.5 sm:gap-2.5 p-1.5 sm:p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-slate-300"
                    >
                      <input
                        type="color"
                        value={bar.color}
                        onChange={(e) => handleUpdateBar(bar.id, 'color', e.target.value)}
                        className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg cursor-pointer border border-black/10 p-0 shrink-0"
                      />
                      <input
                        type="text"
                        value={bar.label}
                        onChange={(e) => handleUpdateBar(bar.id, 'label', e.target.value)}
                        placeholder="Label"
                        className="flex-1 min-w-0 text-xs sm:text-sm font-medium bg-white border border-slate-200 rounded-lg px-2 sm:px-2.5 py-1.5 text-slate-800 focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="number"
                        step="any"
                        value={bar.value}
                        onChange={(e) => handleUpdateBar(bar.id, 'value', parseFloat(e.target.value) || 0)}
                        placeholder="Value"
                        className="w-20 sm:w-28 shrink-0 text-xs sm:text-sm font-semibold bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-slate-800 text-right focus:ring-2 focus:ring-indigo-500"
                      />
                      <button
                        onClick={() => handleDeleteBar(bar.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleAddBar}
                    className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Bar</span>
                  </button>
                </div>
              </div>
            )}

            {/* DESIGN TAB */}
            {activeTab === 'design' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                    Chart Orientation
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setOrientation('vertical')}
                      className={`p-3 rounded-xl border text-center font-bold text-xs transition ${
                        orientation === 'vertical' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      Vertical Column Chart
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrientation('horizontal')}
                      className={`p-3 rounded-xl border text-center font-bold text-xs transition ${
                        orientation === 'horizontal' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      Horizontal Bar Chart
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Corner Radius</span>
                      <span>{cornerRadius}px</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="16"
                      value={cornerRadius}
                      onChange={(e) => setCornerRadius(parseInt(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Bar Spacing Gap</span>
                      <span>{barGap}px</span>
                    </div>
                    <input
                      type="range"
                      min="8"
                      max="48"
                      value={barGap}
                      onChange={(e) => setBarGap(parseInt(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50">
                    <div>
                      <span className="block text-xs font-bold text-slate-800">Show Numbers</span>
                      <span className="block text-[11px] text-slate-500">Values on bars</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={showValues}
                      onChange={(e) => setShowValues(e.target.checked)}
                      className="w-4 h-4 accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50">
                    <div>
                      <span className="block text-xs font-bold text-slate-800">Background Grid</span>
                      <span className="block text-[11px] text-slate-500">Axis lines</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={showGrid}
                      onChange={(e) => setShowGrid(e.target.checked)}
                      className="w-4 h-4 accent-indigo-600 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* LABELS TAB */}
            {activeTab === 'labels' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                    Graph Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full text-xs sm:text-sm font-medium bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-800"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Value Prefix</label>
                    <input
                      type="text"
                      value={valuePrefix}
                      onChange={(e) => setValuePrefix(e.target.value)}
                      placeholder="$"
                      className="w-full text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Value Suffix</label>
                    <input
                      type="text"
                      value={valueSuffix}
                      onChange={(e) => setValueSuffix(e.target.value)}
                      placeholder="k"
                      className="w-full text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* EXPORT TAB */}
            {activeTab === 'export' && (
              <div className="space-y-4">
                <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <p className="text-xs text-emerald-900 leading-relaxed">
                    <strong>100% Free & No Watermark:</strong> Vector SVG & Ultra-HD PNG downloads ready for commercial use.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleDownloadPng}
                    disabled={isExporting}
                    className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md transition"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PNG</span>
                  </button>
                  <button
                    onClick={handleCopyClipboard}
                    disabled={isExporting}
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition"
                  >
                    <Copy className="w-4 h-4 text-indigo-600" />
                    <span>Copy Image</span>
                  </button>
                </div>

                <button
                  onClick={handleDownloadSvg}
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md transition"
                >
                  <Download className="w-4 h-4" />
                  <span>Download SVG Vector</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Live SVG Bar Graph Viewport */}
        <div className="lg:col-span-6 sticky top-6 space-y-4">
          <div className="w-full rounded-2xl border border-slate-200/90 shadow-xl overflow-hidden bg-white relative">
            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-xl p-1 shadow-sm">
              <button
                onClick={handleCopyClipboard}
                title="Copy Image"
                className="p-1.5 rounded-lg text-slate-600 hover:text-indigo-600"
              >
                <Copy className="w-4 h-4" />
              </button>
              <button
                onClick={handleDownloadPng}
                title="Download PNG"
                className="p-1.5 rounded-lg text-slate-600 hover:text-indigo-600"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-6 flex items-center justify-center">
              <svg
                ref={svgRef}
                viewBox="0 0 700 520"
                className="w-full h-auto max-w-[560px] select-none"
                style={{ backgroundColor: isTransparent ? 'transparent' : '#ffffff' }}
              >
                {/* Title */}
                {title && (
                  <text
                    x="350"
                    y="36"
                    textAnchor="middle"
                    className="text-lg font-bold fill-slate-900"
                    style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: '18px', fontWeight: 700 }}
                  >
                    {title}
                  </text>
                )}
                {subtitle && (
                  <text
                    x="350"
                    y="56"
                    textAnchor="middle"
                    className="text-xs fill-slate-500 font-medium"
                    style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: '12px' }}
                  >
                    {subtitle}
                  </text>
                )}

                {/* Vertical Bar Chart Layout */}
                {orientation === 'vertical' ? (
                  <g transform="translate(60, 90)">
                    {/* Gridlines */}
                    {showGrid &&
                      [0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
                        const y = 340 - pct * 340;
                        const val = Math.round(pct * maxValue);
                        return (
                          <g key={i}>
                            <line x1="0" y1={y} x2="580" y2={y} stroke="#e2e8f0" strokeDasharray="3,3" />
                            <text
                              x="-10"
                              y={y + 4}
                              textAnchor="end"
                              className="fill-slate-400 text-[10px]"
                              style={{ fontFamily: 'system-ui, sans-serif', fontSize: '10px' }}
                            >
                              {val.toLocaleString()}
                            </text>
                          </g>
                        );
                      })}

                    {/* Baseline */}
                    <line x1="0" y1="340" x2="580" y2="340" stroke="#94a3b8" strokeWidth="1.5" />

                    {/* Bars */}
                    {bars.map((bar, idx) => {
                      const totalWidth = 580;
                      const count = bars.length;
                      const availableForBars = totalWidth - (count + 1) * barGap;
                      const barWidth = Math.max(16, Math.min(80, availableForBars / count));
                      const x = barGap + idx * (barWidth + barGap);
                      const height = Math.max(4, ((Number(bar.value) || 0) / maxValue) * 340);
                      const y = 340 - height;

                      return (
                        <g key={bar.id} className="transition-all duration-200">
                          <rect
                            x={x}
                            y={y}
                            width={barWidth}
                            height={height}
                            fill={bar.color}
                            rx={cornerRadius}
                            ry={cornerRadius}
                          />
                          {showValues && (
                            <text
                              x={x + barWidth / 2}
                              y={y - 8}
                              textAnchor="middle"
                              className="fill-slate-800 font-bold text-xs"
                              style={{ fontFamily: 'system-ui, sans-serif', fontSize: '11px', fontWeight: 600 }}
                            >
                              {valuePrefix}
                              {bar.value.toLocaleString()}
                              {valueSuffix}
                            </text>
                          )}
                          <text
                            x={x + barWidth / 2}
                            y="360"
                            textAnchor="middle"
                            className="fill-slate-600 font-medium text-xs"
                            style={{ fontFamily: 'system-ui, sans-serif', fontSize: '11px' }}
                          >
                            {bar.label.length > 12 ? `${bar.label.slice(0, 11)}…` : bar.label}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                ) : (
                  /* Horizontal Bar Chart Layout */
                  <g transform="translate(140, 80)">
                    {/* Baseline */}
                    <line x1="0" y1="0" x2="0" y2="380" stroke="#94a3b8" strokeWidth="1.5" />

                    {bars.map((bar, idx) => {
                      const totalHeight = 360;
                      const count = bars.length;
                      const barHeight = Math.max(16, Math.min(50, (totalHeight - count * 16) / count));
                      const y = 20 + idx * (barHeight + 16);
                      const width = Math.max(4, ((Number(bar.value) || 0) / maxValue) * 480);

                      return (
                        <g key={bar.id}>
                          <text
                            x="-12"
                            y={y + barHeight / 2 + 4}
                            textAnchor="end"
                            className="fill-slate-700 font-medium text-xs"
                            style={{ fontFamily: 'system-ui, sans-serif', fontSize: '11px' }}
                          >
                            {bar.label.length > 16 ? `${bar.label.slice(0, 15)}…` : bar.label}
                          </text>
                          <rect
                            x="0"
                            y={y}
                            width={width}
                            height={barHeight}
                            fill={bar.color}
                            rx={cornerRadius}
                            ry={cornerRadius}
                          />
                          {showValues && (
                            <text
                              x={width + 8}
                              y={y + barHeight / 2 + 4}
                              textAnchor="start"
                              className="fill-slate-800 font-bold text-xs"
                              style={{ fontFamily: 'system-ui, sans-serif', fontSize: '11px', fontWeight: 600 }}
                            >
                              {valuePrefix}
                              {bar.value.toLocaleString()}
                              {valueSuffix}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </g>
                )}
              </svg>
            </div>

            <div className="bg-slate-50/90 border-t border-slate-200/80 px-5 py-3 flex items-center justify-between text-xs text-slate-600">
              <span><strong>Bars:</strong> {bars.length}</span>
              <span className="flex items-center gap-1.5 text-emerald-700 font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero Watermark</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <button
              onClick={handleDownloadPng}
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm py-2.5 px-3 rounded-xl shadow-md transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download PNG</span>
            </button>
            <button
              onClick={handleDownloadSvg}
              className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white font-semibold text-xs sm:text-sm py-2.5 px-3 rounded-xl shadow-md transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download SVG</span>
            </button>
            <button
              onClick={handleCopyClipboard}
              className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-xs sm:text-sm py-2.5 px-3 rounded-xl transition cursor-pointer"
            >
              <Copy className="w-4 h-4 text-indigo-600" />
              <span>Copy Image</span>
            </button>
          </div>
        </div>
      </div>

      {/* CSV Import Modal */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Upload className="w-5 h-5 text-indigo-600" />
                <span>Import Data from CSV / Excel</span>
              </h3>
              <button onClick={() => setIsImportModalOpen(false)} className="text-slate-400 hover:text-slate-600 p-1">
                ✕
              </button>
            </div>
            <textarea
              rows={6}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Q1, 4200&#10;Q2, 6800&#10;Q3, 8900"
              className="w-full text-xs font-mono p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsImportModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={handleImportSubmit}
                className="px-5 py-2 text-xs font-semibold bg-indigo-600 text-white rounded-lg shadow-md"
              >
                Import Data
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
