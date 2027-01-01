import type { ReactNode } from "react";
import Image from "next/image";
import "./section-intro.css";

/* A section's opening text with artwork that fades into the section's own color.
   The artwork is decorative, so screen readers skip it. */
export default function SectionIntro({ art, artSide = "right", children }: {
  art: string; artSide?: "left" | "right"; children: ReactNode;
}) {
  return (
    <div className="lp-intro" data-art={artSide}>
      <div className="lp-intro-art">
        <Image src={art} alt="" fill sizes="(max-width: 1000px) 100vw, 68vw" />
      </div>
      <div className="lp-intro-content">{children}</div>
    </div>
  );
}
