import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://getsubpixel.com"),
  title: "SubPixelAI — Measured risk from orbit",
  description:
    "SubPixelAI turns satellite and street-level imagery into auditable risk signals. Property risk intelligence and mm-scale ground-deformation monitoring.",
  keywords: [
    "Earth observation",
    "InSAR",
    "SAR",
    "risk intelligence",
    "ground deformation",
    "tailings dams",
    "property risk",
  ],
  openGraph: {
    title: "SubPixelAI — Measured risk from orbit",
    description:
      "Auditable risk signals from satellite + street-level imagery.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05060A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
