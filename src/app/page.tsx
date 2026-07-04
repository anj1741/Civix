"use client";

import { useState } from "react";
import { LandingScreen } from "@/components/civix/landing-screen";
import { DashboardScreen } from "@/components/civix/dashboard-screen";

interface CivixUser {
  firstName: string;
  lastName: string;
  email: string;
}

export default function Home() {
  const [user, setUser] = useState<CivixUser | null>(null);

  if (!user) {
    return <LandingScreen onAuthenticated={setUser} />;
  }

  return (
    <DashboardScreen
      user={user}
      onLogout={() => setUser(null)}
    />
  );
}
