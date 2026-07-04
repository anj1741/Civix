"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import {
  FileText,
  FolderOpen,
  CheckCircle2,
  Info,
  Download,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DocItem {
  id: string;
  name: string;
  required: boolean;
  note?: string;
  checked: boolean;
}

interface DocGroup {
  id: string;
  title: string;
  purpose: string;
  icon: typeof FileText;
  documents: DocItem[];
}

const INITIAL_GROUPS: DocGroup[] = [
  {
    id: "identity",
    title: "Identity & Address Proof",
    purpose: "Required for nearly every scheme & job application",
    icon: ShieldCheck,
    documents: [
      { id: "aadhaar", name: "Aadhaar Card", required: true, note: "Mandatory for all central schemes", checked: true },
      { id: "pan", name: "PAN Card", required: true, note: "For income & tax verification", checked: true },
      { id: "voter", name: "Voter ID (EPIC)", required: false, checked: false },
      { id: "passport", name: "Passport (if applying abroad)", required: false, checked: false },
      { id: "address", name: "Address Proof (Utility Bill / Rent Agreement)", required: true, checked: true },
    ],
  },
  {
    id: "income",
    title: "Income & Caste Certificates",
    purpose: "Needed for means-tested welfare schemes & reservations",
    icon: FileText,
    documents: [
      { id: "income-cert", name: "Income Certificate (≤ 1 year old)", required: true, note: "Issued by Tehsildar / SDM", checked: false },
      { id: "caste-cert", name: "Caste Certificate (if applicable)", required: false, checked: false },
      { id: "itr", name: "Last 2 years ITR / Form 16", required: true, checked: true },
      { id: "salary", name: "Salary Slips (last 3 months)", required: false, note: "For salaried applicants", checked: false },
    ],
  },
  {
    id: "property",
    title: "Property & Land Documents",
    purpose: "Required for PMAY, PM-KISAN, property-related schemes",
    icon: FolderOpen,
    documents: [
      { id: "land-records", name: "Land Records / 7-12 Extract", required: true, note: "For agricultural schemes", checked: false },
      { id: "registry", name: "Property Registry / Sale Deed", required: false, checked: false },
      { id: "no-pucca", name: "Affidavit — No Pucca House in Family", required: true, note: "For PMAY eligibility", checked: false },
    ],
  },
  {
    id: "education",
    title: "Education & Skill Certificates",
    purpose: "For job applications, scholarships & skill schemes",
    icon: FileText,
    documents: [
      { id: "tenth", name: "Class 10 Marksheet & Certificate", required: true, checked: true },
      { id: "twelfth", name: "Class 12 Marksheet & Certificate", required: true, checked: true },
      { id: "degree", name: "Graduation Degree & Marksheets", required: false, checked: false },
      { id: "skill", name: "Skill Certificate (PMKVY / ITI)", required: false, checked: false },
    ],
  },
];

