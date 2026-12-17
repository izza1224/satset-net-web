"use client";

import { useEffect } from "react";
import { trackVisitorEvent } from "@/lib/site-service";

export default function VisitorTracker() {
  useEffect(() => {
    trackVisitorEvent({
      type: "page_view",
      targetLabel: "home_landing",
    });
  }, []);

  return null;
}
