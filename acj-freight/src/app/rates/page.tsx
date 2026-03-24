import type { Metadata } from "next";
import { ArrowRight, Check, Info } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Rates & Pricing Guide",
  description:
    "Transparent freight forwarding rates from ACJ. Understand our pricing, get a custom quote, and ship with confidence — no hidden fees.",
};

const rateCategories = [
  {
    service: "Sea Freight (LCL)",
    from: "$150",
    unit: "per CBM",
    note: "Less-than-container load, shared container",
  },
  {
    service: "Sea Freight (FCL — 20ft)",
    from: "$1,200",
    unit: "per container",
    note: "Full container load, 20-foot standard",
  },
  {
    service: "Sea Freight (FCL — 40ft)",
    from: "$2,000",
    unit: "per container",
    note: "Full container load, 40-foot standard",
  },
  {
    service: "Air Freight",
    from: "$4.50",
    unit: "per kg",
    note: "Standard air cargo, 3-7 business days",
  },
  {
    service: "Door-to-Door",
    from: "$500",
    unit: "per shipment",
    note: "Complete origin-to-destination service",
  },
  {
    service: "Customs Clearance",
    from: "$200",
    unit: "per declaration",
    note: "Full documentation and clearance handling",
  },
];

const pricingFactors = [
  "Cargo weight and dimensions",
  "Origin and destination",
  "Shipping method (sea / air)",
  "Urgency and transit time",
  "Cargo type and special handling",
  "Insurance requirements",
  "Customs duties and taxes",
  "Seasonal demand fluctuations",
];

export default function RatesPage() {
  return (
    <>
      <PageHero
        title="Rates & Pricing Guide"
        subtitle="Transparent, competitive pricing with no hidden fees. Every quote is tailored to your shipment."
      />

      {/* Philosophy */}
      <section className="bg-white section-padding">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <AnimateOnScroll>
              <h2 className="font-serif text-3xl font-bold text-charcoal mb-4">
                Honest Pricing, Always
              </h2>
              <p className="text-lg text-warm leading-relaxed mb-6">
                We believe in full transparency. Your quote will include every charge — freight, handling, documentation, and applicable duties. We break everything down so you know exactly what you&apos;re paying for. No surprises, no hidden fees.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-medium">
                <Info size={16} />
                Rates shown are indicative starting prices. Final quotes depend on shipment specifics.
              </div>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>

      {/* Rate Table */}
      <section className="bg-offwhite section-padding">
        <Container>
          <SectionHeading
            title="Indicative Rates"
            subtitle="Starting-from prices to help you plan. Contact us for a precise, personalized quote."
          />

          <AnimateOnScroll>
            <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-light overflow-hidden">
              {/* Table header */}
              <div className="hidden sm:grid sm:grid-cols-4 gap-4 px-6 py-4 bg-charcoal text-white text-sm font-semibold uppercase tracking-wide">
                <span>Service</span>
                <span>Starting From</span>
                <span>Unit</span>
                <span>Note</span>
              </div>
              {/* Rows */}
              {rateCategories.map((rate, i) => (
                <div
                  key={rate.service}
                  className={`grid sm:grid-cols-4 gap-2 sm:gap-4 px-6 py-5 ${
                    i % 2 === 0 ? "bg-white" : "bg-offwhite"
                  } border-b border-light last:border-b-0`}
                >
                  <span className="font-medium text-charcoal">{rate.service}</span>
                  <span className="text-gold font-bold text-lg font-serif">{rate.from}</span>
                  <span className="text-sm text-warm">{rate.unit}</span>
                  <span className="text-sm text-medium">{rate.note}</span>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Pricing Factors */}
      <section className="bg-white section-padding">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <AnimateOnScroll direction="left">
              <h2 className="font-serif text-3xl font-bold text-charcoal mb-4">
                What Affects Your Rate?
              </h2>
              <p className="text-warm leading-relaxed mb-6">
                Freight rates are influenced by several factors. Understanding these helps you plan better and get the most value from your shipment.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pricingFactors.map((factor) => (
                  <div key={factor} className="flex items-center gap-2.5">
                    <Check size={14} className="text-gold shrink-0" />
                    <span className="text-sm text-charcoal">{factor}</span>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll direction="right">
              <div className="bg-charcoal rounded-2xl p-8 lg:p-10 text-center">
                <h3 className="font-serif text-2xl font-bold text-white mb-3">
                  Every Shipment Is Unique
                </h3>
                <p className="text-white/60 mb-6">
                  Get a personalized quote tailored to your specific cargo, route, and timeline.
                </p>
                <Button href="/book" size="lg">
                  Get Your Custom Quote <ArrowRight size={16} />
                </Button>
              </div>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>

      <CTABanner
        title="Ready for a Quote?"
        subtitle="Submit your shipment details and receive a transparent, itemized quote within 24 hours."
        primaryCTA={{ label: "Request a Quote", href: "/book" }}
        secondaryCTA={{ label: "Contact Sales", href: "/contact" }}
      />
    </>
  );
}