export function RequiredDocumentsView() {
  const [groups, setGroups] = useState(INITIAL_GROUPS);

  const toggle = (groupId: string, docId: string) => {
    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? {
              ...g,
              documents: g.documents.map((d) => (d.id === docId ? { ...d, checked: !d.checked } : d)),
            }
          : g
      )
    );
  };

  // Overall completion
  const allDocs = groups.flatMap((g) => g.documents);
  const completed = allDocs.filter((d) => d.checked).length;
  const total = allDocs.length;
  const percent = Math.round((completed / total) * 100);

  return (
    <div className="civix-fade-up space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F4C81] tracking-tight">Required Documents Vault</h1>
        <p className="text-sm text-[#2C3E50]/70 mt-1">
          A helpful checklist of documents you&apos;ll need for each scheme or job sector.
          Check them off as you collect them — your progress is saved on this device.
        </p>
      </div>

      {/* Overall progress bar */}
      <Card className="p-5 border-[#E1E7EF] shadow-sm bg-gradient-to-br from-[#0F4C81] to-[#0d4273] text-white">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold">Your Document Readiness</div>
            <div className="text-xs text-white/70 mt-0.5">
              {completed} of {total} documents collected across {groups.length} categories
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{percent}%</div>
            <div className="text-[10px] uppercase tracking-wider text-white/60">complete</div>
          </div>
        </div>
        <Progress
          value={percent}
          className="mt-3 h-2 bg-white/15 [&>div]:bg-[#4F9DDE]"
        />
      </Card>

      {/* Info banner */}
      <div className="flex items-start gap-2.5 rounded-lg bg-[#4F9DDE]/8 ring-1 ring-[#4F9DDE]/20 p-3.5">
        <Info className="h-4 w-4 text-[#0F4C81] shrink-0 mt-0.5" />
        <p className="text-xs text-[#2C3E50]/75">
          Documents marked <span className="font-semibold text-[#0F4C81]">Required</span> are mandatory
          for at least one scheme or job you&apos;re eligible for. Optional ones may speed up verification
          but aren&apos;t blockers. Keep originals scanned as PDF/JPG under 5 MB each.
        </p>
      </div>

      {/* Document groups */}
      <div className="grid lg:grid-cols-2 gap-4">
        {groups.map((group) => {
          const groupTotal = group.documents.length;
          const groupDone = group.documents.filter((d) => d.checked).length;
          const groupPercent = Math.round((groupDone / groupTotal) * 100);
          return (
            <Card key={group.id} className="p-5 border-[#E1E7EF] shadow-sm">
              {/* Header */}
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F4C81]/8 text-[#0F4C81] shrink-0">
                  <group.icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-[#2C3E50]">{group.title}</h3>
                    <span className="text-xs font-semibold text-[#0F4C81] shrink-0">
                      {groupDone}/{groupTotal}
                    </span>
                  </div>
                  <p className="text-xs text-[#2C3E50]/60 mt-0.5">{group.purpose}</p>
                  <Progress
                    value={groupPercent}
                    className="mt-2 h-1 bg-[#E1E7EF] [&>div]:bg-[#2E8B57]"
                  />
                </div>
              </div>

              {/* Document list */}
              <ul className="mt-4 space-y-2">
                {group.documents.map((doc) => (
                  <li
                    key={doc.id}
                    className={cn(
                      "flex items-start gap-3 rounded-md p-2.5 transition-colors",
                      doc.checked
                        ? "bg-[#2E8B57]/8"
                        : "bg-[#F5F7FA] hover:bg-[#F0F4F8]"
                    )}
                  >
                    <Checkbox
                      id={`${group.id}-${doc.id}`}
                      checked={doc.checked}
                      onCheckedChange={() => toggle(group.id, doc.id)}
                      className="mt-0.5 data-[state=checked]:bg-[#2E8B57] data-[state=checked]:border-[#2E8B57]"
                    />
                    <div className="flex-1 min-w-0">
                      <label
                        htmlFor={`${group.id}-${doc.id}`}
                        className={cn(
                          "text-sm font-medium cursor-pointer leading-tight",
                          doc.checked ? "text-[#2C3E50]/60 line-through" : "text-[#2C3E50]"
                        )}
                      >
                        {doc.name}
                      </label>
                      {doc.note && (
                        <div className="text-[11px] text-[#2C3E50]/55 mt-0.5">{doc.note}</div>
                      )}
                    </div>
                    {doc.required ? (
                      <Badge className="bg-[#0F4C81]/10 text-[#0F4C81] border-[#0F4C81]/20 hover:bg-[#0F4C81]/10 text-[10px] shrink-0">
                        Required
                      </Badge>
                    ) : (
                      <Badge className="bg-[#F5F7FA] text-[#2C3E50]/55 border-[#E1E7EF] hover:bg-[#F5F7FA] text-[10px] shrink-0">
                        Optional
                      </Badge>
                    )}
                  </li>
                ))}
              </ul>

              {groupPercent === 100 && (
                <div className="mt-3 flex items-center gap-2 text-xs font-medium text-[#2E8B57]">
                  <CheckCircle2 className="h-3.5 w-3.5" /> All documents collected in this category!
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Footer action */}
      <Card className="p-5 border-[#E1E7EF] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4F9DDE]/15">
            <Download className="h-4.5 w-4.5 text-[#0F4C81]" />
          </div>
          <div>
            <div className="text-sm font-semibold text-[#2C3E50]">Download Checklist as PDF</div>
            <div className="text-xs text-[#2C3E50]/60 mt-0.5">
              Get a printable PDF of all required documents, marked with what you have and what&apos;s pending.
            </div>
          </div>
        </div>
        <button className="rounded-md bg-[#0F4C81] hover:bg-[#0d4273] text-white text-sm font-medium px-4 py-2 shrink-0">
          Download PDF
        </button>
      </Card>
    </div>
  );
}
