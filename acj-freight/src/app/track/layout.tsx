import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Track Your Shipment",
  description:
    "Track your ACJ Freight Forwarding shipment in real time. Enter your tracking number for live status updates, estimated delivery dates, and shipment timeline.",
};

export default function TrackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
