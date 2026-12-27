import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/app/providers/query-provider";
import { BRAND_CONFIG } from "@/app/config/brand";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND_CONFIG.siteUrl),
  title: {
    default: `${BRAND_CONFIG.name} | Precision Aluminum Fabrication & Building Management — ${BRAND_CONFIG.location.country}`,
    template: `%s | ${BRAND_CONFIG.name}`,
  },
  description:
    "Custom aluminum windows, curtain walls, manual & automated doors, end-to-end building construction management, and electrical & solar engineering across Nigeria.",
  keywords: [
    BRAND_CONFIG.name,
    "Aluminum Fabrication Nigeria",
    "Casement and Sliding Windows Nigeria",
    "Curtain Wall Installation Nigeria",
    "Automatic Sensor Doors Nigeria",
    "Building Project Management Nigeria",
    "Electrical and Solar Engineering",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: BRAND_CONFIG.legalName,
    title: `${BRAND_CONFIG.name} | Precision Aluminum Fabrication & Construction`,
    description:
      "Architectural aluminum fabrication, automated doors, full-scale building management, and electrical/solar engineering in Nigeria.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
