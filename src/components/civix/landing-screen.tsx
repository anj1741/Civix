"use client";

import { useState } from "react";
import { CivixLogo } from "./logo";
import { AuthModal } from "./auth-modal";
import { Button } from "@/components/ui/button";
import {
  Camera,
  Route,
  Activity,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Users,
  Building2,
  Phone,
} from "lucide-react";

interface LandingScreenProps {
  onAuthenticated: (user: { firstName: string; lastName: string; email: string }) => void;
}

export function LandingScreen({ onAuthenticated }: LandingScreenProps) {
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");

  function openLogin() {
    setAuthTab("login");
    setAuthOpen(true);
  }
  function openRegister() {
    setAuthTab("register");
    setAuthOpen(true);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA]">
      {/* ===== Header ===== */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E1E7EF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <CivixLogo variant="dark" />
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2C3E50]">
            <a href="#what" className="hover:text-[#0F4C81] transition-colors">What is CIVIX</a>
            <a href="#how" className="hover:text-[#0F4C81] transition-colors">How it helps</a>
            <a href="#impact" className="hover:text-[#0F4C81] transition-colors">Impact</a>
            <a href="#contact" className="hover:text-[#0F4C81] transition-colors">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button
              onClick={openLogin}
              variant="outline"
              className="border-[#0F4C81] text-[#0F4C81] hover:bg-[#0F4C81]/5 hover:text-[#0F4C81] font-medium"
            >
              Login
            </Button>
            <Button
              onClick={openRegister}
              className="bg-[#0F4C81] hover:bg-[#0d4273] text-white font-medium shadow-sm"
            >
              Register
            </Button>
          </div>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden">
        {/* Decorative navy band */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C81] via-[#0F4C81] to-[#0a3a64]" />
        {/* Soft sky-blue glow */}
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#4F9DDE]/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#4F9DDE]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <div className="text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/20 backdrop-blur">
              <ShieldCheck className="h-3.5 w-3.5 text-[#4F9DDE]" />
              An Official Citizen Engagement Initiative
            </span>
            <h1 className="mt-5 text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
              Your city, <span className="text-[#4F9DDE]">your voice</span>.<br />
              Report. Resolve. Rebuild.
            </h1>
            <p className="mt-5 text-lg text-white/80 max-w-xl leading-relaxed">
              CIVIX is an AI-powered civic platform that turns everyday citizen reports into
              routed, tracked, and resolved cases — while also surfacing welfare schemes,
              public jobs, and emergency contacts in one trusted portal.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                onClick={openRegister}
                size="lg"
                className="bg-[#4F9DDE] hover:bg-[#3a8bcc] text-white font-semibold h-12 px-6 shadow-lg shadow-[#0a3a64]/30"
              >
                Get started — it&apos;s free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                onClick={openLogin}
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/5 text-white hover:bg-white/10 hover:text-white font-medium h-12 px-6"
              >
                I already have an account
              </Button>
            </div>

            {/* Trust strip */}
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              {[
                { label: "Citizens served", value: "2.4M+" },
                { label: "Issues resolved", value: "318K" },
                { label: "Avg. resolution", value: "4.2 days" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-bold text-white">{s.value}</div>
                  <div className="text-xs text-white/60 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: visual mock card */}
          <div className="relative">
            <div className="rounded-2xl bg-white shadow-2xl shadow-black/20 ring-1 ring-black/5 overflow-hidden">
              {/* Mock app top bar */}
              <div className="bg-[#0F4C81] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-white">
                  <div className="h-2 w-2 rounded-full bg-[#4F9DDE]" />
                  <span className="text-xs font-semibold tracking-wide">CIVIX · Live Demo</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-white/30" />
                  <div className="h-2 w-2 rounded-full bg-white/30" />
                  <div className="h-2 w-2 rounded-full bg-white/30" />
                </div>
              </div>
              <div className="p-5 space-y-4">
                {/* Mock upload tile */}
                <div className="rounded-xl border-2 border-dashed border-[#4F9DDE]/40 bg-[#4F9DDE]/5 p-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-[#0F4C81] flex items-center justify-center">
                    <Camera className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[#2C3E50]">pothole_main_st.jpg</div>
                    <div className="text-xs text-[#2C3E50]/60">Uploaded · 2.4 MB</div>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-[#2E8B57]" />
                </div>

                {/* Mock AI autofill */}
                <div className="rounded-xl border border-[#E1E7EF] bg-[#F5F7FA] p-4 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-[#2E8B57] animate-pulse" />
                    <span className="text-xs font-semibold text-[#0F4C81] uppercase tracking-wider">AI Analysis</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#2C3E50]/70">Detected category</span>
                    <span className="font-semibold text-[#0F4C81] bg-[#4F9DDE]/10 px-2 py-0.5 rounded">Pothole</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#2C3E50]/70">Routed to</span>
                    <span className="font-semibold text-[#2C3E50]">Municipal Dept.</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#2C3E50]/70">Location</span>
                    <span className="font-mono text-xs text-[#2C3E50]">28.6139°N, 77.2090°E</span>
                  </div>
                </div>

                {/* Mock progress */}
                <div className="flex items-center gap-2 text-xs text-[#2C3E50]/70">
                  <Activity className="h-3.5 w-3.5 text-[#2E8B57]" />
                  Tracking ID <span className="font-mono font-semibold text-[#2C3E50]">CVX-2026-04891</span>
                </div>
              </div>
            </div>

            {/* Floating mini-card */}
            <div className="absolute -bottom-5 -left-5 hidden sm:flex items-center gap-3 rounded-xl bg-white p-3 pr-4 shadow-xl ring-1 ring-black/5">
              <div className="h-9 w-9 rounded-full bg-[#2E8B57]/15 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-[#2E8B57]" />
              </div>
              <div>
                <div className="text-xs text-[#2C3E50]/60">Issue resolved</div>
                <div className="text-sm font-semibold text-[#2C3E50]">in 3 days, 6 hours</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== What is CIVIX ===== */}
      <section id="what" className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4F9DDE]">
                <span className="h-px w-6 bg-[#4F9DDE]" /> What is CIVIX?
              </span>
              <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[#0F4C81] tracking-tight">
                A single, AI-powered bridge between citizens and government.
              </h2>
              <p className="mt-4 text-[#2C3E50]/80 leading-relaxed">
                CIVIX replaces fragmented helplines, paper forms, and unresponsive inboxes with
                one intelligent portal. Citizens snap a photo of any civic issue — a pothole,
                a broken streetlight, garbage pile-up — and CIVIX automatically categorizes it,
                routes it to the right department, and gives the citizen a tracking ID within
                seconds. Beyond complaints, CIVIX also surfaces welfare schemes, public-sector
                job openings, document checklists, and verified emergency phone numbers, so
                citizens don&apos;t have to navigate a maze of departmental websites.
              </p>
              <p className="mt-4 text-[#2C3E50]/80 leading-relaxed">
                Every report is end-to-end encrypted and tied to a verifiable tracking ID.
                Departments receive a structured ticket with photo evidence, location
                coordinates, and suggested priority. Citizens receive real-time status updates
                and resolution confirmations — turning civic engagement from a black box into a
                transparent, accountable loop.
              </p>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Camera,
                  title: "Snap & Upload",
                  body: "Citizens capture a photo of the civic issue from their phone. CIVIX accepts images up to 10MB and auto-compresses for faster routing.",
                },
                {
                  icon: Route,
                  title: "AI Auto-routing",
                  body: "Computer vision detects the issue category (pothole, streetlight, garbage, water leak). The ticket is routed to the right department instantly.",
                },
                {
                  icon: Activity,
                  title: "Real-Time Tracking",
                  body: "Each ticket gets a unique ID. Citizens receive status changes — Acknowledged → In Progress → Resolved — by SMS and email.",
                },
                {
                  icon: ShieldCheck,
                  title: "Verified & Encrypted",
                  body: "Every report is tied to a verified phone number and end-to-end encrypted. Misuse is detected and filtered before reaching departments.",
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className="rounded-xl bg-white p-5 ring-1 ring-[#E1E7EF] hover:ring-[#4F9DDE]/40 hover:shadow-md transition-all"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F4C81]/8 text-[#0F4C81]">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-semibold text-[#2C3E50]">{c.title}</h3>
                  <p className="mt-1.5 text-sm text-[#2C3E50]/70 leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== How it helps the public — 3-step grid ===== */}
      <section id="how" className="py-16 lg:py-20 bg-white border-y border-[#E1E7EF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4F9DDE]">
              <span className="h-px w-6 bg-[#4F9DDE]" /> How it helps the public
            </span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[#0F4C81] tracking-tight">
              From civic frustration to civic resolution — in three steps.
            </h2>
            <p className="mt-3 text-[#2C3E50]/70">
              No paperwork. No phone tag. No lost emails. Just snap, submit, and track.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-[#4F9DDE]/0 via-[#4F9DDE]/40 to-[#4F9DDE]/0" />

            {[
              {
                step: "01",
                icon: Camera,
                title: "Snap & Upload",
                body: "Open CIVIX, tap ‘Report an Issue’, and upload a photo of the problem. The app captures your GPS coordinates automatically so you don’t have to type an address.",
                accent: "Snap",
              },
              {
                step: "02",
                icon: Route,
                title: "AI Auto-routing",
                body: "Our vision model classifies the issue and identifies the responsible department — Municipal Corporation, Public Works, Electricity Board, or Water Authority — in under 5 seconds.",
                accent: "Route",
              },
              {
                step: "03",
                icon: Activity,
                title: "Real-Time Tracking",
                body: "Receive a tracking ID instantly. Watch status updates as the department acknowledges, picks up, and resolves your ticket. Rate the resolution when it’s done.",
                accent: "Track",
              },
            ].map((s) => (
              <div key={s.step} className="relative rounded-2xl bg-[#F5F7FA] p-6 ring-1 ring-[#E1E7EF]">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F4C81] text-white shadow-md shadow-[#0F4C81]/20">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <span className="text-3xl font-bold text-[#4F9DDE]/30">{s.step}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#2C3E50]">{s.title}</h3>
                <p className="mt-2 text-sm text-[#2C3E50]/70 leading-relaxed">{s.body}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C81]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#2E8B57]" /> {s.accent} verified
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Impact / Module preview ===== */}
      <section id="impact" className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4F9DDE]">
              <span className="h-px w-6 bg-[#4F9DDE]" /> Beyond complaints
            </span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[#0F4C81] tracking-tight">
              One portal. Five citizen services.
            </h2>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { icon: Camera, title: "Issue Clicker", body: "Report civic issues with AI auto-routing." },
              { icon: Users, title: "Scheme Finder", body: "Discover welfare schemes you qualify for." },
              { icon: Building2, title: "Job Notifications", body: "Public-sector jobs with deadline alerts." },
              { icon: ShieldCheck, title: "Required Documents", body: "Checklists for every scheme and job." },
              { icon: Phone, title: "Emergency Phones", body: "Verified quick-dial contacts by category." },
            ].map((m) => (
              <div
                key={m.title}
                className="rounded-xl bg-white p-5 ring-1 ring-[#E1E7EF] hover:ring-[#4F9DDE]/40 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4F9DDE]/10 text-[#0F4C81]">
                  <m.icon className="h-4.5 w-4.5" />
                </div>
                <h3 className="mt-3 font-semibold text-[#2C3E50] text-sm">{m.title}</h3>
                <p className="mt-1 text-xs text-[#2C3E50]/65 leading-relaxed">{m.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button
              onClick={openRegister}
              size="lg"
              className="bg-[#0F4C81] hover:bg-[#0d4273] text-white font-semibold h-12 px-8 shadow-md"
            >
              Create your CIVIX account
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer id="contact" className="mt-auto bg-[#0F4C81] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div>
              <CivixLogo variant="light" />
              <p className="mt-3 text-sm text-white/70 max-w-xs">
                An AI-powered citizen-government engagement portal. Built for transparency,
                accountability, and faster civic resolution.
              </p>
            </div>
            <div className="text-sm">
              <div className="font-semibold text-white/90 mb-2">Contact</div>
              <ul className="space-y-1.5 text-white/70">
                <li>help@civix.gov.in</li>
                <li>1800-200-0000 (Toll-free, 24×7)</li>
                <li>CIVIX Cell, New Delhi — 110001</li>
              </ul>
            </div>
            <div className="text-sm">
              <div className="font-semibold text-white/90 mb-2">Quick links</div>
              <ul className="space-y-1.5 text-white/70">
                <li><a href="#what" className="hover:text-white">About CIVIX</a></li>
                <li><a href="#how" className="hover:text-white">How it helps</a></li>
                <li><button onClick={openLogin} className="hover:text-white">Citizen Login</button></li>
                <li><button onClick={openRegister} className="hover:text-white">New Registration</button></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
            <span>© {new Date().getFullYear()} CIVIX Initiative. Government of India.</span>
            <span>Terms of Use · Privacy Policy · Accessibility</span>
          </div>
        </div>
      </footer>

      <AuthModal
        open={authOpen}
        defaultTab={authTab}
        onOpenChange={setAuthOpen}
        onAuthenticated={onAuthenticated}
      />
    </div>
  );
}
