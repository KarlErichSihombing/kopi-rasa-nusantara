import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BrandLogo from "@/components/brand/BrandLogo";
import LoginForm from "@/components/auth/LoginForm";

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <section className="w-full max-w-[330px] rounded-3xl bg-white p-6 shadow-xl shadow-slate-900/5">
        <BrandLogo tone="onLight" />

        <Link
          href="/"
          className="mx-auto mt-6 flex w-fit items-center gap-2 text-[11px] text-muted transition hover:text-ink"
        >
          <ArrowLeft className="size-3.5" />
          Kembali
        </Link>

        <p className="mt-6 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Autentikasi Admin
        </p>
        <h1 className="mt-2 text-[22px] font-extrabold leading-tight">
          Login ke MOV Workspace
        </h1>
        <p className="mt-2 text-[11px] text-muted">
          Masuk sebagai admin untuk memantau survei, ambience, dan perbaikan di
          semua cabang.
        </p>

        <LoginForm />

        <p className="mt-5 text-center text-[9px] text-slate-400">
          Wireframe: kredensial hanya digunakan untuk simulasi alur.
        </p>
      </section>
    </main>
  );
}