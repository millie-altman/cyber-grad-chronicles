import { pageMetadata } from "@/app/pageMetadata";
import { Gift, Sparkles, Target } from "lucide-react";
import Link from "next/link";
import LocalBanner from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "../home.css";

export const metadata = pageMetadata({
  title: "My Journey Dashboard",
  description:
    "Find career resources, free resume templates, AI career prompts, and portfolio walkthroughs in one place. No account needed.",
});

export default function MyJourneyPage() {
  return (
    <>
      <LocalBanner />
      <main className="home-page cg-dashboard-page">
        <section className="cg-command-center" aria-labelledby="command-center-heading">
          <div className="cg-command-heading">
            <div>
              <p className="cg-command-brand">Cyber Grad Chronicles</p>
              <h1 id="command-center-heading">Your Command Center</h1>
            </div>
            <Sparkles className="cg-command-sparkle" aria-hidden="true" />
          </div>

          <section className="cg-module-card" aria-labelledby="module-heading">
            <div className="cg-module-heading">
              <div>
                <p className="cg-eyebrow">Progress tracking</p>
                <h2 id="module-heading">Saved progress is still being built.</h2>
              </div>
            </div>
            <p className="cg-module-note">For now, everything here is open to everyone. You don&apos;t need an account, and this page doesn&apos;t save your progress yet.</p>
          </section>

          <div className="cg-command-actions">
            <Link href="/career" className="cg-command-card">
              <Target size={23} strokeWidth={1.7} aria-hidden="true" />
              <h2>Career Path</h2>
              <p>Explore your next milestone</p>
              <span>Continue →</span>
            </Link>
            <Link href="/my-journey/rewards" className="cg-command-card">
              <Gift size={23} strokeWidth={1.7} aria-hidden="true" />
              <h2>Rewards</h2>
              <p>Free resume templates, AI prompts and project walkthroughs</p>
              <span>Open rewards →</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
