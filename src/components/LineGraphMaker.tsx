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
  LineChart as LineChartIcon,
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

interface DataPoint {
  id: string;
  label: string;
  value: number;
}

const INITIAL_POINTS: DataPoint[] = [
  { id: '1', label: 'Jan', value: 1200 },
  { id: '2', label: 'Feb', value: 1900 },
  { id: '3', label: 'Mar', value: 3100 },
  { id: '4', label: 'Apr', value: 2800 },
  { id: '5', label: 'May', value: 4600 },
  { id: '6', label: 'Jun', value: 5800 },
];

const PRESETS = [
  {
    name: 'Monthly Revenue Growth',
    points: [
      { id: '1', label: 'Jan', value: 12000 },
      { id: '2', label: 'Feb', value: 18500 },
      { id: '3', label: 'Mar', value: 29000 },
      { id: '4', label: 'Apr', value: 34000 },
      { id: '5', label: 'May', value: 48000 },
      { id: '6', label: 'Jun', value: 62000 },
    ],
  },
  {
    name: 'Website Traffic (Daily Visitors)',
    points: [
      { id: '1', label: 'Mon', value: 420 },
      { id: '2', label: 'Tue', value: 580 },
      { id: '3', label: 'Wed', value: 890 },
      { id: '4', label: 'Thu', value: 810 },
      { id: '5', label: 'Fri', value: 950 },
      { id: '6', label: 'Sat', value: 620 },
      { id: '7', label: 'Sun', value: 510 },
    ],
  },
  {
    name: 'Average Temperature (°C)',
    points: [
      { id: '1', label: 'Jan', value: 4 },
      { id: '2', label: 'Mar', value: 11 },
      { id: '3', label: 'May', value: 19 },
      { id: '4', label: 'Jul', value: 28 },
      { id: '5', label: 'Sep', value: 22 },
      { id: '6', label: 'Nov', value: 9 },
    ],
  },
];

