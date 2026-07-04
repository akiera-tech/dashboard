'use client'

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Receipt,
  Settings,
  ShieldCheck,
  LogOut,
  Bell,
  Search,
  Menu,
  X,
} from "lucide-react";
import Dashboard from "@/components/Dashboard";
import AdminPanel from "@/components/AdminPanel";
import SettingsPanel from "@/components/SettingsPanel";

type Session = { name: string; email: string; role: "admin" | "user" };
type Page = "dashboard" | "customers" | "invoices" | "admin" | "settings";

export default function AppShell({
  session,
  onSignOut,
}: {
  session: Session;
  onSignOut: () => void;
}) {
  const [page, setPage] = useState<Page>("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const nav: { id: Page; label: string; icon: any; adminOnly?: boolean }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "customers", label: "Customers", icon: Users },
    { id: "invoices", label: "Invoices", icon: Receipt },
    { id: "admin", label: "Admin Panel", icon: ShieldCheck, adminOnly: true },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const visibleNav = nav.filter((n) => !n.adminOnly || session.role === "admin");

  return (
    <div className="min-h-screen bg-[#0b0c0f] text-neutral-100 flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#111214] border-r border-white/5 flex flex-col transition-transform duration-300 ${
          mobileNavOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-white/5">
          <div className="flex items-center gap-2 text-amber-400 font-semibold tracking-tight">
            <ShieldCheck className="h-5 w-5" />
            Ledgerly
          </div>
          <button
            className="lg:hidden text-neutral-500"
            onClick={() => setMobileNavOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const active = page === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setPage(item.id);
                  setMobileNavOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-amber-400/10 text-amber-400 border border-amber-400/20"
                    : "text-neutral-400 hover:text-neutral-100 hover:bg-white/5 border border-transparent"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
                {item.adminOnly && (
                  <span className="ml-auto text-[10px] uppercase tracking-wide bg-amber-400/20 text-amber-300 px-1.5 py-0.5 rounded">
                    Admin
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg">
            <div className="h-9 w-9 rounded-full bg-amber-400 text-black flex items-center justify-center font-semibold text-sm">
              {session.name.slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">{session.name}</div>
              <div className="text-xs text-neutral-500 truncate">{session.email}</div>
            </div>
          </div>
          <button
            onClick={onSignOut}
            className="mt-2 w-full flex items-center gap-2 px-3 py-2 text-sm text-neutral-400 hover:text-red-400 hover:bg-red-400/5 rounded-lg transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>

      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-4 sm:px-8 bg-[#0b0c0f]/80 backdrop-blur sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden text-neutral-400"
              onClick={() => setMobileNavOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 w-72">
              <Search className="h-4 w-4 text-neutral-500" />
              <input
                placeholder="Search customers, invoices..."
                className="bg-transparent text-sm outline-none placeholder:text-neutral-600 w-full"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-neutral-400 hover:text-neutral-100">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-amber-400" />
            </button>
            <span className="hidden sm:inline text-xs px-2 py-1 rounded-full border border-white/10 text-neutral-400 capitalize">
              {session.role} account
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {page === "dashboard" && <Dashboard session={session} />}
              {page === "customers" && <Dashboard session={session} focus="customers" />}
              {page === "invoices" && <Dashboard session={session} focus="invoices" />}
              {page === "admin" && session.role === "admin" && <AdminPanel />}
              {page === "admin" && session.role !== "admin" && (
                <div className="text-neutral-400 text-sm">Access restricted.</div>
              )}
              {page === "settings" && <SettingsPanel session={session} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
