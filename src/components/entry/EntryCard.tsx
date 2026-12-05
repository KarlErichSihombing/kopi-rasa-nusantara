import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  variant?: "dark" | "light";
};

export default function EntryCard({
  href,
  icon,
  title,
  description,
  variant = "light",
}: Props) {
  const dark = variant === "dark";

  return (
    <Link
      href={href}
      className={cn(
        "group flex items-center gap-4 rounded-2xl px-5 py-4 transition",
        dark
          ? "bg-ink text-white shadow-lg shadow-slate-900/10 hover:bg-ink-soft"
          : "border border-line bg-white text-ink hover:border-slate-300 hover:bg-slate-50"
      )}
    >
      <div
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-xl",
          dark ? "bg-ink-soft text-white" : "bg-slate-100 text-ink"
        )}
      >
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-bold">{title}</p>
        <p
          className={cn(
            "mt-0.5 text-[11px]",
            dark ? "text-slate-400" : "text-muted"
          )}
        >
          {description}
        </p>
      </div>

      <ArrowRight className="size-4 shrink-0 transition group-hover:translate-x-1" />
    </Link>
  );
}