export default function LineGraphMaker() {
  const [points, setPoints] = useState<DataPoint[]>(INITIAL_POINTS);
  const [title, setTitle] = useState('Monthly Revenue Growth');
  const [subtitle, setSubtitle] = useState('Line Graph Maker (No Sign Up Required)');
  const [activeTab, setActiveTab] = useState<'data' | 'design' | 'labels' | 'export'>('data');
  const [curveType, setCurveType] = useState<'smooth' | 'straight'>('smooth');
  const [fillArea, setFillArea] = useState(true);
  const [showDots, setShowDots] = useState(true);
  const [lineColor, setLineColor] = useState('#4f46e5');
  const [strokeWidth, setStrokeWidth] = useState(3);
  const [showGrid, setShowGrid] = useState(true);
  const [valuePrefix, setValuePrefix] = useState('$');
  const [valueSuffix, setValueSuffix] = useState('');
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

  const maxValue = useMemo(() => {
    const max = Math.max(...points.map((p) => Number(p.value) || 0));
    return max > 0 ? max * 1.15 : 100;
  }, [points]);

  const handleAddPoint = () => {
    setPoints([
      ...points,
      {
        id: Date.now().toString(),
        label: `Point ${points.length + 1}`,
        value: 3000,
      },
    ]);
  };

  const handleUpdatePoint = (id: string, field: keyof DataPoint, value: any) => {
    setPoints(points.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const handleDeletePoint = (id: string) => {
    if (points.length <= 2) {
      showToast('Line graph requires at least two points!');
      return;
    }
    setPoints(points.filter((p) => p.id !== id));
  };

  const handleLoadPreset = (name: string) => {
    const preset = PRESETS.find((p) => p.name === name);
    if (!preset) return;
    setPoints(preset.points);
    setTitle(preset.name);
    showToast(`Loaded "${preset.name}" preset`);
  };

  const handleImportSubmit = () => {
    if (!importText.trim()) return;
    const lines = importText.trim().split('\n');
    const parsed: DataPoint[] = [];

    lines.forEach((line, idx) => {
      const parts = line.split(/[,\t;]/).map((p) => p.trim());
      if (parts.length >= 2) {
        const label = parts[0].replace(/^["']|["']$/g, '');
        const val = parseFloat(parts[1].replace(/[^0-9.-]/g, ''));
        if (label && !isNaN(val)) {
          parsed.push({
            id: `pt-${idx}-${Date.now()}`,
            label,
            value: val,
          });
        }
      }
    });

    if (parsed.length >= 2) {
      setPoints(parsed);
      setIsImportModalOpen(false);
      setImportText('');
      showToast(`Imported ${parsed.length} points!`);
    } else {
      showToast('Need at least 2 valid "Label, Value" lines');
    }
  };

  // Compute SVG coordinates and paths
  const chartCoordinates = useMemo(() => {
    const chartWidth = 560;
    const chartHeight = 320;
    const count = points.length;
    const stepX = count > 1 ? chartWidth / (count - 1) : 0;

    const coords = points.map((p, idx) => {
      const x = idx * stepX;
      const y = chartHeight - ((Number(p.value) || 0) / maxValue) * chartHeight;
      return { x, y, label: p.label, value: p.value };
    });

    // Build path string
    if (coords.length === 0) return { linePath: '', areaPath: '', coords: [] };

    let linePath = `M ${coords[0].x} ${coords[0].y}`;

    if (curveType === 'smooth' && coords.length > 2) {
      for (let i = 0; i < coords.length - 1; i++) {
        const p0 = coords[i === 0 ? 0 : i - 1];
        const p1 = coords[i];
        const p2 = coords[i + 1];
        const p3 = coords[i + 2] || p2;

        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;

        linePath += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
      }
    } else {
      for (let i = 1; i < coords.length; i++) {
        linePath += ` L ${coords[i].x} ${coords[i].y}`;
      }
    }

    const last = coords[coords.length - 1];
    const first = coords[0];
    const areaPath = `${linePath} L ${last.x} ${chartHeight} L ${first.x} ${chartHeight} Z`;

    return { linePath, areaPath, coords };
  }, [points, maxValue, curveType]);

  const handleDownloadPng = async () => {
    if (!svgRef.current) return;
    try {
      setIsExporting(true);
      await downloadPng(
        svgRef.current,
        2,
        isTransparent,
        '#ffffff',
        `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'line-graph'}.png`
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
      `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'line-graph'}.svg`
    );
    showToast('Downloaded clean vector SVG without watermark!');
  };

  const handleCopyClipboard = async () => {
    if (!svgRef.current) return;
    try {
      setIsExporting(true);
      const ok = await copyChartImageToClipboard(svgRef.current, 2, isTransparent, '#ffffff');
      if (ok) showToast('Line graph copied to clipboard!');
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

      {/* No Sign Up Highlight */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
              <LineChartIcon className="h-5 w-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-600 text-white">
                  ⚡ Line Graph Maker No Sign Up
                </span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  100% Free & No Watermark
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Plot continuous trends over time with smooth Bézier curves, area gradients, and instant high-res PNG & SVG downloads.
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
              <span className="truncate">Curve & Area</span>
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
                    Points (X-Axis, Y-Value)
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
                      <span className="text-xs font-bold text-slate-400 w-5 text-center">{idx + 1}</span>
                      <input
                        type="text"
                        value={pt.label}
                        onChange={(e) => handleUpdatePoint(pt.id, 'label', e.target.value)}
                        placeholder="e.g. Month"
                        className="flex-1 min-w-0 text-xs sm:text-sm font-medium bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-800 focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="number"
                        step="any"
                        value={pt.value}
                        onChange={(e) => handleUpdatePoint(pt.id, 'value', parseFloat(e.target.value) || 0)}
                        placeholder="Value"
                        className="w-24 sm:w-28 shrink-0 text-xs sm:text-sm font-semibold bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-slate-800 text-right focus:ring-2 focus:ring-indigo-500"
                      />
                      <button
                        onClick={() => handleDeletePoint(pt.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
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
                    <span>Add New Point</span>
                  </button>
                </div>
              </div>
            )}

            {/* DESIGN TAB */}
            {activeTab === 'design' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                    Line Curve Style
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setCurveType('smooth')}
                      className={`p-3 rounded-xl border text-center font-bold text-xs transition ${
                        curveType === 'smooth' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      Smooth Bézier Wave
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurveType('straight')}
                      className={`p-3 rounded-xl border text-center font-bold text-xs transition ${
                        curveType === 'straight' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      Straight Point-to-Point
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Line Color
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={lineColor}
                        onChange={(e) => setLineColor(e.target.value)}
                        className="w-9 h-9 rounded-lg cursor-pointer border border-black/10 p-0"
                      />
                      <input
                        type="text"
                        value={lineColor}
                        onChange={(e) => setLineColor(e.target.value)}
                        className="w-full text-xs font-mono uppercase bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-slate-800"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Line Thickness</span>
                      <span>{strokeWidth}px</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="7"
                      value={strokeWidth}
                      onChange={(e) => setStrokeWidth(parseInt(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50">
                    <div>
                      <span className="block text-xs font-bold text-slate-800">Gradient Fill</span>
                      <span className="block text-[11px] text-slate-500">Area under curve</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={fillArea}
                      onChange={(e) => setFillArea(e.target.checked)}
                      className="w-4 h-4 accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50">
                    <div>
                      <span className="block text-xs font-bold text-slate-800">Data Point Dots</span>
                      <span className="block text-[11px] text-slate-500">Circle markers</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={showDots}
                      onChange={(e) => setShowDots(e.target.checked)}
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
                      placeholder="%"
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

        {/* Right Column: Live SVG Viewport */}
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
                <defs>
                  <linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={lineColor} stopOpacity="0.32" />
                    <stop offset="100%" stopColor={lineColor} stopOpacity="0.0" />
                  </linearGradient>
                </defs>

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

                <g transform="translate(70, 90)">
                  {/* Gridlines */}
                  {showGrid &&
                    [0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
                      const y = 320 - pct * 320;
                      const val = Math.round(pct * maxValue);
                      return (
                        <g key={i}>
                          <line x1="0" y1={y} x2="560" y2={y} stroke="#e2e8f0" strokeDasharray="3,3" />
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

                  {/* Area Fill */}
                  {fillArea && chartCoordinates.areaPath && (
                    <path d={chartCoordinates.areaPath} fill="url(#area-gradient)" />
                  )}

                  {/* Main Line */}
                  {chartCoordinates.linePath && (
                    <path
                      d={chartCoordinates.linePath}
                      fill="none"
                      stroke={lineColor}
                      strokeWidth={strokeWidth}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}

                  {/* Points and Labels */}
                  {chartCoordinates.coords.map((pt, idx) => (
                    <g key={idx}>
                      {showDots && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={strokeWidth + 2}
                          fill="#ffffff"
                          stroke={lineColor}
                          strokeWidth={strokeWidth}
                          className="cursor-pointer hover:scale-125 transition-transform"
                        />
                      )}
                      <text
                        x={pt.x}
                        y={pt.y - 10}
                        textAnchor="middle"
                        className="fill-slate-800 font-semibold text-[11px]"
                        style={{ fontFamily: 'system-ui, sans-serif', fontSize: '11px', fontWeight: 600 }}
                      >
                        {valuePrefix}
                        {pt.value.toLocaleString()}
                        {valueSuffix}
                      </text>
                      <text
                        x={pt.x}
                        y="342"
                        textAnchor="middle"
                        className="fill-slate-600 font-medium text-xs"
                        style={{ fontFamily: 'system-ui, sans-serif', fontSize: '11px' }}
                      >
                        {pt.label}
                      </text>
                    </g>
                  ))}
                </g>
              </svg>
            </div>

            <div className="bg-slate-50/90 border-t border-slate-200/80 px-5 py-3 flex items-center justify-between text-xs text-slate-600">
              <span><strong>Data Points:</strong> {points.length}</span>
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
              placeholder="Jan, 1200&#10;Feb, 1900&#10;Mar, 3100"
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
