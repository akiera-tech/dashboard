'use client'

import { useState } from "react";
import AuthScreen from "@/components/AuthScreen";
import AppShell from "@/components/AppShell";

export type View = "login" | "signup";

export default function Home() {
  const [session, setSession] = useState<{ name: string; email: string; role: "admin" | "user" } | null>(
    null
  );

  if (!session) {
    return (
      <AuthScreen
        onAuthenticated={(name, email, role) => setSession({ name, email, role })}
      />
    );
  }

  return <AppShell session={session} onSignOut={() => setSession(null)} />;
}
