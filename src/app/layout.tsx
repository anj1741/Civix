import type { Metadata } from "next";
import { Alegreya_Sans_SC, Atkinson_Hyperlegible, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const alegreyaSansSC = Alegreya_Sans_SC({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const atkinsonHyperlegible = Atkinson_Hyperlegible({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CIVIX — Citizen Civic Engagement Portal",
  description: "CIVIX is an AI-powered citizen-government platform that simplifies civic issue reporting, welfare scheme discovery, public job notifications, and emergency outreach.",
  keywords: ["CIVIX", "civic portal", "government services", "citizen engagement", "AI civic reporting", "welfare schemes"],
  authors: [{ name: "CIVIX Initiative" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "CIVIX — Citizen Civic Engagement Portal",
    description: "AI-powered civic issue reporting, scheme discovery, and emergency outreach for citizens.",
    url: "https://chat.z.ai",
    siteName: "CIVIX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CIVIX — Citizen Civic Engagement Portal",
    description: "AI-powered civic issue reporting, scheme discovery, and emergency outreach for citizens.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${alegreyaSansSC.variable} ${atkinsonHyperlegible.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
