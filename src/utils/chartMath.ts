export interface Point {
  x: number;
  y: number;
}

export interface ComputedSlice {
  id: string;
  label: string;
  value: number;
  percentage: number;
  formattedPercent: string;
  formattedValue: string;
  color: string;
  startAngle: number; // in radians
  endAngle: number; // in radians
  midAngle: number; // in radians
  pathD: string;
  labelPoint: Point;
  leaderLineStart?: Point;
  leaderLineEnd?: Point;
  labelAlignment: 'start' | 'middle' | 'end';
  textColor: string;
  isExploded: boolean;
  offsetX: number;
  offsetY: number;
}

export function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleInRadians: number
): Point {
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

/**
 * Calculates optimal text color (#ffffff or #0f172a) based on slice background color luminance
 */
export function getContrastColor(hexColor: string): string {
  let hex = hexColor.replace('#', '');
  if (hex.length === 3) {
    hex = hex.split('').map(c => c + c).join('');
  }
  const r = parseInt(hex.substring(0, 2), 16) || 0;
  const g = parseInt(hex.substring(2, 4), 16) || 0;
  const b = parseInt(hex.substring(4, 6), 16) || 0;
  
  // Perceptive luminance formula
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 150 ? '#0f172a' : '#ffffff';
}

/**
 * Generates an SVG path for a pie or donut slice
 */
export function createSlicePath(
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  startAngle: number,
  endAngle: number
): string {
  // If angle covers full circle, prevent degenerate SVG arcs
  const angleDiff = endAngle - startAngle;
  if (angleDiff >= 2 * Math.PI - 0.0001) {
    if (innerRadius <= 0) {
      // Full circle pie
      return `M ${cx} ${cy - outerRadius} A ${outerRadius} ${outerRadius} 0 1 0 ${cx} ${cy + outerRadius} A ${outerRadius} ${outerRadius} 0 1 0 ${cx} ${cy - outerRadius} Z`;
    } else {
      // Full circle donut
      return `M ${cx} ${cy - outerRadius} A ${outerRadius} ${outerRadius} 0 1 0 ${cx} ${cy + outerRadius} A ${outerRadius} ${outerRadius} 0 1 0 ${cx} ${cy - outerRadius} M ${cx} ${cy - innerRadius} A ${innerRadius} ${innerRadius} 0 1 1 ${cx} ${cy + innerRadius} A ${innerRadius} ${innerRadius} 0 1 1 ${cx} ${cy - innerRadius} Z`;
    }
  }

  const largeArcFlag = angleDiff > Math.PI ? 1 : 0;

  const startOuter = polarToCartesian(cx, cy, outerRadius, startAngle);
  const endOuter = polarToCartesian(cx, cy, outerRadius, endAngle);

  if (innerRadius <= 0) {
    // Pure Pie slice
    return [
      `M ${cx} ${cy}`,
      `L ${startOuter.x} ${startOuter.y}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endOuter.x} ${endOuter.y}`,
      'Z',
    ].join(' ');
  } else {
    // Donut slice
    const startInner = polarToCartesian(cx, cy, innerRadius, startAngle);
    const endInner = polarToCartesian(cx, cy, innerRadius, endAngle);

    return [
      `M ${startOuter.x} ${startOuter.y}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endOuter.x} ${endOuter.y}`,
      `L ${endInner.x} ${endInner.y}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${startInner.x} ${startInner.y}`,
      'Z',
    ].join(' ');
  }
}
