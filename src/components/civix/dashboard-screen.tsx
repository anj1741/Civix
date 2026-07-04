"use client";

import { useState } from "react";
import { Sidebar, MobileTopNav, type DashboardView } from "./sidebar";
import { IssueClickerView } from "./views/issue-clicker";
import { SchemeFinderView } from "./views/scheme-finder";
import { JobNotificationsView } from "./views/job-notifications";
import { RequiredDocumentsView } from "./views/required-documents";
import { EmergencyPhonesView } from "./views/emergency-phones";
import { AiChatbot } from "./ai-chatbot";
import { Badge } from "@/components/ui/badge";
import { Bell, Search, ChevronDown, MapPin } from "lucide-react";

interface DashboardScreenProps {
  user: { firstName: string; lastName: string; email: string };
  onLogout: () => void;
}

const VIEW_TITLES: Record<DashboardView, { title: string; subtitle: string }> = {
  "issue-clicker": { title: "Issue Clicker", subtitle: "AI-powered civic issue reporting" },
  "scheme-finder": { title: "Scheme Finder", subtitle: "Welfare schemes matched to your profile" },
  "job-notifications": { title: "Job Notifications", subtitle: "Public-sector openings & deadlines" },
  "required-documents": { title: "Required Documents", subtitle: "Document checklists for every service" },
  "emergency-phones": { title: "Emergency Phone Numbers", subtitle: "Verified quick-dial contacts by department" },
};

export function DashboardScreen({ user, onLogout }: DashboardScreenProps) {
  const [active, setActive] = useState<DashboardView>("issue-clicker");

  return (
    <div className="min-h-screen flex bg-[#F5F7FA]">
      {/* Desktop sidebar */}
      <Sidebar
        active={active}
        onNavigate={setActive}
        user={user}
        onLogout={onLogout}
        stats={{ active: 2, resolved: 5 }}
      />

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top nav */}
        <MobileTopNav active={active} onNavigate={setActive} />

        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-white border-b border-[#E1E7EF] h-16 flex items-center justify-between px-4 sm:px-6 gap-3">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-[#0F4C81] truncate" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
              {VIEW_TITLES[active].title}
            </h2>
            <p className="text-xs text-[#2C3E50]/55 truncate hidden sm:block" style={{ fontFamily: "var(--font-body), sans-serif" }}>
              {VIEW_TITLES[active].subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Search (desktop) */}
            <div className="hidden md:flex items-center gap-2 rounded-md bg-[#F5F7FA] ring-1 ring-[#E1E7EF] px-3 py-2 w-64">
              <Search className="h-3.5 w-3.5 text-[#2C3E50]/45" />
              <input
                placeholder="Search CIVIX…"
                className="bg-transparent text-sm outline-none flex-1 placeholder:text-[#2C3E50]/45"
                style={{ fontFamily: "var(--font-body), sans-serif" }}
              />
            </div>

            {/* Location selector */}
            <button className="hidden sm:flex items-center gap-1.5 rounded-md ring-1 ring-[#E1E7EF] bg-white px-3 py-2 text-xs font-medium text-[#2C3E50] hover:bg-[#F5F7FA]" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
              <MapPin className="h-3.5 w-3.5 text-[#4F9DDE]" />
              New Delhi
              <ChevronDown className="h-3 w-3 text-[#2C3E50]/40" />
            </button>

            {/* Notifications */}
            <button className="relative flex h-9 w-9 items-center justify-center rounded-md ring-1 ring-[#E1E7EF] bg-white hover:bg-[#F5F7FA]" aria-label="Notifications">
              <Bell className="h-4 w-4 text-[#2C3E50]" />
              <span className="absolute top-1.5 right-1.5 flex h-2 w-2 rounded-full bg-[#EF4444] ring-2 ring-white" />
            </button>

            {/* Profile chip */}
            <div className="flex items-center gap-2 pl-2 sm:pl-3 sm:border-l sm:border-[#E1E7EF]">
              <div className="hidden sm:block text-right">
                <div className="text-xs font-semibold text-[#2C3E50] leading-tight" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                  {user.firstName} {user.lastName}
                </div>
                <div className="text-[10px] text-[#2C3E50]/55 leading-tight" style={{ fontFamily: "var(--font-body), sans-serif" }}>{user.email}</div>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F4C81] text-white text-xs font-bold ring-2 ring-white shadow-sm" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                {user.firstName[0]}{user.lastName[0]}
              </div>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto civix-scroll">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
            {active === "issue-clicker" && <IssueClickerView />}
            {active === "scheme-finder" && <SchemeFinderView />}
            {active === "job-notifications" && <JobNotificationsView />}
            {active === "required-documents" && <RequiredDocumentsView />}
            {active === "emergency-phones" && <EmergencyPhonesView />}
          </div>

          {/* Footer */}
          <footer className="border-t border-[#E1E7EF] bg-white px-4 sm:px-6 lg:px-8 py-4 mt-8">
            <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#2C3E50]/55" style={{ fontFamily: "var(--font-body), sans-serif" }}>
              <div className="flex items-center gap-2">
                <Badge className="bg-[#2E8B57]/10 text-[#2E8B57] border-[#2E8B57]/20 hover:bg-[#2E8B57]/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2E8B57] mr-1" /> All systems operational
                </Badge>
                <span>© {new Date().getFullYear()} CIVIX · Government of India</span>
              </div>
              <div className="flex items-center gap-3">
                <a href="#" className="hover:text-[#0F4C81]">Help</a>
                <a href="#" className="hover:text-[#0F4C81]">Privacy</a>
                <a href="#" className="hover:text-[#0F4C81]">Accessibility</a>
              </div>
            </div>
          </footer>
        </main>
      </div>

      {/* Floating AI Chatbot — visible across all dashboard views */}
      <AiChatbot />
    </div>
  );
}
