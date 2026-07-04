"use client";

import { CivixLogo } from "./logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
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
  | "dashboard-home"
  | "issue-clicker"
  | "scheme-finder"
  | "job-notifications"
  | "required-documents"
  | "emergency-phones";

interface SidebarProps {
  active: DashboardView;
  onNavigate: (view: DashboardView) => void;
  user: { firstName: string; lastName: string; email: string };
  onLogout: () => void;
  stats: { active: number; resolved: number };
}

const NAV_ITEMS: { id: DashboardView; label: string; icon: typeof Camera; description: string }[] = [
  { id: "dashboard-home", label: "Dashboard", icon: LayoutDashboard, description: "Overview & recent activity" },
  { id: "issue-clicker", label: "Issue Clicker", icon: Camera, description: "Report a civic issue" },
  { id: "scheme-finder", label: "Scheme Finder", icon: Users, description: "Welfare schemes for you" },
  { id: "job-notifications", label: "Job Notifications", icon: Building2, description: "Public sector openings" },
  { id: "required-documents", label: "Required Documents", icon: FileText, description: "Document checklists" },
  { id: "emergency-phones", label: "Emergency Phones", icon: Phone, description: "Verified quick-dial" },
];

export function Sidebar({ active, onNavigate, user, onLogout, stats }: SidebarProps) {
  const initials = `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`.toUpperCase();
  const totalComplaints = stats.active + stats.resolved;

  return (
    <aside className="hidden lg:flex w-72 shrink-0 flex-col bg-white border-r border-[#E1E7EF] text-[#2C3E50]">
      {/* Logo at top */}
      <div className="px-5 py-5 border-b border-[#E1E7EF]">
        <CivixLogo variant="dark" />
      </div>

      {/* Profile section block — thin gray dividers, light background */}
      <div className="px-4 py-4 border-b border-[#E1E7EF]">
        <div className="rounded-lg bg-[#F5F7FA] ring-1 ring-[#E1E7EF] p-3.5">
          <div className="flex items-center gap-3">
            <Avatar className="h-11 w-11 ring-2 ring-[#4F9DDE]/30">
              <AvatarFallback className="bg-[#0F4C81] text-white text-sm font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-[#2C3E50] truncate">
                {user.firstName} {user.lastName}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-[#2C3E50]/55 mt-0.5">
                <MapPin className="h-3 w-3 shrink-0 text-[#4F9DDE]" />
                <span className="truncate">Sector 14, New Delhi</span>
              </div>
            </div>
          </div>

          {/* Single numerical badge: total complaints raised */}
          <div className="mt-3 flex items-center justify-between rounded-md bg-white ring-1 ring-[#E1E7EF] px-3 py-2">
            <span className="text-[11px] font-medium text-[#2C3E50]/65 uppercase tracking-wider">
              Complaints Raised
            </span>
            <span className="inline-flex items-center justify-center min-w-[28px] h-6 px-2 rounded-full bg-[#0F4C81] text-white text-xs font-bold">
              {totalComplaints}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto civix-scroll px-3 py-3">
        <div className="px-2 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2C3E50]/40">
          Main Menu
        </div>
        <ul className="space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    "group w-full flex items-center gap-3 rounded-md px-3 py-2.5 text-left transition-colors border-l-2",
                    isActive
                      ? "bg-[#0F4C81]/8 border-[#0F4C81] text-[#0F4C81]"
                      : "border-transparent text-[#2C3E50]/70 hover:bg-[#F5F7FA] hover:text-[#2C3E50]"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-md transition-colors shrink-0",
                      isActive
                        ? "bg-[#0F4C81] text-white"
                        : "bg-[#F5F7FA] text-[#4F9DDE] group-hover:bg-[#0F4C81]/8 group-hover:text-[#0F4C81]"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span
                      className={cn(
                        "block text-sm font-semibold leading-tight",
                        isActive ? "text-[#0F4C81]" : "text-[#2C3E50]"
                      )}
                    >
                      {item.label}
                    </span>
                    <span className="block text-[11px] leading-tight mt-0.5 text-[#2C3E50]/50">
                      {item.description}
                    </span>
                  </span>
                  <ChevronRight
                    className={cn(
                      "h-4 w-4 transition-all shrink-0",
                      isActive ? "text-[#0F4C81] translate-x-0" : "text-[#2C3E50]/25 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer / logout */}
      <div className="border-t border-[#E1E7EF] p-3">
        <div className="rounded-md bg-[#F5F7FA] p-3 mb-2 flex items-center gap-2.5">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-[#2C3E50] text-white text-[10px] font-bold">
              DIA
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#2C3E50]/45">
              Administrator
            </div>
            <div className="text-xs font-medium text-[#2C3E50] truncate">CIVIX Citizen Cell</div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-[#2C3E50]/70 hover:bg-[#EF4444]/8 hover:text-[#EF4444] transition-colors"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#F5F7FA] group-hover:bg-[#EF4444]/10">
            <LogOut className="h-4 w-4" />
          </span>
          <span className="font-medium">Sign out of CIVIX</span>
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
  return (
    <div className="lg:hidden bg-white border-b border-[#E1E7EF]">
      <div className="px-4 h-14 flex items-center justify-between">
        <CivixLogo variant="dark" />
        <span className="inline-flex items-center rounded-full bg-[#0F4C81]/8 px-2.5 py-1 text-xs font-semibold text-[#0F4C81]">
          Citizen Dashboard
        </span>
      </div>
      <div className="px-3 pb-3 overflow-x-auto civix-scroll">
        <div className="flex gap-2 min-w-max">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-[#0F4C81] text-white"
                    : "bg-[#F5F7FA] text-[#2C3E50]/70 hover:bg-[#0F4C81]/8 hover:text-[#0F4C81]"
                )}
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
