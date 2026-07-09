"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Github, Mail, ArrowRight, Code2, ShieldCheck, Sparkles, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/marketing/aurora-background";
import { api, ApiError } from "@/lib/api";
import { useAuthStore } from "@/store/auth-store";

const PERKS = [
  "AI code review across 6 languages",
  "System architecture diagrams in seconds",
  "ATS resume scoring & interview prep",
];

export default function LoginPage() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res =
        mode === "signin"
          ? await api.login({ email, password })
          : await api.register({ email, password, name: name || undefined });
      setSession(res.accessToken, res.user);
      router.push("/dashboard");
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Couldn't reach the API — is it running on :4000?";
      setError(Array.isArray(msg) ? msg[0] : msg);
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden border-r border-white/10 p-12 lg:flex">
        <AuroraBackground />
        <Link href="/"><Logo /></Link>

        <div className="relative">
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md font-display text-4xl font-bold leading-tight">
            Ship like a <span className="text-gradient-brand">senior engineer.</span>
          </motion.h2>
          <p className="mt-4 max-w-md text-muted-foreground">Join 18,500+ developers using DevPilot as their AI engineering manager.</p>
          <ul className="mt-8 space-y-3">
            {PERKS.map((p, i) => (
              <motion.li key={p} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="h-5 w-5 text-brand-400" /> {p}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-400" /> SOC 2 Type II</span>
          <span className="flex items-center gap-1.5"><Code2 className="h-4 w-4 text-brand-400" /> Code never stored</span>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-brand-300">
            <Sparkles className="h-3 w-3" /> {mode === "signin" ? "Welcome back" : "Create your account"}
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold">{mode === "signin" ? "Sign in to DevPilot" : "Get started free"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Continue to your engineering cockpit.</p>

          <div className="mt-8 space-y-3">
            <Button variant="secondary" className="w-full" onClick={() => router.push("/dashboard")}>
              <Github className="h-4 w-4" /> Continue with GitHub
            </Button>
          </div>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-white/10" /> or {mode === "signin" ? "sign in" : "sign up"} with email <div className="h-px flex-1 bg-white/10" />
          </div>

          <form className="space-y-3" onSubmit={submit}>
            {mode === "signup" && (
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm outline-none focus:border-brand-500/40" />
            )}
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm outline-none focus:border-brand-500/40" />
            <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (min 8 chars)" className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm outline-none focus:border-brand-500/40" />

            {error && (
              <p className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {error}
              </p>
            )}

            <Button type="submit" className="group w-full" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {mode === "signin" ? "Sign in" : "Create account"}
              {!loading && <ArrowRight className="transition-transform group-hover:translate-x-0.5" />}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {mode === "signin" ? "New here? " : "Already have an account? "}
            <button onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(null); }} className="text-brand-400 hover:underline">
              {mode === "signin" ? "Create an account" : "Sign in"}
            </button>
          </p>
          <p className="mt-2 text-center text-xs text-muted-foreground/70">
            or just <Link href="/dashboard" className="text-brand-400/80 hover:underline">explore the demo</Link> — no signup needed
          </p>
        </motion.div>
      </div>
    </div>
  );
}
