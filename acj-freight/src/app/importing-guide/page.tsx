import type { Metadata } from "next";
import {
  Search, FileText, Ship, ClipboardList,
  ShieldCheck, CreditCard, Truck, Download,
  AlertTriangle, ArrowRight,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Step-by-Step Importing Guide",
  description:
    "A comprehensive guide to importing goods — from finding a supplier to receiving your cargo. Learn the process, documents needed, and common mistakes to avoid.",
};

const steps = [
  {
    icon: Search,
    title: "Identify Your Product & Supplier",
    content: "Start by clearly defining what you want to import, the quantity, and your target supplier. Research potential suppliers, request samples if possible, negotiate terms, and confirm product specifications before committing to an order.",
    tips: ["Verify supplier legitimacy through trade references", "Request product samples before bulk orders", "Agree on Incoterms (FOB, CIF, etc.) upfront"],
  },
  {
    icon: ClipboardList,
    title: "Understand Import Regulations",
    content: "Every country has specific rules about what can be imported and what permits, licenses, or certifications are required. Check your local customs authority for any restrictions, prohibited items, or special requirements related to your product category.",
    tips: ["Check for import permits or licenses needed", "Understand product-specific regulations", "Confirm your product's HS tariff code"],
  },
  {
    icon: Ship,
    title: "Choose Your Freight Method",
    content: "Decide between sea freight and air freight based on your budget, timeline, and cargo type. Sea freight is cost-effective for large or heavy shipments, while air freight is faster for time-sensitive or smaller goods.",
    tips: ["Sea freight: 2-6 weeks, best for large volumes", "Air freight: 3-7 days, best for urgent/small shipments", "Consider door-to-door for complete convenience"],
  },
  {
    icon: FileText,
    title: "Prepare Your Documentation",
    content: "Accurate documentation is critical. Work with your supplier and freight forwarder to prepare all required documents before the shipment leaves the origin country.",
    tips: ["Commercial invoice with accurate values", "Packing list detailing contents", "Bill of lading or airway bill", "Certificate of origin", "Any product-specific certificates"],
  },
  {
    icon: ShieldCheck,
    title: "Customs Clearance",
    content: "When your cargo arrives, it must clear customs. This involves submitting documentation, paying duties and taxes, and sometimes undergoing physical inspection. A good freight forwarder handles this entire process for you.",
    tips: ["ACJ handles all customs submissions", "Duties are calculated based on HS code and cargo value", "Inspections may add 1-3 days to clearance"],
  },
  {
    icon: CreditCard,
    title: "Payment & Duties",
    content: "Import duties and taxes are payable upon customs clearance. The amount depends on your product's tariff classification and declared value. Your freight forwarder can provide estimated duty calculations in advance.",
    tips: ["Request a duty estimate before shipping", "Keep proof of payment for all transactions", "Upload proof of payment through our portal"],
  },
  {
    icon: Truck,
    title: "Receive Your Cargo",
    content: "Once customs clearance is complete, your cargo is released for collection or delivery. With ACJ's door-to-door service, we handle the last-mile delivery directly to your warehouse, shop, or premises.",
    tips: ["Inspect cargo upon receipt for any damage", "Document any issues immediately", "Keep all shipping documents for your records"],
  },
];

const documents = [
  "Commercial Invoice",
  "Packing List",
  "Bill of Lading / Airway Bill",
  "Certificate of Origin",
  "Import Permit (if required)",
  "Insurance Certificate",
  "Product Certificates (if applicable)",
  "Letter of Credit (if applicable)",
];

const mistakes = [
  { title: "Incomplete documentation", description: "Missing or inaccurate documents are the #1 cause of customs delays." },
  { title: "Wrong HS code classification", description: "Incorrect tariff codes can result in overpaying duties or clearance rejection." },
  { title: "Not insuring cargo", description: "Skipping insurance leaves you unprotected against loss or damage during transit." },
  { title: "Ignoring import regulations", description: "Some products require permits or certifications — importing without them can lead to seizure." },
  { title: "Choosing price over reliability", description: "The cheapest freight option often results in delays, damage, or poor communication." },
];

export default function ImportingGuidePage() {
  return (
    <>
      <PageHero
        title="Your Step-by-Step Importing Guide"
        subtitle="Everything you need to know about importing goods — from supplier selection to cargo delivery."
      />

      {/* Intro */}
      <section className="bg-white section-padding">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <AnimateOnScroll>
              <p className="text-lg text-warm leading-relaxed">
                Importing goods doesn&apos;t have to be complicated. Whether you&apos;re a first-time importer or an experienced buyer, this guide walks you through the entire process step by step. And remember — ACJ is here to handle the heavy lifting for you.
              </p>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>

      {/* Steps */}
      <section className="bg-offwhite section-padding">
        <Container>
          <div className="max-w-3xl mx-auto space-y-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <AnimateOnScroll key={step.title} delay={i * 0.08}>
                  <div className="bg-white rounded-2xl border border-light p-6 lg:p-8">
                    <div className="flex items-start gap-5">
                      <div className="shrink-0">
                        <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center text-white font-serif font-bold shadow-sm">
                          {i + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <Icon size={18} className="text-gold" />
                          <h3 className="font-semibold text-charcoal text-lg">{step.title}</h3>
                        </div>
                        <p className="text-warm leading-relaxed mb-4">{step.content}</p>
                        <div className="bg-offwhite rounded-lg p-4">
                          <p className="text-xs font-semibold text-charcoal uppercase tracking-wide mb-2">Key tips:</p>
                          <ul className="space-y-1.5">
                            {step.tips.map((tip) => (
                              <li key={tip} className="flex items-start gap-2 text-sm text-warm">
                                <span className="text-gold mt-1">•</span>
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimateOnScroll>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Documents Checklist */}
      <section className="bg-white section-padding">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
            <AnimateOnScroll direction="left">
              <SectionHeading title="Documents Checklist" align="left" />
              <div className="space-y-3">
                {documents.map((doc) => (
                  <div key={doc} className="flex items-center gap-3 p-3 bg-offwhite rounded-lg">
                    <FileText size={16} className="text-gold shrink-0" />
                    <span className="text-sm text-charcoal font-medium">{doc}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button href="/contact" variant="secondary">
                  <Download size={16} /> Request Checklist PDF
                </Button>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <SectionHeading title="Common Mistakes to Avoid" align="left" />
              <div className="space-y-4">
                {mistakes.map((mistake) => (
                  <div key={mistake.title} className="flex items-start gap-3">
                    <AlertTriangle size={18} className="text-error shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-charcoal text-sm">{mistake.title}</h4>
                      <p className="text-sm text-warm">{mistake.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>

      <CTABanner
        title="Need Help Importing?"
        subtitle="Let ACJ handle the logistics while you focus on your business."
        primaryCTA={{ label: "Book a Shipment", href: "/book" }}
        secondaryCTA={{ label: "Get a Quote", href: "/rates" }}
      />
    </>
  );
}
