/**
 * MVP Tracking Data Store
 *
 * In production, replace this with a database query (Sanity, Supabase, etc.)
 * For now, ACJ can update this file to manage shipment statuses.
 *
 * Future phases:
 * - Phase 2: Query Sanity CMS for shipment records
 * - Phase 3: Integrate carrier APIs (Maersk, MSC, etc.) for real-time tracking
 */

export interface TrackingStep {
  status: string;
  date: string;
  completed: boolean;
}

export interface ShipmentData {
  trackingNumber: string;
  status: string;
  origin: string;
  destination: string;
  eta: string;
  method: string;
  timeline: TrackingStep[];
}

// ─── Shipment Records ─────────────────────────────────────────────────
// Add new shipments here as they are booked.
// Update timeline steps as shipments progress.

const shipments: ShipmentData[] = [
  {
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
  {
    trackingNumber: "ACJ-2026-001189",
    status: "Delivered",
    origin: "Guangzhou, China",
    destination: "Durban, South Africa",
    eta: "Delivered Mar 20, 2026",
    method: "Sea Freight",
    timeline: [
      { status: "Booking Confirmed", date: "Feb 5, 2026", completed: true },
      { status: "Cargo Collected", date: "Feb 8, 2026", completed: true },
      { status: "In Transit", date: "Feb 12, 2026", completed: true },
      { status: "Customs Clearance", date: "Mar 15, 2026", completed: true },
      { status: "Out for Delivery", date: "Mar 19, 2026", completed: true },
      { status: "Delivered", date: "Mar 20, 2026", completed: true },
    ],
  },
  {
    trackingNumber: "ACJ-2026-001301",
    status: "Customs Clearance",
    origin: "London, United Kingdom",
    destination: "Cape Town, South Africa",
    eta: "April 2, 2026",
    method: "Air Freight",
    timeline: [
      { status: "Booking Confirmed", date: "Mar 15, 2026", completed: true },
      { status: "Cargo Collected", date: "Mar 17, 2026", completed: true },
      { status: "In Transit", date: "Mar 18, 2026", completed: true },
      { status: "Customs Clearance", date: "Mar 22, 2026", completed: true },
      { status: "Out for Delivery", date: "Pending", completed: false },
      { status: "Delivered", date: "Pending", completed: false },
    ],
  },
];

// ─── Lookup ───────────────────────────────────────────────────────────

const shipmentIndex = new Map(
  shipments.map((s) => [s.trackingNumber.toUpperCase(), s])
);

export function lookupShipment(trackingNumber: string): ShipmentData | null {
  return shipmentIndex.get(trackingNumber.trim().toUpperCase()) || null;
}
