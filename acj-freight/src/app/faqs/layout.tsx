import type { Metadata } from "next";
import { FAQS } from "@/lib/constants";
import { getFAQPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about ACJ Freight Forwarding services — shipping methods, customs clearance, tracking, payment, and more.",
};

export default function FAQsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFAQPageSchema(FAQS.map((f) => ({ question: f.question, answer: f.answer })))),
        }}
      />
      {children}
    </>
  );
}
