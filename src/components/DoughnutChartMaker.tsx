'use client';

import React, { useState, useRef, useMemo } from 'react';
import {
  ChartSlice,
  ChartConfig,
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
  CircleDot,
  Palette,
  Sliders,
  Type,
  Upload,
  Check,
  FileSpreadsheet,
  Layers,
  ArrowUpDown,
  ShieldCheck,
  Zap,
} from 'lucide-react';

const INITIAL_SLICES: ChartSlice[] = [
  { id: '1', label: 'Cloud Hosting & Infra', value: 38, color: '#4f46e5' },
  { id: '2', label: 'Engineering Team', value: 32, color: '#06b6d4' },
  { id: '3', label: 'Sales & Marketing', value: 18, color: '#10b981' },
  { id: '4', label: 'Legal & Compliance', value: 12, color: '#f59e0b' },
];

const INITIAL_CONFIG: ChartConfig = {
  title: 'Annual Technology Spend',
  subtitle: 'Doughnut Chart Generator (No Sign Up Required)',
  chartType: 'donut',
  innerRadiusPercent: 62,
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

export default function DoughnutChartMaker() {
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

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const totalValue = useMemo(() => {
    return slices.reduce((acc, s) => acc + (Math.max(0, Number(s.value)) || 0), 0);
  }, [slices]);

  const computedSlices: ComputedSlice[] = useMemo(() => {
    const totalSweep = 2 * Math.PI;
    const baseStartAngle = -Math.PI / 2;

    const cx = 350;
    const cy = 270;
    const outerRadius = 135;
    const innerRadius = (outerRadius * Math.max(20, Math.min(80, config.innerRadiusPercent))) / 100;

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

      const pathD = createSlicePath(cx, cy, outerRadius, innerRadius, startAngle, endAngle);

      const percentage = totalValue > 0 ? (rawVal / totalValue) * 100 : 0;
      const formattedPercent = `${percentage.toFixed(1)}%`;
      const formattedValue = `${config.valuePrefix}${rawVal.toLocaleString()}${config.valueSuffix}`;

      const isOutside = config.labelPlacement === 'outside';
      const labelRadius = isOutside
        ? outerRadius + 22
        : innerRadius + (outerRadius - innerRadius) * 0.55;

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

  const handleAddSlice = () => {
    const palette = COLOR_PALETTES.find((p) => p.id === activePaletteId) || COLOR_PALETTES[0];
    const nextColor = palette.colors[slices.length % palette.colors.length];
    setSlices([
      ...slices,
      {
        id: Date.now().toString(),
        label: `Category ${slices.length + 1}`,
        value: 15,
        color: nextColor,
      },
    ]);
  };

  const handleUpdateSlice = (id: string, field: keyof ChartSlice, value: any) => {
    setSlices(slices.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const handleDeleteSlice = (id: string) => {
    if (slices.length <= 1) {
      showToast('Doughnut chart must have at least one slice!');
      return;
    }
    setSlices(slices.filter((s) => s.id !== id));
  };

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
    showToast(`Applied ${palette.name} palette`);
  };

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

  const handleImportSubmit = () => {
    if (!importText.trim()) return;
    const lines = importText.trim().split('\n');
    const parsed: ChartSlice[] = [];
    const palette = COLOR_PALETTES.find((p) => p.id === activePaletteId) || COLOR_PALETTES[0];

    lines.forEach((line, idx) => {
      const parts = line.split(/[,\t;]/).map((p) => p.trim());
      if (parts.length >= 2) {
        const label = parts[0].replace(/^["']|["']$/g, '');
        const value = parseFloat(parts[1].replace(/[^0-9.-]/g, ''));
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

    if (parsed.length > 0) {
      setSlices(parsed);
      setIsImportModalOpen(false);
      setImportText('');
      showToast(`Imported ${parsed.length} slices!`);
    }
  };

  const handleDownloadPng = async () => {
    if (!svgRef.current) return;
    try {
      setIsExporting(true);
      await downloadPng(
        svgRef.current,
        exportScale,
        config.isTransparent,
        config.backgroundColor,
        `${config.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'doughnut-chart'}.png`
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
      `${config.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'doughnut-chart'}.svg`
    );
    showToast('Downloaded clean vector SVG without watermark!');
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
      if (ok) showToast('Doughnut chart image copied to clipboard!');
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
              <CircleDot className="h-5 w-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-600 text-white">
                  ⚡ Doughnut Chart Maker No Sign Up
                </span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  100% Free & No Watermark
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Customize the center cutout hole, insert middle KPI metrics, and export crisp vector SVG or Ultra-HD PNG images instantly.
              </p>
            </div>
          </div>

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

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column Controls */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-100 overflow-hidden flex flex-col">
          {/* Tabs */}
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
              <span className="truncate">Data ({slices.length})</span>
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
              <span className="truncate">Center & 3D</span>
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
              <span className="truncate">Labels</span>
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
              <span className="truncate">Export</span>
            </button>
          </div>

          <div className="p-4 sm:p-6 space-y-6">
            {/* DATA TAB */}
            {activeTab === 'data' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Categories (Total: {totalValue.toLocaleString()})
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
                  {slices.map((slice) => {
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
                        <input
                          type="color"
                          value={slice.color}
                          onChange={(e) => handleUpdateSlice(slice.id, 'color', e.target.value)}
                          className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg cursor-pointer border border-black/10 overflow-hidden p-0 shrink-0"
                        />

                        <input
                          type="text"
                          value={slice.label}
                          onChange={(e) => handleUpdateSlice(slice.id, 'label', e.target.value)}
                          placeholder="Category name"
                          className="flex-1 min-w-0 text-xs sm:text-sm font-medium bg-white border border-slate-200 rounded-lg px-2 sm:px-2.5 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={slice.value}
                          onChange={(e) => handleUpdateSlice(slice.id, 'value', parseFloat(e.target.value) || 0)}
                          placeholder="Value"
                          className="w-16 sm:w-24 shrink-0 text-xs sm:text-sm font-semibold bg-white border border-slate-200 rounded-lg px-1.5 sm:px-2.5 py-1.5 text-slate-800 text-right focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <div className="hidden sm:block w-12 text-right shrink-0">
                          <span className="text-xs font-semibold text-slate-500">{pct}%</span>
                        </div>

                        <button
                          onClick={() => handleUpdateSlice(slice.id, 'exploded', !slice.exploded)}
                          title="Explode/offset slice"
                          className={`p-1.5 rounded-lg text-xs transition ${
                            slice.exploded ? 'bg-amber-100 text-amber-700' : 'text-slate-400 hover:text-slate-600'
                          }`}
                        >
                          <Layers className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleDeleteSlice(slice.id)}
                          title="Delete slice"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center justify-between">
                  <button
                    onClick={handleAddSlice}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Slice</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-medium text-slate-500">Palette:</span>
                    <select
                      value={activePaletteId}
                      onChange={(e) => handleApplyPalette(e.target.value)}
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

            {/* DESIGN TAB */}
            {activeTab === 'design' && (
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Doughnut Hole Cutout Size</span>
                    <span>{config.innerRadiusPercent}%</span>
                  </div>
                  <input
                    type="range"
                    min="25"
                    max="78"
                    value={config.innerRadiusPercent}
                    onChange={(e) => setConfig({ ...config, innerRadiusPercent: parseInt(e.target.value) })}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">Doughnut Center Text Metric</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.showDonutCenterText}
                        onChange={(e) => setConfig({ ...config, showDonutCenterText: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>

                  {config.showDonutCenterText && (
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Center Main Metric
                        </label>
                        <input
                          type="text"
                          value={config.donutCenterTitle}
                          onChange={(e) => setConfig({ ...config, donutCenterTitle: e.target.value })}
                          className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Subtitle Label
                        </label>
                        <input
                          type="text"
                          value={config.donutCenterSubtitle}
                          onChange={(e) => setConfig({ ...config, donutCenterSubtitle: e.target.value })}
                          className="w-full text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-800"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50">
                    <div>
                      <span className="block text-xs font-bold text-slate-800">3D Elevation</span>
                      <span className="block text-[11px] text-slate-500">Soft drop shadow</span>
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
                      <span className="block text-xs font-bold text-slate-800">Transparent</span>
                      <span className="block text-[11px] text-slate-500">For slides & web</span>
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
              </div>
            )}

            {/* LABELS TAB */}
            {activeTab === 'labels' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                    Chart Title
                  </label>
                  <input
                    type="text"
                    value={config.title}
                    onChange={(e) => setConfig({ ...config, title: e.target.value })}
                    className="w-full text-xs sm:text-sm font-medium bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={config.subtitle}
                    onChange={(e) => setConfig({ ...config, subtitle: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Label Position
                    </label>
                    <select
                      value={config.labelPlacement}
                      onChange={(e) => setConfig({ ...config, labelPlacement: e.target.value as LabelPlacement })}
                      className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-700"
                    >
                      <option value="outside">Outside with Lines</option>
                      <option value="inside">Inside Slices</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Legend
                    </label>
                    <select
                      value={config.legendPosition}
                      onChange={(e) => setConfig({ ...config, legendPosition: e.target.value as LegendPosition })}
                      className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-700"
                    >
                      <option value="bottom">Bottom</option>
                      <option value="top">Top</option>
                      <option value="hidden">Hidden</option>
                    </select>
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
                    <strong>Zero Watermark Included:</strong> Free for commercial presentations, business pitch decks, and publications.
                  </p>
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

                <button
                  onClick={handleDownloadSvg}
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md transition cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Scalable Vector (SVG)</span>
                </button>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => exportToCsv(slices)}
                    className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-3 py-2 rounded-lg transition"
                  >
                    <span>Export CSV</span>
                  </button>
                  <button
                    onClick={() => exportToJson(slices, config)}
                    className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-3 py-2 rounded-lg transition"
                  >
                    <span>Export JSON</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Live Viewport */}
        <div className="lg:col-span-6 sticky top-6 space-y-4">
          <div
            className={`w-full rounded-2xl border border-slate-200/90 shadow-xl overflow-hidden transition-all duration-300 relative ${
              config.isTransparent
                ? 'bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%),linear-gradient(-45deg,#f1f5f9_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f5f9_75%),linear-gradient(-45deg,transparent_75%,#f1f5f9_75%)] bg-[size:20px_20px]'
                : 'bg-white'
            }`}
          >
            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-xl p-1 shadow-sm">
              <button
                onClick={handleCopyClipboard}
                title="Copy Image"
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

            <div className="p-4 sm:p-6 flex items-center justify-center">
              <svg
                ref={svgRef}
                viewBox="0 0 700 560"
                className="w-full h-auto max-w-[560px] select-none"
                style={{
                  backgroundColor: config.isTransparent ? 'transparent' : config.backgroundColor,
                }}
              >
                <defs>
                  <filter id="doughnut-shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
                  </filter>
                </defs>

                {config.title && (
                  <text
                    x="350"
                    y="38"
                    textAnchor="middle"
                    className="text-lg font-bold fill-slate-900"
                    style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: '18px', fontWeight: 700 }}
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
                    style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: '12px' }}
                  >
                    {config.subtitle}
                  </text>
                )}

                <g filter={config.shadow3D ? 'url(#doughnut-shadow)' : undefined}>
                  {computedSlices.map((slice) => {
                    const isHovered = hoveredSliceId === slice.id;
                    const transform = `translate(${slice.offsetX}, ${slice.offsetY}) ${isHovered ? 'scale(1.02)' : 'scale(1)'}`;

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

                        {config.labelPlacement === 'outside' && config.labelFormat !== 'none' && slice.percentage > 3 && (
                          <polyline
                            points={`${slice.leaderLineStart?.x},${slice.leaderLineStart?.y} ${slice.leaderLineEnd?.x},${slice.leaderLineEnd?.y}`}
                            fill="none"
                            stroke="#94a3b8"
                            strokeWidth="1.2"
                            strokeDasharray="2,2"
                          />
                        )}

                        {config.labelFormat !== 'none' && slice.percentage > 3 && (
                          <text
                            x={slice.labelPoint.x}
                            y={slice.labelPoint.y + (config.labelPlacement === 'outside' && config.labelFormat === 'both' ? -2 : 4)}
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
                {config.showDonutCenterText && (
                  <g pointerEvents="none">
                    <text
                      x="350"
                      y="264"
                      textAnchor="middle"
                      className="fill-slate-900 font-extrabold"
                      style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: '28px', fontWeight: 800 }}
                    >
                      {config.donutCenterTitle}
                    </text>
                    <text
                      x="350"
                      y="288"
                      textAnchor="middle"
                      className="fill-slate-500 font-semibold"
                      style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase' }}
                    >
                      {config.donutCenterSubtitle}
                    </text>
                  </g>
                )}

                {/* Legend */}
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
                            style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: '11px' }}
                          >
                            {slice.label.length > 16 ? `${slice.label.slice(0, 15)}…` : slice.label}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}
              </svg>
            </div>

            <div className="bg-slate-50/90 border-t border-slate-200/80 px-5 py-3 flex items-center justify-between text-xs text-slate-600">
              <div className="flex items-center gap-4">
                <span><strong>Slices:</strong> {slices.length}</span>
                <span><strong>Total:</strong> {totalValue.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero Watermark</span>
              </div>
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
              placeholder="Engineering, 4500&#10;Marketing, 2800&#10;Operations, 1500"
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
