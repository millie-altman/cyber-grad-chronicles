"use client";

import type { ReactNode } from "react";

/* On phones, opening a later step closes the panel above it, which can slide the
   tapped step behind the navbar. This brings it back into view. */
export default function StepTrail({ children }: { children: ReactNode }) {
  return (
    <div className="lp-steps" role="radiogroup" aria-label="Academy modules, in order"
      onChange={event => {
        (event.target as HTMLInputElement).labels?.[0]?.scrollIntoView({ block: "nearest", behavior: "instant" });
      }}>
      {children}
    </div>
  );
}
