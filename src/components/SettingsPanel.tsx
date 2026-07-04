'use client'

import { useState } from "react";
import { Bell, Lock, Palette, Save } from "lucide-react";

type Session = { name: string; email: string; role: "admin" | "user" };

export default function SettingsPanel({ session }: { session: Session }) {
  const [name, setName] = useState(session.name);
  const [email, setEmail] = useState(session.email);
  const [notifications, setNotifications] = useState(true);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  const save = () => {
    setSavedAt(new Date().toLocaleTimeString());
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-white">Settings</h1>
        <p className="text-neutral-500 text-sm mt-1">Manage your profile and preferences.</p>
      </div>

      <div className="bg-[#111214] border border-white/5 rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-2 text-neutral-300 font-medium">
          <Lock className="h-4 w-4 text-amber-400" />
          Profile
        </div>
        <div>
          <label className="text-xs text-neutral-500">Full name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50"
          />
        </div>
        <div>
          <label className="text-xs text-neutral-500">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50"
          />
        </div>
      </div>

      <div className="bg-[#111214] border border-white/5 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-neutral-300 font-medium">
          <Bell className="h-4 w-4 text-amber-400" />
          Notifications
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-neutral-200">Email notifications</div>
            <div className="text-xs text-neutral-500">Invoice updates and account activity.</div>
          </div>
          <button
            onClick={() => setNotifications((v) => !v)}
            className={`h-6 w-11 rounded-full transition-colors relative ${
              notifications ? "bg-amber-400" : "bg-white/10"
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-black transition-transform ${
                notifications ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>
      </div>

      <div className="bg-[#111214] border border-white/5 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-neutral-300 font-medium">
          <Palette className="h-4 w-4 text-amber-400" />
          Appearance
        </div>
        <p className="text-sm text-neutral-500">
          Ledgerly currently ships with a focused dark theme, optimized for long
          working sessions and financial data legibility.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={save}
          className="bg-amber-400 hover:bg-amber-300 text-black text-sm font-medium px-4 py-2.5 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Save className="h-4 w-4" />
          Save changes
        </button>
        {savedAt && <span className="text-xs text-neutral-500">Saved at {savedAt}</span>}
      </div>
    </div>
  );
}
