import { pageMetadata } from "@/app/pageMetadata";
import Link from "next/link";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { offeringId, reviews, bundles, sites, extras, care, type Offering } from "./offerings";
import { faqCategories } from "./faq";
import "./services.css";

export const metadata = pageMetadata({
  title: "Career and Website Services",
  description: "Compare career reviews, resume rewrites, interview guides, website packages and monthly website care.",
  alternates: { canonical: "/services" },
});

function Cards({ items }: { items: Offering[] }) {
  return (
    <div className="offer-grid">
      {items.map(item => {
        const href = item.href?.trim();
        return (
          <article className="card offer" id={offeringId(item)} key={item.name}>
            <h3>{item.name}</h3>
            <p className="offer-price">${item.price.toLocaleString("en-US")}{item.monthly && <small>/month</small>}</p>
            <p>{item.description}</p>
            <ul>{item.includes.map(point => <li key={point}>{point}</li>)}</ul>
            {href ? (
              <a className="offer-action" href={href} aria-label={`Buy ${item.name}`}>Buy</a>
            ) : (
              <Link className="offer-action" href="/connect" aria-label={`Book a free call about ${item.name}`}>Book a free call</Link>
            )}
          </article>
        );
      })}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="page-shell service-catalog">
        <h1>Services</h1>
        <p className="services-crosslink">
          Looking for a custom AI application, automation or web app?{" "}
          <Link href="/services/ai-development">See AI &amp; web development <span aria-hidden="true">&rarr;</span></Link>
        </p>
        <section id="reviews">
          <h2>Career Reviews</h2>
          <Cards items={reviews} />
        </section>
        <section id="bundles">
          <h2>Career Bundles</h2>
          <p>Founding client? Use code <strong>FOUNDING50</strong> at checkout for 50% off (5 spots)</p>
          <Cards items={bundles} />
        </section>
        <section id="websites">
          <h2>Website Packages</h2>
          <p>Website Pro and both Workflows packages require a 50% deposit to start, with the balance due at launch.</p>
          <Cards items={sites} />
          <h3 className="extras-title">Website add-ons</h3>
          <Cards items={extras} />
        </section>
        <section id="care">
          <h2>Website Care Plan</h2>
          <Cards items={[care]} />
        </section>
        <section id="faq">
          <h2>FAQ</h2>
          {faqCategories.map(category => (
            <details key={category.id} id={category.id}>
              <summary>{category.title}</summary>
              {category.questions.map(({ question, answer, link }) => (
                <div key={question}>
                  <h3>{question}</h3>
                  <p>
                    {answer}
                    {link && <> <Link href={link.href}>{link.label}</Link></>}
                  </p>
                </div>
              ))}
            </details>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
