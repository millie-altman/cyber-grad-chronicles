import { pageMetadata } from "@/app/pageMetadata";
import Link from "next/link";
import CareerCheckout from "../../components/career/CareerCheckout";

export const metadata = pageMetadata({
  title: "GitHub Review",
  alternates: { canonical: "/career/github-review" },
  description: "Get feedback on your GitHub profile and up to five priority repositories.",
});

export default function GitHubReviewPage() {
  return (
    <main className="career-page">
      <section className="career-purchase career-section" id="purchase">
        <div className="career-container career-purchase-grid">
          <div className="career-purchase-content">
            <Link className="career-back-link" href="/career">Back to Career Intelligence</Link>
            <h1>GitHub Review</h1>
            <p>
              Get feedback on how your profile, repositories, and READMEs
              show employers what you built and how you solved problems.
            </p>
          </div>
          <aside className="career-purchase-card">
            <div className="career-purchase-card-header">
              <div>
                <p>GitHub Review</p>
                <span>One-time purchase</span>
              </div>
            </div>
            <p>Includes one GitHub profile and up to five priority repositories.</p>
            <CareerCheckout href={process.env.NEXT_PUBLIC_STRIPE_GITHUB_REVIEW} label="GitHub Review" />
          </aside>
        </div>
      </section>
    </main>
  );
}
