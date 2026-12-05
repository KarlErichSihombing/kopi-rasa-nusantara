"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";

const roles = [
  {
    value: "admin",
    label: "Admin Cabang / Supervisor",
    redirect: "/admin/branches",
  },
  {
    value: "management",
    label: "Manajemen",
    redirect: "/management/dashboard",
  },
];

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-3 text-[12px] text-ink outline-none transition placeholder:text-slate-300 focus:border-ink";

export default function LoginForm() {
  const router = useRouter();
  const [role, setRole] = useState(roles[0].value);
  const [username, setUsername] = useState("nadya.salsabila");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const target = roles.find((r) => r.value === role) ?? roles[0];
    router.push(target.redirect);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="role" className="text-[11px] font-semibold text-slate-600">
          Tipe pengguna
        </label>
        <div className="relative">
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className={`${fieldClass} appearance-none pr-9`}
          >
            {roles.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
        </div>
      </div>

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
        Validasi akun
        <ArrowRight className="size-4" />
      </button>
    </form>
  );
}