"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) setSubmitted(true);
    } catch {
      // Handle error
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <CheckCircle2 size={40} className="mx-auto mb-3 text-success" />
        <h3 className="font-semibold text-charcoal text-lg mb-1">Message Sent</h3>
        <p className="text-warm text-sm">We&apos;ll get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Phone Number"
          type="tel"
          placeholder="+1 (555) 000-0000"
          {...register("phone")}
        />
        <Select
          label="Subject"
          required
          placeholder="Select a subject"
          options={[
            { value: "general", label: "General Inquiry" },
            { value: "quote", label: "Request a Quote" },
            { value: "booking", label: "Booking Question" },
            { value: "tracking", label: "Tracking Issue" },
            { value: "payment", label: "Payment Question" },
            { value: "other", label: "Other" },
          ]}
          {...register("subject", { required: "Subject is required" })}
          error={errors.subject?.message}
        />
      </div>
      <Textarea
        label="Message"
        required
        placeholder="How can we help you?"
        {...register("message", { required: "Message is required" })}
        error={errors.message?.message}
      />
      <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
        {submitting ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send size={14} /> Send Message
          </>
        )}
      </Button>
    </form>
  );
}
