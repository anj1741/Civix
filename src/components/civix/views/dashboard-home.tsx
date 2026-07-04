"use client";

import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Activity,
  FileText,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Bell,
  Server,
  Zap,
  ShieldAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Submission {
  id: string;
  title: string;
  submittedBy: string;
  department: string;
  time: string;
  status: "IN REVIEW" | "RESOLVED" | "ACKNOWLEDGED";
  category: string;
}

const SUBMISSIONS: Submission[] = [
  {
    id: "CVX-2026-04891",
    title: "Pothole on Main Street, Sector 14",
    submittedBy: "Submitted by you · Municipal Dept.",
    department: "Municipal Corporation",
    time: "2h ago",
    status: "IN REVIEW",
    category: "Roads",
  },
  {
    id: "CVX-2026-04887",
    title: "Streetlight fault near Park Plaza",
    submittedBy: "Submitted by you · Electricity Board",
    department: "Electricity Board",
    time: "1d ago",
    status: "RESOLVED",
    category: "Streetlight",
  },
  {
    id: "CVX-2026-04842",
    title: "Garbage accumulation — Block 9",
    submittedBy: "Submitted by you · Municipal Dept.",
    department: "Municipal Corporation",
    time: "3d ago",
    status: "RESOLVED",
    category: "Sanitation",
  },
  {
    id: "CVX-2026-04836",
    title: "Water leak — Sector 14 main pipeline",
    submittedBy: "Submitted by you · Water Authority",
    department: "Delhi Jal Board",
    time: "5d ago",
    status: "RESOLVED",
    category: "Water",
  },
];

const STATUS_STYLES: Record<Submission["status"], string> = {
  "IN REVIEW": "bg-[#F59E0B]/15 text-[#B45309] ring-1 ring-[#F59E0B]/30",
  RESOLVED: "bg-[#2E8B57]/15 text-[#2E8B57] ring-1 ring-[#2E8B57]/30",
  ACKNOWLEDGED: "bg-[#4F9DDE]/15 text-[#0F4C81] ring-1 ring-[#4F9DDE]/30",
};

const SYSTEM_METRICS = [
  { label: "National Database Sync", percent: 98, color: "#2E8B57" },
  { label: "Regional Gateway Ops", percent: 100, color: "#0F4C81" },
  { label: "Public Portal Load", percent: 42, color: "#F59E0B" },
];

const URGENT_ALERTS = [
  {
    title: "Audit Compliance Due",
    description: "Q3 internal review requires sign-off from all regional directors by Friday.",
    severity: "warning",
  },
  {
    title: "Heavy Rainfall Warning",
    description: " IMD has issued an orange alert for New Delhi — report water-logging issues immediately.",
    severity: "info",
  },
];

