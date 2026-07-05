"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  User,
  Mail,
  MapPin,
  Calendar,
  Shield,
  Camera,
  Users,
  Building2,
  FileText,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { type DashboardView } from "../sidebar";

interface UserProfileViewProps {
  user: { firstName: string; lastName: string; email: string; location?: string };
  onNavigate: (view: DashboardView) => void;
}

interface Complaint {
  trackingId: string;
  category: string;
  status: string;
  department: string;
  address: string;
  createdAt: string;
}

export function UserProfileView({ user, onNavigate }: UserProfileViewProps) {
  const [stats] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("civix_complaints");
      if (stored) {
        try {
          const list: Complaint[] = JSON.parse(stored);
          const resolved = list.filter((c) => c.status === "Resolved").length;
          return {
            raised: list.length,
            resolved: resolved,
            pending: list.length - resolved,
          };
        } catch (e) {
          console.error("Error parsing complaints stats", e);
        }
      }
    }
    return { raised: 0, resolved: 0, pending: 0 };
  });

  const [recentComplaints] = useState<Complaint[]>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("civix_complaints");
      if (stored) {
        try {
          const list: Complaint[] = JSON.parse(stored);
          return list.slice(-3).reverse();
        } catch (e) {
          console.error("Error parsing complaints list", e);
        }
      }
    }
    return [];
  });

  const { t } = useLanguage();
  const displayLocation = user.location || "Hyderabad, Telangana";
  // Generate a deterministic Citizen ID & Registration Date based on user details
  const citizenId = `CX-TEL-${Math.abs(
    (user.firstName + user.lastName + user.email).split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)
  )
    .toString()
    .padStart(5, "0")}`;
  
  const registrationDate = "12 March 2026";

  return (
    <div className="civix-fade-up space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#0F4C81] tracking-tight">{t("profile_heading")}</h1>
        <p className="text-sm text-[#2C3E50]/70 mt-1">
          {t("profile_subheading")}
        </p>
      </div>

      {/* Profile & Info Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Personal Details */}
        <Card className="md:col-span-2 p-0 overflow-hidden border-[#E1E7EF] shadow-sm flex flex-col">
          <div className="bg-[#0F4C81] px-5 py-4 flex items-center gap-2.5 text-white">
            <User className="h-4.5 w-4.5 text-[#4F9DDE]" />
            <h2 className="text-sm font-semibold">{t("profile_personal_info")}</h2>
          </div>
          <div className="p-6 flex-1 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#2C3E50]/55 mb-1">
                  {t("profile_full_name")}
                </label>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2C3E50] bg-[#F5F7FA] ring-1 ring-[#E1E7EF] rounded-md px-3 py-2">
                  <User className="h-3.5 w-3.5 text-[#4F9DDE]" />
                  {user.firstName} {user.lastName}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#2C3E50]/55 mb-1">
                  {t("profile_email")}
                </label>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2C3E50] bg-[#F5F7FA] ring-1 ring-[#E1E7EF] rounded-md px-3 py-2">
                  <Mail className="h-3.5 w-3.5 text-[#4F9DDE]" />
                  {user.email}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#2C3E50]/55 mb-1">
                  {t("profile_location")}
                </label>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2C3E50] bg-[#F5F7FA] ring-1 ring-[#E1E7EF] rounded-md px-3 py-2">
                  <MapPin className="h-3.5 w-3.5 text-[#4F9DDE]" />
                  {t(displayLocation as any)}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#2C3E50]/55 mb-1">
                  {t("profile_reg_date")}
                </label>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2C3E50] bg-[#F5F7FA] ring-1 ring-[#E1E7EF] rounded-md px-3 py-2">
                  <Calendar className="h-3.5 w-3.5 text-[#4F9DDE]" />
                  {t(registrationDate as any)}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E1E7EF] pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 bg-[#0F4C81]/5 ring-1 ring-[#0F4C81]/15 px-3 py-2 rounded-lg">
                <Shield className="h-4 w-4 text-[#0F4C81]" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0F4C81]/70">
                  {t("profile_citizen_id")}:
                </span>
                <span className="font-mono text-xs font-bold text-[#0F4C81]">{citizenId}</span>
              </div>
              <span className="text-[11px] text-[#2C3E50]/50">
                {t("profile_verified_status")}
              </span>
            </div>
          </div>
        </Card>

        {/* Dynamic Activity Summary */}
        <Card className="p-0 overflow-hidden border-[#E1E7EF] shadow-sm flex flex-col">
          <div className="bg-[#2C3E50] px-5 py-4 flex items-center gap-2.5 text-white">
            <CheckCircle2 className="h-4.5 w-4.5 text-[#4F9DDE]" />
            <h2 className="text-sm font-semibold">{t("profile_activity_summary")}</h2>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-3.5">
              {/* Issues Raised */}
              <div className="flex items-center justify-between rounded-lg bg-[#4F9DDE]/10 px-3.5 py-3 ring-1 ring-[#4F9DDE]/20">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#4F9DDE] text-white">
                    <FileText className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-[#2C3E50]/80">{t("profile_issues_raised")}</span>
                </div>
                <span className="font-mono text-lg font-bold text-[#0F4C81]">{stats.raised}</span>
              </div>

              {/* Issues Resolved */}
              <div className="flex items-center justify-between rounded-lg bg-[#2E8B57]/10 px-3.5 py-3 ring-1 ring-[#2E8B57]/20">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#2E8B57] text-white">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-[#2C3E50]/80">{t("profile_issues_resolved")}</span>
                </div>
                <span className="font-mono text-lg font-bold text-[#2E8B57]">{stats.resolved}</span>
              </div>

              {/* Pending Issues */}
              <div className="flex items-center justify-between rounded-lg bg-[#F59E0B]/10 px-3.5 py-3 ring-1 ring-[#F59E0B]/20">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#F59E0B] text-white">
                    <Clock className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-[#2C3E50]/80">{t("profile_pending_issues")}</span>
                </div>
                <span className="font-mono text-lg font-bold text-[#B45309]">{stats.pending}</span>
              </div>
            </div>

            <div className="bg-[#F5F7FA] ring-1 ring-[#E1E7EF] p-2.5 rounded-lg text-center text-[10px] text-[#2C3E50]/60">
              {t("profile_realtime_update")}
            </div>
          </div>
        </Card>
      </div>

      {/* Empty State Banner */}
      {stats.raised === 0 && (
        <Card className="border-dashed border-[#4F9DDE]/50 bg-[#4F9DDE]/5 p-5 text-center flex flex-col items-center justify-center space-y-2 rounded-xl shadow-none">
          <AlertCircle className="h-8 w-8 text-[#0F4C81] shrink-0" />
          <h3 className="text-sm font-semibold text-[#0F4C81]" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
            {t("profile_empty_state_title")}
          </h3>
          <p className="text-xs text-[#2C3E50]/70" style={{ fontFamily: "var(--font-body), sans-serif" }}>
            {t("profile_empty_state_text")}
          </p>
        </Card>
      )}

      {/* Quick Actions Panel */}
      <Card className="p-0 overflow-hidden border-[#E1E7EF] shadow-sm">
        <div className="bg-gradient-to-r from-[#0F4C81] to-[#0d4273] px-5 py-3.5 text-white">
          <h2 className="text-sm font-semibold">{t("profile_quick_actions")}</h2>
        </div>
        <div className="p-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button
            onClick={() => onNavigate("issue-clicker")}
            className="flex items-center justify-between rounded-xl border border-[#4F9DDE]/20 bg-[#4F9DDE]/5 hover:bg-[#4F9DDE]/12 text-[#0F4C81] font-semibold h-12 px-4 shadow-none group"
          >
            <span className="flex items-center gap-2">
              <Camera className="h-4 w-4 shrink-0 text-[#4F9DDE]" />
              {t("profile_action_report")}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#0F4C81] transition-transform group-hover:translate-x-1" />
          </Button>

          <Button
            onClick={() => onNavigate("issue-clicker")}
            className="flex items-center justify-between rounded-xl border border-[#4F9DDE]/20 bg-[#4F9DDE]/5 hover:bg-[#4F9DDE]/12 text-[#0F4C81] font-semibold h-12 px-4 shadow-none group"
          >
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-[#4F9DDE]" />
              {t("profile_action_track")}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#0F4C81] transition-transform group-hover:translate-x-1" />
          </Button>

          <Button
            onClick={() => onNavigate("scheme-finder")}
            className="flex items-center justify-between rounded-xl border border-[#4F9DDE]/20 bg-[#4F9DDE]/5 hover:bg-[#4F9DDE]/12 text-[#0F4C81] font-semibold h-12 px-4 shadow-none group"
          >
            <span className="flex items-center gap-2">
              <Users className="h-4 w-4 shrink-0 text-[#4F9DDE]" />
              {t("profile_action_schemes")}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#0F4C81] transition-transform group-hover:translate-x-1" />
          </Button>

          <Button
            onClick={() => onNavigate("job-notifications")}
            className="flex items-center justify-between rounded-xl border border-[#4F9DDE]/20 bg-[#4F9DDE]/5 hover:bg-[#4F9DDE]/12 text-[#0F4C81] font-semibold h-12 px-4 shadow-none group"
          >
            <span className="flex items-center gap-2">
              <Building2 className="h-4 w-4 shrink-0 text-[#4F9DDE]" />
              {t("profile_action_jobs")}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#0F4C81] transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </Card>

      {/* Recent Complaints Log */}
      <Card className="p-0 overflow-hidden border-[#E1E7EF] shadow-sm">
        <div className="bg-[#2C3E50] px-5 py-3.5 text-white">
          <h3 className="text-sm font-semibold">{t("profile_recent_reports")}</h3>
        </div>
        {recentComplaints.length > 0 ? (
          <ul className="divide-y divide-[#E1E7EF] p-0">
            {recentComplaints.map((c) => (
              <li key={c.trackingId} className="px-5 py-3.5 flex items-center justify-between text-sm">
                <div>
                  <div className="font-semibold text-[#2C3E50]">{t(c.category as any)}</div>
                  <div className="text-xs text-[#2C3E50]/55 mt-0.5">{c.address}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-xs font-semibold text-[#0F4C81]">{c.trackingId}</div>
                  <Badge
                    className={`mt-1 font-semibold text-[10px] uppercase ${
                      c.status === "Resolved"
                        ? "bg-[#2E8B57]/15 text-[#2E8B57] hover:bg-[#2E8B57]/15 border-0"
                        : "bg-[#F59E0B]/15 text-[#B45309] hover:bg-[#F59E0B]/15 border-0"
                    }`}
                  >
                    {t(c.status as any)}
                  </Badge>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-8 text-center text-sm font-semibold text-[#2C3E50]/55 bg-white" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
            {t("profile_no_recent_activity")}
          </div>
        )}
      </Card>
    </div>
  );
}
