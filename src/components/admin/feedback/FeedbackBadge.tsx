import { cn } from "@/lib/utils";
import { statusLabel, type FeedbackStatus } from "@/data/feedback";

const styles: Record<FeedbackStatus, string> = {
  review: "border-amber-200 bg-amber-50 text-amber-700",
  good: "border-emerald-200 bg-emerald-50 text-emerald-700",
  new: "border-slate-200 bg-slate-50 text-slate-600",
  escalated: "border-rose-200 bg-rose-50 text-rose-700",
};

export default function FeedbackBadge({ status }: { status: FeedbackStatus }) {
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold",
        styles[status]
      )}
    >
      {statusLabel[status]}
    </span>
  );
}