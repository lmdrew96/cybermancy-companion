import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import localFont from "next/font/local";
import NavBar from "@/components/layout/NavBar";
import ReducedMotionSync from "@/components/layout/ReducedMotionSync";
import OfflineBanner from "@/components/layout/OfflineBanner";
import InstallPrompt from "@/components/layout/InstallPrompt";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const hacked = localFont({
  src: "../assets/Hacked-KerX.ttf",
  variable: "--font-hacked",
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
  themeColor: "#112250",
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
      className={`${manrope.variable} ${plexMono.variable} ${hacked.variable} h-full antialiased`}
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
