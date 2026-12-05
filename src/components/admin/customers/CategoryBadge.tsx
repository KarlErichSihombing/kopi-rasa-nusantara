import { cn } from "@/lib/utils";
import { categoryLabel, type Category } from "@/data/customers";

const styles: Record<Category, string> = {
  wfc: "border-emerald-200 bg-emerald-50 text-emerald-700",
  regular: "border-slate-200 bg-slate-50 text-slate-600",
  risk: "border-amber-200 bg-amber-50 text-amber-700",
};

export default function CategoryBadge({ category }: { category: Category }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full border px-2.5 py-1 text-[10px] font-semibold",
        styles[category]
      )}
    >
      {categoryLabel[category]}
    </span>
  );
}