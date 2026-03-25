import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validation";
import { sendBookingNotification } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = bookingSchema.parse(body);

    await sendBookingNotification(data);

    return NextResponse.json(
      { success: true, message: "Booking request received" },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json(
        { success: false, message: "Validation failed", errors: error },
        { status: 400 }
      );
    }
    console.error("Booking API error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
