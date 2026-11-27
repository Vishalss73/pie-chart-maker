import { ColorPalette, PresetDataset } from '../types/chart';

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: 'modern-vibrant',
    name: 'Modern Vibrant',
    colors: ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#3b82f6', '#14b8a6'],
  },
  {
    id: 'corporate-pro',
    name: 'Corporate Executive',
    colors: ['#1e3a8a', '#2563eb', '#38bdf8', '#0284c7', '#0f766e', '#0d9488', '#64748b', '#475569'],
  },
  {
    id: 'sunset-glow',
    name: 'Warm Sunset',
    colors: ['#e11d48', '#f97316', '#fbbf24', '#f43f5e', '#d97706', '#ea580c', '#be123c', '#991b1b'],
  },
  {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    colors: ['#0284c7', '#06b6d4', '#0d9488', '#10b981', '#3b82f6', '#22d3ee', '#2dd4bf', '#0369a1'],
  },
  {
    id: 'pastel-dream',
    name: 'Pastel Dream',
    colors: ['#a78bfa', '#f472b6', '#38bdf8', '#4ade80', '#fbbf24', '#fb7185', '#c084fc', '#818cf8'],
  },
  {
    id: 'forest-earth',
    name: 'Forest & Earth',
    colors: ['#059669', '#10b981', '#84cc16', '#65a30d', '#b45309', '#d97706', '#15803d', '#047857'],
  },
  {
    id: 'cyber-neon',
    name: 'Cyber Neon',
    colors: ['#8b5cf6', '#ec4899', '#06b6d4', '#10b981', '#eab308', '#f43f5e', '#a855f7', '#00f2fe'],
  },
  {
    id: 'monochrome-slate',
    name: 'Slate Minimal',
    colors: ['#0f172a', '#334155', '#475569', '#64748b', '#94a3b8', '#cbd5e1', '#1e293b', '#020617'],
  },
];

export const PRESET_DATASETS: PresetDataset[] = [
  {
    id: 'monthly-budget',
    name: 'Monthly Personal Budget',
    description: 'Typical household income allocation',
    paletteId: 'modern-vibrant',
    slices: [
      { label: 'Housing & Rent', value: 1400 },
      { label: 'Food & Groceries', value: 550 },
      { label: 'Savings & Investments', value: 650 },
      { label: 'Transportation', value: 300 },
      { label: 'Utilities & Internet', value: 200 },
      { label: 'Entertainment & Leisure', value: 250 },
    ],
  },
  {
    id: 'market-share',
    name: 'Smartphone Market Share',
    description: 'Global industry shipment distribution',
    paletteId: 'corporate-pro',
    slices: [
      { label: 'Apple', value: 24 },
      { label: 'Samsung', value: 21 },
      { label: 'Xiaomi', value: 14 },
      { label: 'Transsion', value: 10 },
      { label: 'OPPO / Vivo', value: 13 },
      { label: 'Others', value: 18 },
    ],
  },
  {
    id: 'time-allocation',
    name: '24-Hour Time Breakdown',
    description: 'Daily life balance in hours',
    paletteId: 'sunset-glow',
    slices: [
      { label: 'Sleep & Rest', value: 8 },
      { label: 'Work & Projects', value: 8 },
      { label: 'Family & Social', value: 3 },
      { label: 'Exercise & Health', value: 1.5 },
      { label: 'Meals & Cooking', value: 1.5 },
      { label: 'Hobbies & Reading', value: 2 },
    ],
  },
  {
    id: 'macro-nutrition',
    name: 'Fitness Nutrition Macros',
    description: 'Target caloric intake ratio',
    paletteId: 'forest-earth',
    slices: [
      { label: 'Complex Carbohydrates', value: 45 },
      { label: 'Lean Protein', value: 30 },
      { label: 'Healthy Fats', value: 25 },
    ],
  },
  {
    id: 'website-traffic',
    name: 'Website Traffic Sources',
    description: 'Digital marketing acquisition channels',
    paletteId: 'ocean-breeze',
    slices: [
      { label: 'Organic Search (SEO)', value: 52 },
      { label: 'Direct Visitors', value: 22 },
      { label: 'Social Media', value: 14 },
      { label: 'Referral Links', value: 8 },
      { label: 'Email Newsletters', value: 4 },
    ],
  },
  {
    id: 'customer-satisfaction',
    name: 'Survey Feedback Results',
    description: 'Customer rating sentiment analysis',
    paletteId: 'pastel-dream',
    slices: [
      { label: 'Very Satisfied', value: 58 },
      { label: 'Satisfied', value: 27 },
      { label: 'Neutral', value: 9 },
      { label: 'Unsatisfied', value: 6 },
    ],
  },
];
