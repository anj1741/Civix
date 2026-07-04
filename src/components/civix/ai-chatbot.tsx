"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  Mic,
  X,
  Send,
  Sparkles,
  Volume2,
  Trash2,
  Bot,
  User,
} from "lucide-react";
import { toast } from "sonner";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  ts: number;
}

const QUICK_PROMPTS = [
  "How do I report a pothole?",
  "Am I eligible for PMAY?",
  "What documents do I need for PM-KISAN?",
  "Find me emergency numbers",
];

const AI_REPLIES: { match: RegExp; reply: string }[] = [
  {
    match: /pothole|road|street/i,
    reply:
      "To report a pothole, open the Issue Clicker module from the left sidebar, tap ‘Choose Photo’, and upload an image of the pothole. Our AI will auto-classify it as a Road issue, route it to the Municipal Corporation — Roads Division, and generate a tracking ID within seconds. You can also try the sample photo on the upload tile.",
  },
  {
    match: /pmay|housing|house/i,
    reply:
      "PMAY (Urban) eligibility: (1) Annual family income ≤ ₹6 lakh, (2) No pucca house in family name, (3) Resident of a notified urban area. Based on your profile (Sector 14, New Delhi, income ₹4.8 L) you have a 92% match. Tap the Scheme Finder module → Housing filter to see the full card and apply on the external PMAY portal.",
  },
  {
    match: /pm-kisan|kisan|farmer|agricultur/i,
    reply:
      "PM-KISAN requires: small/marginal farmer family with cultivable land in your name, excluding income-tax payers. Visit the Required Documents module → ‘Property & Land Documents’ to confirm you have your 7-12 land extract ready before applying.",
  },
  {
    match: /emergency|phone|helpline|number/i,
    reply:
      "For life-threatening emergencies, dial 112 first. For category-specific help (cyber crime 1930, fire 101, women 1091, etc.), open the Emergency Phones module from the sidebar — all numbers are verified against india.gov.in.",
  },
  {
    match: /job|recruit|sarkari/i,
    reply:
      "The Job Notifications module currently lists 5 active openings including SSC CGL 2026 (10 days left), IBPS PO (17 days), and Indian Army TES-52 (4 days — urgent). Open the module from the sidebar to see deadlines and apply.",
  },
  {
    match: /document|paper|certificate/i,
    reply:
      "Your Required Documents Vault shows 9 of 16 documents collected (56% complete). The most urgent missing items are: Income Certificate (≤ 1 year old), Land Records / 7-12 extract, and Affidavit — No Pucca House. Open the module to check them off as you collect them.",
  },
];

const DEFAULT_REPLY =
  "I'm CIVIX Assistant, your AI guide for civic services. I can help you report issues, find welfare schemes, track job deadlines, gather required documents, and locate emergency numbers. Try one of the quick prompts below, or ask me anything about CIVIX.";

