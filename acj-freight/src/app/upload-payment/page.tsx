import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";
import PaymentUploadForm from "@/components/forms/PaymentUploadForm";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Upload Proof of Payment",
  description:
    "Upload your proof of payment to ACJ Freight Forwarding. Submit your payment confirmation for quick processing of your shipment.",
};

export default function UploadPaymentPage() {
  return (
    <>
      <PageHero
        title="Upload Proof of Payment"
        subtitle="Submit your payment confirmation for quick processing."
      />

      <section className="bg-offwhite section-padding">
        <Container>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl border border-light p-8 lg:p-10 shadow-sm">
              <PaymentUploadForm />
            </div>

            {/* Help */}
            <div className="mt-8 bg-pale rounded-xl p-6 text-center">
              <p className="text-warm text-sm mb-3">Having issues with your payment?</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a href={`tel:${COMPANY_INFO.phone}`} className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-dark transition-colors">
                  <Phone size={16} /> Call Us
                </a>
                <a href={`mailto:${COMPANY_INFO.email}`} className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-dark transition-colors">
                  <Mail size={16} /> Email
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
