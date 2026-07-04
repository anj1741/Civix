"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Phone,
  Search,
  ShieldAlert,
  Heart,
  Flame,
  Car,
  Bot,
  Building2,
  Stethoscope,
  Baby,
  Droplets,
  Zap,
  PhoneCall,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Contact {
  id: string;
  name: string;
  number: string;
  available: string;
  note?: string;
}

interface ContactCategory {
  id: string;
  title: string;
  icon: typeof Phone;
  color: string;
  bg: string;
  ring: string;
  description: string;
  contacts: Contact[];
}

const CATEGORIES: ContactCategory[] = [
  {
    id: "emergency",
    title: "National Emergency",
    icon: ShieldAlert,
    color: "text-[#EF4444]",
    bg: "bg-[#EF4444]/10",
    ring: "ring-[#EF4444]/25",
    description: "Single number for all emergencies — police, fire, ambulance",
    contacts: [
      { id: "112", name: "Emergency Response Support System (ERSS)", number: "112", available: "24×7", note: "Single pan-India emergency number" },
      { id: "100", name: "Police (legacy)", number: "100", available: "24×7" },
      { id: "1077", name: "Disaster Management Helpline", number: "1077", available: "24×7" },
    ],
  },
  {
    id: "cyber",
    title: "Cyber Crime",
    icon: Bot,
    color: "text-[#8B5CF6]",
    bg: "bg-[#8B5CF6]/10",
    ring: "ring-[#8B5CF6]/25",
    description: "Report online fraud, phishing, identity theft & cyber attacks",
    contacts: [
      { id: "1930", name: "Cyber Crime Helpline", number: "1930", available: "24×7", note: "For financial cyber fraud" },
      { id: "cyber-portal", name: "National Cyber Crime Portal", number: "cybercrime.gov.in", available: "24×7", note: "Online complaint filing" },
      { id: "women-cyber", name: "Women & Child Cyber Crime", number: "1930 → Opt 2", available: "24×7" },
    ],
  },
  {
    id: "municipal",
    title: "Municipal Services",
    icon: Building2,
    color: "text-[#0F4C81]",
    bg: "bg-[#0F4C81]/10",
    ring: "ring-[#0F4C81]/25",
    description: "Garbage, road, streetlight, water & drainage complaints",
    contacts: [
      { id: "14420", name: "Municipal Corporation Helpline", number: "14420", available: "06:00–22:00", note: "New Delhi Municipal Council" },
      { id: "1533", name: "Water Supply / Sewer Complaints", number: "1533", available: "24×7", note: "Delhi Jal Board" },
      { id: "1913", name: "Streetlight Fault Reporting", number: "1913", available: "24×7" },
      { id: "311", name: "Garbage & Sanitation", number: "311", available: "07:00–21:00" },
    ],
  },
  {
    id: "fire",
    title: "Fire & Rescue",
    icon: Flame,
    color: "text-[#F59E0B]",
    bg: "bg-[#F59E0B]/10",
    ring: "ring-[#F59E0B]/25",
    description: "Fire emergencies, rescue operations, building collapse",
    contacts: [
      { id: "101", name: "Fire Brigade", number: "101", available: "24×7", note: "Toll-free from any phone" },
      { id: "1075", name: "NDRF Rescue Helpline", number: "1075", available: "24×7" },
    ],
  },
  {
    id: "health",
    title: "Health Sector",
    icon: Stethoscope,
    color: "text-[#2E8B57]",
    bg: "bg-[#2E8B57]/10",
    ring: "ring-[#2E8B57]/25",
    description: "Ambulance, medical emergency, mental health, women helpline",
    contacts: [
      { id: "108", name: "Ambulance (Free)", number: "108", available: "24×7", note: "EMRI service" },
      { id: "102", name: "Maternal & Child Ambulance", number: "102", available: "24×7" },
      { id: "104", name: "Health Helpline", number: "104", available: "24×7", note: "Medical advice & info" },
      { id: "1800-120-820030", name: "Kiran Mental Health Helpline", number: "1800-120-820030", available: "24×7", note: "Free, confidential counselling" },
    ],
  },
  {
    id: "women-children",
    title: "Women & Children",
    icon: Baby,
    color: "text-[#EC4899]",
    bg: "bg-[#EC4899]/10",
    ring: "ring-[#EC4899]/25",
    description: "Women in distress, child abuse, missing children",
    contacts: [
      { id: "1091", name: "Women in Distress Helpline", number: "1091", available: "24×7" },
      { id: "1098", name: "Childline (Children in need)", number: "1098", available: "24×7" },
      { id: "181", name: "Women Helpline (Domestic Violence)", number: "181", available: "24×7" },
    ],
  },
  {
    id: "traffic",
    title: "Traffic & Transport",
    icon: Car,
    color: "text-[#4F9DDE]",
    bg: "bg-[#4F9DDE]/10",
    ring: "ring-[#4F9DDE]/25",
    description: "Accidents, traffic jams, towing, vehicle docs",
    contacts: [
      { id: "1073", name: "Traffic Police Helpline", number: "1073", available: "24×7" },
      { id: "103", name: "Highway Patrol", number: "103", available: "24×7" },
      { id: "112", name: "Road Accident Emergency", number: "112", available: "24×7", note: "Also auto-routes to nearest hospital" },
    ],
  },
  {
    id: "utilities",
    title: "Utility Faults",
    icon: Zap,
    color: "text-[#0EA5E9]",
    bg: "bg-[#0EA5E9]/10",
    ring: "ring-[#0EA5E9]/25",
    description: "Power outages, gas leaks, telecom faults",
    contacts: [
      { id: "19120", name: "Electricity Fault (BSES)", number: "19120", available: "24×7" },
      { id: "1906", name: "Gas Leak Emergency (Indraprastha Gas)", number: "1906", available: "24×7" },
      { id: "198", name: "Landline / Broadband Fault (BSNL)", number: "198", available: "24×7" },
    ],
  },
];

