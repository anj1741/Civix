"use client";

import { useState } from "react";
import { CivixLogo } from "./logo";
import { AuthModal } from "./auth-modal";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  ArrowRight,
  Building2,
  Trees,
  Zap,
  CheckCircle2,
  Sparkles,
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

      {/* ===== Hero — minimalist left-hand text block ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F4C81] via-[#0F4C81] to-[#0a3a64]">
        {/* Soft sky-blue glow accents */}
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#4F9DDE]/25 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#4F9DDE]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: concise text hero */}
          <div className="lg:col-span-7 text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/20 backdrop-blur">
              <ShieldCheck className="h-3.5 w-3.5 text-[#4F9DDE]" />
              An Official Citizen Engagement Initiative
            </span>
            <h1 className="mt-5 text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.05]">
              Your city, <span className="text-[#4F9DDE]">your voice</span>.
              <br />
              Report. Resolve. Rebuild.
            </h1>
            <p className="mt-5 text-lg text-white/80 max-w-xl leading-relaxed">
              CIVIX is an AI-powered civic platform that automatically routes citizen reports
              to the right government department — turning everyday complaints into tracked,
              resolved cases.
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
          </div>

          {/* Right: corporate illustration block representing urban civic improvements */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/20 ring-1 ring-white/10">
              <CivicIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* ===== What is CIVIX? — single concise informational section ===== */}
      <section id="what" className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4F9DDE]">
                <span className="h-px w-6 bg-[#4F9DDE]" /> What is CIVIX?
              </span>
              <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[#0F4C81] tracking-tight">
                An automated complaint routing platform for citizens.
              </h2>
              <p className="mt-4 text-[#2C3E50]/80 leading-relaxed">
                CIVIX replaces fragmented helplines and unresponsive inboxes with one
                intelligent portal. Citizens upload a photo of any civic issue — a pothole,
                broken streetlight, or garbage pile-up — and CIVIX automatically categorizes it,
                routes it to the responsible department, and issues a tracking ID within seconds.
              </p>
              <p className="mt-4 text-[#2C3E50]/80 leading-relaxed">
                Departments receive a structured ticket with photo evidence, GPS coordinates,
                and suggested priority. Citizens receive real-time status updates and resolution
                confirmations — turning civic engagement from a black box into a transparent,
                accountable loop.
              </p>

              <div className="mt-6 space-y-2.5">
                {[
                  "End-to-end encrypted, identity-verified reporting",
                  "AI auto-classification in under 5 seconds",
                  "Real-time status updates by SMS and email",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2 text-sm text-[#2C3E50]">
                    <CheckCircle2 className="h-4 w-4 text-[#2E8B57] shrink-0" />
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Sparkles,
                  title: "AI Auto-routing",
                  body: "Computer vision detects the issue category and routes the ticket to the right department — Municipal, Public Works, Electricity, or Water Authority — in under 5 seconds.",
                },
                {
                  icon: ShieldCheck,
                  title: "Verified & Encrypted",
                  body: "Every report is tied to a verified phone number and end-to-end encrypted. Misuse is detected and filtered before reaching departments.",
                },
                {
                  icon: Building2,
                  title: "Structured Tickets",
                  body: "Departments receive a structured ticket with photo evidence, location coordinates, and suggested priority — no more lost emails or vague complaints.",
                },
                {
                  icon: Trees,
                  title: "Transparent Resolution",
                  body: "Citizens receive a unique tracking ID and real-time status updates — Acknowledged → In Progress → Resolved — closing the accountability loop.",
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className="rounded-xl bg-[#F5F7FA] p-5 ring-1 ring-[#E1E7EF] hover:ring-[#4F9DDE]/40 hover:shadow-md transition-all"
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

      {/* ===== Final CTA strip ===== */}
      <section className="py-12 bg-[#F5F7FA] border-t border-[#E1E7EF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-[#0F4C81] tracking-tight">
            Ready to make your city heard?
          </h3>
          <p className="mt-2 text-sm text-[#2C3E50]/70">
            Create your CIVIX account in under 2 minutes. No paperwork, no fees.
          </p>
          <Button
            onClick={openRegister}
            size="lg"
            className="mt-5 bg-[#0F4C81] hover:bg-[#0d4273] text-white font-semibold h-12 px-8 shadow-md"
          >
            Create your CIVIX account
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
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

/**
 * Corporate illustration block representing urban civic improvements.
 * Built as inline SVG so it stays crisp at any size and inherits the brand palette.
 */
function CivicIllustration() {
  return (
    <svg
      viewBox="0 0 600 480"
      className="w-full h-full block"
      role="img"
      aria-label="Illustration of urban civic improvements — clean streets, maintained infrastructure, and green public spaces."
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4F9DDE" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0F4C81" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="bldgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Sky background */}
      <rect width="600" height="480" fill="#0F4C81" />
      <rect width="600" height="320" fill="url(#skyGrad)" />

      {/* Sun/glow */}
      <circle cx="490" cy="100" r="42" fill="#4F9DDE" opacity="0.35" />
      <circle cx="490" cy="100" r="26" fill="#FFFFFF" opacity="0.25" />

      {/* Background skyline */}
      <g opacity="0.55" fill="url(#bldgGrad)">
        <rect x="40" y="180" width="60" height="140" rx="3" />
        <rect x="110" y="140" width="50" height="180" rx="3" />
        <rect x="170" y="200" width="70" height="120" rx="3" />
        <rect x="460" y="170" width="55" height="150" rx="3" />
        <rect x="525" y="200" width="55" height="120" rx="3" />
      </g>

      {/* Building windows */}
      <g fill="#4F9DDE" opacity="0.5">
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 4 }).map((_, c) => (
            <rect key={`w1-${r}-${c}`} x={50 + c * 12} y={195 + r * 22} width="6" height="8" rx="1" />
          ))
        )}
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 3 }).map((_, c) => (
            <rect key={`w2-${r}-${c}`} x={120 + c * 13} y={155 + r * 25} width="6" height="9" rx="1" />
          ))
        )}
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 4 }).map((_, c) => (
            <rect key={`w3-${r}-${c}`} x={470 + c * 11} y={185 + r * 22} width="6" height="8" rx="1" />
          ))
        )}
      </g>

      {/* Foreground mid-rise buildings (clean, maintained) */}
      <g>
        <rect x="240" y="160" width="100" height="160" rx="4" fill="#FFFFFF" opacity="0.92" />
        <rect x="240" y="160" width="100" height="22" rx="4" fill="#0F4C81" />
        {/* Windows */}
        <g fill="#4F9DDE" opacity="0.85">
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 4 }).map((_, c) => (
              <rect key={`fw-${r}-${c}`} x={250 + c * 22} y={195 + r * 24} width="14" height="14" rx="2" />
            ))
          )}
        </g>
        {/* Door */}
        <rect x="278" y="280" width="22" height="40" rx="2" fill="#0F4C81" opacity="0.85" />
      </g>

      {/* Street level */}
      <rect x="0" y="320" width="600" height="160" fill="#2C3E50" opacity="0.55" />
      <rect x="0" y="320" width="600" height="6" fill="#4F9DDE" opacity="0.6" />

      {/* Clean road with lane markings */}
      <g>
        <rect x="0" y="380" width="600" height="60" fill="#1a2632" />
        <g fill="#FFFFFF" opacity="0.7">
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={`lane-${i}`} x={i * 80 + 10} y="406" width="40" height="3" rx="1" />
          ))}
        </g>
      </g>

      {/* Smooth pothole-free road patch (highlighted) */}
      <g>
        <ellipse cx="160" cy="410" rx="55" ry="10" fill="#2E8B57" opacity="0.25" />
        <ellipse cx="160" cy="410" rx="48" ry="7" fill="#2E8B57" opacity="0.5" />
      </g>

      {/* Trees (green public spaces) */}
      <g>
        {[60, 380, 540].map((x, i) => (
          <g key={`tree-${i}`}>
            <rect x={x - 3} y="340" width="6" height="40" fill="#5a3a1f" opacity="0.85" />
            <circle cx={x} cy="335" r="20" fill="#2E8B57" opacity="0.85" />
            <circle cx={x - 8} cy="345" r="14" fill="#2E8B57" opacity="0.7" />
            <circle cx={x + 8} cy="345" r="14" fill="#2E8B57" opacity="0.7" />
          </g>
        ))}
      </g>

      {/* Working streetlight */}
      <g>
        <rect x="350" y="280" width="4" height="100" fill="#FFFFFF" opacity="0.85" />
        <circle cx="352" cy="280" r="8" fill="#4F9DDE" />
        <circle cx="352" cy="280" r="14" fill="#4F9DDE" opacity="0.35" />
      </g>

      {/* Citizen figures (small, representing community) */}
      <g fill="#FFFFFF" opacity="0.9">
        <g>
          <circle cx="200" cy="445" r="5" />
          <rect x="195" y="450" width="10" height="14" rx="3" />
        </g>
        <g>
          <circle cx="225" cy="445" r="5" />
          <rect x="220" y="450" width="10" height="14" rx="3" />
        </g>
        <g>
          <circle cx="450" cy="445" r="5" />
          <rect x="445" y="450" width="10" height="14" rx="3" />
        </g>
      </g>

      {/* Overlay label */}
      <g>
        <rect x="32" y="32" width="220" height="44" rx="8" fill="#FFFFFF" opacity="0.12" />
        <rect x="32" y="32" width="220" height="44" rx="8" fill="none" stroke="#FFFFFF" strokeOpacity="0.25" />
        <text
          x="44"
          y="55"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill="#FFFFFF"
          opacity="0.95"
          letterSpacing="0.05em"
        >
          URBAN CIVIC IMPROVEMENT
        </text>
        <text
          x="44"
          y="68"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="9"
          fill="#FFFFFF"
          opacity="0.65"
        >
          Maintained · Routed · Resolved
        </text>
      </g>
    </svg>
  );
}
