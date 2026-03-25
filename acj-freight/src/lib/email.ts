import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const FROM_EMAIL = process.env.FROM_EMAIL || "ACJ Freight Forwarding <noreply@acjfreight.com>";
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || "info@acjfreight.com";

function emailEnabled(): boolean {
  if (!resend) {
    console.warn("Resend API key not configured — emails will not be sent");
    return false;
  }
  return true;
}

// ─── Booking Notification ─────────────────────────────────────────────

interface BookingEmailData {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  originCountry: string;
  originCity?: string;
  destinationCountry: string;
  destinationCity?: string;
  cargoType: string;
  weight?: string;
  packages?: string;
  serviceType: string;
  urgency?: string;
  insurance?: string;
  notes?: string;
}

export async function sendBookingNotification(data: BookingEmailData) {
  if (!emailEnabled()) return;

  // Notify ACJ team
  await resend!.emails.send({
    from: FROM_EMAIL,
    to: NOTIFY_EMAIL,
    subject: `New Booking Request — ${data.fullName}`,
    html: `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #2B2B2B;">
        <div style="background: #2B2B2B; padding: 24px 32px; border-bottom: 3px solid #C9A84C;">
          <h1 style="color: #FFFFFF; font-size: 20px; margin: 0;">New Booking Request</h1>
        </div>
        <div style="padding: 32px; background: #FFFFFF; border: 1px solid #E8E4E0;">
          <h2 style="color: #C9A84C; font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 0;">Contact Information</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr><td style="padding: 6px 0; color: #9B9590; width: 140px;">Name</td><td style="padding: 6px 0; font-weight: 600;">${data.fullName}</td></tr>
            <tr><td style="padding: 6px 0; color: #9B9590;">Email</td><td style="padding: 6px 0;"><a href="mailto:${data.email}" style="color: #C9A84C;">${data.email}</a></td></tr>
            <tr><td style="padding: 6px 0; color: #9B9590;">Phone</td><td style="padding: 6px 0;"><a href="tel:${data.phone}" style="color: #C9A84C;">${data.phone}</a></td></tr>
            ${data.company ? `<tr><td style="padding: 6px 0; color: #9B9590;">Company</td><td style="padding: 6px 0;">${data.company}</td></tr>` : ""}
          </table>

          <h2 style="color: #C9A84C; font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em;">Shipment Details</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr><td style="padding: 6px 0; color: #9B9590; width: 140px;">Origin</td><td style="padding: 6px 0; font-weight: 600;">${data.originCountry}${data.originCity ? `, ${data.originCity}` : ""}</td></tr>
            <tr><td style="padding: 6px 0; color: #9B9590;">Destination</td><td style="padding: 6px 0; font-weight: 600;">${data.destinationCountry}${data.destinationCity ? `, ${data.destinationCity}` : ""}</td></tr>
            <tr><td style="padding: 6px 0; color: #9B9590;">Cargo Type</td><td style="padding: 6px 0;">${data.cargoType}</td></tr>
            ${data.weight ? `<tr><td style="padding: 6px 0; color: #9B9590;">Weight</td><td style="padding: 6px 0;">${data.weight} kg</td></tr>` : ""}
            ${data.packages ? `<tr><td style="padding: 6px 0; color: #9B9590;">Packages</td><td style="padding: 6px 0;">${data.packages}</td></tr>` : ""}
            <tr><td style="padding: 6px 0; color: #9B9590;">Service</td><td style="padding: 6px 0;">${data.serviceType}</td></tr>
            ${data.urgency ? `<tr><td style="padding: 6px 0; color: #9B9590;">Urgency</td><td style="padding: 6px 0;">${data.urgency}</td></tr>` : ""}
            ${data.insurance ? `<tr><td style="padding: 6px 0; color: #9B9590;">Insurance</td><td style="padding: 6px 0;">${data.insurance}</td></tr>` : ""}
          </table>

          ${data.notes ? `<h2 style="color: #C9A84C; font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em;">Additional Notes</h2><p style="color: #6B6560; line-height: 1.6; background: #FAF8F5; padding: 16px; border-radius: 8px;">${data.notes}</p>` : ""}
        </div>
        <div style="padding: 16px 32px; background: #FAF8F5; text-align: center; font-size: 12px; color: #9B9590;">
          ACJ Freight Forwarding — Booking Notification
        </div>
      </div>
    `,
  });

  // Confirmation to customer
  await resend!.emails.send({
    from: FROM_EMAIL,
    to: data.email,
    subject: "Booking Request Received — ACJ Freight Forwarding",
    html: `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #2B2B2B;">
        <div style="background: #2B2B2B; padding: 24px 32px; border-bottom: 3px solid #C9A84C;">
          <h1 style="color: #FFFFFF; font-size: 20px; margin: 0;">Booking Request Received</h1>
        </div>
        <div style="padding: 32px; background: #FFFFFF; border: 1px solid #E8E4E0;">
          <p style="font-size: 16px; line-height: 1.6; margin-top: 0;">Dear ${data.fullName},</p>
          <p style="line-height: 1.6; color: #6B6560;">Thank you for your booking request. Our team will review your shipment details and respond with a tailored quote within <strong>24 hours</strong>.</p>

          <div style="background: #FAF8F5; border-radius: 8px; padding: 20px; margin: 24px 0;">
            <h3 style="color: #C9A84C; font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 0;">Your Request Summary</h3>
            <p style="margin: 4px 0; color: #6B6560;"><strong>Route:</strong> ${data.originCountry} → ${data.destinationCountry}</p>
            <p style="margin: 4px 0; color: #6B6560;"><strong>Service:</strong> ${data.serviceType}</p>
            <p style="margin: 4px 0; color: #6B6560;"><strong>Cargo:</strong> ${data.cargoType}</p>
          </div>

          <h3 style="color: #2B2B2B; font-size: 16px;">What Happens Next?</h3>
          <ol style="color: #6B6560; line-height: 1.8; padding-left: 20px;">
            <li>Our logistics team reviews your shipment details</li>
            <li>We prepare a personalised quote based on current rates</li>
            <li>You'll receive your quote via email within 24 hours</li>
          </ol>

          <p style="line-height: 1.6; color: #6B6560;">If you have any questions in the meantime, feel free to reply to this email or contact us via WhatsApp.</p>
          <p style="line-height: 1.6; color: #6B6560; margin-bottom: 0;">Warm regards,<br><strong>ACJ Freight Forwarding Team</strong></p>
        </div>
        <div style="padding: 16px 32px; background: #FAF8F5; text-align: center; font-size: 12px; color: #9B9590;">
          ACJ Freight Forwarding | Premium Freight &amp; Logistics Solutions
        </div>
      </div>
    `,
  });
}

