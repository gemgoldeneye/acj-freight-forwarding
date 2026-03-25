"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Package, MapPin, Clock, CheckCircle2, Truck, Ship, FileCheck, ArrowRight, Loader2 } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";
import Button from "@/components/ui/Button";

const STEP_ICONS: Record<string, typeof Package> = {
  "Booking Confirmed": CheckCircle2,
  "Cargo Collected": Package,
  "In Transit": Ship,
  "Customs Clearance": FileCheck,
  "Out for Delivery": Truck,
  "Delivered": MapPin,
};

interface TrackingStep {
  status: string;
  date: string;
  completed: boolean;
}

interface ShipmentResult {
  trackingNumber: string;
  status: string;
  origin: string;
  destination: string;
  eta: string;
  method: string;
  timeline: TrackingStep[];
}

function TrackContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id") || "";
  const [trackingNumber, setTrackingNumber] = useState(initialId);
  const [result, setResult] = useState<ShipmentResult | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;

    setLoading(true);
    setNotFound(false);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trackingNumber: trackingNumber.trim() }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setResult(data.data);
      } else if (res.status === 404) {
        setNotFound(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Unable to track shipment. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHero
        title="Track Your Shipment"
        subtitle="Enter your tracking number to see real-time status updates."
      />

      <section className="bg-offwhite section-padding">
        <Container>
          {/* Search */}
          <div className="max-w-2xl mx-auto mb-12">
            <form onSubmit={handleTrack} className="flex shadow-md rounded-xl overflow-hidden">
              <div className="flex-1 relative">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-medium" />
                <input
                  type="text"
                  placeholder="Enter your tracking number (e.g., ACJ-2026-001234)"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 text-base bg-white border-0 focus:outline-none focus:ring-0"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-8 bg-gold text-white font-semibold text-sm uppercase tracking-wider hover:bg-gold-dark transition-colors disabled:opacity-60"
              >
                {loading ? <Loader2 size={18} className="animate-spin" /> : "Track"}
              </button>
            </form>
            {error && (
              <p className="text-sm text-error mt-3 text-center">{error}</p>
            )}
          </div>

          {/* Results */}
          {result && (
            <div className="max-w-2xl mx-auto">
              {/* Status Summary */}
              <div className="bg-white rounded-2xl border border-light p-6 lg:p-8 mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <Package size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">{result.trackingNumber}</p>
                    <p className="text-sm text-warm">{result.method}</p>
                  </div>
                  <span className={`ml-auto px-3 py-1 rounded-full text-xs font-semibold ${
                    result.status === "Delivered"
                      ? "bg-success/10 text-success"
                      : "bg-gold/10 text-gold"
                  }`}>
                    {result.status}
                  </span>
                </div>

                <div className="grid sm:grid-cols-3 gap-4 text-sm">
                  <div className="bg-pale rounded-lg p-4">
                    <p className="text-medium text-xs uppercase tracking-wide mb-1">Origin</p>
                    <p className="font-medium text-charcoal">{result.origin}</p>
                  </div>
                  <div className="bg-pale rounded-lg p-4">
                    <p className="text-medium text-xs uppercase tracking-wide mb-1">Destination</p>
                    <p className="font-medium text-charcoal">{result.destination}</p>
                  </div>
                  <div className="bg-pale rounded-lg p-4">
                    <p className="text-medium text-xs uppercase tracking-wide mb-1">ETA</p>
                    <p className="font-medium text-charcoal flex items-center gap-1.5">
                      <Clock size={14} className="text-gold" />
                      {result.eta}
                    </p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-white rounded-2xl border border-light p-6 lg:p-8">
                <h3 className="font-semibold text-charcoal mb-6">Shipment Timeline</h3>
                <div className="space-y-0">
                  {result.timeline.map((step, i) => {
                    const Icon = STEP_ICONS[step.status] || Package;
                    return (
                      <div key={step.status} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                            step.completed ? "bg-gold/15" : "bg-pale"
                          }`}>
                            <Icon size={16} className={step.completed ? "text-gold" : "text-medium"} />
                          </div>
                          {i < result.timeline.length - 1 && (
                            <div className={`w-[2px] flex-1 my-1 ${step.completed ? "bg-gold/30" : "bg-light"}`} />
                          )}
                        </div>
                        <div className="pb-6">
                          <p className={`font-medium text-sm ${step.completed ? "text-charcoal" : "text-medium"}`}>
                            {step.status}
                          </p>
                          <p className="text-xs text-medium">{step.date}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {notFound && (
            <div className="max-w-md mx-auto text-center bg-white rounded-2xl border border-light p-10">
              <Package size={40} className="mx-auto mb-4 text-medium" />
              <h3 className="font-semibold text-charcoal mb-2">Tracking Number Not Found</h3>
              <p className="text-sm text-warm mb-6">
                We couldn&apos;t find a shipment with that tracking number. Please double-check and try again, or contact us for assistance.
              </p>
              <Button href="/contact" variant="secondary">
                Contact Support <ArrowRight size={14} />
              </Button>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-medium">Loading...</div>
      </div>
    }>
      <TrackContent />
    </Suspense>
  );
}
