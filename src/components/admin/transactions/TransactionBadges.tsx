import { cn } from "@/lib/utils";
import {
  payLabel,
  verifyLabel,
  type PayStatus,
  type Verification,
} from "@/data/transactions";

const base = "inline-block rounded-full border px-2.5 py-1 text-[10px] font-semibold";

const payStyle: Record<PayStatus, string> = {
  paid: "border-emerald-200 bg-emerald-50 text-emerald-700",
  pending: "border-amber-200 bg-amber-50 text-amber-700",
  refund: "border-rose-200 bg-rose-50 text-rose-700",
};

const verifyStyle: Record<Verification, string> = {
  valid: "border-emerald-200 bg-emerald-50 text-emerald-700",
  needs_id: "border-orange-200 bg-orange-50 text-orange-700",
  unchecked: "border-slate-200 bg-slate-50 text-slate-600",
};

export function PayBadge({ status }: { status: PayStatus }) {
  return <span className={cn(base, payStyle[status])}>{payLabel[status]}</span>;
}

export function VerifyBadge({ value }: { value: Verification }) {
  return <span className={cn(base, verifyStyle[value])}>{verifyLabel[value]}</span>;
}