// ─── Contact Notification ─────────────────────────────────────────────

interface ContactEmailData {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export async function sendContactNotification(data: ContactEmailData) {
  if (!emailEnabled()) return;

  // Notify ACJ team
  await resend!.emails.send({
    from: FROM_EMAIL,
    to: NOTIFY_EMAIL,
    replyTo: data.email,
    subject: `Contact Form: ${data.subject} — ${data.fullName}`,
    html: `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #2B2B2B;">
        <div style="background: #2B2B2B; padding: 24px 32px; border-bottom: 3px solid #C9A84C;">
          <h1 style="color: #FFFFFF; font-size: 20px; margin: 0;">New Contact Message</h1>
        </div>
        <div style="padding: 32px; background: #FFFFFF; border: 1px solid #E8E4E0;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr><td style="padding: 6px 0; color: #9B9590; width: 100px;">From</td><td style="padding: 6px 0; font-weight: 600;">${data.fullName}</td></tr>
            <tr><td style="padding: 6px 0; color: #9B9590;">Email</td><td style="padding: 6px 0;"><a href="mailto:${data.email}" style="color: #C9A84C;">${data.email}</a></td></tr>
            ${data.phone ? `<tr><td style="padding: 6px 0; color: #9B9590;">Phone</td><td style="padding: 6px 0;">${data.phone}</td></tr>` : ""}
            <tr><td style="padding: 6px 0; color: #9B9590;">Subject</td><td style="padding: 6px 0;">${data.subject}</td></tr>
          </table>
          <div style="background: #FAF8F5; padding: 20px; border-radius: 8px; border-left: 3px solid #C9A84C;">
            <p style="color: #6B6560; line-height: 1.6; margin: 0; white-space: pre-wrap;">${data.message}</p>
          </div>
        </div>
        <div style="padding: 16px 32px; background: #FAF8F5; text-align: center; font-size: 12px; color: #9B9590;">
          Reply directly to this email to respond to the customer.
        </div>
      </div>
    `,
  });

