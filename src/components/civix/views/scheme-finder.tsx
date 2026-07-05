"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HighlightButton } from "@/components/ui/highlight-button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SCHEMES_DATA, GovernmentScheme } from "@/data/schemes";
import { useLanguage } from "@/lib/LanguageContext";

const CATEGORIES: Array<GovernmentScheme["category"] | "All"> = ["All", "Welfare", "Health", "Education", "Housing", "Agriculture"];

const CATEGORY_COLORS: Record<GovernmentScheme["category"], string> = {
  Welfare: "bg-[#4F9DDE]/15 text-[#0F4C81] border-[#4F9DDE]/25",
  Health: "bg-[#2E8B57]/15 text-[#2E8B57] border-[#2E8B57]/25",
  Education: "bg-[#F59E0B]/15 text-[#B45309] border-[#F59E0B]/25",
  Housing: "bg-[#8B5CF6]/15 text-[#6D28D9] border-[#8B5CF6]/25",
  Agriculture: "bg-[#10B981]/15 text-[#047857] border-[#10B981]/25",
};

export function SchemeFinderView() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<typeof CATEGORIES[number]>("All");

  const filtered = SCHEMES_DATA.filter((s) => {
    const matchCat = active === "All" || s.category === active;
    const matchQuery =
      query.trim() === "" ||
      s.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="civix-fade-up space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F4C81] tracking-tight font-heading">
          {t("view_title_scheme_finder")}
        </h1>
        <p className="text-sm text-[#2C3E50]/70 mt-1 font-body">
          {t("view_subtitle_scheme_finder")}
        </p>
      </div>

      {/* Match banner */}
      <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#0F4C81] to-[#0d4273] p-4 text-white font-body">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15">
          <Sparkles className="h-5 w-5 text-[#4F9DDE]" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold">{t("AI matched 2 schemes with high eligibility for you")}</div>
          <div className="text-xs text-white/70 mt-0.5">{t("Based on your profile: Sector 14, New Delhi · Age 32 · Income ₹4.8 L")}</div>
        </div>
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4F9DDE]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("Search schemes...")}
            className="pl-9 bg-white border-[#E1E7EF] focus-visible:border-[#4F9DDE] focus-visible:ring-[#4F9DDE]/20 h-11 font-body"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto civix-scroll pb-1">
          <Filter className="h-4 w-4 text-[#2C3E50]/50 shrink-0" />
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors font-body",
                active === c
                  ? "bg-[#0F4C81] text-white"
                  : "bg-white text-[#2C3E50]/70 ring-1 ring-[#E1E7EF] hover:bg-[#F5F7FA]"
              )}
            >
              {t(c)}
            </button>
          ))}
        </div>
      </div>

      {/* Scheme list */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((s) => (
          <Card
            key={s.id}
            className="p-5 border-[#E1E7EF] shadow-sm hover:shadow-md hover:border-[#4F9DDE]/30 transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              {/* Category Badge & Sparkle Match */}
              <div className="flex items-center gap-2 mb-1">
                <Badge className={cn("border font-body", CATEGORY_COLORS[s.category])} variant="outline">
                  {t(s.category)}
                </Badge>
              </div>

              {/* 🏛 Scheme Name */}
              <h3 className="font-semibold text-lg text-[#0F4C81] leading-snug font-heading">
                🏛 {s.name}
              </h3>

              {/* 🎁 Benefits */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2C3E50]/70 mb-1.5 font-heading">
                  🎁 {t("Benefits")}
                </h4>
                <ul className="list-disc pl-5 space-y-0.5 text-xs text-[#2C3E50]/80 font-body">
                  {s.benefits.map((b, idx) => (
                    <li key={idx}>{t(b)}</li>
                  ))}
                </ul>
              </div>

              {/* ✅ Eligibility */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2C3E50]/70 mb-1.5 font-heading">
                  ✅ {t("Eligibility")}
                </h4>
                <ul className="list-disc pl-5 space-y-0.5 text-xs text-[#2C3E50]/80 font-body">
                  {s.eligibility.map((e, idx) => (
                    <li key={idx}>{t(e)}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* [ Apply ] */}
            <div className="mt-5">
              <a
                href={s.applyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block"
              >
                <HighlightButton
                  highlightColor="rgba(46, 139, 87, 0.4)"
                  borderColor="rgba(46, 139, 87, 0.9)"
                  className="w-full bg-[#2E8B57] hover:bg-[#257247] text-white font-medium h-10 font-body"
                >
                  {t("Apply")}
                </HighlightButton>
              </a>
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-[#2C3E50]/60 font-body">
          <Search className="h-8 w-8 mx-auto mb-3 text-[#2C3E50]/30" />
          <p className="text-sm">{t("No schemes match your filters. Try a different category or search term.")}</p>
        </div>
      )}
    </div>
  );
}
