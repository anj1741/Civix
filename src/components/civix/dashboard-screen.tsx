"use client";

import { useState, useEffect } from "react";
import { Sidebar, MobileTopNav, type DashboardView } from "./sidebar";
import { IssueClickerView } from "./views/issue-clicker";
import { SchemeFinderView } from "./views/scheme-finder";
import { JobNotificationsView } from "./views/job-notifications";
import { RequiredDocumentsView } from "./views/required-documents";
import { EmergencyPhonesView } from "./views/emergency-phones";
import { UserProfileView } from "./views/user-profile";
import { AiChatbot } from "./ai-chatbot";
import { Badge } from "@/components/ui/badge";
import { Bell, Search, ChevronDown, MapPin, Globe } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

interface DashboardScreenProps {
  user: { firstName: string; lastName: string; email: string; location?: string };
  onLogout: () => void;
}

const VIEW_TITLES: Record<DashboardView, { title: string; subtitle: string }> = {
  "issue-clicker": { title: "Issue Clicker", subtitle: "AI-powered civic issue reporting" },
  "scheme-finder": { title: "Scheme Finder", subtitle: "Welfare schemes matched to your profile" },
  "job-notifications": { title: "Job Notifications", subtitle: "Public-sector openings & deadlines" },
  "required-documents": { title: "Required Documents", subtitle: "Document checklists for every service" },
  "emergency-phones": { title: "Emergency Phone Numbers", subtitle: "Verified quick-dial contacts by department" },
  "user-profile": { title: "Citizen Profile", subtitle: "Welfare activities & personal information" },
};

import { toast } from "sonner";

