"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HighlightButton } from "@/components/ui/highlight-button";
import {
  Building2,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Briefcase,
  GraduationCap,
  MapPin,
  ExternalLink,
  Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface JobPost {
  id: string;
  title: string;
  organization: string;
  department: string;
  location: string;
  posts: number;
  payScale: string;
  eligibility: string[];
  postedOn: string;
  lastDate: string;
  daysLeft: number;
  category: "Banking" | "Railway" | "Defence" | "Civil Services" | "Education";
  examDate?: string;
}

const JOBS: JobPost[] = [
  {
    id: "ssc-cgl-2026",
    title: "Combined Graduate Level (CGL) Examination 2026",
    organization: "Staff Selection Commission",
    department: "Various Central Govt. Departments",
    location: "Pan-India",
    posts: 17827,
    payScale: "₹25,500 – ₹81,100",
    eligibility: ["Bachelor's degree in any discipline", "Age 18–32 years as on 01-01-2026", "Indian citizenship"],
    postedOn: "12 Jun 2026",
    lastDate: "14 Jul 2026",
    daysLeft: 10,
    category: "Civil Services",
    examDate: "Sept 2026",
  },
  {
    id: "ibps-po-2026",
    title: "Probationary Officer (PO) Recruitment 2026",
    organization: "IBPS",
    department: "Participating Public Sector Banks",
    location: "All-India posting",
    posts: 4995,
    payScale: "₹48,480 (basic)",
    eligibility: ["Graduation in any discipline", "Age 20–30 years", "Computer literacy certificate"],
    postedOn: "28 Jun 2026",
    lastDate: "21 Jul 2026",
    daysLeft: 17,
    category: "Banking",
    examDate: "Oct 2026",
  },
  {
    id: "rrc-groupd",
    title: "Group-D Recruitment 2026",
    organization: "Railway Recruitment Cell",
    department: "Indian Railways",
    location: "Multiple Zones",
    posts: 32478,
    payScale: "₹18,000 – ₹56,900",
    eligibility: ["Class 10 / ITI pass", "Age 18–33 years", "Medical fitness certificate"],
    postedOn: "20 Jun 2026",
    lastDate: "10 Jul 2026",
    daysLeft: 6,
    category: "Railway",
  },
  {
    id: "indian-army-tes",
    title: "Technical Entry Scheme (TES-52)",
    organization: "Indian Army",
    department: "Permanent Commission",
    location: "Pune / Dehradun",
    posts: 90,
    payScale: "₹56,100 – ₹2,50,000",
    eligibility: ["12th PCM with 60%+", "JEE Main 2025 qualified", "Age 16.5–19.5 years"],
    postedOn: "05 Jun 2026",
    lastDate: "08 Jul 2026",
    daysLeft: 4,
    category: "Defence",
  },
  {
    id: "kvs-pgt",
    title: "PGT Recruitment 2026",
    organization: "Kendriya Vidyalaya Sangathan",
    department: "School Education",
    location: "Across KV schools",
    posts: 1340,
    payScale: "₹47,600 – ₹1,51,100",
    eligibility: ["Master's in subject + B.Ed.", "Age ≤ 40 years", "CTET/STET qualified"],
    postedOn: "30 Jun 2026",
    lastDate: "28 Jul 2026",
    daysLeft: 24,
    category: "Education",
  },
];

const CATEGORY_COLORS: Record<JobPost["category"], string> = {
  Banking: "bg-[#4F9DDE]/15 text-[#0F4C81] border-[#4F9DDE]/25",
  Railway: "bg-[#F59E0B]/15 text-[#B45309] border-[#F59E0B]/25",
  Defence: "bg-[#8B5CF6]/15 text-[#6D28D9] border-[#8B5CF6]/25",
  "Civil Services": "bg-[#2E8B57]/15 text-[#2E8B57] border-[#2E8B57]/25",
  Education: "bg-[#EC4899]/15 text-[#BE185D] border-[#EC4899]/25",
};

export function JobNotificationsView() {
  // Sort by days-left ascending so most-urgent shows first
  const sorted = [...JOBS].sort((a, b) => a.daysLeft - b.daysLeft);

  return (
    <div className="civix-fade-up space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F4C81] tracking-tight">Job Notifications</h1>
          <p className="text-sm text-[#2C3E50]/70 mt-1">
            Public-sector openings matched to your profile. Watch the last-date-to-apply
            warnings — we&apos;ll alert you 7 days and 1 day before each deadline.
          </p>
        </div>
        <HighlightButton
          variant="outline"
          highlightColor="rgba(79, 157, 222, 0.22)"
          borderColor="rgba(15, 76, 129, 0.55)"
          className="border-[#0F4C81] text-[#0F4C81] hover:bg-[#0F4C81]/5 self-start h-9"
        >
          <Bell className="h-4 w-4 mr-1.5" /> Notification Preferences
        </HighlightButton>
      </div>

      {/* Timeline feed */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[18px] top-2 bottom-2 w-px bg-[#E1E7EF]" />

        <div className="space-y-4">
          {sorted.map((job, idx) => {
            const urgent = job.daysLeft <= 7;
            const warning = job.daysLeft > 7 && job.daysLeft <= 14;
            return (
              <div key={job.id} className="relative pl-12">
                {/* Timeline marker */}
                <div
                  className={cn(
                    "absolute left-0 top-4 flex h-9 w-9 items-center justify-center rounded-full ring-4 ring-[#F5F7FA] z-10",
                    urgent
                      ? "bg-[#EF4444]"
                      : warning
                      ? "bg-[#F59E0B]"
                      : "bg-[#0F4C81]"
                  )}
                >
                  <Briefcase className="h-4 w-4 text-white" />
                </div>

                <Card className="p-5 border-[#E1E7EF] shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                    {/* Left content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <Badge className={cn("border", CATEGORY_COLORS[job.category])} variant="outline">
                          {job.category}
                        </Badge>
                        <span className="inline-flex items-center gap-1 text-xs text-[#2C3E50]/55">
                          <Building2 className="h-3 w-3" /> {job.organization}
                        </span>
                        {job.examDate && (
                          <span className="inline-flex items-center gap-1 text-xs text-[#2C3E50]/55">
                            <GraduationCap className="h-3 w-3" /> Exam: {job.examDate}
                          </span>
                        )}
                      </div>

                      <h3 className="font-semibold text-[#0F4C81] leading-snug">{job.title}</h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#2C3E50]/65">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-[#4F9DDE]" /> {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="h-3 w-3 text-[#4F9DDE]" /> {job.posts.toLocaleString("en-IN")} posts
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="font-semibold text-[#2E8B57]">Pay:</span> {job.payScale}
                        </span>
                      </div>

                      {/* Eligibility summary */}
                      <div className="mt-3 rounded-md bg-[#F5F7FA] ring-1 ring-[#E1E7EF] p-3">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2C3E50]/55 mb-1.5">
                          Eligibility
                        </div>
                        <ul className="grid sm:grid-cols-2 gap-x-3 gap-y-1">
                          {job.eligibility.map((e) => (
                            <li key={e} className="flex items-start gap-1.5 text-xs text-[#2C3E50]/80">
                              <CheckCircle2 className="h-3 w-3 text-[#2E8B57] shrink-0 mt-0.5" />
                              <span>{e}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-3 flex items-center gap-3 text-xs text-[#2C3E50]/60">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> Posted {job.postedOn}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> Last date {job.lastDate}
                        </span>
                      </div>
                    </div>

                    {/* Right: deadline + CTA */}
                    <div className="lg:w-44 shrink-0 lg:border-l lg:border-[#E1E7EF] lg:pl-4 flex lg:flex-col gap-3 lg:gap-2 items-center lg:items-stretch justify-between">
                      <div
                        className={cn(
                          "rounded-lg px-3 py-2 text-center ring-1 min-w-[110px]",
                          urgent
                            ? "bg-[#EF4444]/10 ring-[#EF4444]/30"
                            : warning
                            ? "bg-[#F59E0B]/10 ring-[#F59E0B]/30"
                            : "bg-[#2E8B57]/10 ring-[#2E8B57]/30"
                        )}
                      >
                        <div
                          className={cn(
                            "text-[10px] font-semibold uppercase tracking-wider",
                            urgent ? "text-[#EF4444]" : warning ? "text-[#B45309]" : "text-[#2E8B57]"
                          )}
                        >
                          {urgent ? (
                            <span className="inline-flex items-center gap-1">
                              <AlertTriangle className="h-3 w-3" /> Closing soon
                            </span>
                          ) : (
                            "Days to apply"
                          )}
                        </div>
                        <div
                          className={cn(
                            "text-2xl font-bold leading-tight",
                            urgent ? "text-[#EF4444]" : warning ? "text-[#B45309]" : "text-[#2E8B57]"
                          )}
                        >
                          {job.daysLeft}
                        </div>
                        <div className="text-[10px] text-[#2C3E50]/55">days left</div>
                      </div>

                      <HighlightButton
                        size="sm"
                        highlightColor="rgba(79, 157, 222, 0.45)"
                        borderColor="rgba(79, 157, 222, 0.85)"
                        className="bg-[#0F4C81] hover:bg-[#0d4273] text-white font-medium h-9 lg:mt-1"
                      >
                        <ExternalLink className="h-3.5 w-3.5 mr-1" /> Apply
                      </HighlightButton>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
