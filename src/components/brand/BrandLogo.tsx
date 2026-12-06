import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = { tone?: "onDark" | "onLight" };

export default function BrandLogo({ tone = "onDark" }: Props) {
  const onDark = tone === "onDark";

  return (
    <div className="flex items-center gap-3">
      <div
        className={cn(
          "relative size-11 shrink-0 overflow-hidden rounded-xl border",
          onDark ? "border-white/15 bg-white" : "border-line bg-white"
        )}
      >
        <Image
          src="/logo.jpeg"
          alt="Logo Kopi Rasa Nusantara"
          fill
          sizes="44px"
          className="object-cover"
          priority
        />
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
