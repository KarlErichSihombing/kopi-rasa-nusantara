"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-3 text-[12px] text-ink outline-none transition placeholder:text-slate-300 focus:border-ink";

export default function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("nadya.salsabila");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/admin/dashboard");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="username" className="text-[11px] font-semibold text-slate-600">
          Username
        </label>
        <input
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="password" className="text-[11px] font-semibold text-slate-600">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
          className={fieldClass}
        />
      </div>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-3.5 text-[12px] font-bold text-white transition hover:bg-ink-soft"
      >
        Masuk ke Dashboard
        <ArrowRight className="size-4" />
      </button>
    </form>
  );
}
