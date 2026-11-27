'use client';

import React, { useState, useRef, useMemo } from 'react';
import {
  downloadSvg,
  downloadPng,
  copyChartImageToClipboard,
  exportToCsv,
  exportToJson,
} from '../utils/exportChart';
import {
  ScatterChart as ScatterIcon,
  Plus,
  Trash2,
  Download,
  Copy,
  Sliders,
  Type,
  Upload,
  Check,
  FileSpreadsheet,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface ScatterPoint {
  id: string;
  label: string;
  x: number;
  y: number;
}

const INITIAL_SCATTER: ScatterPoint[] = [
  { id: '1', label: 'Campaign A', x: 12, y: 38 },
  { id: '2', label: 'Campaign B', x: 18, y: 52 },
  { id: '3', label: 'Campaign C', x: 25, y: 64 },
  { id: '4', label: 'Campaign D', x: 34, y: 79 },
  { id: '5', label: 'Campaign E', x: 42, y: 95 },
  { id: '6', label: 'Campaign F', x: 50, y: 110 },
];

const PRESETS = [
  {
    name: 'Ad Spend ($k) vs Revenue ($k)',
    xTitle: 'Ad Spend ($k)',
    yTitle: 'Revenue ($k)',
    points: [
      { id: '1', label: 'Jan', x: 10, y: 32 },
      { id: '2', label: 'Feb', x: 15, y: 44 },
      { id: '3', label: 'Mar', x: 22, y: 58 },
      { id: '4', label: 'Apr', x: 30, y: 82 },
      { id: '5', label: 'May', x: 45, y: 115 },
      { id: '6', label: 'Jun', x: 55, y: 140 },
    ],
  },
  {
    name: 'Study Hours vs Exam Score (%)',
    xTitle: 'Study Hours / Week',
    yTitle: 'Exam Score (%)',
    points: [
      { id: '1', label: 'Student 1', x: 4, y: 58 },
      { id: '2', label: 'Student 2', x: 7, y: 65 },
      { id: '3', label: 'Student 3', x: 10, y: 74 },
      { id: '4', label: 'Student 4', x: 14, y: 82 },
      { id: '5', label: 'Student 5', x: 18, y: 89 },
      { id: '6', label: 'Student 6', x: 22, y: 96 },
    ],
  },
  {
    name: 'Temperature (°C) vs Beverage Sales',
    xTitle: 'Daily High (°C)',
    yTitle: 'Units Sold (Hundreds)',
    points: [
      { id: '1', label: 'Day 1', x: 16, y: 22 },
      { id: '2', label: 'Day 2', x: 21, y: 34 },
      { id: '3', label: 'Day 3', x: 26, y: 52 },
      { id: '4', label: 'Day 4', x: 31, y: 74 },
      { id: '5', label: 'Day 5', x: 35, y: 88 },
    ],
  },
];

export default function ScatterChartMaker() {
  const [points, setPoints] = useState<ScatterPoint[]>(INITIAL_SCATTER);
  const [title, setTitle] = useState('Marketing Spend vs Revenue Correlation');
  const [subtitle, setSubtitle] = useState('Scatter Plot Maker (No Sign Up Required)');
  const [xTitle, setXTitle] = useState('Ad Spend ($k)');
  const [yTitle, setYTitle] = useState('Revenue Generated ($k)');
  const [activeTab, setActiveTab] = useState<'data' | 'design' | 'labels' | 'export'>('data');
  const [pointRadius, setPointRadius] = useState(6);
  const [pointColor, setPointColor] = useState('#4f46e5');
  const [showTrendline, setShowTrendline] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [isTransparent, setIsTransparent] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const { maxX, maxY, minX, minY } = useMemo(() => {
    const xVals = points.map((p) => Number(p.x) || 0);
    const yVals = points.map((p) => Number(p.y) || 0);
    const max_x = Math.max(...xVals, 10);
    const max_y = Math.max(...yVals, 10);
    return {
      maxX: max_x * 1.15,
      maxY: max_y * 1.15,
      minX: 0,
      minY: 0,
    };
  }, [points]);

  // Linear Regression calculation (y = mx + b)
  const regression = useMemo(() => {
    const n = points.length;
    if (n < 2) return null;

    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumX2 = 0;
    let sumY2 = 0;

    points.forEach((p) => {
      const x = Number(p.x) || 0;
      const y = Number(p.y) || 0;
      sumX += x;
      sumY += y;
      sumXY += x * y;
      sumX2 += x * x;
      sumY2 += y * y;
    });

    const denominator = n * sumX2 - sumX * sumX;
    if (denominator === 0) return null;

    const slope = (n * sumXY - sumX * sumY) / denominator;
    const intercept = (sumY - slope * sumX) / n;

    // R^2 calculation
    const numR = n * sumXY - sumX * sumY;
    const denR = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
    const r2 = denR !== 0 ? Math.pow(numR / denR, 2) : 0;

    return { slope, intercept, r2 };
  }, [points]);

  const handleAddPoint = () => {
    setPoints([
      ...points,
      {
        id: Date.now().toString(),
        label: `Item ${points.length + 1}`,
        x: Math.round(maxX * 0.6),
        y: Math.round(maxY * 0.6),
      },
    ]);
  };

  const handleUpdatePoint = (id: string, field: keyof ScatterPoint, value: any) => {
    setPoints(points.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const handleDeletePoint = (id: string) => {
    if (points.length <= 2) {
      showToast('Scatter plot requires at least two points!');
      return;
    }
    setPoints(points.filter((p) => p.id !== id));
  };

  const handleLoadPreset = (name: string) => {
    const preset = PRESETS.find((p) => p.name === name);
    if (!preset) return;
    setPoints(preset.points);
    setTitle(preset.name);
    setXTitle(preset.xTitle);
    setYTitle(preset.yTitle);
    showToast(`Loaded "${preset.name}" preset`);
  };

  const handleImportSubmit = () => {
    if (!importText.trim()) return;
    const lines = importText.trim().split('\n');
    const parsed: ScatterPoint[] = [];

    lines.forEach((line, idx) => {
      const parts = line.split(/[,\t;]/).map((p) => p.trim());
      if (parts.length >= 2) {
        const x = parseFloat(parts[0].replace(/[^0-9.-]/g, ''));
        const y = parseFloat(parts[1].replace(/[^0-9.-]/g, ''));
        const label = parts[2] ? parts[2].replace(/^["']|["']$/g, '') : `Point ${idx + 1}`;
        if (!isNaN(x) && !isNaN(y)) {
          parsed.push({
            id: `sc-${idx}-${Date.now()}`,
            label,
            x,
            y,
          });
        }
      }
    });

    if (parsed.length >= 2) {
      setPoints(parsed);
      setIsImportModalOpen(false);
      setImportText('');
      showToast(`Imported ${parsed.length} scatter points!`);
    } else {
      showToast('Need at least 2 valid "X, Y" rows');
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
        `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'scatter-plot'}.png`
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
      `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'scatter-plot'}.svg`
    );
    showToast('Downloaded clean vector SVG without watermark!');
  };

  const handleCopyClipboard = async () => {
    if (!svgRef.current) return;
    try {
      setIsExporting(true);
      const ok = await copyChartImageToClipboard(svgRef.current, 2, isTransparent, '#ffffff');
      if (ok) showToast('Scatter plot copied to clipboard!');
    } catch {
      showToast('Could not copy to clipboard. Try downloading PNG.');
    } finally {
      setIsExporting(false);
    }
  };

  // Plot geometry
  const chartWidth = 540;
  const chartHeight = 320;

  return (
    <section id="tool-builder" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl border border-slate-700 animate-bounce">
          <Check className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* No Sign Up Highlight */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
              <ScatterIcon className="h-5 w-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-600 text-white">
                  ⚡ Scatter Chart Maker No Sign Up
                </span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  100% Free & No Watermark
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Plot XY coordinates, uncover statistical correlations, and compute automatic linear regression trendlines with zero signup.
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
              <span className="truncate">Data ({points.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('design')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-2 sm:py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer truncate ${
                activeTab === 'design' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">Trendline</span>
            </button>

            <button
              onClick={() => setActiveTab('labels')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-2 sm:py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer truncate ${
                activeTab === 'labels' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Type className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">Axes</span>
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
                    XY Coordinates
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
                  {points.map((pt, idx) => (
                    <div
                      key={pt.id}
                      className="flex items-center gap-2 p-2 rounded-xl border border-slate-200 bg-slate-50/50"
                    >
                      <input
                        type="text"
                        value={pt.label}
                        onChange={(e) => handleUpdatePoint(pt.id, 'label', e.target.value)}
                        placeholder="Label"
                        className="flex-1 min-w-0 text-xs sm:text-sm font-medium bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-800"
                      />
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[11px] font-bold text-slate-400">X:</span>
                        <input
                          type="number"
                          step="any"
                          value={pt.x}
                          onChange={(e) => handleUpdatePoint(pt.id, 'x', parseFloat(e.target.value) || 0)}
                          className="w-16 sm:w-20 text-xs sm:text-sm font-semibold bg-white border border-slate-200 rounded-lg px-1.5 py-1 text-slate-800 text-right"
                        />
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[11px] font-bold text-slate-400">Y:</span>
                        <input
                          type="number"
                          step="any"
                          value={pt.y}
                          onChange={(e) => handleUpdatePoint(pt.id, 'y', parseFloat(e.target.value) || 0)}
                          className="w-16 sm:w-20 text-xs sm:text-sm font-semibold bg-white border border-slate-200 rounded-lg px-1.5 py-1 text-slate-800 text-right"
                        />
                      </div>
                      <button
                        onClick={() => handleDeletePoint(pt.id)}
                        className="p-1 rounded-lg text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleAddPoint}
                    className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Coordinate (X, Y)</span>
                  </button>
                </div>
              </div>
            )}

            {/* DESIGN TAB */}
            {activeTab === 'design' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Scatter Dot Color
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={pointColor}
                        onChange={(e) => setPointColor(e.target.value)}
                        className="w-9 h-9 rounded-lg cursor-pointer border border-black/10 p-0"
                      />
                      <input
                        type="text"
                        value={pointColor}
                        onChange={(e) => setPointColor(e.target.value)}
                        className="w-full text-xs font-mono uppercase bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-slate-800"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Dot Radius</span>
                      <span>{pointRadius}px</span>
                    </div>
                    <input
                      type="range"
                      min="3"
                      max="12"
                      value={pointRadius}
                      onChange={(e) => setPointRadius(parseInt(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="p-4 bg-indigo-50/70 border border-indigo-200 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="block text-xs font-bold text-indigo-950">Linear Trendline (y = mx + b)</span>
                      <span className="block text-[11px] text-slate-600">Calculates regression fit</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={showTrendline}
                      onChange={(e) => setShowTrendline(e.target.checked)}
                      className="w-4 h-4 accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  {regression && showTrendline && (
                    <div className="text-xs text-indigo-900 bg-white/80 p-2.5 rounded-lg border border-indigo-100 font-mono space-y-1">
                      <div>
                        Formula: y = {regression.slope.toFixed(2)}x + {regression.intercept.toFixed(2)}
                      </div>
                      <div>Fit (R²): {regression.r2.toFixed(3)}</div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50">
                  <div>
                    <span className="block text-xs font-bold text-slate-800">Background Grid</span>
                    <span className="block text-[11px] text-slate-500">XY coordinate lines</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={showGrid}
                    onChange={(e) => setShowGrid(e.target.checked)}
                    className="w-4 h-4 accent-indigo-600 cursor-pointer"
                  />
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
                    <label className="block text-xs font-semibold text-slate-600 mb-1">X-Axis Label</label>
                    <input
                      type="text"
                      value={xTitle}
                      onChange={(e) => setXTitle(e.target.value)}
                      className="w-full text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Y-Axis Label</label>
                    <input
                      type="text"
                      value={yTitle}
                      onChange={(e) => setYTitle(e.target.value)}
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

        {/* Right Column: Live Viewport */}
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
                {title && (
                  <text
                    x="350"
                    y="36"
                    textAnchor="middle"
                    className="text-lg font-bold fill-slate-900"
                    style={{ fontFamily: 'system-ui, sans-serif', fontSize: '18px', fontWeight: 700 }}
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
                    style={{ fontFamily: 'system-ui, sans-serif', fontSize: '12px' }}
                  >
                    {subtitle}
                  </text>
                )}

                <g transform="translate(80, 85)">
                  {/* Gridlines */}
                  {showGrid && (
                    <>
                      {/* Horizontal gridlines */}
                      {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
                        const y = chartHeight - pct * chartHeight;
                        const val = Math.round(pct * maxY);
                        return (
                          <g key={`h-${i}`}>
                            <line x1="0" y1={y} x2={chartWidth} y2={y} stroke="#e2e8f0" strokeDasharray="3,3" />
                            <text
                              x="-10"
                              y={y + 4}
                              textAnchor="end"
                              className="fill-slate-400 text-[10px]"
                              style={{ fontFamily: 'system-ui, sans-serif', fontSize: '10px' }}
                            >
                              {val}
                            </text>
                          </g>
                        );
                      })}
                      {/* Vertical gridlines */}
                      {[0.25, 0.5, 0.75, 1].map((pct, i) => {
                        const x = pct * chartWidth;
                        const val = Math.round(pct * maxX);
                        return (
                          <g key={`v-${i}`}>
                            <line x1={x} y1="0" x2={x} y2={chartHeight} stroke="#e2e8f0" strokeDasharray="3,3" />
                            <text
                              x={x}
                              y={chartHeight + 16}
                              textAnchor="middle"
                              className="fill-slate-400 text-[10px]"
                              style={{ fontFamily: 'system-ui, sans-serif', fontSize: '10px' }}
                            >
                              {val}
                            </text>
                          </g>
                        );
                      })}
                    </>
                  )}

                  {/* Baselines */}
                  <line x1="0" y1="0" x2="0" y2={chartHeight} stroke="#94a3b8" strokeWidth="1.5" />
                  <line x1="0" y1={chartHeight} x2={chartWidth} y2={chartHeight} stroke="#94a3b8" strokeWidth="1.5" />

                  {/* Trendline */}
                  {showTrendline && regression && (
                    <line
                      x1="0"
                      y1={chartHeight - ((regression.intercept) / maxY) * chartHeight}
                      x2={chartWidth}
                      y2={chartHeight - ((regression.slope * maxX + regression.intercept) / maxY) * chartHeight}
                      stroke="#f59e0b"
                      strokeWidth="2.5"
                      strokeDasharray="6,4"
                    />
                  )}

                  {/* Scatter Points */}
                  {points.map((pt) => {
                    const cx = ((Number(pt.x) || 0) / maxX) * chartWidth;
                    const cy = chartHeight - ((Number(pt.y) || 0) / maxY) * chartHeight;
                    return (
                      <g key={pt.id} className="cursor-pointer group">
                        <circle
                          cx={cx}
                          cy={cy}
                          r={pointRadius}
                          fill={pointColor}
                          stroke="#ffffff"
                          strokeWidth="2"
                          className="hover:scale-150 transition-transform"
                        />
                        <text
                          x={cx}
                          y={cy - pointRadius - 4}
                          textAnchor="middle"
                          className="fill-slate-700 font-semibold text-[10px]"
                          style={{ fontFamily: 'system-ui, sans-serif', fontSize: '10px' }}
                        >
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Axis Titles */}
                  <text
                    x={chartWidth / 2}
                    y={chartHeight + 36}
                    textAnchor="middle"
                    className="fill-slate-700 font-bold text-xs"
                    style={{ fontFamily: 'system-ui, sans-serif', fontSize: '12px' }}
                  >
                    {xTitle} →
                  </text>
                  <text
                    x="-40"
                    y={chartHeight / 2}
                    textAnchor="middle"
                    transform={`rotate(-90, -40, ${chartHeight / 2})`}
                    className="fill-slate-700 font-bold text-xs"
                    style={{ fontFamily: 'system-ui, sans-serif', fontSize: '12px' }}
                  >
                    {yTitle} →
                  </text>
                </g>
              </svg>
            </div>

            <div className="bg-slate-50/90 border-t border-slate-200/80 px-5 py-3 flex items-center justify-between text-xs text-slate-600">
              <span><strong>XY Points:</strong> {points.length}</span>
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
              placeholder="10, 32, Jan&#10;15, 44, Feb&#10;22, 58, Mar"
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
                Import Points
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
