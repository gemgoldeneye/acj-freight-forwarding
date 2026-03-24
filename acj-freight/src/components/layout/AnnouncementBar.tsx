"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-dark text-white/90 text-sm py-2.5 px-4 relative z-50">
      <div className="container-premium flex items-center justify-center gap-2">
        <span className="text-gold font-medium">New:</span>
        <span>
          Consolidated sea freight now available —{" "}
          <a
            href="/rates"
            className="text-gold underline underline-offset-2 hover:text-gold-light transition-colors"
          >
            Get a quote today
          </a>
        </span>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-1"
          aria-label="Dismiss announcement"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
