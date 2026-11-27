export interface ChartSlice {
  id: string;
  label: string;
  value: number;
  color: string;
  exploded?: boolean;
}

export type ChartType = 'pie' | 'donut' | 'semi-circle';

export type LegendPosition = 'top' | 'bottom' | 'left' | 'right' | 'hidden';

export type LabelFormat = 'both' | 'percent' | 'value' | 'label-only' | 'none';

export type LabelPlacement = 'inside' | 'outside' | 'auto';

export interface ChartConfig {
  title: string;
  subtitle: string;
  chartType: ChartType;
  innerRadiusPercent: number; // For donut (20 to 80)
  padAngle: number; // Gap between slices (0 to 10)
  cornerRadius: number; // Rounded slice corners
  strokeColor: string; // Slice border color
  strokeWidth: number; // Slice border width
  explodedOffset: number; // Pixels to offset exploded slices
  explodeAll: boolean;
  shadow3D: boolean;
  
  // Center content for donut
  donutCenterTitle: string;
  donutCenterSubtitle: string;
  showDonutCenterText: boolean;

  // Labels & Legend
  legendPosition: LegendPosition;
  labelFormat: LabelFormat;
  labelPlacement: LabelPlacement;
  valuePrefix: string; // e.g. "$"
  valueSuffix: string; // e.g. "%" or " units"
  fontSize: number;
  showLeaderLines: boolean;

  // Canvas / Background
  backgroundColor: string; // hex or 'transparent'
  isTransparent: boolean;
  aspectRatio: 'square' | 'wide';
}

export interface ColorPalette {
  id: string;
  name: string;
  colors: string[];
}

export interface PresetDataset {
  id: string;
  name: string;
  description: string;
  slices: { label: string; value: number }[];
  paletteId: string;
}
