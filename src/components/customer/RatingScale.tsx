"use client";

import { cn } from "@/lib/utils";

type Props = {
  label: string;
  value: number | null;
  onChange: (value: number) => void;
};

export default function RatingScale({ label, value, onChange }: Props) {
  return (
    <fieldset className="rounded-2xl border border-line bg-white p-3.5">
      <legend className="sr-only">{label}</legend>
      <p className="text-[12px] font-bold">{label}</p>

      <div className="mt-3 grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={value === n}
            onClick={() => onChange(n)}
            className={cn(
              "rounded-lg border py-2.5 text-[11px] font-semibold transition",
              value === n
                ? "border-ink bg-ink text-white"
                : "border-sky-100 text-slate-400 hover:border-slate-300 hover:text-ink"
            )}
          >
            {n}
          </button>
        ))}
      </div>
    </fieldset>
  );
}