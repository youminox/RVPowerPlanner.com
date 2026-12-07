"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT } from "@/lib/site";

interface AdSenseSlotProps {
  slot?: string;
  format?: "auto" | "fluid";
  layout?: "in-article";
  className?: string;
}

export default function AdSenseSlot({
  slot = "auto",
  format = "fluid",
  layout = "in-article",
  className = "",
}: AdSenseSlotProps) {
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    try {
      const adsbygoogle = (window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle;
      if (adsbygoogle) {
        adsbygoogle.push({});
        pushed.current = true;
      }
    } catch {
      // AdSense script not ready or ad blocker active
    }
  }, []);

  return (
    <div className={`adsense-container my-6 ${className}`} aria-hidden="true">
      <ins
        className="adsbygoogle"
        style={{ display: "block", textAlign: "center", minHeight: "0px" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot !== "auto" ? slot : undefined}
        data-ad-layout={layout}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
