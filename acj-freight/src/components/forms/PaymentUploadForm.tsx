"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import FileUpload from "@/components/ui/FileUpload";
import Button from "@/components/ui/Button";
import { paymentSchema, type PaymentData } from "@/lib/validation";

export default function PaymentUploadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentData>({ resolver: zodResolver(paymentSchema) });

  const onSubmit = async (data: PaymentData) => {
    if (!file) {
      setFileError("Please upload your proof of payment");
      return;
    }
    setFileError("");
    setSubmitting(true);
    setSubmitError("");
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => formData.append(key, value));
      formData.append("file", file);

      const res = await fetch("/api/upload-payment", {
        method: "POST",
        body: formData,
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
          Payment Proof Received
        </h3>
        <p className="text-warm max-w-md mx-auto">
          Thank you! We&apos;ll verify your payment and update your booking status within 24 hours. You&apos;ll receive a confirmation email shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
          label="Booking Reference / Invoice Number"
          required
          placeholder="e.g., ACJ-2026-001234"
          {...register("bookingRef", { required: "Reference is required" })}
          error={errors.bookingRef?.message}
        />
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Select
          label="Payment Method"
          required
          placeholder="Select method"
          options={[
            { value: "bank-transfer", label: "Bank Transfer" },
            { value: "mobile-money", label: "Mobile Money" },
            { value: "cash-deposit", label: "Cash Deposit" },
            { value: "other", label: "Other" },
          ]}
          {...register("paymentMethod", { required: "Required" })}
          error={errors.paymentMethod?.message}
        />
        <Input
          label="Amount Paid"
          type="number"
          required
          placeholder="e.g., 1500.00"
          {...register("amount", { required: "Amount is required" })}
          error={errors.amount?.message}
        />
        <Input
          label="Payment Date"
          type="date"
          required
          {...register("paymentDate", { required: "Date is required" })}
          error={errors.paymentDate?.message}
        />
      </div>

      <FileUpload
        onFileSelect={(f) => {
          setFile(f);
          if (f) setFileError("");
        }}
        error={fileError}
      />

      <Textarea
        label="Additional Notes"
        placeholder="Any additional details about your payment..."
        {...register("notes")}
      />

      <div>
        {submitError && (
          <p className="text-sm text-error bg-error/10 border border-error/20 rounded-lg px-4 py-3 mb-4">{submitError}</p>
        )}
        <p className="text-xs text-medium mb-4">
          Accepted formats: PDF, JPG, PNG. Maximum file size: 10MB.
        </p>
        <Button type="submit" disabled={submitting} size="lg" className="w-full sm:w-auto">
          {submitting ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Uploading...
            </>
          ) : (
            <>
              <Send size={16} /> Submit Payment Proof
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
