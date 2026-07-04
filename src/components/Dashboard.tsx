'use client'

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Users2,
  FileText,
  TrendingUp,
} from "lucide-react";

type Session = { name: string; email: string; role: "admin" | "user" };

const stats = [
  { label: "Monthly revenue", value: "$48,290", delta: "+12.4%", up: true, icon: DollarSign },
  { label: "Active customers", value: "1,204", delta: "+3.1%", up: true, icon: Users2 },
  { label: "Open invoices", value: "37", delta: "-5.0%", up: false, icon: FileText },
  { label: "Growth rate", value: "18.6%", delta: "+2.2%", up: true, icon: TrendingUp },
];

const customers = [
  { name: "Aurora Retail Co.", email: "billing@auroraretail.com", status: "Active", spend: "$12,400" },
  { name: "Northwind Studio", email: "finance@northwindstudio.io", status: "Active", spend: "$8,950" },
  { name: "Bramble & Co.", email: "accounts@bramble.co", status: "Past due", spend: "$3,120" },
  { name: "Solace Health", email: "ops@solacehealth.com", status: "Active", spend: "$21,780" },
  { name: "Vector Logistics", email: "pay@vectorlog.com", status: "Trial", spend: "$0" },
];

const invoices = [
  { id: "INV-2298", client: "Aurora Retail Co.", amount: "$2,400", status: "Paid", date: "Mar 2" },
  { id: "INV-2299", client: "Northwind Studio", amount: "$1,150", status: "Paid", date: "Mar 4" },
  { id: "INV-2300", client: "Bramble & Co.", amount: "$3,120", status: "Overdue", date: "Feb 18" },
  { id: "INV-2301", client: "Solace Health", amount: "$5,600", status: "Pending", date: "Mar 9" },
  { id: "INV-2302", client: "Vector Logistics", amount: "$980", status: "Draft", date: "Mar 11" },
];

function statusColor(status: string) {
  switch (status) {
    case "Active":
    case "Paid":
      return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
    case "Past due":
    case "Overdue":
      return "text-red-400 bg-red-400/10 border-red-400/20";
    case "Trial":
    case "Pending":
      return "text-amber-400 bg-amber-400/10 border-amber-400/20";
    default:
      return "text-neutral-400 bg-white/5 border-white/10";
  }
}

export default function Dashboard({
  session,
  focus,
}: {
  session: Session;
  focus?: "customers" | "invoices";
}) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            {focus === "customers"
              ? "Customers"
              : focus === "invoices"
              ? "Invoices"
              : `Welcome back, ${session.name.split(" ")[0]}`}
          </h1>
          <p className="text-neutral-500 text-sm mt-1">
            {focus === "customers"
              ? "Everyone with an active or past account."
              : focus === "invoices"
              ? "Track billing status across all clients."
              : "Here's what's happening across your business today."}
          </p>
        </div>
        {!focus && (
          <button className="self-start sm:self-auto bg-amber-400 hover:bg-amber-300 text-black text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            + New invoice
          </button>
        )}
      </div>

      {!focus && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-[#111214] border border-white/5 rounded-xl p-5"
            >
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-amber-400/10 flex items-center justify-center">
                  <s.icon className="h-4 w-4 text-amber-400" />
                </div>
                <span
                  className={`flex items-center gap-1 text-xs font-medium ${
                    s.up ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {s.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {s.delta}
                </span>
              </div>
              <div className="mt-4 text-2xl font-semibold text-white tracking-tight">{s.value}</div>
              <div className="text-xs text-neutral-500 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      )}

      {(!focus || focus === "customers") && (
        <div className="bg-[#111214] border border-white/5 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
            <h2 className="font-medium text-white">Customers</h2>
            <span className="text-xs text-neutral-500">{customers.length} total</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-neutral-500 text-xs uppercase tracking-wide border-b border-white/5">
                  <th className="text-left font-medium px-5 py-3">Name</th>
                  <th className="text-left font-medium px-5 py-3 hidden sm:table-cell">Email</th>
                  <th className="text-left font-medium px-5 py-3">Status</th>
                  <th className="text-right font-medium px-5 py-3">Lifetime spend</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.name} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                    <td className="px-5 py-3.5 text-neutral-200 font-medium whitespace-nowrap">{c.name}</td>
                    <td className="px-5 py-3.5 text-neutral-500 hidden sm:table-cell">{c.email}</td>
                    <td className="px-5 py-3.5">
                      <span className={`text-xs px-2 py-1 rounded-full border ${statusColor(c.status)}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right text-neutral-200">{c.spend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(!focus || focus === "invoices") && (
        <div className="bg-[#111214] border border-white/5 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
            <h2 className="font-medium text-white">Recent invoices</h2>
            <span className="text-xs text-neutral-500">{invoices.length} total</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-neutral-500 text-xs uppercase tracking-wide border-b border-white/5">
                  <th className="text-left font-medium px-5 py-3">Invoice</th>
                  <th className="text-left font-medium px-5 py-3">Client</th>
                  <th className="text-left font-medium px-5 py-3 hidden sm:table-cell">Date</th>
                  <th className="text-left font-medium px-5 py-3">Status</th>
                  <th className="text-right font-medium px-5 py-3">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                    <td className="px-5 py-3.5 text-neutral-200 font-medium">{inv.id}</td>
                    <td className="px-5 py-3.5 text-neutral-400">{inv.client}</td>
                    <td className="px-5 py-3.5 text-neutral-500 hidden sm:table-cell">{inv.date}</td>
                    <td className="px-5 py-3.5">
                      <span className={`text-xs px-2 py-1 rounded-full border ${statusColor(inv.status)}`}>
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right text-neutral-200">{inv.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
