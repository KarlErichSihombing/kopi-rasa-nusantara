const W = 520;
const H = 180;
const PAD_X = 16;
const PAD_Y = 16;

type Point = [number, number];

export type ChartSeries = {
  label: string;
  values: number[];
  strokeClass: string;
};

function toPoints(values: number[], minVal: number, maxVal: number): Point[] {
  const range = maxVal - minVal || 1;
  const usableW = W - PAD_X * 2;
  const usableH = H - PAD_Y * 2;

  return values.map((v, i) => [
    PAD_X + (i / Math.max(1, values.length - 1)) * usableW,
    PAD_Y + (1 - (v - minVal) / range) * usableH,
  ]);
}

function smoothPath(points: Point[]) {
  if (points.length === 0) return "";
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  return d;
}

export default function MultiLineChart({
  series,
  labels,
  ariaLabel,
  heightClass = "h-44",
}: {
  series: ChartSeries[];
  labels?: string[];
  ariaLabel: string;
  heightClass?: string;
}) {
  const allValues = series.flatMap((s) => s.values);
  const minVal = Math.min(...allValues);
  const maxVal = Math.max(...allValues);

  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={ariaLabel}
        className={`w-full ${heightClass}`}
      >
        {[0.2, 0.4, 0.6, 0.8].map((r) => (
          <line
            key={r}
            x1={PAD_X}
            x2={W - PAD_X}
            y1={H * r}
            y2={H * r}
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
            className="stroke-slate-200"
          />
        ))}
        {series.map((s) => (
          <path
            key={s.label}
            d={smoothPath(toPoints(s.values, minVal, maxVal))}
            fill="none"
            strokeWidth={2.2}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className={s.strokeClass}
          />
        ))}
      </svg>

      {labels && labels.length > 0 && (
        <div className="mt-2 flex items-center justify-between px-2 text-[9px] text-slate-400">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      )}
    </div>
  );
}
