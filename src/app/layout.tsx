import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE } from "@/lib/site";

const display = Fraunces({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: "Aquarium Stocking Calculator & Tank Setup Planner | TankStarter",
  description:
    "Free aquarium stocking calculator: pick a tank size and fish, see if the tank is overstocked and if they get along, and get the heater and filter sized for it.",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: "Plan your tank. Get the exact shopping list.",
    description:
      "Pick a tank size and the fish you want. TankStarter checks they fit and sizes the heater, filter and supplies.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
