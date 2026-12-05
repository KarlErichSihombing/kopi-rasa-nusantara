"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import RatingScale from "./RatingScale";
import { cn } from "@/lib/utils";

const aspects = [
  { key: "lighting", label: "Pencahayaan" },
  { key: "outlet", label: "Ketersediaan stop kontak" },
  { key: "music", label: "Suasana musik" },
] as const;

type Key = (typeof aspects)[number]["key"];

export default function FeedbackForm({ table }: { table: string }) {
  const router = useRouter();
  const [ratings, setRatings] = useState<Record<Key, number | null>>({
    lighting: null,
    outlet: null,
    music: null,
  });
  const [comment, setComment] = useState("");

  const complete = aspects.every((a) => ratings[a.key] !== null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!complete) return;
    // Prototype: data belum dikirim ke server
    console.log({ table, ratings, comment });
    router.push(`/customer/thanks?table=${table}`);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-3">
      {aspects.map((a) => (
        <RatingScale
          key={a.key}
          label={a.label}
          value={ratings[a.key]}
          onChange={(v) => setRatings((prev) => ({ ...prev, [a.key]: v }))}
        />
      ))}

      <div className="pt-2">
        <label
          htmlFor="comment"
          className="text-[11px] font-semibold text-slate-600"
        >
          Komentar opsional
        </label>
        <textarea
          id="comment"
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Tambahkan saran..."
          className="mt-1.5 w-full resize-none rounded-xl border border-sky-100 bg-white px-3.5 py-3 text-[12px] outline-none placeholder:text-slate-300 focus:border-ink"
        />
      </div>

      <button
        type="submit"
        disabled={!complete}
        className={cn(
          "w-full rounded-xl py-3.5 text-[12px] font-bold text-white transition",
          complete
            ? "bg-ink hover:bg-ink-soft"
            : "cursor-not-allowed bg-slate-300"
        )}
      >
        Kirim feedback
      </button>
    </form>
  );
}