  // Confirmation to customer
  await resend!.emails.send({
    from: FROM_EMAIL,
    to: data.email,
    subject: "Message Received — ACJ Freight Forwarding",
    html: `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #2B2B2B;">
        <div style="background: #2B2B2B; padding: 24px 32px; border-bottom: 3px solid #C9A84C;">
          <h1 style="color: #FFFFFF; font-size: 20px; margin: 0;">We Received Your Message</h1>
        </div>
        <div style="padding: 32px; background: #FFFFFF; border: 1px solid #E8E4E0;">
          <p style="font-size: 16px; line-height: 1.6; margin-top: 0;">Dear ${data.fullName},</p>
          <p style="line-height: 1.6; color: #6B6560;">Thank you for reaching out. We've received your message and our team will get back to you within <strong>24 hours</strong>.</p>
          <p style="line-height: 1.6; color: #6B6560;">For urgent matters, don't hesitate to reach us via phone or WhatsApp.</p>
          <p style="line-height: 1.6; color: #6B6560; margin-bottom: 0;">Warm regards,<br><strong>ACJ Freight Forwarding Team</strong></p>
        </div>
        <div style="padding: 16px 32px; background: #FAF8F5; text-align: center; font-size: 12px; color: #9B9590;">
          ACJ Freight Forwarding | Premium Freight &amp; Logistics Solutions
        </div>
      </div>
    `,
  });
}

// ─── Payment Upload Notification ──────────────────────────────────────

interface PaymentEmailData {
  fullName: string;
  email: string;
  phone: string;
  bookingRef: string;
  paymentMethod: string;
  amount: string;
  paymentDate: string;
  fileName: string;
  notes?: string;
}

export async function sendPaymentNotification(data: PaymentEmailData) {
  if (!emailEnabled()) return;

  // Notify ACJ team
  await resend!.emails.send({
    from: FROM_EMAIL,
    to: NOTIFY_EMAIL,
    subject: `Payment Proof Uploaded — Ref: ${data.bookingRef}`,
    html: `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #2B2B2B;">
        <div style="background: #2B2B2B; padding: 24px 32px; border-bottom: 3px solid #C9A84C;">
          <h1 style="color: #FFFFFF; font-size: 20px; margin: 0;">Payment Proof Received</h1>
        </div>
        <div style="padding: 32px; background: #FFFFFF; border: 1px solid #E8E4E0;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 6px 0; color: #9B9590; width: 140px;">Customer</td><td style="padding: 6px 0; font-weight: 600;">${data.fullName}</td></tr>
            <tr><td style="padding: 6px 0; color: #9B9590;">Email</td><td style="padding: 6px 0;"><a href="mailto:${data.email}" style="color: #C9A84C;">${data.email}</a></td></tr>
            <tr><td style="padding: 6px 0; color: #9B9590;">Phone</td><td style="padding: 6px 0;">${data.phone}</td></tr>
            <tr><td style="padding: 6px 0; color: #9B9590;">Booking Ref</td><td style="padding: 6px 0; font-weight: 600; color: #C9A84C;">${data.bookingRef}</td></tr>
            <tr><td style="padding: 6px 0; color: #9B9590;">Payment Method</td><td style="padding: 6px 0;">${data.paymentMethod}</td></tr>
            <tr><td style="padding: 6px 0; color: #9B9590;">Amount</td><td style="padding: 6px 0; font-weight: 600;">${data.amount}</td></tr>
            <tr><td style="padding: 6px 0; color: #9B9590;">Payment Date</td><td style="padding: 6px 0;">${data.paymentDate}</td></tr>
            <tr><td style="padding: 6px 0; color: #9B9590;">File</td><td style="padding: 6px 0;">${data.fileName}</td></tr>
          </table>
          ${data.notes ? `<div style="margin-top: 16px; background: #FAF8F5; padding: 16px; border-radius: 8px;"><p style="font-size: 12px; color: #9B9590; margin: 0 0 4px; text-transform: uppercase; letter-spacing: 0.08em;">Notes</p><p style="color: #6B6560; margin: 0;">${data.notes}</p></div>` : ""}
        </div>
        <div style="padding: 16px 32px; background: #FAF8F5; text-align: center; font-size: 12px; color: #9B9590;">
          ACJ Freight Forwarding — Payment Notification
        </div>
      </div>
    `,
  });

  // Confirmation to customer
  await resend!.emails.send({
    from: FROM_EMAIL,
    to: data.email,
    subject: `Payment Proof Received — Ref: ${data.bookingRef}`,
    html: `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #2B2B2B;">
        <div style="background: #2B2B2B; padding: 24px 32px; border-bottom: 3px solid #C9A84C;">
          <h1 style="color: #FFFFFF; font-size: 20px; margin: 0;">Payment Proof Received</h1>
        </div>
        <div style="padding: 32px; background: #FFFFFF; border: 1px solid #E8E4E0;">
          <p style="font-size: 16px; line-height: 1.6; margin-top: 0;">Dear ${data.fullName},</p>
          <p style="line-height: 1.6; color: #6B6560;">We've received your proof of payment for booking reference <strong>${data.bookingRef}</strong>.</p>

          <div style="background: #FAF8F5; border-radius: 8px; padding: 20px; margin: 24px 0;">
            <p style="margin: 4px 0; color: #6B6560;"><strong>Amount:</strong> ${data.amount}</p>
            <p style="margin: 4px 0; color: #6B6560;"><strong>Method:</strong> ${data.paymentMethod}</p>
            <p style="margin: 4px 0; color: #6B6560;"><strong>Date:</strong> ${data.paymentDate}</p>
          </div>

          <p style="line-height: 1.6; color: #6B6560;">Our accounts team will verify your payment and update your booking status within <strong>24 hours</strong>. You'll receive a confirmation email once verified.</p>
          <p style="line-height: 1.6; color: #6B6560; margin-bottom: 0;">Warm regards,<br><strong>ACJ Freight Forwarding Team</strong></p>
        </div>
        <div style="padding: 16px 32px; background: #FAF8F5; text-align: center; font-size: 12px; color: #9B9590;">
          ACJ Freight Forwarding | Premium Freight &amp; Logistics Solutions
        </div>
      </div>
    `,
  });
}
