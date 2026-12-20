import { pageMetadata } from "@/app/pageMetadata";
import Link from "next/link";
import Navbar from "../../components/layout/Navbar";
import BookingLink from "../../components/BookingLink";
import Footer from "../../components/layout/Footer";
import { addons, carePlan, packages } from "./catalog";
import "./websites.css";

const url = "https://cybergradchronicles.com/services/websites";

export const metadata = pageMetadata({
  title: "Website Services for Cybersecurity Professionals and Small Businesses",
  description: "Compare custom websites from $249, from cybersecurity portfolios to business sites with booking, payments and AI. Explore audits and monthly care.",
  alternates: { canonical: url },
});

const schema = {
  "@context": "https://schema.org",
  "@graph": packages.map(({ name, description, price }) => ({
    "@type": "Service",
    name,
    description,
    provider: { "@type": "Organization", name: "Cyber Grad Chronicles" },
    offers: { "@type": "Offer", price, priceCurrency: "USD", url },
  })),
};

type Service = (typeof packages)[number] | (typeof addons)[number] | typeof carePlan;

function ServiceCard({ item }: { item: Service }) {
  const monthly = item === carePlan;
  const action = monthly ? "Subscribe" : "Buy now";
  return (
    <article className="card web-offer">
      <h3>{item.name}</h3>
      <p className="web-price">
        ${item.price.toLocaleString("en-US")}{monthly && <small>/month</small>}
      </p>
      <p>{item.description}</p>
      {"consult" in item ? (
        <div className="web-action">
          <small>50% deposit to start, 50% at launch.</small>
          <BookingLink label={`Book a free consult for ${item.name}`}>
            Book a free consult
          </BookingLink>
        </div>
      ) : item.href?.trim() ? (
        <div className="web-action">
          <a href={item.href.trim()} aria-label={`${action} - ${item.name}`}>{action}</a>
        </div>
      ) : null}
    </article>
  );
}

export default function WebsiteServicesPage() {
  return (
    <>
      <Navbar />
      <main className="page-shell website-services">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <header>
          <p className="eyebrow">Design &amp; development</p>
          <h1>Website Services</h1>
          <p className="section-subtitle">
            Showcase your cybersecurity projects or give clients a place to book,
            pay, and get answers. Choose a new build or improve a site you already own.
          </p>
        </header>
        <section>
          <h2>Website packages</h2>
          <div className="web-grid web-packages">
            {packages.map(item => <ServiceCard key={item.name} item={item} />)}
          </div>
        </section>
        <section>
          <h2>Add-ons</h2>
          <div className="web-grid">
            {addons.map(item => <ServiceCard key={item.name} item={item} />)}
          </div>
        </section>
        <section className="web-care">
          <h2>Ongoing support</h2>
          <ServiceCard item={carePlan} />
        </section>
        <section className="web-faq">
          <h2>Frequently asked questions</h2>
          <details>
            <summary>How long does a website take?</summary>
            <p>Allow about 1-2 weeks for a Cyber Portfolio Site, 2 weeks for Starter,
              3-4 weeks for Pro, 4-5 weeks for Website + Workflows, and 5-6 weeks
              for Website + Workflows + AI.</p>
          </details>
          <details>
            <summary>What do you need from me?</summary>
            <p>Share your goals, audience, page copy, images, and domain details.
              For a portfolio, include your resume and project links. For a business
              site, list the services you offer and the tools you use for booking or payments.</p>
          </details>
          <details>
            <summary>When do I pay a deposit?</summary>
            <p>Website Pro and both Workflows packages start with a free consultation.
              I invoice 50% to start and the remaining 50% at launch.</p>
          </details>
          <details>
            <summary>Can I get a refund?</summary>
            <p>Read the <a href="#refund-policy">website project refund policy</a> before booking.</p>
          </details>
          <div id="refund-policy">
            <h3>Website project refund policy</h3>
            <p>You get a full refund before the kickoff call. After kickoff, the deposit
              is non-refundable, and bugs reported within 30 days of launch are fixed free.
              Read the full <Link href="/refund-policy">Refund Policy</Link>, or{" "}
              <Link href="/connect">contact me</Link> with questions.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
