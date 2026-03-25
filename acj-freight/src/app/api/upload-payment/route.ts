import { NextResponse } from "next/server";
import { sendPaymentNotification } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const fullName = formData.get("fullName") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const bookingRef = formData.get("bookingRef") as string;
    const paymentMethod = formData.get("paymentMethod") as string;
    const amount = formData.get("amount") as string;
    const paymentDate = formData.get("paymentDate") as string;
    const notes = formData.get("notes") as string;
    const file = formData.get("file") as File | null;

    if (!fullName || !email || !bookingRef || !file) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, message: "Invalid file type. Accepted: PDF, JPG, PNG" },
        { status: 400 }
      );
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, message: "File too large. Maximum: 10MB" },
        { status: 400 }
      );
    }

    // TODO: Upload file to Vercel Blob or Cloudinary for persistent storage
    // For now, file data is received but not stored — email notification is sent

    await sendPaymentNotification({
      fullName,
      email,
      phone,
      bookingRef,
      paymentMethod,
      amount,
      paymentDate,
      fileName: file.name,
      notes,
    });

    return NextResponse.json(
      { success: true, message: "Payment proof received" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Payment upload API error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
