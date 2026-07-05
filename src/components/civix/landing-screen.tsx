"use client";

import { useState } from "react";
import { CivixLogo } from "./logo";
import { AuthModal } from "./auth-modal";
import { HighlightButton } from "@/components/ui/highlight-button";
import {
  ShieldCheck,
  ArrowRight,
  Info,
  Users,
  Activity,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { LocationTag } from "@/components/ui/location-tag";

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
          {/* Center navigation — minimal text links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#2C3E50]" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
            <a href="#what" className="hover:text-[#0F4C81] transition-colors">Platform</a>
            <a href="#how" className="hover:text-[#0F4C81] transition-colors">How It Helps</a>
            <a href="#tracking" className="hover:text-[#0F4C81] transition-colors">Tracking</a>
            <a href="#contact" className="hover:text-[#0F4C81] transition-colors">FAQ's</a>
          </nav>
          <div className="flex items-center gap-2">
            <HighlightButton
              onClick={openLogin}
              variant="ghost"
              highlightColor="rgba(79, 157, 222, 0.18)"
              borderColor="rgba(15, 76, 129, 0.35)"
              className="px-4 py-2 text-[#0F4C81] hover:bg-[#0F4C81]/5 hover:text-[#0F4C81] font-medium h-9"
              style={{ fontFamily: "var(--font-heading), sans-serif" }}
            >
              Login
            </HighlightButton>
            <HighlightButton
              onClick={openRegister}
              highlightColor="rgba(79, 157, 222, 0.45)"
              borderColor="rgba(79, 157, 222, 0.85)"
              className="px-4 py-2 bg-[#0F4C81] hover:bg-[#0d4273] text-white font-medium h-9 shadow-sm"
              style={{ fontFamily: "var(--font-heading), sans-serif" }}
            >
              Register
            </HighlightButton>
          </div>
        </div>
      </header>

      {/* ===== Hero — clean, centered, full-width (Spline 3D background) ===== */}
      <section className="relative overflow-hidden bg-[#0F4C81]">
        {/* Spline 3D background — full-bleed iframe */}
        <iframe
          src="https://my.spline.design/r4xbot-aac3WEw7XcWYhANYH68R3PDH/"
          title="CIVIX hero 3D background"
          frameBorder={0}
          width="100%"
          height="100%"
          className="absolute inset-0 h-full w-full pointer-events-none"
          loading="lazy"
        />
        {/* Subtle overlay for text readability — keeps the 3D scene visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F4C81]/35 via-transparent to-[#2C3E50]/55 pointer-events-none" />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32 text-center">
          {/* Eyebrow chip */}
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium ring-1 ring-white/20 backdrop-blur text-white">
            <ShieldCheck className="h-3.5 w-3.5 text-[#4F9DDE]" />
            An Official Citizen Engagement Initiative
          </span>

          {/* Tagline — Alegreya Sans SC, centered */}
          <h1 className="mt-7 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
            Your City, Your Voice.
            <br />
            <span className="text-[#4F9DDE]">Report. Resolve. Rebuild.</span>
          </h1>

          {/* Value proposition — Atkinson Hyperlegible, centered */}
          <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: "var(--font-body), sans-serif" }}>
            CIVIX is an AI-driven platform that routes citizen complaints to the correct
            government department with complete transparency — turning everyday civic issues
            into tracked, accountable, and resolved cases.
          </p>

          {/* Action row — dual centered buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <HighlightButton
              onClick={openRegister}
              size="lg"
              highlightColor="rgba(255, 255, 255, 0.55)"
              borderColor="rgba(255, 255, 255, 0.9)"
              className="bg-[#4F9DDE] hover:bg-[#3a8bcc] text-white font-semibold h-12 px-7 shadow-lg shadow-[#0a3a64]/30"
              style={{ fontFamily: "var(--font-heading), sans-serif" }}
            >
              Get Started — It&apos;s Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </HighlightButton>
            <HighlightButton
              onClick={openLogin}
              size="lg"
              variant="outline"
              highlightColor="rgba(79, 157, 222, 0.35)"
              borderColor="rgba(255, 255, 255, 0.65)"
              className="border-white/40 bg-white/5 text-white hover:bg-white/10 hover:text-white font-medium h-12 px-7"
              style={{ fontFamily: "var(--font-heading), sans-serif" }}
            >
              I Already Have an Account
            </HighlightButton>
          </div>
        </div>
      </section>

      {/* ===== Structured Information Section — 3-step horizontal grid ===== */}
      <section id="what" className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4F9DDE]" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
              <span className="h-px w-6 bg-[#4F9DDE]" /> How CIVIX Works <span className="h-px w-6 bg-[#4F9DDE]" />
            </span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[#0F4C81] tracking-tight" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
              A transparent path from complaint to resolution.
            </h2>
            <p className="mt-3 text-[#2C3E50]/70" style={{ fontFamily: "var(--font-body), sans-serif" }}>
              Three core principles power every CIVIX interaction — built for citizens,
              structured for departments, accountable to all.
            </p>
          </div>

          {/* 3-step grid */}
          <div id="how" className="grid md:grid-cols-3 gap-6 relative">
            {/* Connecting line on desktop */}
            <div className="hidden md:block absolute top-12 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-[#4F9DDE]/0 via-[#4F9DDE]/40 to-[#4F9DDE]/0" />

            {[
              {
                step: "01",
                id: "what",
                anchor: "what",
                icon: Info,
                title: "What is CIVIX?",
                body: "CIVIX is an AI-powered civic platform that replaces fragmented helplines and unresponsive inboxes with one intelligent portal. Citizens upload a photo of any civic issue, and CIVIX automatically categorizes it, routes it to the responsible department, and issues a tracking ID within seconds.",
                accent: "Platform",
              },
              {
                step: "02",
                id: "how",
                anchor: "how",
                icon: Users,
                title: "How it helps the public",
                body: "Citizens snap a photo of the issue from their phone. Computer vision classifies it and identifies the responsible department — Municipal, Public Works, Electricity, or Water Authority — in under 5 seconds. No paperwork, no phone tag, no lost emails.",
                accent: "Citizens",
              },
              {
                step: "03",
                id: "tracking",
                anchor: "tracking",
                icon: Activity,
                title: "Real-Time Tracking",
                body: "Every ticket gets a unique tracking ID. Citizens receive real-time status updates — Acknowledged → In Progress → Resolved — by SMS and email. Departments receive structured tickets with photo evidence and GPS coordinates, closing the accountability loop.",
                accent: "Transparency",
              },
            ].map((s) => (
              <div
                key={s.step}
                id={s.anchor}
                className="relative rounded-2xl bg-[#F5F7FA] p-6 ring-1 ring-[#E1E7EF] hover:ring-[#4F9DDE]/40 hover:shadow-md transition-all scroll-mt-24"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F4C81] text-white shadow-md shadow-[#0F4C81]/20">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <span className="text-3xl font-bold text-[#4F9DDE]/30" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                    {s.step}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#2C3E50]" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-[#2C3E50]/70 leading-relaxed" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                  {s.body}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C81]" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#2E8B57]" /> {s.accent} verified
                </span>
              </div>
            ))}
          </div>

          {/* Trust strip */}
          <div className="mt-14 grid grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { label: "Citizens served", value: "2.4M+" },
              { label: "Issues resolved", value: "318K" },
              { label: "Avg. resolution", value: "4.2 days" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#0F4C81]" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                  {s.value}
                </div>
                <div className="text-xs text-[#2C3E50]/60 mt-1" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Final CTA */}
          <div className="mt-14 text-center">
            <HighlightButton
              onClick={openRegister}
              size="lg"
              highlightColor="rgba(79, 157, 222, 0.45)"
              borderColor="rgba(79, 157, 222, 0.85)"
              className="bg-[#0F4C81] hover:bg-[#0d4273] text-white font-semibold h-12 px-8 shadow-md"
              style={{ fontFamily: "var(--font-heading), sans-serif" }}
            >
              Create your CIVIX account
              <ArrowRight className="ml-2 h-4 w-4" />
            </HighlightButton>
          </div>
        </div>
      </section>

      {/* ===== FAQ (Frequently Asked Questions) Section ===== */}
      <section className="py-16 lg:py-24 bg-[#F5F7FA] border-t border-b border-[#E1E7EF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col items-center">
            <div className="mb-4">
              <LocationTag />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0F4C81] tracking-tight" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-[#2C3E50]/70 text-sm" style={{ fontFamily: "var(--font-body), sans-serif" }}>
              Find answers to common questions about CIVIX and its services.
            </p>
          </div>

          {/* Accordion container */}
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                {
                  value: "faq-1",
                  q: "Why should I create an account?",
                  a: "Creating an account allows you to securely access personalized government services, report civic issues, track complaints, save important information, and receive updates relevant to your profile.",
                },
                {
                  value: "faq-2",
                  q: "Why do I need to verify my email?",
                  a: "Email verification helps protect your account, prevents unauthorized registrations, and ensures important notifications are delivered to the correct email address.",
                },
                {
                  value: "faq-3",
                  q: "Is my personal information secure?",
                  a: "Yes. Your personal information is securely protected using encrypted authentication and secure backend technologies. CIVIX is committed to safeguarding your data and privacy.",
                },
                {
                  value: "faq-4",
                  q: "Can I report civic issues through CIVIX?",
                  a: "Yes. You can report issues such as potholes, garbage accumulation, water leakage, broken streetlights, and other civic problems directly through the portal.",
                },
                {
                  value: "faq-5",
                  q: "Does CIVIX provide document guidance?",
                  a: "Yes. CIVIX helps you understand the documents required for various government services and applications.",
                },
              ].map((item) => (
                <AccordionItem
                  key={item.value}
                  value={item.value}
                  className="bg-white rounded-xl border border-[#E1E7EF] px-5 py-1 shadow-sm hover:border-[#4F9DDE]/30 transition-all"
                >
                  <AccordionTrigger className="text-base font-semibold text-[#0F4C81] hover:no-underline font-heading">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#2C3E50]/75 leading-relaxed font-body">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer id="contact" className="mt-auto bg-[#0F4C81] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div>
              <CivixLogo variant="light" />
              <p className="mt-3 text-sm text-white/70 max-w-xs" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                An AI-powered citizen-government engagement portal. Built for transparency,
                accountability, and faster civic resolution.
              </p>
            </div>
            <div className="text-sm" style={{ fontFamily: "var(--font-body), sans-serif" }}>
              <div className="font-semibold text-white/90 mb-2" style={{ fontFamily: "var(--font-heading), sans-serif" }}>Contact</div>
              <ul className="space-y-2 text-white/70">
                <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-[#4F9DDE]" /> help@civix.gov.in</li>
                <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-[#4F9DDE]" /> 1800-200-0000 (Toll-free, 24×7)</li>
                <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-[#4F9DDE]" /> CIVIX Cell, New Delhi — 110001</li>
              </ul>
            </div>
            <div className="text-sm" style={{ fontFamily: "var(--font-body), sans-serif" }}>
              <div className="font-semibold text-white/90 mb-2" style={{ fontFamily: "var(--font-heading), sans-serif" }}>Quick links</div>
              <ul className="space-y-1.5 text-white/70">
                <li><a href="#what" className="hover:text-white">About CIVIX</a></li>
                <li><button onClick={openLogin} className="hover:text-white">Citizen Login</button></li>
                <li><button onClick={openRegister} className="hover:text-white">New Registration</button></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55" style={{ fontFamily: "var(--font-body), sans-serif" }}>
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
