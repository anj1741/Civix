"use client";

import { useState, useCallback, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HighlightButton } from "@/components/ui/highlight-button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Camera,
  UploadCloud,
  Sparkles,
  MapPin,
  Building2,
  Tag,
  CheckCircle2,
  Loader2,
  X,
  AlertCircle,
  ShieldCheck,
  Copy,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useLanguage } from "@/lib/LanguageContext";

interface UploadedImage {
  name: string;
  size: string;
  preview: string;
}

type AnalysisStage = "idle" | "uploading" | "analyzing" | "complete";

interface AnalysisResult {
  category: string;
  confidence: number;
  department: string;
  priority: "Low" | "Medium" | "High";
  lat: string;
  lng: string;
  address: string;
  trackingId: string;
}

const SAMPLE_RESULT: AnalysisResult = {
  category: "Pothole",
  confidence: 96,
  department: "Municipal Corporation — Roads Division",
  priority: "Medium",
  lat: "28.6139° N",
  lng: "77.2090° E",
  address: "Sector 14, RK Puram, New Delhi — 110022",
  trackingId: "CVX-2026-04891",
};

export function IssueClickerView() {
  const { t } = useLanguage();
  const [image, setImage] = useState<UploadedImage | null>(null);
  const [stage, setStage] = useState<AnalysisStage>("idle");
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const reset = useCallback(() => {
    setImage(null);
    setStage("idle");
    setProgress(0);
    setResult(null);
    if (progressTimerRef.current) clearInterval(progressTimerRef.current);
  }, []);

  const runAnalysis = useCallback((img: UploadedImage) => {
    setStage("analyzing");
    setProgress(0);
    setResult(null);

    // Simulate AI analysis progress
    if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    progressTimerRef.current = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          if (progressTimerRef.current) clearInterval(progressTimerRef.current);
          setResult(SAMPLE_RESULT);
          setStage("complete");
          toast.success("AI analysis complete — ticket routed successfully!", {
            description: `Tracking ID: ${SAMPLE_RESULT.trackingId}`,
          });

          // Register ticket in local complaints history database
          if (typeof window !== "undefined") {
            try {
              const stored = localStorage.getItem("civix_complaints");
              const list = stored ? JSON.parse(stored) : [];
              if (!list.some((c: any) => c.trackingId === SAMPLE_RESULT.trackingId)) {
                list.push({
                  trackingId: SAMPLE_RESULT.trackingId,
                  category: SAMPLE_RESULT.category + " / Road",
                  status: "Under Investigation",
                  department: SAMPLE_RESULT.department,
                  address: SAMPLE_RESULT.address,
                  createdAt: new Date().toISOString(),
                });
                localStorage.setItem("civix_complaints", JSON.stringify(list));
              }
            } catch (e) {
              console.error("Error saving complaint", e);
            }
          }

          return 100;
        }
        return p + 4;
      });
    }, 80);
  }, []);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        toast.error("Please upload an image file (JPG, PNG, or HEIC).");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        toast.error("Image must be under 10 MB.");
        return;
      }

      const preview = URL.createObjectURL(file);
      const sizeKb = (file.size / 1024).toFixed(0);
      const sizeLabel = Number(sizeKb) > 1024 ? `${(Number(sizeKb) / 1024).toFixed(1)} MB` : `${sizeKb} KB`;

      setImage({ name: file.name, size: sizeLabel, preview });

      // Brief upload stage, then analyze
      setStage("uploading");
      setProgress(0);
      setTimeout(() => {
        runAnalysis({ name: file.name, size: sizeLabel, preview });
      }, 500);
    },
    [runAnalysis]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const loadSample = useCallback(() => {
    // Use a placeholder image as the "sample" so we don't depend on external assets
    const sample: UploadedImage = {
      name: "pothole_sample.jpg",
      size: "2.4 MB",
      preview:
        "data:image/svg+xml;utf8," +
        encodeURIComponent(
          `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#5a6b7b'/><ellipse cx='200' cy='180' rx='110' ry='55' fill='#1c2530'/><ellipse cx='200' cy='180' rx='80' ry='38' fill='#0a1018'/><rect x='0' y='250' width='400' height='50' fill='#3a4856'/><rect x='0' y='0' width='400' height='40' fill='#7d8b98'/><text x='200' y='270' font-family='Arial' font-size='14' fill='#fff' text-anchor='middle' opacity='0.6'>Sample civic issue photo</text></svg>`
        ),
    };
    setImage(sample);
    setStage("uploading");
    setProgress(0);
    setTimeout(() => runAnalysis(sample), 400);
  }, [runAnalysis]);

  const copyTrackingId = useCallback(() => {
    if (!result) return;
    navigator.clipboard?.writeText(result.trackingId);
    toast.success("Tracking ID copied to clipboard");
  }, [result]);

  return (
    <div className="civix-fade-up space-y-6">
      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F4C81] tracking-tight">{t("Issue Clicker")}</h1>
          <p className="text-sm text-[#2C3E50]/70 mt-1">
            {t("Snap or upload a photo of the civic issue. Our AI will categorize it, route it to the right department, and generate a tracking ID — automatically.")}
          </p>
        </div>
        <Badge className="bg-[#4F9DDE]/10 text-[#0F4C81] border-[#4F9DDE]/25 hover:bg-[#4F9DDE]/15 self-start">
          <Sparkles className="h-3 w-3 mr-1" /> {t("AI-Powered Routing")}
        </Badge>
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        {/* LEFT: Drag-drop zone */}
        <Card className="lg:col-span-3 p-0 overflow-hidden border-[#E1E7EF] shadow-sm">
          <div className="bg-[#0F4C81] px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-white">
              <Camera className="h-4 w-4 text-[#4F9DDE]" />
              <span className="text-sm font-semibold">{t("Upload Image of Civic Issue")}</span>
            </div>
            {image && (
              <button
                onClick={reset}
                className="text-white/70 hover:text-white text-xs font-medium flex items-center gap-1"
              >
                <X className="h-3 w-3" /> {t("Clear")}
              </button>
            )}
          </div>

          <div className="p-5">
            {!image ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={onDrop}
                onClick={() => inputRef.current?.click()}
                className={cn(
                  "cursor-pointer rounded-xl border-2 border-dashed transition-all p-10 text-center",
                  isDragging
                    ? "border-[#4F9DDE] bg-[#4F9DDE]/8 scale-[1.01]"
                    : "border-[#4F9DDE]/40 bg-[#F5F7FA] hover:border-[#4F9DDE] hover:bg-[#4F9DDE]/5"
                )}
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFile(f);
                  }}
                />
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0F4C81] text-white shadow-lg shadow-[#0F4C81]/20">
                  <UploadCloud className="h-7 w-7" />
                </div>
                 <h3 className="mt-4 text-base font-semibold text-[#2C3E50]">
                  {t("Drag & drop your photo here")}
                </h3>
                <p className="mt-1 text-sm text-[#2C3E50]/60">
                  {t("or click to browse · JPG, PNG, HEIC · up to 10 MB")}
                </p>
                <HighlightButton
                  type="button"
                  highlightColor="rgba(79, 157, 222, 0.45)"
                  borderColor="rgba(79, 157, 222, 0.85)"
                  className="mt-5 bg-[#0F4C81] hover:bg-[#0d4273] text-white font-medium"
                  onClick={(e) => {
                    e.stopPropagation();
                    inputRef.current?.click();
                  }}
                >
                  <Camera className="h-4 w-4 mr-1.5" /> {t("Choose Photo")}
                </HighlightButton>

                <div className="mt-5 flex items-center justify-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      loadSample();
                    }}
                    className="text-xs font-medium text-[#4F9DDE] hover:text-[#0F4C81] hover:underline"
                  >
                    {t("Or try with a sample photo")}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Preview */}
                <div className="relative rounded-xl overflow-hidden ring-1 ring-[#E1E7EF] bg-[#F5F7FA]">
                  <img
                    src={image.preview}
                    alt={image.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2 rounded-md bg-black/55 backdrop-blur px-2.5 py-1 text-white text-xs">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#7FD4A3]" />
                    {image.name} · {image.size}
                  </div>
                </div>

                {/* Status / progress */}
                {stage === "uploading" && (
                  <div className="flex items-center gap-2 text-sm text-[#2C3E50]/70">
                    <Loader2 className="h-4 w-4 animate-spin text-[#4F9DDE]" />
                    {t("Uploading image…")}
                  </div>
                )}

                {stage === "analyzing" && (
                  <div className="rounded-lg bg-[#F5F7FA] ring-1 ring-[#E1E7EF] p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1.5 font-semibold text-[#0F4C81]">
                        <Sparkles className="h-3.5 w-3.5" /> {t("AI analysis in progress")}
                      </span>
                      <span className="font-mono text-xs text-[#2C3E50]/60">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-1.5 bg-[#E1E7EF] [&>div]:bg-[#4F9DDE]" />
                    <div className="grid grid-cols-3 gap-2 text-[11px] text-[#2C3E50]/60">
                      <span className={progress >= 25 ? "text-[#0F4C81] font-semibold" : ""}>{t("1. Detecting object")}</span>
                      <span className={progress >= 60 ? "text-[#0F4C81] font-semibold" : ""}>{t("2. Classifying issue")}</span>
                      <span className={progress >= 90 ? "text-[#0F4C81] font-semibold" : ""}>{t("3. Route ticket")}</span>
                    </div>
                  </div>
                )}

                {stage === "complete" && result && (
                  <div className="flex items-center gap-2 rounded-lg bg-[#2E8B57]/10 ring-1 ring-[#2E8B57]/25 px-3.5 py-2.5 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-[#2E8B57]" />
                    <span className="font-semibold text-[#2C3E50]">{t("Ticket routed successfully.")}</span>
                    <span className="text-[#2C3E50]/60 ml-auto font-mono text-xs">{result.trackingId}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </Card>

        {/* RIGHT: AI autofill form */}
        <Card className="lg:col-span-2 p-0 overflow-hidden border-[#E1E7EF] shadow-sm">
          <div className="bg-[#2C3E50] px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-white">
              <Sparkles className="h-4 w-4 text-[#4F9DDE]" />
              <span className="text-sm font-semibold">{t("AI Autofill Form")}</span>
            </div>
            {result && (
              <Badge className="bg-[#2E8B57]/20 text-[#7FD4A3] border-[#2E8B57]/30 hover:bg-[#2E8B57]/20">
                <CheckCircle2 className="h-3 w-3 mr-1" /> {t("Complete")}
              </Badge>
            )}
          </div>

          <div className="p-5 space-y-4">
            {!result && stage !== "analyzing" && (
              <div className="flex flex-col items-center justify-center text-center py-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F7FA] ring-1 ring-[#E1E7EF]">
                  <Sparkles className="h-5 w-5 text-[#4F9DDE]" />
                </div>
                <p className="mt-3 text-sm text-[#2C3E50]/60 max-w-[220px]">
                  {t("Upload an image to see the AI auto-fill this form with category, department, and location.")}
                </p>
              </div>
            )}

            {stage === "analyzing" && (
              <div className="space-y-3 py-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="h-3 w-24 rounded bg-[#F5F7FA] animate-pulse" />
                    <div className="h-8 w-full rounded-md bg-[#F5F7FA] animate-pulse" />
                  </div>
                ))}
              </div>
            )}

            {result && (
              <div className="space-y-3.5">
                {/* Category */}
                <Field
                  label="Detected Category"
                  icon={Tag}
                  value={
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#4F9DDE]/12 px-2 py-0.5 text-sm font-semibold text-[#0F4C81]">
                      {t(result.category)}
                      <Badge className="ml-1 bg-[#2E8B57]/15 text-[#2E8B57] border-0 hover:bg-[#2E8B57]/15 text-[10px] px-1.5 py-0">
                        {result.confidence}%
                      </Badge>
                    </span>
                  }
                />

                {/* Routed department */}
                <Field
                  label="Routed To"
                  icon={Building2}
                  value={<span className="text-sm font-semibold text-[#2C3E50]">{t(result.department)}</span>}
                />

                {/* Priority */}
                <Field
                  label="Suggested Priority"
                  icon={AlertCircle}
                  value={
                    <Badge className="bg-[#F59E0B]/15 text-[#B45309] border-[#F59E0B]/30 hover:bg-[#F59E0B]/15">
                      {t(result.priority)}
                    </Badge>
                  }
                />

                {/* Geographic coordinates */}
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#2C3E50]/55 mb-1.5">
                    <MapPin className="h-3 w-3 text-[#4F9DDE]" /> {t("Geographic Map Location")}
                  </div>
                  <div className="rounded-lg overflow-hidden ring-1 ring-[#E1E7EF]">
                    {/* Stylized mini-map */}
                    <div className="relative h-24 bg-gradient-to-br from-[#E1E7EF] to-[#F5F7FA]">
                      <div className="absolute inset-0 opacity-50" style={{
                        backgroundImage:
                          "linear-gradient(rgba(15,76,129,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(15,76,129,0.12) 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                      }} />
                      {/* Roads */}
                      <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-white/80 -translate-y-1/2" />
                      <div className="absolute top-0 bottom-0 left-1/2 w-1.5 bg-white/80 -translate-x-1/2" />
                      {/* Pin */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="relative">
                          <div className="absolute inset-0 rounded-full bg-[#0F4C81]/30 animate-ping" style={{ width: 28, height: 28, top: -14, left: -14 }} />
                          <div className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#0F4C81] ring-2 ring-white shadow-md">
                            <MapPin className="h-3 w-3 text-white" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#F5F7FA] px-3 py-2 font-mono text-xs text-[#2C3E50] flex items-center justify-between">
                      <span>{result.lat}, {result.lng}</span>
                      <span className="text-[#2C3E50]/55 truncate ml-2 font-sans text-[11px]">{result.address}</span>
                    </div>
                  </div>
                </div>

                {/* Tracking ID */}
                <div className="rounded-lg bg-[#0F4C81]/5 ring-1 ring-[#0F4C81]/15 p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0F4C81]/70 mb-1">
                    {t("Tracking ID")}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-base font-bold text-[#0F4C81]">{result.trackingId}</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={copyTrackingId}
                      className="h-7 px-2 text-[#0F4C81] hover:bg-[#0F4C81]/10"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-[11px] text-[#2C3E50]/55 pt-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2E8B57] shrink-0 mt-0.5" />
                  <span>{t("End-to-end encrypted. You will receive SMS & email updates as the department processes this ticket.")}</span>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Field({
  label,
  icon: Icon,
  value,
}: {
  label: string;
  icon: typeof Tag;
  value: React.ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#2C3E50]/55 mb-1.5">
        <Icon className="h-3 w-3 text-[#4F9DDE]" /> {t(label as any)}
      </div>
      <div className="rounded-md bg-[#F5F7FA] ring-1 ring-[#E1E7EF] px-3 py-2">{value}</div>
    </div>
  );
}
