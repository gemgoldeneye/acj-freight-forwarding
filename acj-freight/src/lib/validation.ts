import { z } from "zod";

export const bookingSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Phone number is required"),
  company: z.string().optional(),
  originCountry: z.string().min(1, "Origin country is required"),
  originCity: z.string().optional(),
  destinationCountry: z.string().min(1, "Destination country is required"),
  destinationCity: z.string().optional(),
  cargoType: z.string().min(1, "Cargo type is required"),
  weight: z.string().optional(),
  packages: z.string().optional(),
  serviceType: z.string().min(1, "Service type is required"),
  urgency: z.string().optional(),
  insurance: z.string().optional(),
  notes: z.string().optional(),
});

export const contactSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const paymentSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Phone number is required"),
  bookingRef: z.string().min(1, "Booking reference is required"),
  paymentMethod: z.string().min(1, "Payment method is required"),
  amount: z.string().min(1, "Amount is required"),
  paymentDate: z.string().min(1, "Payment date is required"),
  notes: z.string().optional(),
});

export const trackingSchema = z.object({
  trackingNumber: z.string().min(1, "Tracking number is required"),
});

export type BookingData = z.infer<typeof bookingSchema>;
export type ContactData = z.infer<typeof contactSchema>;
export type PaymentData = z.infer<typeof paymentSchema>;
