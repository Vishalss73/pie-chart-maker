import { ChartSlice, ChartConfig } from '../types/chart';

/**
 * Serializes an SVG element into a clean standalone SVG string
 */
export function getSvgString(svgElement: SVGSVGElement): string {
  const serializer = new XMLSerializer();
  let source = serializer.serializeToString(svgElement);

  // Add namespaces if missing
  if (!source.match(/^<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)) {
    source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  if (!source.match(/^<svg[^>]+xmlns:xlink="http:\/\/www\.w3\.org\/1999\/xlink"/)) {
    source = source.replace(/^<svg/, '<svg xmlns:xlink="http://www.w3.org/1999/xlink"');
  }

  // XML declaration
  return '<?xml version="1.0" standalone="no"?>\r\n' + source;
}

/**
 * Downloads the chart as a vector SVG file
 */
export function downloadSvg(svgElement: SVGSVGElement, filename = 'pie-chart.svg') {
  const svgString = getSvgString(svgElement);
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Converts the SVG into a high-resolution PNG on an HTML Canvas and triggers download
 */
export async function downloadPng(
  svgElement: SVGSVGElement,
  scale = 2,
  isTransparent = false,
  backgroundColor = '#ffffff',
  filename = 'pie-chart.png'
): Promise<void> {
  const svgString = getSvgString(svgElement);
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const img = new Image();
  img.crossOrigin = 'anonymous';

  return new Promise((resolve, reject) => {
    img.onload = () => {
      try {
        const viewBox = svgElement.viewBox.baseVal;
        const width = (viewBox.width || 600) * scale;
        const height = (viewBox.height || 600) * scale;

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          throw new Error('Canvas 2D context not supported');
        }

        // Fill background if not transparent
        if (!isTransparent) {
          ctx.fillStyle = backgroundColor;
          ctx.fillRect(0, 0, width, height);
        }

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob((pngBlob) => {
          if (!pngBlob) {
            reject(new Error('Failed to generate PNG blob'));
            return;
          }
          const pngUrl = URL.createObjectURL(pngBlob);
          const link = document.createElement('a');
          link.href = pngUrl;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(pngUrl);
          URL.revokeObjectURL(url);
          resolve();
        }, 'image/png');
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };

    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };

    img.src = url;
  });
}

/**
 * Copies the chart image directly to the user's clipboard for immediate pasting
 */
export async function copyChartImageToClipboard(
  svgElement: SVGSVGElement,
  scale = 2,
  isTransparent = false,
  backgroundColor = '#ffffff'
): Promise<boolean> {
  const svgString = getSvgString(svgElement);
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const img = new Image();
  img.crossOrigin = 'anonymous';

  return new Promise((resolve, reject) => {
    img.onload = async () => {
      try {
        const viewBox = svgElement.viewBox.baseVal;
        const width = (viewBox.width || 600) * scale;
        const height = (viewBox.height || 600) * scale;

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          throw new Error('Canvas 2D context not supported');
        }

        if (!isTransparent) {
          ctx.fillStyle = backgroundColor;
          ctx.fillRect(0, 0, width, height);
        }

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(async (pngBlob) => {
          URL.revokeObjectURL(url);
          if (!pngBlob) {
            reject(new Error('Canvas blob generation failed'));
            return;
          }

          if (navigator.clipboard && window.ClipboardItem) {
            await navigator.clipboard.write([
              new ClipboardItem({ 'image/png': pngBlob }),
            ]);
            resolve(true);
          } else {
            reject(new Error('Clipboard API not supported'));
          }
        }, 'image/png');
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };

    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };

    img.src = url;
  });
}

/**
 * Export data to CSV
 */
export function exportToCsv(slices: ChartSlice[], filename = 'pie-chart-data.csv') {
  const total = slices.reduce((acc, s) => acc + (Number(s.value) || 0), 0);
  let csvContent = 'data:text/csv;charset=utf-8,Category,Value,Percentage,Color\r\n';

  slices.forEach((s) => {
    const val = Number(s.value) || 0;
    const pct = total > 0 ? ((val / total) * 100).toFixed(2) : '0';
    const cleanLabel = `"${s.label.replace(/"/g, '""')}"`;
    csvContent += `${cleanLabel},${val},${pct}%,${s.color}\r\n`;
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Export configuration & data as JSON
 */
export function exportToJson(
  slices: ChartSlice[],
  config: ChartConfig,
  filename = 'pie-chart-config.json'
) {
  const payload = {
    generator: 'https://pie-chart-maker.org',
    exportedAt: new Date().toISOString(),
    config,
    slices,
  };
  const jsonStr = JSON.stringify(payload, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
