import Link from "next/link";
import { bundles, offeringId, reviews } from "../../services/offerings";
import "./career-pricing.css";

/* Prices and what's included come from the Services catalog. "parts" are the
   individual services each bundle replaces, so the savings stay correct if a price changes there. */
const tiers = [
  {
    bundle: "Foundation Bundle",
    name: "Foundation",
    summary: "Start with the document every application depends on.",
    parts: ["Resume Review", "LinkedIn Review", "GitHub Review"],
  },
  {
    bundle: "Career Presence Bundle",
    name: "Career Presence",
    summary: "Your whole professional presence, telling one clear story.",
    badge: "Most popular",
    parts: ["Resume Rewrite", "LinkedIn Review", "GitHub Review", "Portfolio Review"],
  },
  {
    bundle: "Complete Career Review",
    name: "Complete Career Review",
    summary: "Everything, reviewed together, with nothing left inconsistent.",
    shortName: "Complete Review",
    parts: ["Resume Rewrite", "LinkedIn Review", "GitHub Review", "Portfolio Review", "Interview Prep Guide"],
  },
];

function find(items: typeof bundles, name: string) {
  const item = items.find(offering => offering.name === name);
  if (!item) throw new Error(`Career pricing: "${name}" is not in the Services catalog.`);
  return item;
}

export default function CareerPricing() {
  return (
    <section className="lp-pricing" aria-labelledby="pricing-title">
      <div className="lp-pricing-wrap">
        <header>
          <p className="lp-eyebrow">Career reviews</p>
          <h2 id="pricing-title">Your experience deserves to be understood.</h2>
          <p>A careful, human review of how you present yourself — with a practical plan for what to fix first.</p>
        </header>
        <ul className="lp-tiers">
          {tiers.map(({ bundle, name, shortName, summary, badge, parts }) => {
            const offering = find(bundles, bundle);
            const separately = parts.reduce((total, part) => total + find(reviews, part).price, 0);
            return (
              <li key={bundle} className="lp-ivory" data-featured={badge ? true : undefined}>
                {badge && <p className="lp-tier-badge">{badge}</p>}
                <p className="lp-eyebrow lp-eyebrow-plain">{parts.length} services in one</p>
                <h3>{name}</h3>
                <p className="lp-tier-price">${offering.price}</p>
                <p className="lp-tier-savings">
                  <strong>Save ${separately - offering.price}</strong> (${separately} if bought separately)
                </p>
                <p>{summary}</p>
                <ul>{offering.includes.map(item => <li key={item}>{item}</li>)}</ul>
                <Link className={`lp-button lp-button-${badge ? "primary" : "secondary"}`}
                  href={`/services#${offeringId(offering)}`}>
                  Choose {shortName ?? name}
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="lp-pricing-note">
          Everything is written and emailed to you within 10 business days of your completed intake form.
        </p>
        <Link className="lp-pricing-single" href="/services#reviews">Only need one? See individual reviews</Link>
      </div>
    </section>
  );
}
