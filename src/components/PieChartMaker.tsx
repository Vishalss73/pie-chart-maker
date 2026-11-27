'use client';

import React, { useState, useRef, useMemo, useEffect } from 'react';
import {
  ChartSlice,
  ChartConfig,
  ChartType,
  LegendPosition,
  LabelFormat,
  LabelPlacement,
} from '../types/chart';
import { COLOR_PALETTES, PRESET_DATASETS } from '../utils/presets';
import {
  polarToCartesian,
  createSlicePath,
  getContrastColor,
  ComputedSlice,
} from '../utils/chartMath';
import {
  downloadSvg,
  downloadPng,
  copyChartImageToClipboard,
  exportToCsv,
  exportToJson,
} from '../utils/exportChart';
import {
  Plus,
  Trash2,
  Download,
  Copy,
  Sparkles,
  PieChart as PieIcon,
  Palette,
  Sliders,
  Type,
  Upload,
  RotateCcw,
  Check,
  Eye,
  FileSpreadsheet,
  Layers,
  ArrowUpDown,
  Lock,
  ShieldCheck,
  Zap,
} from 'lucide-react';

const INITIAL_SLICES: ChartSlice[] = [
  { id: '1', label: 'Product Development', value: 42, color: '#4f46e5' },
  { id: '2', label: 'Marketing & SEO', value: 28, color: '#06b6d4' },
  { id: '3', label: 'Sales & Outreach', value: 18, color: '#10b981' },
  { id: '4', label: 'Customer Support', value: 12, color: '#f59e0b' },
];

const INITIAL_CONFIG: ChartConfig = {
  title: 'Annual Resource Allocation',
  subtitle: 'Generated with Pie Chart Maker (No Sign Up Required)',
  chartType: 'donut',
  innerRadiusPercent: 55,
  padAngle: 2,
  cornerRadius: 0,
  strokeColor: '#ffffff',
  strokeWidth: 2,
  explodedOffset: 12,
  explodeAll: false,
  shadow3D: true,
  donutCenterTitle: '100%',
  donutCenterSubtitle: 'TOTAL BUDGET',
  showDonutCenterText: true,
  legendPosition: 'bottom',
  labelFormat: 'both',
  labelPlacement: 'outside',
  valuePrefix: '',
  valueSuffix: '%',
  fontSize: 13,
  showLeaderLines: true,
  backgroundColor: '#ffffff',
  isTransparent: false,
  aspectRatio: 'square',
};

