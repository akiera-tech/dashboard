'use client'

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Server, ShieldAlert, Activity, Trash2, MoreVertical, Search } from "lucide-react";

type AppUser = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
  status: "active" | "suspended";
  joined: string;
};

const initialUsers: AppUser[] = [
  { id: 1, name: "Maya Chen", email: "maya@ledgerly.app", role: "admin", status: "active", joined: "Jan 12, 2024" },
  { id: 2, name: "Derek Owusu", email: "derek@northwindstudio.io", role: "user", status: "active", joined: "Feb 3, 2024" },
  { id: 3, name: "Priya Nair", email: "priya@solacehealth.com", role: "user", status: "active", joined: "Feb 20, 2024" },
  { id: 4, name: "Tom Whitfield", email: "tom@bramble.co", role: "user", status: "suspended", joined: "Mar 1, 2024" },
  { id: 5, name: "Elena Rossi", email: "elena@vectorlog.com", role: "user", status: "active", joined: "Mar 8, 2024" },
];

const logs = [
  { time: "09:42", event: "User login", detail: "maya@ledgerly.app signed in from 192.168.1.4" },
  { time: "09:15", event: "Invoice created", detail: "INV-2302 created for Vector Logistics" },
  { time: "08:57", event: "Role updated", detail: "derek@northwindstudio.io promoted to editor" },
  { time: "08:30", event: "Failed login", detail: "Unrecognized device attempted access" },
  { time: "Yesterday", event: "Database backup", detail: "Nightly backup completed successfully" },
];

export default function AdminPanel() {
  const [users, setUsers] = useState(initialUsers);
  const [query, setQuery] = useState("");

  const toggleStatus = (id: number) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === "active" ? "suspended" : "active" } : u
      )
    );
  };

  const removeUser = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase())
  );

  const systemStats = [
    { label: "Total users", value: users.length, icon: Users },
    { label: "API requests / min", value: "1,842", icon: Server },
    { label: "Failed logins (24h)", value: "3", icon: ShieldAlert },
    { label: "System uptime", value: "99.98%", icon: Activity },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-white">Admin Panel</h1>
        <p className="text-neutral-500 text-sm mt-1">
          Manage users, monitor system health, and review activity logs.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {systemStats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="bg-[#111214] border border-white/5 rounded-xl p-5"
          >
            <div className="h-9 w-9 rounded-lg bg-amber-400/10 flex items-center justify-center mb-4">
              <s.icon className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-2xl font-semibold text-white tracking-tight">{s.value}</div>
            <div className="text-xs text-neutral-500 mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="bg-[#111214] border border-white/5 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between gap-3">
          <h2 className="font-medium text-white">User management</h2>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 w-56">
            <Search className="h-3.5 w-3.5 text-neutral-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search users"
              className="bg-transparent text-xs outline-none placeholder:text-neutral-600 w-full"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-neutral-500 text-xs uppercase tracking-wide border-b border-white/5">
                <th className="text-left font-medium px-5 py-3">User</th>
                <th className="text-left font-medium px-5 py-3 hidden sm:table-cell">Joined</th>
                <th className="text-left font-medium px-5 py-3">Role</th>
                <th className="text-left font-medium px-5 py-3">Status</th>
                <th className="text-right font-medium px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                  <td className="px-5 py-3.5">
                    <div className="font-medium text-neutral-200">{u.name}</div>
                    <div className="text-xs text-neutral-500">{u.email}</div>
                  </td>
                  <td className="px-5 py-3.5 text-neutral-500 hidden sm:table-cell">{u.joined}</td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs px-2 py-1 rounded-full border border-white/10 text-neutral-300 capitalize">
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => toggleStatus(u.id)}
                      className={`text-xs px-2 py-1 rounded-full border transition-colors ${
                        u.status === "active"
                          ? "text-emerald-400 bg-emerald-400/10 border-emerald-400/20"
                          : "text-red-400 bg-red-400/10 border-red-400/20"
                      }`}
                    >
                      {u.status}
                    </button>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-2">
                      <button className="text-neutral-500 hover:text-neutral-200">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => removeUser(u.id)}
                        className="text-neutral-500 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-neutral-600 text-sm">
                    No users match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-[#111214] border border-white/5 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5">
          <h2 className="font-medium text-white">Activity log</h2>
        </div>
        <ul className="divide-y divide-white/5">
          {logs.map((log, i) => (
            <li key={i} className="px-5 py-3.5 flex items-start gap-4 text-sm">
              <span className="text-xs text-neutral-600 w-16 shrink-0 pt-0.5">{log.time}</span>
              <div>
                <div className="text-neutral-200 font-medium">{log.event}</div>
                <div className="text-neutral-500 text-xs mt-0.5">{log.detail}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
