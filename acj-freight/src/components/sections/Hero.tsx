"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Container from "@/components/shared/Container";

export default function Hero() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const router = useRouter();

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      router.push(`/track?id=${encodeURIComponent(trackingNumber.trim())}`);
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center bg-charcoal overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Premium gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #1A1A1A 0%, #2B2B2B 40%, #1A1A1A 100%)",
          }}
        />
        {/* Decorative gold accent shapes */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-[0.03]">
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(201,168,76,1) 0%, transparent 70%)",
            }}
          />
        </div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-[0.02]">
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(201,168,76,1) 0%, transparent 70%)",
            }}
          />
        </div>
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <Container className="relative z-10 py-24 lg:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gold text-xs font-semibold tracking-[0.1em] uppercase mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              Trusted Freight Partner
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-bold text-white leading-[1.1] mb-6"
          >
            Your Cargo.
            <br />
            <span className="text-gradient-gold">Our Commitment.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg lg:text-xl text-white/60 max-w-xl leading-relaxed mb-10"
          >
            Reliable freight forwarding with the care, precision, and
            transparency your business deserves. Sea freight, air freight, and
            end-to-end logistics — handled with excellence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Button href="/book" size="lg">
              Book Shipment <ArrowRight size={18} />
            </Button>
            <Button href="/track" variant="secondary" size="lg" className="border-white/30 text-white hover:bg-white hover:text-charcoal hover:border-white">
              Track Shipment
            </Button>
          </motion.div>

          {/* Inline Tracking */}
          <motion.form
            onSubmit={handleTrack}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex max-w-md"
          >
            <div className="flex-1 relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-medium"
              />
              <input
                type="text"
                placeholder="Enter tracking number..."
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-white/10 border border-white/15 rounded-l-lg text-white placeholder:text-white/30 focus:outline-none focus:border-gold/50 focus:bg-white/15 transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-6 bg-gold text-white font-semibold text-sm uppercase tracking-wider rounded-r-lg hover:bg-gold-dark transition-colors"
            >
              Track
            </button>
          </motion.form>
        </div>

        {/* Decorative side element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="hidden xl:block absolute right-12 top-1/2 -translate-y-1/2"
        >
          <div className="w-[340px] h-[340px] rounded-full border border-gold/10 flex items-center justify-center">
            <div className="w-[260px] h-[260px] rounded-full border border-gold/15 flex items-center justify-center">
              <div className="w-[180px] h-[180px] rounded-full border border-gold/20 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full gold-gradient opacity-80 flex items-center justify-center">
                  <span className="font-serif font-bold text-white text-2xl">
                    ACJ
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
