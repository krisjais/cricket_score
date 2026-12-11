import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { DevtoolsBanner } from "@/components/cricket/devtools-banner";

export const metadata: Metadata = {
  title: "Rifah Premier League — Live Cricket Scoring",
  description:
    "Official Rifah Premier League match center with real-time ball-by-ball scoring, live scorecards, points table, and umpire console.",
  keywords: ["Rifah Premier League", "RPL", "cricket", "live score", "cricket scoring", "scorecard"],
  icons: {
    icon: [{ url: "/rpl-icon.png", type: "image/png", sizes: "192x192" }],
    shortcut: "/rpl-icon.png",
    apple: "/rpl-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7A1426",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground" suppressHydrationWarning>
        <DevtoolsBanner />
        {children}
        <Toaster />
        <SonnerToaster theme="light" position="top-right" richColors />
      </body>
    </html>
  );
}
