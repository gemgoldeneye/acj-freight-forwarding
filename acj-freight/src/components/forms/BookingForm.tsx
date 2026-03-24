"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { bookingSchema, type BookingData } from "@/lib/validation";

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingData>({ resolver: zodResolver(bookingSchema) });

  const onSubmit = async (data: BookingData) => {
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setSubmitError("Something went wrong. Please try again or contact us directly.");
      }
    } catch {
      setSubmitError("Unable to submit. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle2 size={48} className="mx-auto mb-4 text-success" />
        <h3 className="font-serif text-2xl font-bold text-charcoal mb-2">
          Booking Request Received
        </h3>
        <p className="text-warm max-w-md mx-auto">
          Thank you! Our team will review your shipment details and respond with a tailored quote within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Contact Info */}
      <div>
        <h3 className="font-semibold text-charcoal text-sm uppercase tracking-wide mb-4 pb-2 border-b border-light">
          Contact Information
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            required
            placeholder="John Doe"
            {...register("fullName", { required: "Name is required" })}
            error={errors.fullName?.message}
          />
          <Input
            label="Email Address"
            type="email"
            required
            placeholder="john@example.com"
            {...register("email", { required: "Email is required" })}
            error={errors.email?.message}
          />
          <Input
            label="Phone Number"
            type="tel"
            required
            placeholder="+1 (555) 000-0000"
            {...register("phone", { required: "Phone is required" })}
            error={errors.phone?.message}
          />
          <Input
            label="Company Name"
            placeholder="Optional"
            {...register("company")}
          />
        </div>
      </div>

      {/* Shipment Details */}
      <div>
        <h3 className="font-semibold text-charcoal text-sm uppercase tracking-wide mb-4 pb-2 border-b border-light">
          Shipment Details
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="Origin Country"
            required
            placeholder="e.g., China"
            {...register("originCountry", { required: "Required" })}
            error={errors.originCountry?.message}
          />
          <Input
            label="Origin City"
            placeholder="e.g., Shanghai"
            {...register("originCity")}
          />
          <Input
            label="Destination Country"
            required
            placeholder="e.g., South Africa"
            {...register("destinationCountry", { required: "Required" })}
            error={errors.destinationCountry?.message}
          />
          <Input
            label="Destination City"
            placeholder="e.g., Johannesburg"
            {...register("destinationCity")}
          />
          <Select
            label="Cargo Type"
            required
            placeholder="Select cargo type"
            options={[
              { value: "general", label: "General Cargo" },
              { value: "hazardous", label: "Hazardous Goods" },
              { value: "perishable", label: "Perishable" },
              { value: "fragile", label: "Fragile" },
              { value: "vehicle", label: "Vehicle" },
              { value: "other", label: "Other" },
            ]}
            {...register("cargoType", { required: "Required" })}
            error={errors.cargoType?.message}
          />
          <Input
            label="Estimated Weight (kg)"
            type="number"
            placeholder="e.g., 500"
            {...register("weight")}
          />
          <Input
            label="Number of Packages"
            type="number"
            placeholder="e.g., 10"
            {...register("packages")}
          />
        </div>
      </div>

      {/* Service Preference */}
      <div>
        <h3 className="font-semibold text-charcoal text-sm uppercase tracking-wide mb-4 pb-2 border-b border-light">
          Service Preference
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Select
            label="Service Type"
            required
            placeholder="Select service"
            options={[
              { value: "sea-freight", label: "Sea Freight" },
              { value: "air-freight", label: "Air Freight" },
              { value: "door-to-door", label: "Door-to-Door" },
              { value: "customs-only", label: "Customs Assistance Only" },
              { value: "other", label: "Other / Not Sure" },
            ]}
            {...register("serviceType", { required: "Required" })}
            error={errors.serviceType?.message}
          />
          <Select
            label="Urgency"
            placeholder="Select urgency"
            options={[
              { value: "standard", label: "Standard" },
              { value: "express", label: "Express" },
              { value: "flexible", label: "Flexible" },
            ]}
            {...register("urgency")}
          />
          <Select
            label="Insurance Required?"
            placeholder="Select"
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
              { value: "unsure", label: "Not Sure — Advise Me" },
            ]}
            {...register("insurance")}
          />
        </div>
      </div>

      {/* Notes */}
      <Textarea
        label="Additional Notes"
        placeholder="Any special requirements, dimensions, or details about your shipment..."
        {...register("notes")}
      />

      {/* Submit */}
      <div>
        {submitError && (
          <p className="text-sm text-error bg-error/10 border border-error/20 rounded-lg px-4 py-3 mb-4">{submitError}</p>
        )}
        <p className="text-xs text-medium mb-4">
          By submitting this form, you agree to be contacted by ACJ Freight Forwarding regarding your shipment inquiry.
        </p>
        <Button type="submit" disabled={submitting} size="lg" className="w-full sm:w-auto">
          {submitting ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Submitting...
            </>
          ) : (
            <>
              <Send size={16} /> Request Booking
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
