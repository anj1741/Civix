"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ShieldCheck,
  Home,
  TrendingUp,
  GraduationCap,
  Building2,
  Briefcase,
  CheckCircle2,
  Info,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

interface DocCategory {
  id: string;
  title: string;
  icon: typeof ShieldCheck;
  documents: string[];
}

const CATEGORIES: DocCategory[] = [
  {
    id: "identity",
    title: "Identity Proof",
    icon: ShieldCheck,
    documents: [
      "Aadhaar Card",
      "PAN Card",
      "Voter ID Card",
      "Passport",
      "Driving License",
    ],
  },
  {
    id: "address",
    title: "Address Proof",
    icon: Home,
    documents: [
      "Aadhaar Card",
      "Electricity / Water Bill",
      "Bank Passbook",
      "Rent Agreement",
      "Property Tax Receipt",
    ],
  },
  {
    id: "income",
    title: "Income / Economic",
    icon: TrendingUp,
    documents: [
      "Income Certificate",
      "BPL / APL Ration Card",
      "EWS / OBC / SC / ST Certificate",
      "Latest ITR / Form 16",
      "Bank Statement (6 months)",
    ],
  },
  {
    id: "education",
    title: "Education",
    icon: GraduationCap,
    documents: [
      "Class 10 Marksheet",
      "Class 12 Marksheet",
      "Graduation Degree",
      "Migration Certificate",
      "Caste-based Scholarship Docs",
    ],
  },
  {
    id: "housing",
    title: "Housing Schemes",
    icon: Building2,
    documents: [
      "No Ownership Certificate",
      "Site Plan / Building Plan",
      "NOC from Housing Board",
      "Allotment Letter",
      "Affidavit on Stamp Paper",
    ],
  },
  {
    id: "employment",
    title: "Employment",
    icon: Briefcase,
    documents: [
      "Experience Certificates",
      "NOC from Current Employer",
      "Character Certificate",
      "Medical Fitness Certificate",
      "Police Verification Report",
    ],
  },
];

export function RequiredDocumentsView() {
  const { t } = useLanguage();
  return (
    <div className="civix-fade-up space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-[#0F4C81] tracking-tight">{t("view_title_required_documents")}</h1>
        <p className="text-sm text-[#2C3E50]/70 mt-1">
          {t("Essential documents for civic services — organized by category for easy reference.")}
        </p>
      </div>

      {/* Info banner */}
      <div className="flex items-start gap-2.5 rounded-lg bg-[#4F9DDE]/8 ring-1 ring-[#4F9DDE]/20 p-3.5">
        <Info className="h-4 w-4 text-[#0F4C81] shrink-0 mt-0.5" />
        <p className="text-xs text-[#2C3E50]/75 leading-relaxed">
          {t("These are the documents most commonly required across government schemes and public-sector applications. Keep scanned PDF / JPG copies (under 5 MB each) ready before applying. Requirements may vary by scheme — always verify on the official portal.")}
        </p>
      </div>

      {/* 6-box matrix grid (2 rows × 3 columns on desktop) */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CATEGORIES.map((cat) => (
          <Card
            key={cat.id}
            className="p-5 border-[#E1E7EF] shadow-sm hover:shadow-md hover:border-[#4F9DDE]/30 transition-all"
          >
            {/* Card header — icon + label */}
            <div className="flex items-center gap-3 pb-3 border-b border-[#E1E7EF]">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4F9DDE]/12 text-[#0F4C81]">
                <cat.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0F4C81] leading-tight">{t(cat.title)}</h3>
                <p className="text-[11px] text-[#2C3E50]/55 mt-0.5">{cat.documents.length} {t("documents")}</p>
              </div>
            </div>

            {/* Bulleted checklist with green checkmarks */}
            <ul className="mt-3 space-y-2">
              {cat.documents.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-[#2E8B57] shrink-0 mt-0.5" fill="#2E8B57" fillOpacity={0.15} />
                  <span className="text-[#2C3E50]/85 leading-snug">{t(doc)}</span>
                </li>
              ))}
            </ul>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-[#E1E7EF] flex items-center justify-between">
              <Badge className="bg-[#0F4C81]/8 text-[#0F4C81] border-0 hover:bg-[#0F4C81]/8 text-[10px] font-medium">
                {t("Reference List")}
              </Badge>
              <button className="text-xs font-medium text-[#0F4C81] hover:text-[#0d4273] hover:underline">
                {t("Download PDF")}
              </button>
            </div>
          </Card>
        ))}
      </div>

      {/* Footer disclaimer */}
      <div className="rounded-lg bg-[#F5F7FA] ring-1 ring-[#E1E7EF] p-4 flex items-start gap-2.5">
        <ShieldCheck className="h-4 w-4 text-[#2E8B57] shrink-0 mt-0.5" />
        <p className="text-xs text-[#2C3E50]/65 leading-relaxed">
          {t("Document list verified against the Common Application Portal directory (Q2 2026). For state-specific schemes, additional documents like domicile certificates or local-registry extracts may be required.")}
        </p>
      </div>
    </div>
  );
}
