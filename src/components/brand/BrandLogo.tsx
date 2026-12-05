import { cn } from "@/lib/utils";

type Props = { tone?: "onDark" | "onLight" };

export default function BrandLogo({ tone = "onDark" }: Props) {
  const onDark = tone === "onDark";

  return (
    <div className="flex items-center gap-3">
      <div
        className={cn(
          "grid size-11 place-items-center rounded-xl text-[13px] font-extrabold tracking-tight",
          onDark ? "bg-white text-ink" : "bg-ink text-white"
        )}
      >
        MOV
      </div>
      <div className="leading-tight">
        <p
          className={cn(
            "text-sm font-extrabold tracking-wide",
            onDark ? "text-white" : "text-ink"
          )}
        >
          KOPI RASA
        </p>
        <p className="text-[9px] font-medium tracking-[0.25em] text-slate-400">
          NUSANTARA
        </p>
      </div>
    </div>
  );
}