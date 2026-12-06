"use client";

import { useRouter } from "next/navigation";
import { Crown, Lock, Mail, UserRound } from "lucide-react";
import { signInAs } from "@/lib/portal/session";

export function LoginCard() {
  const router = useRouter();
  const go = (id: string) => {
    signInAs(id);
    router.push("/portal");
  };

  return (
    <div className="rounded-3xl bg-white p-8 shadow-glow-lg sm:p-10">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-hot text-white shadow-glow">
        <Lock className="h-6 w-6" />
      </div>
      <h1 className="mt-6 text-center font-display text-3xl text-navy">Member portal</h1>
      <p className="mt-2 text-center text-sm text-navy/70">Sign in to access your fellowship, chapter, and member resources.</p>

      <form className="mt-8 space-y-3" onSubmit={(e) => e.preventDefault()}>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-widest text-navy/60">Email</span>
          <input type="email" disabled placeholder="you@school.edu" className="mt-1 w-full rounded-full border border-hot/30 bg-cream px-5 py-3 text-sm text-navy outline-none placeholder:text-navy/40 disabled:opacity-60" />
        </label>
        <button type="submit" disabled className="flex w-full items-center justify-center gap-2 rounded-full bg-hot px-6 py-3 text-sm font-semibold text-white opacity-60">
          <Mail className="h-4 w-4" /> Email me a sign-in link
        </button>
        <p className="text-center text-xs text-navy/50">Real sign-in is coming soon (being built separately).</p>
      </form>

      <div className="mt-8 rounded-2xl border border-dashed border-hot/40 bg-cream p-5">
        <div className="text-xs font-semibold uppercase tracking-widest text-hot">Prototype: pick a demo account</div>
        <div className="mt-4 grid gap-3">
          <button onClick={() => go("demo-member")} className="flex items-center gap-3 rounded-2xl bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-glow">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-soft text-navy"><UserRound className="h-5 w-5" /></span>
            <span>
              <span className="block font-semibold text-navy">GIVC Member</span>
              <span className="block text-xs text-navy/60">Maya Chen · Columbia chapter fellow</span>
            </span>
          </button>
          <button onClick={() => go("demo-exec")} className="flex items-center gap-3 rounded-2xl bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-glow">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-hot text-white"><Crown className="h-5 w-5" /></span>
            <span>
              <span className="block font-semibold text-navy">Executive Member</span>
              <span className="block text-xs text-navy/60">Sarah Phillips · CEO, national team</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
