import { NextResponse } from "next/server";

// Demo tracking data — in production, this would query a database or carrier API
const DEMO_SHIPMENTS: Record<string, object> = {
  "ACJ-2026-001234": {
    trackingNumber: "ACJ-2026-001234",
    status: "In Transit",
    origin: "Shanghai, China",
    destination: "Johannesburg, South Africa",
    eta: "April 12, 2026",
    method: "Sea Freight",
    timeline: [
      { status: "Booking Confirmed", date: "Mar 10, 2026", completed: true },
      { status: "Cargo Collected", date: "Mar 14, 2026", completed: true },
      { status: "In Transit", date: "Mar 18, 2026", completed: true },
      { status: "Customs Clearance", date: "Pending", completed: false },
      { status: "Out for Delivery", date: "Pending", completed: false },
      { status: "Delivered", date: "Pending", completed: false },
    ],
  },
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { trackingNumber } = body;

    if (!trackingNumber) {
      return NextResponse.json(
        { success: false, message: "Tracking number is required" },
        { status: 400 }
      );
    }

    const shipment = DEMO_SHIPMENTS[trackingNumber.toUpperCase()];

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
