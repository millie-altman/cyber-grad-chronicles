import "./proof-strip.css";

const proof = [
  "3.95 GPA",
  "CompTIA Security+",
  "IT Operations",
  "AI Application Developer",
  "WiCyS",
  "GKI Honour Society",
  "NSLS",
  "Built from rural Alaska → Wisconsin",
];

/* Enough copies to fill very wide screens. Must match --copies in proof-strip.css. */
const copies = 6;

export default function ProofStrip() {
  /* Focusable so keyboard users can pause it. */
  return (
    <section className="lp-proof" aria-label="Founder’s background" tabIndex={0}>
      <div className="lp-proof-track">
        {/* Screen readers get the list once; the other copies are only for the animation. */}
        {Array.from({ length: copies }, (_, copy) => (
          <ul key={copy} aria-hidden={copy > 0 ? true : undefined}>
            {proof.map(item => <li key={item}>{item}</li>)}
          </ul>
        ))}
      </div>
    </section>
  );
}