export function AiChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Namaste! I'm CIVIX Assistant 🙏. How can I help you today? You can type or tap the mic to speak.",
      ts: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [unread, setUnread] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll on new message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking, open]);

  // Reset unread when opened
  useEffect(() => {
    if (open) setUnread(0);
  }, [open]);

  const getReply = useCallback((text: string): string => {
    for (const r of AI_REPLIES) {
      if (r.match.test(text)) return r.reply;
    }
    return DEFAULT_REPLY;
  }, []);

  const send = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      const userMsg: Message = { id: `u-${Date.now()}`, role: "user", content: trimmed, ts: Date.now() };
      setMessages((m) => [...m, userMsg]);
      setInput("");
      setThinking(true);

      setTimeout(() => {
        const reply = getReply(trimmed);
        const aiMsg: Message = { id: `a-${Date.now()}`, role: "assistant", content: reply, ts: Date.now() };
        setMessages((m) => [...m, aiMsg]);
        setThinking(false);
        if (!open) setUnread((u) => u + 1);
      }, 850 + Math.random() * 600);
    },
    [getReply, open]
  );

  const toggleVoice = useCallback(() => {
    if (listening) {
      setListening(false);
      // Stop simulation; if there's pending input, send it
      return;
    }
    setListening(true);
    toast.info("Listening… (demo: tap stop and your message will populate)", {
      duration: 2400,
    });

    // Simulate speech-to-text after a beat
    setTimeout(() => {
      setInput("How do I report a pothole?");
      setListening(false);
    }, 1800);
  }, [listening]);

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open CIVIX AI Assistant"
        className="fixed bottom-6 right-6 z-50 group"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#4F9DDE]/40 animate-ping [animation-duration:2.5s]" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#4F9DDE] text-white shadow-lg shadow-[#4F9DDE]/40 ring-4 ring-white transition-transform group-hover:scale-105 group-active:scale-95">
          {open ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
          {unread > 0 && !open && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#EF4444] text-white text-[10px] font-bold ring-2 ring-white">
              {unread}
            </span>
          )}
        </span>
      </button>

      {/* Chat panel */}
      {open && (
        <Card className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] sm:w-96 h-[32rem] max-h-[75vh] p-0 flex flex-col overflow-hidden border-[#0F4C81]/20 shadow-2xl shadow-[#0F4C81]/20 civix-fade-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0F4C81] to-[#0d4273] px-4 py-3 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#4F9DDE]/30 ring-1 ring-white/20">
                <Bot className="h-5 w-5 text-white" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#2E8B57] ring-2 ring-[#0F4C81]" />
              </div>
              <div>
                <div className="text-sm font-semibold leading-tight">CIVIX Assistant</div>
                <div className="text-[10px] text-white/70 leading-tight flex items-center gap-1">
                  <Volume2 className="h-2.5 w-2.5" /> Voice-enabled · Online
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setMessages([{ id: "welcome", role: "assistant", content: "Conversation cleared. How can I help you next?", ts: Date.now() }])}
                className="text-white/70 hover:text-white p-1.5 rounded hover:bg-white/10"
                aria-label="Clear conversation"
                title="Clear"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="text-white/70 hover:text-white p-1.5 rounded hover:bg-white/10"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto civix-scroll p-3 space-y-3 bg-[#F5F7FA]"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "flex gap-2 max-w-[90%]",
                  m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                )}
              >
                <div
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full shrink-0 ring-2 ring-white",
                    m.role === "user" ? "bg-[#0F4C81] text-white" : "bg-[#4F9DDE] text-white"
                  )}
                >
                  {m.role === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                </div>
                <div
                  className={cn(
                    "rounded-2xl px-3 py-2 text-sm leading-relaxed",
                    m.role === "user"
                      ? "bg-[#0F4C81] text-white rounded-tr-sm"
                      : "bg-white text-[#2C3E50] ring-1 ring-[#E1E7EF] rounded-tl-sm"
                  )}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {thinking && (
              <div className="flex gap-2 max-w-[90%] mr-auto">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4F9DDE] text-white ring-2 ring-white">
                  <Bot className="h-3.5 w-3.5" />
                </div>
                <div className="rounded-2xl rounded-tl-sm bg-white px-3 py-2.5 ring-1 ring-[#E1E7EF]">
                  <div className="flex items-center gap-1">
                    <span className="civix-dot h-1.5 w-1.5 rounded-full bg-[#4F9DDE]" />
                    <span className="civix-dot h-1.5 w-1.5 rounded-full bg-[#4F9DDE]" />
                    <span className="civix-dot h-1.5 w-1.5 rounded-full bg-[#4F9DDE]" />
                  </div>
                </div>
              </div>
            )}

            {/* Quick prompts */}
            {messages.length === 1 && !thinking && (
              <div className="space-y-1.5 pt-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#2C3E50]/50 px-1">
                  Quick prompts
                </div>
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="block w-full text-left text-xs rounded-lg bg-white hover:bg-[#0F4C81]/5 ring-1 ring-[#E1E7EF] hover:ring-[#4F9DDE]/40 px-3 py-2 text-[#2C3E50] transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-[#E1E7EF] bg-white p-3">
            {listening && (
              <div className="mb-2 flex items-center justify-center gap-2 rounded-md bg-[#EF4444]/8 ring-1 ring-[#EF4444]/20 px-3 py-1.5">
                <span className="flex h-2 w-2 rounded-full bg-[#EF4444] animate-pulse" />
                <span className="text-xs font-medium text-[#EF4444]">Listening…</span>
              </div>
            )}
            <div className="flex items-end gap-2">
              <button
                onClick={toggleVoice}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full shrink-0 transition-colors",
                  listening
                    ? "bg-[#EF4444] text-white animate-pulse"
                    : "bg-[#4F9DDE]/15 text-[#0F4C81] hover:bg-[#4F9DDE]/25"
                )}
                aria-label="Voice input"
                title="Voice input"
              >
                <Mic className="h-4 w-4" />
              </button>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder="Ask me anything about CIVIX…"
                rows={1}
                className="flex-1 resize-none rounded-full border-[#E1E7EF] bg-[#F5F7FA] px-4 py-2.5 text-sm focus-visible:border-[#4F9DDE] focus-visible:ring-[#4F9DDE]/20 outline-none max-h-24"
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim() || thinking}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F4C81] text-white shrink-0 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#0d4273] transition-colors"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}