export function DashboardHomeView({ onNavigate }: { onNavigate: (v: "issue-clicker" | "scheme-finder" | "job-notifications" | "required-documents" | "emergency-phones") => void }) {
  return (
    <div className="civix-fade-up space-y-5">
      {/* Page heading */}
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F4C81] tracking-tight">Dashboard</h1>
          <p className="text-sm text-[#2C3E50]/65 mt-0.5">
            Welcome back. Here&apos;s your civic engagement overview for today.
          </p>
        </div>
        <button
          onClick={() => onNavigate("issue-clicker")}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#0F4C81] hover:bg-[#0d4273] text-white text-sm font-medium px-4 py-2"
        >
          <FileText className="h-4 w-4" /> New Report
        </button>
      </div>

      {/* ===== Top Row: 3 metric cards ===== */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Active Cases (with line trend) */}
        <Card className="p-5 border-[#E1E7EF] shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-medium text-[#2C3E50]/55 uppercase tracking-wider">
                Active Cases
              </div>
              <div className="mt-1.5 text-3xl font-bold text-[#2C3E50]">2</div>
              <div className="mt-1 flex items-center gap-1 text-xs font-medium text-[#2E8B57]">
                <TrendingUp className="h-3 w-3" /> +1 this week
              </div>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F4C81]/8 text-[#0F4C81]">
              <Activity className="h-5 w-5" />
            </div>
          </div>
          {/* Mini line trend */}
          <div className="mt-4">
            <svg viewBox="0 0 200 50" className="w-full h-12" preserveAspectRatio="none">
              <defs>
                <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0F4C81" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#0F4C81" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,38 L25,32 L50,35 L75,28 L100,30 L125,22 L150,25 L175,18 L200,12 L200,50 L0,50 Z" fill="url(#trendGrad)" />
              <path
                d="M0,38 L25,32 L50,35 L75,28 L100,30 L125,22 L150,25 L175,18 L200,12"
                fill="none"
                stroke="#0F4C81"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="200" cy="12" r="3" fill="#0F4C81" />
            </svg>
            <div className="flex items-center justify-between text-[10px] text-[#2C3E50]/40 mt-1">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>
        </Card>

        {/* Pending Review (amber caution state) */}
        <Card className="p-5 border-[#F59E0B]/30 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-[#F59E0B]/4 to-white">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-medium text-[#2C3E50]/55 uppercase tracking-wider">
                Pending Review
              </div>
              <div className="mt-1.5 text-3xl font-bold text-[#2C3E50]">1</div>
              <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#F59E0B]/15 text-[#B45309] text-xs font-semibold px-2 py-0.5 ring-1 ring-[#F59E0B]/30">
                <AlertTriangle className="h-3 w-3" /> Needs attention
              </div>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F59E0B]/15 text-[#B45309]">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 text-xs text-[#2C3E50]/55 leading-relaxed">
            Your report <span className="font-mono font-semibold text-[#2C3E50]">CVX-2026-04891</span> is awaiting acknowledgement from the Municipal Corporation.
          </div>
        </Card>

        {/* Resolved cases */}
        <Card className="p-5 border-[#E1E7EF] shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-medium text-[#2C3E50]/55 uppercase tracking-wider">
                Resolved Cases
              </div>
              <div className="mt-1.5 text-3xl font-bold text-[#2C3E50]">5</div>
              <div className="mt-1 flex items-center gap-1 text-xs font-medium text-[#2E8B57]">
                <TrendingUp className="h-3 w-3" /> +2 this month
              </div>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2E8B57]/15 text-[#2E8B57]">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-[#E1E7EF] overflow-hidden">
              <div className="h-full bg-[#2E8B57] rounded-full" style={{ width: "71%" }} />
            </div>
            <span className="text-xs font-medium text-[#2C3E50]/55">71% rate</span>
          </div>
        </Card>
      </div>

      {/* ===== Main content: 2-column grid ===== */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* LEFT (col-span-2): Recent Submissions */}
        <Card className="lg:col-span-2 p-0 border-[#E1E7EF] shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E1E7EF] flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#2C3E50]">Recent Submissions</h2>
              <p className="text-xs text-[#2C3E50]/55 mt-0.5">Your tracked civic issues and their current status</p>
            </div>
            <button className="inline-flex items-center gap-1 text-xs font-medium text-[#0F4C81] hover:text-[#0d4273]">
              View All Archive <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          <ul className="divide-y divide-[#E1E7EF]">
            {SUBMISSIONS.map((s) => (
              <li
                key={s.id}
                className="px-5 py-3.5 flex items-center gap-3 hover:bg-[#F5F7FA]/60 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F4C81]/8 text-[#0F4C81] shrink-0">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#2C3E50] truncate">{s.title}</div>
                  <div className="text-xs text-[#2C3E50]/55 mt-0.5 flex items-center gap-1.5">
                    <span className="font-mono text-[10px]">{s.id}</span>
                    <span className="text-[#2C3E50]/30">·</span>
                    <span>{s.submittedBy}</span>
                    <span className="text-[#2C3E50]/30">·</span>
                    <span>{s.time}</span>
                  </div>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-md px-2.5 py-1 text-[10px] font-bold tracking-wider",
                    STATUS_STYLES[s.status]
                  )}
                >
                  {s.status}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        {/* RIGHT: System Status + Urgent Alerts */}
        <div className="space-y-4">
          {/* System Status */}
          <Card className="p-5 border-[#E1E7EF] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-[#2C3E50]">System Status</h2>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#2E8B57]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2E8B57] animate-pulse" /> Operational
              </span>
            </div>

            <div className="space-y-3.5">
              {SYSTEM_METRICS.map((m) => (
                <div key={m.label}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-[#2C3E50]/70 flex items-center gap-1.5">
                      {m.label.includes("Database") && <Server className="h-3 w-3 text-[#4F9DDE]" />}
                      {m.label.includes("Gateway") && <Zap className="h-3 w-3 text-[#4F9DDE]" />}
                      {m.label.includes("Portal") && <Activity className="h-3 w-3 text-[#4F9DDE]" />}
                      {m.label}
                    </span>
                    <span className="font-mono font-semibold text-[#2C3E50]">{m.percent}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#E1E7EF] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${m.percent}%`, backgroundColor: m.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-[#E1E7EF] flex items-center justify-between text-[11px] text-[#2C3E50]/55">
              <span>Last synced: 2 min ago</span>
              <button className="font-medium text-[#0F4C81] hover:underline">Refresh</button>
            </div>
          </Card>

          {/* Urgent Alerts */}
          <Card className="p-5 border-[#E1E7EF] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-[#2C3E50] flex items-center gap-2">
                <Bell className="h-4 w-4 text-[#F59E0B]" /> Urgent Alerts
              </h2>
              <span className="inline-flex items-center justify-center h-5 min-w-[20px] px-1.5 rounded-full bg-[#EF4444] text-white text-[10px] font-bold">
                {URGENT_ALERTS.length}
              </span>
            </div>

            <div className="space-y-3">
              {URGENT_ALERTS.map((a, i) => (
                <div
                  key={i}
                  className={cn(
                    "rounded-lg p-3 ring-1",
                    a.severity === "warning"
                      ? "bg-[#FFF9E6] ring-[#F59E0B]/30"
                      : "bg-[#EFF6FF] ring-[#4F9DDE]/30"
                  )}
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-md shrink-0",
                        a.severity === "warning" ? "bg-[#F59E0B]/20 text-[#B45309]" : "bg-[#4F9DDE]/20 text-[#0F4C81]"
                      )}
                    >
                      <ShieldAlert className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-[#2C3E50]">{a.title}</div>
                      <div className="text-xs text-[#2C3E50]/70 mt-0.5 leading-relaxed">{a.description}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
