"use client";

import { CivixLogo } from "./logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/LanguageContext";
import {
  Camera,
  Users,
  Building2,
  FileText,
  Phone,
  LogOut,
  MapPin,
  ChevronRight,
} from "lucide-react";

export type DashboardView =
  | "issue-clicker"
  | "scheme-finder"
  | "job-notifications"
  | "required-documents"
  | "emergency-phones"
  | "user-profile";

interface SidebarProps {
  active: DashboardView;
  onNavigate: (view: DashboardView) => void;
  user: { firstName: string; lastName: string; email: string; location?: string };
  onLogout: () => void;
  stats?: { active: number; resolved: number };
}

const NAV_ITEMS: { id: DashboardView; label: string; icon: typeof Camera; description: string }[] = [
  { id: "issue-clicker", label: "Issue Clicker", icon: Camera, description: "Report a civic issue" },
  { id: "scheme-finder", label: "Scheme Finder", icon: Users, description: "Welfare schemes for you" },
  { id: "job-notifications", label: "Job Notifications", icon: Building2, description: "Public sector openings" },
  { id: "required-documents", label: "Required Documents", icon: FileText, description: "Document checklists" },
  { id: "emergency-phones", label: "Emergency Phone Numbers", icon: Phone, description: "Verified quick-dial" },
];

export function Sidebar({ active, onNavigate, user, onLogout, stats }: SidebarProps) {
  const { t } = useLanguage();
  const initials = `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`.toUpperCase();
  const displayLocation = user.location || "Hyderabad, Telangana";

  return (
    <aside className="hidden lg:flex w-72 shrink-0 flex-col bg-[#0F4C81] text-white">
      {/* Logo at top */}
      <div className="px-5 py-5 border-b border-white/10">
        <CivixLogo variant="light" />
      </div>

      {/* Profile card — avatar, name, email, location, optional stats */}
      <div className="px-4 py-4 border-b border-white/10">
        <div className="rounded-xl bg-white/8 ring-1 ring-white/10 p-3.5">
          <div className="flex items-center gap-3">
            <Avatar className="h-11 w-11 ring-2 ring-[#4F9DDE]/40 shrink-0">
              <AvatarFallback className="bg-[#4F9DDE] text-white text-sm font-bold" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-white truncate" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                {user.firstName} {user.lastName}
              </div>
              <div className="text-[11px] text-white/70 truncate mt-0.5" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                {user.email}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-white/50 mt-1" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                <MapPin className="h-3 w-3 shrink-0 text-[#4F9DDE]" />
                <span className="truncate">{displayLocation}</span>
              </div>
            </div>
          </div>

          <Button
            size="sm"
            onClick={() => onNavigate("user-profile")}
            className="w-full mt-3.5 bg-[#4F9DDE] hover:bg-[#4F9DDE]/90 text-white text-xs font-semibold h-8"
            style={{ fontFamily: "var(--font-heading), sans-serif" }}
          >
            {t("sidebar_view_profile")}
          </Button>

          {/* Optional Stats Badges (can be populated if real stats are available) */}
          {stats && (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-[#4F9DDE]/15 px-2.5 py-2 ring-1 ring-[#4F9DDE]/25">
                <div className="text-[10px] uppercase tracking-wider text-[#4F9DDE] font-semibold" style={{ fontFamily: "var(--font-heading), sans-serif" }}>Active</div>
                <div className="text-lg font-bold text-white leading-tight" style={{ fontFamily: "var(--font-heading), sans-serif" }}>{stats.active}</div>
              </div>
              <div className="rounded-lg bg-[#2E8B57]/15 px-2.5 py-2 ring-1 ring-[#2E8B57]/25">
                <div className="text-[10px] uppercase tracking-wider text-[#7FD4A3] font-semibold" style={{ fontFamily: "var(--font-heading), sans-serif" }}>Resolved</div>
                <div className="text-lg font-bold text-white leading-tight" style={{ fontFamily: "var(--font-heading), sans-serif" }}>{stats.resolved}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation — distinctly spaced vertical list */}
      <nav className="flex-1 overflow-y-auto civix-scroll px-3 py-3">
        <div className="px-2 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
          {t("sidebar_modules_header")}
        </div>
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            const labelKey = `sidebar_${item.id.replace("-", "_")}` as any;
            const descKey = `desc_${item.id.replace("-", "_")}` as any;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    "group w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all",
                    isActive
                      ? "bg-white text-[#0F4C81] shadow-sm"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-md transition-colors shrink-0",
                      isActive ? "bg-[#0F4C81] text-white" : "bg-white/10 text-[#4F9DDE] group-hover:bg-white/15"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span
                      className="block text-sm font-semibold leading-tight"
                      style={{ fontFamily: "var(--font-heading), sans-serif" }}
                    >
                      {t(labelKey)}
                    </span>
                    <span
                      className={cn(
                        "block text-[11px] leading-tight mt-0.5",
                        isActive ? "text-[#0F4C81]/55" : "text-white/45"
                      )}
                      style={{ fontFamily: "var(--font-body), sans-serif" }}
                    >
                      {t(descKey)}
                    </span>
                  </span>
                  <ChevronRight
                    className={cn(
                      "h-4 w-4 transition-all shrink-0",
                      isActive ? "text-[#0F4C81] translate-x-0" : "text-white/30 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer / logout */}
      <div className="border-t border-white/10 p-3">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors"
          style={{ fontFamily: "var(--font-heading), sans-serif" }}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10">
            <LogOut className="h-4 w-4" />
          </span>
          <span className="font-medium">{t("sidebar_sign_out")}</span>
        </button>
      </div>
    </aside>
  );
}

/**
 * Mobile / tablet top-bar variant of the navigation.
 * Shows a horizontal pill list of modules under the brand header.
 */
export function MobileTopNav({
  active,
  onNavigate,
}: {
  active: DashboardView;
  onNavigate: (view: DashboardView) => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="lg:hidden bg-[#0F4C81] text-white">
      <div className="px-4 h-14 flex items-center justify-between">
        <CivixLogo variant="light" />
        <span className="inline-flex items-center rounded-full bg-[#4F9DDE]/20 px-2.5 py-1 text-xs font-semibold text-[#4F9DDE]" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
          {t("mobile_dashboard_badge")}
        </span>
      </div>
      <div className="px-3 pb-3 overflow-x-auto civix-scroll">
        <div className="flex gap-2 min-w-max">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            const labelKey = `sidebar_${item.id.replace("-", "_")}` as any;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-white text-[#0F4C81]"
                    : "bg-white/10 text-white/80 hover:bg-white/15"
                )}
                style={{ fontFamily: "var(--font-heading), sans-serif" }}
              >
                <item.icon className="h-3.5 w-3.5" />
                {t(labelKey)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
