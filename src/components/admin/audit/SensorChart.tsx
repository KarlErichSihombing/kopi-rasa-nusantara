const W = 300;
const H = 100;
const PAD = 10;

type Point = [number, number];

function toPoints(values: number[]): Point[] {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  return values.map((v, i) => [
    (i / (values.length - 1)) * W,
    PAD + (1 - (v - min) / range) * (H - PAD * 2),
  ]);
}

function smoothPath(points: Point[]) {
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  return d;
}

export default function SensorChart({
  noise,
  lux,
}: {
  noise: number[];
  lux: number[];
}) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      role="img"
      aria-label="Grafik noise (garis gelap) dan cahaya (garis abu-abu) hari ini"
      className="h-24 w-full"
    >
      {[0.25, 0.5, 0.75].map((r) => (
        <line
          key={r}
          x1={0}
          x2={W}
          y1={H * r}
          y2={H * r}
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
          className="stroke-slate-200"
        />
      ))}
      <path
        d={smoothPath(toPoints(lux))}
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-slate-400"
      />
      <path
        d={smoothPath(toPoints(noise))}
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-slate-900"
      />
    </svg>
  );
}