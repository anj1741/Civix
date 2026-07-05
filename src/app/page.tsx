"use client";

import { useState, useEffect } from "react";
import { LandingScreen } from "@/components/civix/landing-screen";
import { DashboardScreen } from "@/components/civix/dashboard-screen";
import { getUserProfile } from "@/lib/authService";
import { LanguageProvider } from "@/lib/LanguageContext";

interface CivixUser {
  firstName: string;
  lastName: string;
  email: string;
}

export default function Home() {
  const [user, setUser] = useState<CivixUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
      const storedUser = typeof window !== 'undefined' ? localStorage.getItem("user") : null;
      
      if (token && storedUser) {
        try {
          // Verify token by calling profile API
          const response = await getUserProfile();
          const fullName = response.user.fullName;
          
          // Split full name back into first and last name for frontend UI
          const spaceIndex = fullName.indexOf(" ");
          let firstName = fullName;
          let lastName = "";
          if (spaceIndex !== -1) {
            firstName = fullName.substring(0, spaceIndex);
            lastName = fullName.substring(spaceIndex + 1);
          }
          
          setUser({
            firstName,
            lastName,
            email: response.user.email,
          });
        } catch (error) {
          console.error("Session restoration failed:", error);
          // Token expired or invalid, clear local storage
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
        }
      }
      setLoading(false);
    }
    
    restoreSession();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const handleAuthenticated = (userObj: CivixUser) => {
    setUser(userObj);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#0F4C81] border-t-transparent" />
          <p className="text-sm font-medium text-[#2C3E50]/70" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
            Securing Connection...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <LanguageProvider>
        <LandingScreen onAuthenticated={handleAuthenticated} />
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <DashboardScreen
        user={user}
        onLogout={handleLogout}
      />
    </LanguageProvider>
  );
}

