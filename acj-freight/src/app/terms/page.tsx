import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "ACJ Freight Forwarding terms and conditions of service.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms & Conditions"
        subtitle="Please review our terms of service."
      />
      <section className="bg-white section-padding">
        <Container>
          <div className="prose prose-warm max-w-3xl mx-auto">
            <p className="text-warm leading-relaxed">
              <strong>Last updated:</strong> March 2026
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">Acceptance of Terms</h2>
            <p className="text-warm leading-relaxed">
              By accessing and using the ACJ Freight Forwarding website and services, you agree to be bound by these terms and conditions. If you do not agree, please do not use our services.
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">Services</h2>
            <p className="text-warm leading-relaxed">
              ACJ Freight Forwarding provides freight forwarding, customs assistance, and logistics services. All services are subject to availability, applicable regulations, and the specific terms agreed upon for each shipment.
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">Booking & Quotations</h2>
            <p className="text-warm leading-relaxed">
              Quotations provided are estimates based on the information you supply and are subject to change based on actual cargo dimensions, weight, and applicable fees. A booking is confirmed only after written confirmation from ACJ Freight Forwarding.
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">Liability</h2>
            <p className="text-warm leading-relaxed">
              ACJ Freight Forwarding acts as an intermediary between you and carriers. While we take every care to ensure safe and timely delivery, our liability is limited to the terms of the applicable transport conventions and the insurance coverage in place for your shipment.
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">Payment</h2>
            <p className="text-warm leading-relaxed">
              Payment terms are as specified in your invoice. Shipments may be held or delayed if payments are not received by the agreed date. All customs duties and taxes are the responsibility of the importer.
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">Governing Law</h2>
            <p className="text-warm leading-relaxed">
              These terms are governed by and construed in accordance with applicable laws. Any disputes arising from these terms shall be resolved through negotiation, and if necessary, the appropriate legal jurisdiction.
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">Contact</h2>
            <p className="text-warm leading-relaxed">
              For questions about these terms, please reach out to us via our <a href="/contact" className="text-gold hover:underline">Contact page</a>.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