export function DashboardScreen({ user, onLogout }: DashboardScreenProps) {
  const { language, setLanguage, t } = useLanguage();
  const [active, setActive] = useState<DashboardView>("issue-clicker");
  const [searchQuery, setSearchQuery] = useState("");


  const handleSearch = (query: string) => {
    const q = query.toLowerCase().trim();
    if (!q) return;

    // Schemes check
    if (
      /scheme|welfare|kisan|pmay|ayushman|mudra|surya|vishwakarma|pension|samriddhi|housing|farmer|scholarship/i.test(q)
    ) {
      setActive("scheme-finder");
      toast.success(`Navigated to Scheme Finder for "${query}"`);
      return;
    }

    // Jobs check
    if (
      /job|vacancy|recruit|sarkari|cgl|ibps|technician|navy|army|bank|railway|ssc|sbi|rrb|graduate/i.test(q)
    ) {
      setActive("job-notifications");
      toast.success(`Navigated to Job Notifications for "${query}"`);
      return;
    }

    // Documents check
    if (
      /document|paper|certificate|vault|aadhaar|pan|passport|license|bill|marksheet|degree|birth|income|caste|domicile/i.test(q)
    ) {
      setActive("required-documents");
      toast.success(`Navigated to Required Documents for "${query}"`);
      return;
    }

    // Emergency check
    if (
      /emergency|phone|number|call|helpline|police|fire|ambulance|medical|sanitation helpline|highway|towing/i.test(q)
    ) {
      setActive("emergency-phones");
      toast.success(`Navigated to Emergency Numbers for "${query}"`);
      return;
    }

    // Civic Issues check
    if (
      /issue|report|pothole|leak|garbage|sanitation| streetlight|road|complaint|clicker|infrastructure/i.test(q)
    ) {
      setActive("issue-clicker");
      toast.success(`Navigated to Issue Clicker for "${query}"`);
      return;
    }

    // Fallback: search closest module (defaults to schemes)
    setActive("scheme-finder");
    toast.info(`Search query matching Schemes. Redirected to Scheme Finder.`);
  };

  const displayLocation = user.location || "Hyderabad, Telangana";

  return (
    <div className="min-h-screen flex bg-[#F5F7FA]">
      {/* Desktop sidebar */}
      <Sidebar
        active={active}
        onNavigate={setActive}
        user={user}
        onLogout={onLogout}
      />

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top nav */}
        <MobileTopNav active={active} onNavigate={setActive} />

        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-white border-b border-[#E1E7EF] h-16 flex items-center justify-between px-4 sm:px-6 gap-3">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-[#0F4C81] truncate" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
              {t(`view_title_${active.replace("-", "_")}` as any)}
            </h2>
            <p className="text-xs text-[#2C3E50]/55 truncate hidden sm:block" style={{ fontFamily: "var(--font-body), sans-serif" }}>
              {t(`view_subtitle_${active.replace("-", "_")}` as any)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Search (desktop) */}
            <div className="hidden md:flex items-center gap-2 rounded-md bg-[#F5F7FA] ring-1 ring-[#E1E7EF] px-3 py-2 w-64">
              <Search className="h-3.5 w-3.5 text-[#2C3E50]/45 cursor-pointer" onClick={() => handleSearch(searchQuery)} />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch(searchQuery);
                  }
                }}
                placeholder={t("search_placeholder")}
                className="bg-transparent text-sm outline-none flex-1 placeholder:text-[#2C3E50]/45"
                style={{ fontFamily: "var(--font-body), sans-serif" }}
              />
            </div>

            {/* Language Selector Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1.5 rounded-md ring-1 ring-[#E1E7EF] bg-white px-3 py-2 text-xs font-semibold text-[#2C3E50] hover:bg-[#F5F7FA]" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                <Globe className="h-3.5 w-3.5 text-[#0F4C81]" />
                🌐 {language === "en" ? "English" : language === "te" ? "తెలుగు" : "हिन्दी"}
                <ChevronDown className="h-3 w-3 text-[#2C3E50]/40" />
              </button>
              <div className="absolute right-0 mt-1 w-28 rounded-md bg-white shadow-lg ring-1 ring-black/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-1">
                  <button
                    onClick={() => setLanguage("en")}
                    className={`w-full text-left px-4 py-2 text-xs font-semibold text-[#2C3E50] hover:bg-[#F5F7FA] ${language === "en" ? "bg-[#0F4C81]/5 text-[#0F4C81]" : ""}`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setLanguage("te")}
                    className={`w-full text-left px-4 py-2 text-xs font-semibold text-[#2C3E50] hover:bg-[#F5F7FA] ${language === "te" ? "bg-[#0F4C81]/5 text-[#0F4C81]" : ""}`}
                  >
                    తెలుగు
                  </button>
                  <button
                    onClick={() => setLanguage("hi")}
                    className={`w-full text-left px-4 py-2 text-xs font-semibold text-[#2C3E50] hover:bg-[#F5F7FA] ${language === "hi" ? "bg-[#0F4C81]/5 text-[#0F4C81]" : ""}`}
                  >
                    हिन्दी
                  </button>
                </div>
              </div>
            </div>

            {/* Location selector */}
            <button className="hidden sm:flex items-center gap-1.5 rounded-md ring-1 ring-[#E1E7EF] bg-white px-3 py-2 text-xs font-medium text-[#2C3E50] hover:bg-[#F5F7FA]" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
              <MapPin className="h-3.5 w-3.5 text-[#4F9DDE]" />
              {displayLocation}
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
            {active === "user-profile" && <UserProfileView user={user} onNavigate={setActive} />}
          </div>

          {/* Footer */}
          <footer className="border-t border-[#E1E7EF] bg-white px-4 sm:px-6 lg:px-8 py-4 mt-8">
            <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#2C3E50]/55" style={{ fontFamily: "var(--font-body), sans-serif" }}>
              <div className="flex items-center gap-2">
                <Badge className="bg-[#2E8B57]/10 text-[#2E8B57] border-[#2E8B57]/20 hover:bg-[#2E8B57]/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2E8B57] mr-1" /> {t("all_systems_operational")}
                </Badge>
                <span>© {new Date().getFullYear()} {t("footer_copyright")}</span>
              </div>
              <div className="flex items-center gap-3">
                <a href="#" className="hover:text-[#0F4C81]">{t("help")}</a>
                <a href="#" className="hover:text-[#0F4C81]">{t("privacy")}</a>
                <a href="#" className="hover:text-[#0F4C81]">{t("accessibility")}</a>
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
