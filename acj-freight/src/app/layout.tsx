import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import FloatingButtons from "@/components/layout/FloatingButtons";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ACJ Freight Forwarding | Premium Freight & Logistics Solutions",
    template: "%s | ACJ Freight Forwarding",
  },
  description:
    "Trusted freight forwarding partner specializing in sea freight, air freight, customs assistance, and end-to-end import handling. Ship with confidence.",
  keywords: [
    "freight forwarding",
    "sea freight",
    "air freight",
    "customs clearance",
    "import handling",
    "cargo shipping",
    "logistics",
    "ACJ Freight",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ACJ Freight Forwarding",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