export default function PieChartMaker() {
  const [slices, setSlices] = useState<ChartSlice[]>(INITIAL_SLICES);
  const [config, setConfig] = useState<ChartConfig>(INITIAL_CONFIG);
  const [activeTab, setActiveTab] = useState<'data' | 'design' | 'labels' | 'export'>('data');
  const [hoveredSliceId, setHoveredSliceId] = useState<string | null>(null);
  const [activePaletteId, setActivePaletteId] = useState<string>('modern-vibrant');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [exportScale, setExportScale] = useState<number>(2);

  const svgRef = useRef<SVGSVGElement | null>(null);

  // Show toast notification helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Calculate total sum of slices
  const totalValue = useMemo(() => {
    return slices.reduce((acc, s) => acc + (Math.max(0, Number(s.value)) || 0), 0);
  }, [slices]);

  // Compute slice geometries and layout
  const computedSlices: ComputedSlice[] = useMemo(() => {
    const isSemi = config.chartType === 'semi-circle';
    const totalSweep = isSemi ? Math.PI : 2 * Math.PI;
    const baseStartAngle = isSemi ? -Math.PI : -Math.PI / 2;

    const cx = 350;
    const cy = isSemi ? 360 : 270;
    const outerRadius = isSemi ? 190 : 135;
    const innerRadius =
      config.chartType === 'donut'
        ? (outerRadius * config.innerRadiusPercent) / 100
        : config.chartType === 'semi-circle'
        ? (outerRadius * Math.min(config.innerRadiusPercent, 60)) / 100
        : 0;

    let currentAngle = baseStartAngle;

    return slices.map((slice) => {
      const rawVal = Math.max(0, Number(slice.value)) || 0;
      const proportion = totalValue > 0 ? rawVal / totalValue : 0;
      const sliceSweep = proportion * totalSweep;

      const startAngle = currentAngle;
      const endAngle = currentAngle + sliceSweep;
      const midAngle = startAngle + sliceSweep / 2;
      currentAngle = endAngle;

      const isExploded = Boolean(config.explodeAll || slice.exploded);
      const offsetDist = isExploded ? config.explodedOffset : 0;
      const offsetX = offsetDist * Math.cos(midAngle);
      const offsetY = offsetDist * Math.sin(midAngle);

      // SVG path
      const pathD = createSlicePath(cx, cy, outerRadius, innerRadius, startAngle, endAngle);

      // Label positioning
      const percentage = totalValue > 0 ? (rawVal / totalValue) * 100 : 0;
      const formattedPercent = `${percentage.toFixed(1)}%`;
      const formattedValue = `${config.valuePrefix}${rawVal.toLocaleString()}${config.valueSuffix}`;

      // Inside or Outside label coordinates
      const isOutside = config.labelPlacement === 'outside';
      const labelRadius = isOutside
        ? outerRadius + 22
        : innerRadius > 0
        ? innerRadius + (outerRadius - innerRadius) * 0.55
        : outerRadius * 0.65;

      const labelPoint = polarToCartesian(cx, cy, labelRadius, midAngle);
      const leaderStart = polarToCartesian(cx, cy, outerRadius + 3, midAngle);
      const leaderEnd = polarToCartesian(cx, cy, outerRadius + 16, midAngle);

      const labelAlignment: 'start' | 'middle' | 'end' = isOutside
        ? Math.cos(midAngle) > 0.08
          ? 'start'
          : Math.cos(midAngle) < -0.08
          ? 'end'
          : 'middle'
        : 'middle';

      const textColor = isOutside ? '#1e293b' : getContrastColor(slice.color);

      return {
        id: slice.id,
        label: slice.label,
        value: rawVal,
        percentage,
        formattedPercent,
        formattedValue,
        color: slice.color,
        startAngle,
        endAngle,
        midAngle,
        pathD,
        labelPoint,
        leaderLineStart: leaderStart,
        leaderLineEnd: leaderEnd,
        labelAlignment,
        textColor,
        isExploded,
        offsetX,
        offsetY,
      };
    });
  }, [slices, config, totalValue]);

  // Handlers for slice management
  const handleAddSlice = () => {
    const currentPalette =
      COLOR_PALETTES.find((p) => p.id === activePaletteId) || COLOR_PALETTES[0];
    const nextColor = currentPalette.colors[slices.length % currentPalette.colors.length];
    const newSlice: ChartSlice = {
      id: Date.now().toString(),
      label: `Category ${slices.length + 1}`,
      value: 20,
      color: nextColor,
    };
    setSlices([...slices, newSlice]);
  };

  const handleUpdateSlice = (id: string, field: keyof ChartSlice, value: any) => {
    setSlices(
      slices.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const handleDeleteSlice = (id: string) => {
    if (slices.length <= 1) {
      showToast('Chart must have at least one slice!');
      return;
    }
    setSlices(slices.filter((s) => s.id !== id));
  };

  const handleSortSlices = (order: 'desc' | 'asc') => {
    const sorted = [...slices].sort((a, b) =>
      order === 'desc' ? Number(b.value) - Number(a.value) : Number(a.value) - Number(b.value)
    );
    setSlices(sorted);
    showToast(`Sorted slices by value (${order === 'desc' ? 'High to Low' : 'Low to High'})`);
  };

  // Palette application
  const handleApplyPalette = (paletteId: string) => {
    setActivePaletteId(paletteId);
    const palette = COLOR_PALETTES.find((p) => p.id === paletteId);
    if (!palette) return;

    setSlices(
      slices.map((slice, idx) => ({
        ...slice,
        color: palette.colors[idx % palette.colors.length],
      }))
    );
    showToast(`Applied ${palette.name} color palette`);
  };

  // Load preset dataset
  const handleLoadPreset = (presetId: string) => {
    const preset = PRESET_DATASETS.find((p) => p.id === presetId);
    if (!preset) return;

    const palette = COLOR_PALETTES.find((p) => p.id === preset.paletteId) || COLOR_PALETTES[0];
    setActivePaletteId(palette.id);

    const newSlices: ChartSlice[] = preset.slices.map((item, idx) => ({
      id: `slice-${idx}-${Date.now()}`,
      label: item.label,
      value: item.value,
      color: palette.colors[idx % palette.colors.length],
    }));

    setSlices(newSlices);
    setConfig((prev) => ({
      ...prev,
      title: preset.name,
      subtitle: preset.description,
      donutCenterTitle: `${newSlices.reduce((acc, s) => acc + s.value, 0).toLocaleString()}`,
    }));
    showToast(`Loaded "${preset.name}" preset`);
  };

  // Import CSV / Text
  const handleImportSubmit = () => {
    if (!importText.trim()) {
      showToast('Please paste data before importing');
      return;
    }

    const lines = importText.trim().split('\n');
    const parsed: ChartSlice[] = [];
    const palette = COLOR_PALETTES.find((p) => p.id === activePaletteId) || COLOR_PALETTES[0];

    lines.forEach((line, idx) => {
      // Split by comma, tab, or semicolon
      const parts = line.split(/[,\t;]/).map((p) => p.trim());
      if (parts.length >= 2) {
        const label = parts[0].replace(/^["']|["']$/g, '');
        const valStr = parts[1].replace(/[^0-9.-]/g, '');
        const value = parseFloat(valStr);
        if (label && !isNaN(value) && value >= 0) {
          parsed.push({
            id: `import-${idx}-${Date.now()}`,
            label,
            value,
            color: palette.colors[idx % palette.colors.length],
          });
        }
      }
    });

    if (parsed.length === 0) {
      showToast('Could not parse any valid "Label, Value" lines.');
      return;
    }

    setSlices(parsed);
    setIsImportModalOpen(false);
    setImportText('');
    showToast(`Successfully imported ${parsed.length} slices!`);
  };

  // Export actions
  const handleDownloadPng = async () => {
    if (!svgRef.current) return;
    try {
      setIsExporting(true);
      await downloadPng(
        svgRef.current,
        exportScale,
        config.isTransparent,
        config.backgroundColor,
        `${config.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'pie-chart'}.png`
      );
      showToast(`Downloaded High-Res PNG (${exportScale}x) without watermark!`);
    } catch (err) {
      console.error(err);
      showToast('Failed to export PNG');
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    try {
      downloadSvg(
        svgRef.current,
        `${config.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'pie-chart'}.svg`
      );
      showToast('Downloaded clean vector SVG without watermark!');
    } catch (err) {
      console.error(err);
      showToast('Failed to export SVG');
    }
  };

  const handleCopyClipboard = async () => {
    if (!svgRef.current) return;
    try {
      setIsExporting(true);
      const ok = await copyChartImageToClipboard(
        svgRef.current,
        2,
        config.isTransparent,
        config.backgroundColor
      );
      if (ok) {
        showToast('Chart image copied to clipboard! Paste directly into Slides, Slack, or Docs.');
      }
    } catch (err) {
      console.error(err);
      showToast('Could not copy to clipboard. Try downloading PNG.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section id="tool-builder" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Toast Notification */}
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
              <Zap className="h-5 w-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-600 text-white">
                  ⚡ Pie Chart Maker No Sign Up
                </span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  100% Free & No Watermark
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                Generate high-resolution pie and donut charts in seconds. All data is processed client-side in your browser for absolute privacy.
              </p>
            </div>
          </div>

          {/* Quick Preset Selector */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-semibold text-slate-600 whitespace-nowrap">Load Preset:</span>
            <select
              aria-label="Load Preset Dataset"
              onChange={(e) => handleLoadPreset(e.target.value)}
              defaultValue=""
              className="text-xs font-medium bg-white border border-slate-300 text-slate-800 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-56 cursor-pointer"
            >
              <option value="" disabled>Choose a template...</option>
              {PRESET_DATASETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Editor & Right Live Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Configuration Controls (Tabs) */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-100 overflow-hidden flex flex-col">
          {/* Tabs Navigation */}
          <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50/80 p-1 sm:p-1.5 gap-1">
            <button
              onClick={() => setActiveTab('data')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-2 sm:py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer truncate ${
                activeTab === 'data'
                  ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">
                <span className="hidden md:inline">Data Slices</span>
                <span className="md:hidden">Data</span> ({slices.length})
              </span>
            </button>

            <button
              onClick={() => setActiveTab('design')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-2 sm:py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer truncate ${
                activeTab === 'design'
                  ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">
                <span className="hidden md:inline">Style & 3D</span>
                <span className="md:hidden">Style</span>
              </span>
            </button>

            <button
              onClick={() => setActiveTab('labels')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-2 sm:py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer truncate ${
                activeTab === 'labels'
                  ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Type className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">
                <span className="hidden md:inline">Labels</span>
                <span className="md:hidden">Labels</span>
              </span>
            </button>

            <button
              onClick={() => setActiveTab('export')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-2 sm:py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer truncate ${
                activeTab === 'export'
                  ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">
                <span className="hidden md:inline">Export</span>
                <span className="md:hidden">Export</span>
              </span>
            </button>
          </div>

          {/* Tab Content Panes */}
          <div className="p-4 sm:p-6 space-y-6">
            {/* TAB 1: DATA SLICES */}
            {activeTab === 'data' && (
              <div className="space-y-4">
                {/* Data Header Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Categories
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      Total: {totalValue.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleSortSlices('desc')}
                      title="Sort high to low"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg transition"
                    >
                      <ArrowUpDown className="w-3.5 h-3.5" />
                      <span>Sort</span>
                    </button>
                    <button
                      onClick={() => setIsImportModalOpen(true)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1.5 rounded-lg transition"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Paste CSV / Excel</span>
                    </button>
                  </div>
                </div>

                {/* Slices List */}
                <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {slices.map((slice, index) => {
                    const pct = totalValue > 0 ? ((Number(slice.value) / totalValue) * 100).toFixed(1) : '0';
                    return (
                      <div
                        key={slice.id}
                        onMouseEnter={() => setHoveredSliceId(slice.id)}
                        onMouseLeave={() => setHoveredSliceId(null)}
                        className={`group flex items-center gap-1.5 sm:gap-2.5 p-1.5 sm:p-2.5 rounded-xl border transition-all ${
                          hoveredSliceId === slice.id
                            ? 'border-indigo-400 bg-indigo-50/40 shadow-sm'
                            : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                        }`}
                      >
                        {/* Slice Color Picker */}
                        <div className="relative shrink-0">
                          <input
                            type="color"
                            value={slice.color}
                            onChange={(e) => handleUpdateSlice(slice.id, 'color', e.target.value)}
                            aria-label={`Color for ${slice.label}`}
                            className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg cursor-pointer border border-black/10 overflow-hidden p-0"
                          />
                        </div>

                        {/* Label Input */}
                        <div className="flex-1 min-w-0">
                          <input
                            type="text"
                            value={slice.label}
                            onChange={(e) => handleUpdateSlice(slice.id, 'label', e.target.value)}
                            placeholder="Category name"
                            aria-label={`Label for item ${index + 1}`}
                            className="w-full text-xs sm:text-sm font-medium bg-white border border-slate-200 rounded-lg px-2 sm:px-2.5 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>

                        {/* Numeric Value Input */}
                        <div className="w-16 sm:w-24 shrink-0">
                          <input
                            type="number"
                            min="0"
                            step="any"
                            value={slice.value}
                            onChange={(e) => handleUpdateSlice(slice.id, 'value', parseFloat(e.target.value) || 0)}
                            placeholder="Value"
                            aria-label={`Value for ${slice.label}`}
                            className="w-full text-xs sm:text-sm font-semibold bg-white border border-slate-200 rounded-lg px-1.5 sm:px-2.5 py-1.5 text-slate-800 text-right focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>

                        {/* Percentage badge */}
                        <div className="hidden sm:block w-12 text-right shrink-0">
                          <span className="text-xs font-semibold text-slate-500">{pct}%</span>
                        </div>

                        {/* Explode / Pop-out toggle */}
                        <button
                          onClick={() => handleUpdateSlice(slice.id, 'exploded', !slice.exploded)}
                          title={slice.exploded ? 'Slice offset enabled' : 'Click to explode this slice'}
                          aria-label={`Toggle pop out for ${slice.label}`}
                          className={`p-1.5 rounded-lg text-xs transition ${
                            slice.exploded
                              ? 'bg-amber-100 text-amber-700'
                              : 'text-slate-400 hover:text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          <Layers className="w-4 h-4" />
                        </button>

                        {/* Delete Slice */}
                        <button
                          onClick={() => handleDeleteSlice(slice.id)}
                          title="Delete slice"
                          aria-label={`Delete ${slice.label}`}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Add Row Button & Palette Bar */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center justify-between">
                  <button
                    onClick={handleAddSlice}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Slice</span>
                  </button>

                  {/* Color Palette Quick Selector */}
                  <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto justify-end">
                    <span className="text-xs font-medium text-slate-500 whitespace-nowrap">Palette:</span>
                    <select
                      value={activePaletteId}
                      onChange={(e) => handleApplyPalette(e.target.value)}
                      aria-label="Color Palette"
                      className="text-xs bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {COLOR_PALETTES.map((pal) => (
                        <option key={pal.id} value={pal.id}>
                          {pal.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: DESIGN & STYLE */}
            {activeTab === 'design' && (
              <div className="space-y-5">
                {/* Chart Type Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                    Chart Style Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setConfig({ ...config, chartType: 'pie' })}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition ${
                        config.chartType === 'pie'
                          ? 'border-indigo-600 bg-indigo-50/60 text-indigo-700 font-bold'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <PieIcon className="w-5 h-5 mb-1 text-indigo-600" />
                      <span className="text-xs">Classic Pie</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfig({ ...config, chartType: 'donut' })}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition ${
                        config.chartType === 'donut'
                          ? 'border-indigo-600 bg-indigo-50/60 text-indigo-700 font-bold'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <div className="w-5 h-5 rounded-full border-4 border-indigo-600 mb-1" />
                      <span className="text-xs">Donut Chart</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfig({ ...config, chartType: 'semi-circle' })}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition ${
                        config.chartType === 'semi-circle'
                          ? 'border-indigo-600 bg-indigo-50/60 text-indigo-700 font-bold'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <div className="w-5 h-2.5 rounded-t-full border-t-4 border-l-4 border-r-4 border-indigo-600 mb-1" />
                      <span className="text-xs">Semi-Circle (180°)</span>
                    </button>
                  </div>
                </div>

                {/* Donut Hole Size Slider (if donut) */}
                {(config.chartType === 'donut' || config.chartType === 'semi-circle') && (
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Donut Hole Cutout Radius</span>
                      <span>{config.innerRadiusPercent}%</span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="75"
                      value={config.innerRadiusPercent}
                      onChange={(e) =>
                        setConfig({ ...config, innerRadiusPercent: parseInt(e.target.value) })
                      }
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>
                )}

                {/* Donut Center Content (if donut) */}
                {config.chartType === 'donut' && (
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700">Donut Center Metric</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={config.showDonutCenterText}
                          onChange={(e) =>
                            setConfig({ ...config, showDonutCenterText: e.target.checked })
                          }
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>

                    {config.showDonutCenterText && (
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Main Metric / Number
                          </label>
                          <input
                            type="text"
                            value={config.donutCenterTitle}
                            onChange={(e) =>
                              setConfig({ ...config, donutCenterTitle: e.target.value })
                            }
                            className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-800"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Subtitle / Unit
                          </label>
                          <input
                            type="text"
                            value={config.donutCenterSubtitle}
                            onChange={(e) =>
                              setConfig({ ...config, donutCenterSubtitle: e.target.value })
                            }
                            className="w-full text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-800"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 3D Depth Shadow & Stroke */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50">
                    <div>
                      <span className="block text-xs font-bold text-slate-800">3D Soft Elevation</span>
                      <span className="block text-[11px] text-slate-500">Adds realistic drop shadow</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.shadow3D}
                        onChange={(e) => setConfig({ ...config, shadow3D: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50">
                    <div>
                      <span className="block text-xs font-bold text-slate-800">Explode All Slices</span>
                      <span className="block text-[11px] text-slate-500">Radially separate pieces</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.explodeAll}
                        onChange={(e) => setConfig({ ...config, explodeAll: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>
                </div>

                {/* Slices Separation & Border Thickness */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Slice Gap (Border)</span>
                      <span>{config.strokeWidth}px</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="6"
                      value={config.strokeWidth}
                      onChange={(e) =>
                        setConfig({ ...config, strokeWidth: parseInt(e.target.value) })
                      }
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Explosion Offset</span>
                      <span>{config.explodedOffset}px</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="24"
                      value={config.explodedOffset}
                      onChange={(e) =>
                        setConfig({ ...config, explodedOffset: parseInt(e.target.value) })
                      }
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Background Color Settings */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="block text-xs font-bold text-slate-800">Transparent Background</span>
                    <span className="block text-[11px] text-slate-500">Ideal for slides & dark mode apps</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.isTransparent}
                      onChange={(e) => setConfig({ ...config, isTransparent: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>
              </div>
            )}

            {/* TAB 3: LABELS & LEGEND */}
            {activeTab === 'labels' && (
              <div className="space-y-5">
                {/* Title & Subtitle */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Chart Title
                    </label>
                    <input
                      type="text"
                      value={config.title}
                      onChange={(e) => setConfig({ ...config, title: e.target.value })}
                      placeholder="e.g. Q4 Sales Revenue Breakdown"
                      className="w-full text-xs sm:text-sm font-medium bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Chart Subtitle
                    </label>
                    <input
                      type="text"
                      value={config.subtitle}
                      onChange={(e) => setConfig({ ...config, subtitle: e.target.value })}
                      placeholder="e.g. Source: Internal Financial Reports"
                      className="w-full text-xs sm:text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                {/* Label Format Options */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                    Slice Label Display Format
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'both', label: 'Both (Name + %)' },
                      { id: 'percent', label: 'Percent Only (%)' },
                      { id: 'value', label: 'Raw Value' },
                      { id: 'label-only', label: 'Label Name Only' },
                      { id: 'none', label: 'Hidden / None' },
                    ].map((fmt) => (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => setConfig({ ...config, labelFormat: fmt.id as LabelFormat })}
                        className={`text-xs py-2 px-3 rounded-lg border text-center transition font-medium ${
                          config.labelFormat === fmt.id
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-semibold'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {fmt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Label Placement & Leader lines */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Label Position
                    </label>
                    <select
                      value={config.labelPlacement}
                      onChange={(e) =>
                        setConfig({ ...config, labelPlacement: e.target.value as LabelPlacement })
                      }
                      className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-700 font-medium focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="outside">Outside with Lines</option>
                      <option value="inside">Inside Slices</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Legend Position
                    </label>
                    <select
                      value={config.legendPosition}
                      onChange={(e) =>
                        setConfig({ ...config, legendPosition: e.target.value as LegendPosition })
                      }
                      className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-700 font-medium focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="bottom">Bottom</option>
                      <option value="top">Top</option>
                      <option value="right">Right Side</option>
                      <option value="left">Left Side</option>
                      <option value="hidden">Hidden</option>
                    </select>
                  </div>
                </div>

                {/* Prefix and Suffix */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Value Prefix (e.g. $, €)
                    </label>
                    <input
                      type="text"
                      value={config.valuePrefix}
                      onChange={(e) => setConfig({ ...config, valuePrefix: e.target.value })}
                      placeholder="$"
                      className="w-full text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Value Suffix (e.g. units, %)
                    </label>
                    <input
                      type="text"
                      value={config.valueSuffix}
                      onChange={(e) => setConfig({ ...config, valueSuffix: e.target.value })}
                      placeholder="%"
                      className="w-full text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-800"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: EXPORT & SHARE */}
            {activeTab === 'export' && (
              <div className="space-y-5">
                <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <p className="text-xs text-emerald-900 leading-relaxed">
                    <strong>100% Free & No Watermark:</strong> All exported files belong to you. High-res PNG and vector SVG are ready for commercial pitch decks, research papers, and websites.
                  </p>
                </div>

                {/* PNG Export Controls */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">High-Resolution PNG</h4>
                      <p className="text-[11px] text-slate-500">Crisp raster image for presentations</p>
                    </div>

                    <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-1 rounded-lg">
                      <button
                        onClick={() => setExportScale(1)}
                        className={`px-2 py-0.5 text-xs font-bold rounded ${
                          exportScale === 1 ? 'bg-indigo-600 text-white' : 'text-slate-600'
                        }`}
                      >
                        1x
                      </button>
                      <button
                        onClick={() => setExportScale(2)}
                        className={`px-2 py-0.5 text-xs font-bold rounded ${
                          exportScale === 2 ? 'bg-indigo-600 text-white' : 'text-slate-600'
                        }`}
                      >
                        2x HD
                      </button>
                      <button
                        onClick={() => setExportScale(4)}
                        className={`px-2 py-0.5 text-xs font-bold rounded ${
                          exportScale === 4 ? 'bg-indigo-600 text-white' : 'text-slate-600'
                        }`}
                      >
                        4x Ultra
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      onClick={handleDownloadPng}
                      disabled={isExporting}
                      className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PNG</span>
                    </button>

                    <button
                      onClick={handleCopyClipboard}
                      disabled={isExporting}
                      className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition cursor-pointer"
                    >
                      <Copy className="w-4 h-4 text-indigo-600" />
                      <span>Copy Image</span>
                    </button>
                  </div>
                </div>

                {/* SVG Vector Export */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Scalable Vector Graphics (SVG)</h4>
                    <p className="text-[11px] text-slate-500">Lossless resolution, editable in Figma/Illustrator</p>
                  </div>

                  <button
                    onClick={handleDownloadSvg}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md transition cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download SVG</span>
                  </button>
                </div>

                {/* Raw Data Export */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => exportToCsv(slices)}
                    className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-3 py-2 rounded-lg transition"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Export CSV Data</span>
                  </button>

                  <button
                    onClick={() => exportToJson(slices, config)}
                    className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-3 py-2 rounded-lg transition"
                  >
                    <span>Export JSON State</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Live Interactive SVG Viewport */}
        <div className="lg:col-span-6 sticky top-6 space-y-4">
          <div
            className={`w-full rounded-2xl border border-slate-200/90 shadow-xl overflow-hidden transition-all duration-300 relative ${
              config.isTransparent
                ? 'bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%),linear-gradient(-45deg,#f1f5f9_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f5f9_75%),linear-gradient(-45deg,transparent_75%,#f1f5f9_75%)] bg-[size:20px_20px]'
                : 'bg-white'
            }`}
          >
            {/* Action Bar overlay on chart */}
            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-xl p-1 shadow-sm">
              <button
                onClick={handleCopyClipboard}
                title="Copy Image to Clipboard"
                className="p-1.5 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition"
              >
                <Copy className="w-4 h-4" />
              </button>
              <button
                onClick={handleDownloadPng}
                title="Download High-Res PNG"
                className="p-1.5 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>

            {/* SVG Visual Component */}
            <div className="p-4 sm:p-6 flex items-center justify-center">
              <svg
                ref={svgRef}
                viewBox="0 0 700 560"
                className="w-full h-auto max-w-[560px] select-none"
                style={{
                  backgroundColor: config.isTransparent ? 'transparent' : config.backgroundColor,
                }}
              >
                {/* SVG Definitions: Drop Shadows & Filters */}
                <defs>
                  <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow
                      dx="0"
                      dy="6"
                      stdDeviation="8"
                      floodColor="#0f172a"
                      floodOpacity="0.14"
                    />
                  </filter>
                  <filter id="hover-shadow" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow
                      dx="0"
                      dy="8"
                      stdDeviation="12"
                      floodColor="#4f46e5"
                      floodOpacity="0.3"
                    />
                  </filter>
                </defs>

                {/* Chart Header (Title & Subtitle) */}
                {config.title && (
                  <text
                    x="350"
                    y="38"
                    textAnchor="middle"
                    className="text-lg font-bold fill-slate-900"
                    style={{
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      fontSize: '18px',
                      fontWeight: 700,
                    }}
                  >
                    {config.title}
                  </text>
                )}
                {config.subtitle && (
                  <text
                    x="350"
                    y="58"
                    textAnchor="middle"
                    className="text-xs fill-slate-500 font-medium"
                    style={{
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      fontSize: '12px',
                    }}
                  >
                    {config.subtitle}
                  </text>
                )}

                {/* Slices Group */}
                <g filter={config.shadow3D ? 'url(#soft-shadow)' : undefined}>
                  {computedSlices.map((slice) => {
                    const isHovered = hoveredSliceId === slice.id;
                    const transform = `translate(${slice.offsetX}, ${slice.offsetY}) ${
                      isHovered ? 'scale(1.02)' : 'scale(1)'
                    }`;

                    return (
                      <g
                        key={slice.id}
                        transform={transform}
                        style={{ transformOrigin: '350px 270px' }}
                        className="transition-all duration-200 cursor-pointer"
                        onMouseEnter={() => setHoveredSliceId(slice.id)}
                        onMouseLeave={() => setHoveredSliceId(null)}
                      >
                        <path
                          d={slice.pathD}
                          fill={slice.color}
                          stroke={config.strokeColor}
                          strokeWidth={config.strokeWidth}
                          strokeLinejoin="round"
                          opacity={hoveredSliceId && !isHovered ? 0.75 : 1}
                        />

                        {/* Leader Line for outside labels */}
                        {config.labelPlacement === 'outside' &&
                          config.labelFormat !== 'none' &&
                          slice.percentage > 3 && (
                            <polyline
                              points={`${slice.leaderLineStart?.x},${slice.leaderLineStart?.y} ${slice.leaderLineEnd?.x},${slice.leaderLineEnd?.y}`}
                              fill="none"
                              stroke="#94a3b8"
                              strokeWidth="1.2"
                              strokeDasharray="2,2"
                            />
                          )}

                        {/* Slice Text Label */}
                        {config.labelFormat !== 'none' && slice.percentage > 3 && (
                          <text
                            x={slice.labelPoint.x}
                            y={
                              slice.labelPoint.y +
                              (config.labelPlacement === 'outside' && config.labelFormat === 'both'
                                ? -2
                                : 4)
                            }
                            textAnchor={slice.labelAlignment}
                            fill={slice.textColor}
                            style={{
                              fontFamily: 'system-ui, -apple-system, sans-serif',
                              fontSize: `${config.fontSize}px`,
                              fontWeight: 600,
                              pointerEvents: 'none',
                            }}
                          >
                            {config.labelFormat === 'both' && config.labelPlacement === 'outside' ? (
                              <>
                                <tspan x={slice.labelPoint.x} dy="0">
                                  {slice.label.length > 15 ? `${slice.label.slice(0, 14)}…` : slice.label}
                                </tspan>
                                <tspan
                                  x={slice.labelPoint.x}
                                  dy="13"
                                  fill="#475569"
                                  fontSize={`${Math.max(10, config.fontSize - 1)}px`}
                                  fontWeight="500"
                                >
                                  {slice.formattedPercent}
                                </tspan>
                              </>
                            ) : config.labelFormat === 'both' ? (
                              `${slice.label.length > 14 ? `${slice.label.slice(0, 13)}…` : slice.label}: ${slice.formattedPercent}`
                            ) : null}
                            {config.labelFormat === 'percent' && slice.formattedPercent}
                            {config.labelFormat === 'value' && slice.formattedValue}
                            {config.labelFormat === 'label-only' &&
                              (slice.label.length > 18 ? `${slice.label.slice(0, 17)}…` : slice.label)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>

                {/* Donut Center Display */}
                {config.chartType === 'donut' && config.showDonutCenterText && (
                  <g pointerEvents="none">
                    <text
                      x="350"
                      y="264"
                      textAnchor="middle"
                      className="fill-slate-900 font-extrabold"
                      style={{
                        fontFamily: 'system-ui, -apple-system, sans-serif',
                        fontSize: '28px',
                        fontWeight: 800,
                      }}
                    >
                      {config.donutCenterTitle}
                    </text>
                    <text
                      x="350"
                      y="288"
                      textAnchor="middle"
                      className="fill-slate-500 font-semibold"
                      style={{
                        fontFamily: 'system-ui, -apple-system, sans-serif',
                        fontSize: '11px',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {config.donutCenterSubtitle}
                    </text>
                  </g>
                )}

                {/* Chart Legend (Bottom rendered in SVG for flawless export) */}
                {config.legendPosition === 'bottom' && (
                  <g transform="translate(85, 495)">
                    {computedSlices.slice(0, 6).map((slice, idx) => {
                      const col = idx % 3;
                      const row = Math.floor(idx / 3);
                      const x = col * 180;
                      const y = row * 24;

                      return (
                        <g
                          key={`leg-${slice.id}`}
                          transform={`translate(${x}, ${y})`}
                          onMouseEnter={() => setHoveredSliceId(slice.id)}
                          onMouseLeave={() => setHoveredSliceId(null)}
                          className="cursor-pointer"
                        >
                          <rect width="12" height="12" rx="3" fill={slice.color} />
                          <text
                            x="18"
                            y="10"
                            className="fill-slate-700 font-medium text-xs"
                            style={{
                              fontFamily: 'system-ui, -apple-system, sans-serif',
                              fontSize: '11px',
                            }}
                          >
                            {slice.label.length > 16
                              ? `${slice.label.slice(0, 15)}…`
                              : slice.label}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}
              </svg>
            </div>

            {/* Quick Chart Stats Bar */}
            <div className="bg-slate-50/90 border-t border-slate-200/80 px-5 py-3 flex items-center justify-between text-xs text-slate-600">
              <div className="flex items-center gap-4">
                <span>
                  <strong>Categories:</strong> {slices.length}
                </span>
                <span>
                  <strong>Total Value:</strong> {totalValue.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero Watermark Included</span>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons Under Viewport */}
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

      {/* CSV / Excel Import Modal */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Upload className="w-5 h-5 text-indigo-600" />
                <span>Import Data from CSV or Excel</span>
              </h3>
              <button
                onClick={() => setIsImportModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Paste two-column tabular data (e.g. from Google Sheets, Microsoft Excel, or CSV). Format each row as <code>Category, Value</code>:
            </p>

            <textarea
              rows={6}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Housing, 1400&#10;Groceries, 550&#10;Savings, 650&#10;Transport, 300"
              className="w-full text-xs font-mono p-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setIsImportModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleImportSubmit}
                className="px-5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-md transition"
              >
                Import & Update Chart
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
