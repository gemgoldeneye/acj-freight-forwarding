import { NextResponse } from "next/server";
import { lookupShipment } from "@/lib/tracking";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { trackingNumber } = body;

    if (!trackingNumber || typeof trackingNumber !== "string") {
      return NextResponse.json(
        { success: false, message: "Tracking number is required" },
        { status: 400 }
      );
    }

    const shipment = lookupShipment(trackingNumber);

    if (!shipment) {
      return NextResponse.json(
        { success: false, message: "Shipment not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: shipment },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
