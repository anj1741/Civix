"use client";

import { Card } from "@/components/ui/card";
import {
  Shield,
  Flame,
  Stethoscope,
  Building2,
  HeartHandshake,
  Car,
  Phone,
  ShieldAlert,
  Monitor,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

interface Contact {
  agency: string;
  number?: string;
  website?: string;
}

interface PhoneCategory {
  id: string;
  title: string;
  icon: typeof Shield;
  /** Tailwind classes for the colored header band */
  headerBg: string;
  headerText: string;
  dotColor: string;
  /** Tailwind classes for the soft-tinted quick-dial button */
  dialBg: string;
  dialText: string;
  dialRing: string;
  /** Light tint for icon container in header */
  iconBg: string;
  contacts: Contact[];
}

const CATEGORIES: PhoneCategory[] = [
  {
    id: "police",
    title: "Police / Law Enforcement",
    icon: Shield,
    headerBg: "bg-[#0F4C81]",
    headerText: "text-white",
    dotColor: "bg-white",
    dialBg: "bg-[#0F4C81]/12",
    dialText: "text-[#0F4C81]",
    dialRing: "ring-[#0F4C81]/25",
    iconBg: "bg-white/15",
    contacts: [
      { agency: "Emergency Response (ERSS)", number: "112" },
      { agency: "Police Control Room", number: "100" },
      { agency: "Traffic Police Helpline", number: "1073" },
      { agency: "Women & Child Helpline", number: "1091" },
      { agency: "Anti-Terror Squad Tip-line", number: "1090" },
    ],
  },
  {
    id: "fire",
    title: "Fire & Disaster",
    icon: Flame,
    headerBg: "bg-[#EF4444]",
    headerText: "text-white",
    dotColor: "bg-white",
    dialBg: "bg-[#EF4444]/12",
    dialText: "text-[#EF4444]",
    dialRing: "ring-[#EF4444]/25",
    iconBg: "bg-white/15",
    contacts: [
      { agency: "Fire Brigade", number: "101" },
      { agency: "NDRF Rescue Helpline", number: "1075" },
      { agency: "Disaster Management", number: "1077" },
      { agency: "Civil Defence Control", number: "1078" },
    ],
  },
  {
    id: "medical",
    title: "Medical & Health",
    icon: Stethoscope,
    headerBg: "bg-[#2E8B57]",
    headerText: "text-white",
    dotColor: "bg-white",
    dialBg: "bg-[#2E8B57]/12",
    dialText: "text-[#2E8B57]",
    dialRing: "ring-[#2E8B57]/25",
    iconBg: "bg-white/15",
    contacts: [
      { agency: "Ambulance (Free, EMRI)", number: "108" },
      { agency: "Maternal & Child Ambulance", number: "102" },
      { agency: "Health Helpline", number: "104" },
      { agency: "Kiran Mental Health Helpline", number: "1800-120-820030" },
      { agency: "Blood Bank Helpline", number: "1910" },
    ],
  },
  {
    id: "municipal",
    title: "Municipal Services",
    icon: Building2,
    headerBg: "bg-[#F59E0B]",
    headerText: "text-white",
    dotColor: "bg-white",
    dialBg: "bg-[#F59E0B]/12",
    dialText: "text-[#B45309]",
    dialRing: "ring-[#F59E0B]/25",
    iconBg: "bg-white/15",
    contacts: [
      { agency: "Municipal Corporation Helpline", number: "14420" },
      { agency: "Water Supply / Sewer Complaints", number: "1533" },
      { agency: "Streetlight Fault Reporting", number: "1913" },
      { agency: "Garbage & Sanitation", number: "311" },
    ],
  },
  {
    id: "child-senior",
    title: "Child & Senior Welfare",
    icon: HeartHandshake,
    headerBg: "bg-[#8B5CF6]",
    headerText: "text-white",
    dotColor: "bg-white",
    dialBg: "bg-[#8B5CF6]/12",
    dialText: "text-[#6D28D9]",
    dialRing: "ring-[#8B5CF6]/25",
    iconBg: "bg-white/15",
    contacts: [
      { agency: "Childline (Children in need)", number: "1098" },
      { agency: "Senior Citizens Helpline", number: "14567" },
      { agency: "Women Helpline (Domestic Violence)", number: "181" },
      { agency: "Missing Children Bureau", number: "1094" },
    ],
  },
  {
    id: "transport",
    title: "Transport & Road",
    icon: Car,
    headerBg: "bg-[#4F9DDE]",
    headerText: "text-white",
    dotColor: "bg-white",
    dialBg: "bg-[#4F9DDE]/12",
    dialText: "text-[#0F4C81]",
    dialRing: "ring-[#4F9DDE]/25",
    iconBg: "bg-white/15",
    contacts: [
      { agency: "Highway Patrol", number: "103" },
      { agency: "Road Accident Emergency", number: "112" },
      { agency: "Towing & Vehicle Recovery", number: "1073" },
      { agency: "Railway Enquiry", number: "139" },
    ],
  },
  {
    id: "cyber-crime",
    title: "Cyber Crime & Online Safety",
    icon: Monitor,
    headerBg: "bg-[#6366F1]",
    headerText: "text-white",
    dotColor: "bg-white",
    dialBg: "bg-[#6366F1]/12",
    dialText: "text-[#4338CA]",
    dialRing: "ring-[#6366F1]/25",
    iconBg: "bg-white/15",
    contacts: [
      { agency: "National Cyber Crime Helpline", number: "1930", website: "https://cybercrime.gov.in" },
      { agency: "National Cyber Crime Reporting Portal", website: "https://cybercrime.gov.in" },
    ],
  },
];

export function EmergencyPhonesView() {
  const { t } = useLanguage();
  return (
    <div className="civix-fade-up space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F4C81] tracking-tight">{t("view_title_emergency_phones")}</h1>
          <p className="text-sm text-[#2C3E50]/70 mt-1">
            {t("Quick-dial emergency contacts by department. Tap any number to call directly.")}
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-lg bg-[#EF4444]/10 ring-1 ring-[#EF4444]/25 px-3 py-2 self-start">
          <ShieldAlert className="h-4 w-4 text-[#EF4444]" />
          <span className="text-xs font-semibold text-[#EF4444]">
            {t("Life-threatening emergency? Dial 112 first")}
          </span>
        </div>
      </div>

      {/* 6-card grid (2 rows × 3 columns on desktop) */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CATEGORIES.map((cat) => (
          <Card
            key={cat.id}
            className="p-0 border-[#E1E7EF] shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col"
          >
            {/* Color-coded header band */}
            <div className={`${cat.headerBg} ${cat.headerText} px-4 py-3 flex items-center gap-2.5`}>
              <div className={`flex h-8 w-8 items-center justify-center rounded-md ${cat.iconBg}`}>
                <cat.icon className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-semibold leading-tight flex-1">{t(cat.title)}</h3>
              <span className={`h-2 w-2 rounded-full ${cat.dotColor} opacity-80`} />
            </div>

            {/* Contact rows */}
            <ul className="px-4 py-3 divide-y divide-[#E1E7EF] flex-1">
              {cat.contacts.map((c) => (
                <li
                  key={c.agency}
                  className="py-2.5 flex items-center gap-3 first:pt-0 last:pb-0"
                >
                  {/* Sub-agency name — left-aligned */}
                  <span className="flex-1 text-xs text-[#2C3E50]/75 leading-snug">
                    {t(c.agency)}
                  </span>
                  {/* Action buttons — right-aligned */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {c.number && (
                      <a
                        href={`tel:${c.number.replace(/\D/g, "")}`}
                        className={`inline-flex items-center gap-1.5 rounded-md ${cat.dialBg} ${cat.dialText} ring-1 ${cat.dialRing} px-2.5 py-1.5 text-xs font-bold font-mono hover:scale-105 transition-transform`}
                      >
                        <Phone className="h-3 w-3" />
                        {c.number}
                      </a>
                    )}
                    {c.website && (
                      <a
                        href={c.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 rounded-md ${cat.dialBg} ${cat.dialText} ring-1 ${cat.dialRing} px-2.5 py-1.5 text-xs font-bold hover:scale-105 transition-transform`}
                      >
                        <ExternalLink className="h-3 w-3" />
                        {t("Visit Website")}
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      {/* Footer disclaimer */}
      <div className="rounded-lg bg-[#0F4C81]/5 ring-1 ring-[#0F4C81]/15 p-3.5 flex items-start gap-2.5">
        <Shield className="h-4 w-4 text-[#0F4C81] shrink-0 mt-0.5" />
        <p className="text-xs text-[#2C3E50]/70 leading-relaxed">
          {t("Numbers verified against india.gov.in directory as of Q2 2026. For state-specific helplines, switch the location selector at the top right of the dashboard.")}
        </p>
      </div>
    </div>
  );
}