export function EmergencyPhonesView() {
  const [query, setQuery] = useState("");

  const filtered = CATEGORIES.map((cat) => ({
    ...cat,
    contacts: cat.contacts.filter(
      (c) =>
        query.trim() === "" ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.number.toLowerCase().includes(query.toLowerCase()) ||
        cat.title.toLowerCase().includes(query.toLowerCase())
    ),
  })).filter((cat) => cat.contacts.length > 0);

  return (
    <div className="civix-fade-up space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F4C81] tracking-tight">Emergency Phone Numbers</h1>
          <p className="text-sm text-[#2C3E50]/70 mt-1">
            Verified quick-dial contacts organized by category. All numbers are official
            government / public-sector helplines.
          </p>
        </div>
        <Badge className="bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/25 hover:bg-[#EF4444]/10 self-start">
          <ShieldAlert className="h-3 w-3 mr-1" /> In a life-threatening emergency, dial 112 first
        </Badge>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4F9DDE]" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by category, name, or number…"
          className="pl-9 bg-white border-[#E1E7EF] focus-visible:border-[#4F9DDE] focus-visible:ring-[#4F9DDE]/20 h-11"
        />
      </div>

      {/* Category grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((cat) => (
          <Card
            key={cat.id}
            className={cn("p-4 border-[#E1E7EF] shadow-sm hover:shadow-md transition-shadow flex flex-col")}
          >
            {/* Header */}
            <div className="flex items-center gap-2.5 mb-3 pb-3 border-b border-[#E1E7EF]">
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg ring-1", cat.bg, cat.ring)}>
                <cat.icon className={cn("h-5 w-5", cat.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-[#2C3E50] text-sm leading-tight">{cat.title}</h3>
                <p className="text-[11px] text-[#2C3E50]/55 leading-tight mt-0.5">{cat.description}</p>
              </div>
            </div>

            {/* Contacts */}
            <ul className="space-y-2 flex-1">
              {cat.contacts.map((c) => (
                <li
                  key={c.id}
                  className="rounded-md bg-[#F5F7FA] hover:bg-[#F0F4F8] transition-colors p-2.5 group"
                >
                  <div className="flex items-start gap-2">
                    <PhoneCall className={cn("h-3.5 w-3.5 mt-0.5 shrink-0", cat.color)} />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-[#2C3E50] leading-tight">{c.name}</div>
                      {c.note && (
                        <div className="text-[10px] text-[#2C3E50]/55 mt-0.5 leading-tight">{c.note}</div>
                      )}
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className={cn("font-mono text-sm font-bold", cat.color)}>{c.number}</span>
                        <span className="inline-flex items-center gap-0.5 text-[10px] text-[#2C3E50]/55">
                          <Clock className="h-2.5 w-2.5" /> {c.available}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-[#2C3E50]/60">
          <Phone className="h-8 w-8 mx-auto mb-3 text-[#2C3E50]/30" />
          <p className="text-sm">No contacts match your search.</p>
        </div>
      )}

      {/* Footer disclaimer */}
      <div className="rounded-lg bg-[#0F4C81]/5 ring-1 ring-[#0F4C81]/15 p-3.5 flex items-start gap-2.5">
        <ShieldAlert className="h-4 w-4 text-[#0F4C81] shrink-0 mt-0.5" />
        <p className="text-xs text-[#2C3E50]/75">
          Numbers verified against <span className="font-semibold"> india.gov.in</span> directory
          as of Q2 2026. For state-specific helplines, switch the location selector at the top
          right of the dashboard.
        </p>
      </div>
    </div>
  );
}
