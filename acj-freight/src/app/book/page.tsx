import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";
import BookingForm from "@/components/forms/BookingForm";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book Your Shipment",
  description:
    "Submit your freight booking or inquiry with ACJ Freight Forwarding. Provide your shipment details and receive a tailored quote within 24 hours.",
};

export default function BookPage() {
  return (
    <>
      <PageHero
        title="Book Your Shipment"
        subtitle="Tell us about your cargo and we'll provide a tailored shipping plan and quote."
      />

      <section className="bg-offwhite section-padding">
        <Container>
          <div className="max-w-3xl mx-auto">
            {/* Form Card */}
            <div className="bg-white rounded-2xl border border-light p-8 lg:p-10 shadow-sm">
              <BookingForm />
            </div>

            {/* What happens next */}
            <div className="mt-10 text-center">
              <h3 className="font-semibold text-charcoal mb-4">What happens next?</h3>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { step: "1", title: "We Review", description: "Our team reviews your shipment details within 24 hours." },
                  { step: "2", title: "You Receive a Quote", description: "We send you a tailored, transparent quote." },
                  { step: "3", title: "We Ship", description: "Once confirmed, we handle everything from there." },
                ].map((item) => (
                  <div key={item.step} className="text-center">
                    <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-white font-serif font-bold mx-auto mb-3">
                      {item.step}
                    </div>
                    <h4 className="font-semibold text-charcoal text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-warm">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Alternative */}
            <div className="mt-10 bg-pale rounded-xl p-6 text-center">
              <p className="text-warm mb-3">Prefer to speak with us directly?</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a href={`tel:${COMPANY_INFO.phone}`} className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-dark transition-colors">
                  <Phone size={16} /> {COMPANY_INFO.phone}
                </a>
                <a href={`mailto:${COMPANY_INFO.email}`} className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-dark transition-colors">
                  <Mail size={16} /> {COMPANY_INFO.email}
                </a>
                <a href={`https://wa.me/${COMPANY_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-dark transition-colors">
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
