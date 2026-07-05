"use client";

import { Card } from "@/components/ui/card";
import { HighlightButton } from "@/components/ui/highlight-button";
import {
  Bell,
} from "lucide-react";
import { JOBS_DATA } from "@/data/jobs";
import { useLanguage } from "@/lib/LanguageContext";

export function JobNotificationsView() {
  const { t } = useLanguage();
  return (
    <div className="civix-fade-up space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F4C81] tracking-tight font-heading">
            {t("view_title_job_notifications")}
          </h1>
          <p className="text-sm text-[#2C3E50]/70 mt-1 font-body">
            {t("Real-time public-sector openings and vacancy details. Click on any job post to apply on the official portal.")}
          </p>
        </div>
        <HighlightButton
          variant="outline"
          highlightColor="rgba(79, 157, 222, 0.22)"
          borderColor="rgba(15, 76, 129, 0.55)"
          className="border-[#0F4C81] text-[#0F4C81] hover:bg-[#0F4C81]/5 self-start h-9 font-body"
        >
          <Bell className="h-4 w-4 mr-1.5" /> {t("Notification Preferences")}
        </HighlightButton>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {JOBS_DATA.map((job, idx) => {
          return (
            <Card
              key={`${job.title}-${idx}`}
              className="p-4 border-[#E1E7EF] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Header: Title and Organization */}
                <div>
                  <h3 className="font-semibold text-base text-[#0F4C81] leading-snug font-heading">
                    💼 {job.title}
                  </h3>
                  <div className="text-xs text-[#2C3E50]/70 font-medium font-body mt-0.5">
                    🏢 {job.organization}
                  </div>
                </div>

                {/* Sub-grid: Eligibility & Documents */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#2C3E50]/70 mb-1 font-heading">
                      🎓 {t("Eligibility Criteria")}
                    </h4>
                    <ul className="list-disc pl-4 space-y-0.5 text-xs text-[#2C3E50]/80 font-body">
                      {job.eligibility.map((item, idx) => (
                        <li key={idx}>{t(item)}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#2C3E50]/70 mb-1 font-heading">
                      📄 {t("Required Documents")}
                    </h4>
                    <ul className="list-disc pl-4 space-y-0.5 text-xs text-[#2C3E50]/80 font-body">
                      {job.requiredDocuments.map((item, idx) => (
                        <li key={idx}>{t(item)}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Metadata Row: Vacancies & Last Date */}
                <div className="flex flex-wrap justify-between items-center text-xs text-[#2C3E50]/80 font-body pt-1.5 gap-2 border-t border-[#E1E7EF]/50">
                  <div>
                    👥 <strong>{t("Vacancies")}:</strong> {t(job.vacancies)}
                  </div>
                  <div>
                    📅 <strong>{t("Last Date")}:</strong> {t(job.lastDate)}
                  </div>
                </div>
              </div>

              {/* [ Apply Now ] */}
              <div className="mt-3 flex justify-start">
                <a
                  href={job.applyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <HighlightButton
                    size="sm"
                    highlightColor="rgba(79, 157, 222, 0.45)"
                    borderColor="rgba(79, 157, 222, 0.85)"
                    className="bg-[#0F4C81] hover:bg-[#0d4273] text-white font-medium h-8 px-4 font-body w-full sm:w-auto text-xs"
                  >
                    {t("Apply Now")}
                  </HighlightButton>
                </a>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
