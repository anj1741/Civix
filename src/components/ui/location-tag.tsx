"use client";

import React, { useState, useEffect } from "react";
import { MapPin, Clock } from "lucide-react";

export function LocationTag() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format current time in Indian Standard Time (IST)
      const istTime = now.toLocaleTimeString("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setTime(istTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#4F9DDE]/30 bg-[#4F9DDE]/8 px-3 py-1 text-xs font-semibold text-[#0F4C81] transition-all duration-300 hover:bg-[#0F4C81] hover:text-white group cursor-default shadow-sm select-none">
      <div className="relative overflow-hidden h-4 w-4 shrink-0">
        <MapPin className="absolute inset-0 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-4 text-[#4F9DDE] group-hover:text-white" />
        <Clock className="absolute inset-0 h-4 w-4 transition-transform duration-300 translate-y-4 group-hover:translate-y-0 text-white" />
      </div>
      <div className="relative overflow-hidden h-4 flex items-center pr-1">
        <span className="transition-transform duration-300 group-hover:-translate-y-4 block whitespace-nowrap">
          Hyderabad, Telangana
        </span>
        <span className="absolute left-0 top-0 transition-transform duration-300 translate-y-4 group-hover:translate-y-0 block whitespace-nowrap font-mono text-[10px]">
          {time} IST
        </span>
      </div>
    </div>
  );
}
