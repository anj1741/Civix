"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HighlightButton } from "@/components/ui/highlight-button";
import { Input } from "@/components/ui/input";
import {
  Users,
  Search,
  ExternalLink,
  CheckCircle2,
  Filter,
  Sparkles,
  Calendar,
  IndianRupee,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Scheme {
  id: string;
  name: string;
  ministry: string;
  eligibility: string[];
  benefit: string;
  amount: string;
  deadline: string;
  category: "Welfare" | "Health" | "Education" | "Housing" | "Agriculture";
  matchScore: number;
}

const SCHEMES: Scheme[] = [
  {
    id: "pmay",
    name: "Pradhan Mantri Awas Yojana (Urban)",
    ministry: "Ministry of Housing & Urban Affairs",
    eligibility: [
      "Annual family income up to ₹6 lakh",
      "No pucca house in family name",
      "Resident of notified urban area",
    ],
    benefit: "Interest subsidy on home loan + construction assistance",
    amount: "Up to ₹2.67 L",
    deadline: "31 Mar 2026",
    category: "Housing",
    matchScore: 92,
  },
  {
    id: "ayushman",
    name: "Ayushman Bharat — PMJAY",
    ministry: "Ministry of Health & Family Welfare",
    eligibility: [
      "Family listed in SECC-2011 database",
      "No income threshold, but verified deprivation criteria",
      "Indian resident with valid Aadhaar",
    ],
    benefit: "Cashless health cover up to ₹5 lakh per family per year",
    amount: "₹5 L cover",
    deadline: "Open all year",
    category: "Health",
    matchScore: 88,
  },
  {
    id: "pm-kisan",
    name: "PM-KISAN Samman Nidhi",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    eligibility: [
      "Small & marginal farmer families with cultivable land",
      "Land ownership in family name",
      "Excludes income-tax payers & institutional farmers",
    ],
    benefit: "Income support of ₹6,000 per year in 3 instalments",
    amount: "₹6,000 / yr",
    deadline: "Quarterly",
    category: "Agriculture",
    matchScore: 74,
  },
  {
    id: "nsap",
    name: "National Social Assistance Programme",
    ministry: "Ministry of Rural Development",
    eligibility: [
      "BPL household",
      "Widows aged 40–79 (IGNWPS)",
      "Elderly aged 60+ living below poverty line (IGNOAPS)",
    ],
    benefit: "Monthly pension to widows, elderly & disabled BPL persons",
    amount: "₹200–500 / mo",
    deadline: "Open all year",
    category: "Welfare",
    matchScore: 65,
  },
  {
    id: "skill-india",
    name: "PMKVY — Skill India",
    ministry: "Ministry of Skill Development",
    eligibility: [
      "Indian nationals aged 15–45",
      "Aadhaar mandatory for enrolment",
      "Not enrolled in formal schooling",
    ],
    benefit: "Free short-term skill training + certification + placement support",
    amount: "Free + stipend",
    deadline: "Rolling batches",
    category: "Education",
    matchScore: 58,
  },
];

const CATEGORIES: Array<Scheme["category"] | "All"> = ["All", "Welfare", "Health", "Education", "Housing", "Agriculture"];

const CATEGORY_COLORS: Record<Scheme["category"], string> = {
  Welfare: "bg-[#4F9DDE]/15 text-[#0F4C81] border-[#4F9DDE]/25",
  Health: "bg-[#2E8B57]/15 text-[#2E8B57] border-[#2E8B57]/25",
  Education: "bg-[#F59E0B]/15 text-[#B45309] border-[#F59E0B]/25",
  Housing: "bg-[#8B5CF6]/15 text-[#6D28D9] border-[#8B5CF6]/25",
  Agriculture: "bg-[#10B981]/15 text-[#047857] border-[#10B981]/25",
};

export function SchemeFinderView() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<typeof CATEGORIES[number]>("All");

  const filtered = SCHEMES.filter((s) => {
    const matchCat = active === "All" || s.category === active;
    const matchQuery =
      query.trim() === "" ||
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.ministry.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="civix-fade-up space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F4C81] tracking-tight">Scheme Finder</h1>
        <p className="text-sm text-[#2C3E50]/70 mt-1">
          Welfare schemes matched to your profile. Each card lists explicit eligibility criteria
          so you can decide before applying on the official portal.
        </p>
      </div>

      {/* Match banner */}
      <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#0F4C81] to-[#0d4273] p-4 text-white">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15">
          <Sparkles className="h-5 w-5 text-[#4F9DDE]" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold">AI matched 2 schemes with high eligibility for you</div>
          <div className="text-xs text-white/70 mt-0.5">Based on your profile: Sector 14, New Delhi · Age 32 · Income ₹4.8 L</div>
        </div>
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4F9DDE]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search schemes or ministries…"
            className="pl-9 bg-white border-[#E1E7EF] focus-visible:border-[#4F9DDE] focus-visible:ring-[#4F9DDE]/20 h-11"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto civix-scroll pb-1">
          <Filter className="h-4 w-4 text-[#2C3E50]/50 shrink-0" />
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                active === c
                  ? "bg-[#0F4C81] text-white"
                  : "bg-white text-[#2C3E50]/70 ring-1 ring-[#E1E7EF] hover:bg-[#F5F7FA]"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Scheme list */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((s) => (
          <Card
            key={s.id}
            className="p-5 border-[#E1E7EF] shadow-sm hover:shadow-md hover:border-[#4F9DDE]/30 transition-all flex flex-col"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge className={cn("border", CATEGORY_COLORS[s.category])} variant="outline">
                    {s.category}
                  </Badge>
                  {s.matchScore >= 85 && (
                    <Badge className="bg-[#2E8B57]/15 text-[#2E8B57] border-[#2E8B57]/25 hover:bg-[#2E8B57]/15">
                      <Sparkles className="h-3 w-3 mr-1" /> {s.matchScore}% match
                    </Badge>
                  )}
                </div>
                <h3 className="font-semibold text-[#0F4C81] leading-snug">{s.name}</h3>
                <div className="mt-1 flex items-center gap-1 text-xs text-[#2C3E50]/60">
                  <Users className="h-3 w-3" /> {s.ministry}
                </div>
              </div>
            </div>

            {/* Eligibility */}
            <div className="mt-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2C3E50]/55 mb-1.5">
                Eligibility Criteria
              </div>
              <ul className="space-y-1">
                {s.eligibility.map((e) => (
                  <li key={e} className="flex items-start gap-2 text-sm text-[#2C3E50]/80">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#2E8B57] shrink-0 mt-0.5" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefit + amount + deadline */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-md bg-[#F5F7FA] p-2">
                <div className="text-[10px] uppercase tracking-wider text-[#2C3E50]/55 font-semibold">Benefit</div>
                <div className="text-[11px] font-medium text-[#2C3E50] mt-0.5 leading-tight">{s.benefit}</div>
              </div>
              <div className="rounded-md bg-[#0F4C81]/8 p-2">
                <div className="text-[10px] uppercase tracking-wider text-[#0F4C81]/70 font-semibold">Amount</div>
                <div className="text-[11px] font-bold text-[#0F4C81] mt-0.5 flex items-center justify-center gap-0.5">
                  <IndianRupee className="h-3 w-3" />
                  {s.amount}
                </div>
              </div>
              <div className="rounded-md bg-[#F59E0B]/8 p-2">
                <div className="text-[10px] uppercase tracking-wider text-[#B45309]/80 font-semibold">Deadline</div>
                <div className="text-[11px] font-medium text-[#B45309] mt-0.5 flex items-center justify-center gap-0.5">
                  <Calendar className="h-3 w-3" /> {s.deadline}
                </div>
              </div>
            </div>

            {/* CTA */}
            <HighlightButton
              highlightColor="rgba(46, 139, 87, 0.4)"
              borderColor="rgba(46, 139, 87, 0.9)"
              className="mt-4 w-full bg-[#2E8B57] hover:bg-[#257247] text-white font-medium h-10"
            >
              <ExternalLink className="h-4 w-4 mr-1.5" /> Apply on External Platform
            </HighlightButton>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-[#2C3E50]/60">
          <Search className="h-8 w-8 mx-auto mb-3 text-[#2C3E50]/30" />
          <p className="text-sm">No schemes match your filters. Try a different category or search term.</p>
        </div>
      )}
    </div>
  );
}
