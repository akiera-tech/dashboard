'use client'

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Mail, User, ShieldCheck, ArrowRight, Loader2 } from "lucide-react";

type Role = "admin" | "user";

export default function AuthScreen({
  onAuthenticated,
}: {
  onAuthenticated: (name: string, email: string, role: Role) => void;
}) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password || (mode === "signup" && !name)) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    // Simulated auth flow (no real backend wired in this UI layer)
    setTimeout(() => {
      setLoading(false);
      const role: Role = email.toLowerCase().includes("admin") ? "admin" : "user";
      onAuthenticated(name || email.split("@")[0], email, role);
    }, 900);
  };

  return (
    <div className="min-h-screen w-full bg-[#0b0c0f] text-neutral-100 flex">
      {/* Left brand panel */}
      <div className="hidden lg:flex flex-col justify-between w-[46%] p-14 bg-gradient-to-br from-[#141414] via-[#0f0f10] to-[#0b0c0f] border-r border-white/5 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-amber-400/5 blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 text-amber-400 font-semibold tracking-tight text-lg">
            <ShieldCheck className="h-5 w-5" />
            Ledgerly
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-24 text-5xl font-semibold leading-[1.05] tracking-tight text-white"
          >
            Run your business
            <br />
            <span className="text-amber-400">on solid ground.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-md text-neutral-400 text-[15px] leading-relaxed"
          >
            Ledgerly gives your team one place to manage customers, invoices,
            and internal operations — with full admin controls and audit-ready
            records.
          </motion.p>
        </div>

        <div className="relative z-10 flex items-center gap-8 text-sm text-neutral-500">
          <div>
            <div className="text-2xl font-semibold text-white">4,200+</div>
            teams onboarded
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div>
            <div className="text-2xl font-semibold text-white">99.98%</div>
            uptime SLA
          </div>
        </div>
      </div>

      {/* Right auth panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          <div className="lg:hidden flex items-center gap-2 text-amber-400 font-semibold tracking-tight text-lg mb-10 justify-center">
            <ShieldCheck className="h-5 w-5" />
            Ledgerly
          </div>

          <div className="flex bg-white/5 rounded-xl p-1 mb-8 border border-white/10">
            {((["login", "signup"] as const)).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setError("");
                }}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
                  mode === m
                    ? "bg-amber-400 text-black"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {m === "login" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={mode}
              initial={{ opacity: 0, x: mode === "login" ? -12 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onSubmit={submit}
              className="space-y-4"
            >
              <h2 className="text-2xl font-semibold text-white tracking-tight">
                {mode === "login" ? "Welcome back" : "Set up your workspace"}
              </h2>
              <p className="text-sm text-neutral-500 -mt-2">
                {mode === "login"
                  ? "Sign in to access your dashboard."
                  : "Takes less than a minute."}
              </p>

              {mode === "signup" && (
                <div className="relative">
                  <User className="absolute left-3 top-3.5 h-4 w-4 text-neutral-500" />
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50"
                  />
                </div>
              )}

              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-4 w-4 text-neutral-500" />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email"
                  type="email"
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-3.5 h-4 w-4 text-neutral-500" />
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  type="password"
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50"
                />
              </div>

              {error && <p className="text-sm text-red-400">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-black font-medium rounded-lg py-3 text-sm flex items-center justify-center gap-2 transition-colors mt-2"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    {mode === "login" ? "Sign in" : "Create account"}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <p className="text-xs text-neutral-600 text-center pt-2">
                Tip: use an email containing "admin" to preview the admin panel.
              </p>
            </motion.form>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
