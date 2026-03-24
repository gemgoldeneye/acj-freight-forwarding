import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about ACJ Freight Forwarding services — shipping methods, customs clearance, tracking, payment, and more.",
};

export default function FAQsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
