import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NavBar from "@/components/layout/NavBar";
import ReducedMotionSync from "@/components/layout/ReducedMotionSync";
import OfflineBanner from "@/components/layout/OfflineBanner";
import InstallPrompt from "@/components/layout/InstallPrompt";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MATR1X 0VERL0AD: CYBERMANCY Companion",
  description:
    "Table-side companion for MATR1X 0VERL0AD: CYBERMANCY — royal health/firewall tracker, campaign progress, deck-build guides, and rules reference.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "0VERL0AD",
  },
};

export const viewport: Viewport = {
  themeColor: "#1e1830",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ReducedMotionSync />
        <OfflineBanner />
        <main className="flex-1 pb-4">
          <div className="px-4 pt-3">
            <InstallPrompt />
          </div>
          {children}
        </main>
        <NavBar />
      </body>
    </html>
  );
}
