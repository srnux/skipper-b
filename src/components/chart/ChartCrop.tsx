import { CHARTS, chartFile, type ChartCrop as Crop } from '../../data/charts';
import { useLang } from '../../i18n/context';

/**
 * A zoomed fragment of a practice chart: the whole chart file as an SVG
 * <image>, cropped by the viewBox (SPEC.md item 12). The browser loads each
 * chart file once and reuses it for every crop.
 */
export function ChartCrop({ crop, alt, className = '' }: { crop: Crop; alt: string; className?: string }) {
  const lang = useLang();
  const c = CHARTS[crop.chart];
  const [x1, y1, x2, y2] = crop.box;
  return (
    <svg
      viewBox={`${x1} ${y1} ${x2 - x1} ${y2 - y1}`}
      role="img"
      aria-label={alt}
      className={`block h-auto w-full border border-ink bg-white ${className}`}
    >
      <image href={chartFile(crop.chart, lang)} width={c.width} height={c.height} />
    </svg>
  );
}
