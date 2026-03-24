import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "ACJ Freight Forwarding privacy policy — how we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        subtitle="How we collect, use, and protect your information."
      />
      <section className="bg-white section-padding">
        <Container>
          <div className="prose prose-warm max-w-3xl mx-auto">
            <p className="text-warm leading-relaxed">
              <strong>Last updated:</strong> March 2026
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">Information We Collect</h2>
            <p className="text-warm leading-relaxed">
              When you use our website or services, we may collect personal information you provide directly — such as your name, email address, phone number, company name, and shipment details — when submitting forms, booking shipments, or contacting us.
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">How We Use Your Information</h2>
            <p className="text-warm leading-relaxed">
              We use your information to process booking requests, respond to inquiries, provide shipment tracking updates, send relevant communications about your shipments, and improve our services.
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">Data Protection</h2>
            <p className="text-warm leading-relaxed">
              We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. We do not sell or rent your personal information to third parties.
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">Third-Party Sharing</h2>
            <p className="text-warm leading-relaxed">
              We may share your information with trusted partners involved in fulfilling your shipment (carriers, customs agents, delivery services) solely for the purpose of completing the services you have requested.
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">Your Rights</h2>
            <p className="text-warm leading-relaxed">
              You have the right to access, correct, or request deletion of your personal data. To exercise these rights, please contact us at the details provided on our Contact page.
            </p>

            <h2 className="font-serif text-xl font-bold text-charcoal mt-8 mb-3">Contact</h2>
            <p className="text-warm leading-relaxed">
              For questions about this privacy policy, please reach out to us via our <a href="/contact" className="text-gold hover:underline">Contact page</a>.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
