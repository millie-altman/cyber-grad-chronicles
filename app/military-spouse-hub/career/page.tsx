import { pageMetadata } from "@/app/pageMetadata";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import Link from "next/link";
import "../military-spouse-hub.css";
import "../where-to-start/where-to-start.css";

export const metadata = pageMetadata({
  title: "Military Spouse Career Guides",
  description: "Explore nine guides for military spouses on finding jobs, preparing applications, and keeping a career going through moves and breaks.",
  alternates: { canonical: "/military-spouse-hub/career" },
});

const guides = [
  {
    slug: "ai-tools",
    title: "AI Tools",
    description: "Military spouses exploring a career change can try AI prompts for resumes, LinkedIn profiles, and interviews and learn how to review the results themselves."
  },
  {
    slug: "career-breaks",
    title: "Career Breaks",
    description: "Military spouses returning to work can learn how to discuss gaps caused by relocation or caregiving and identify evidence of growth during a career break."
  },
  {
    slug: "federal-jobs",
    title: "Federal Jobs",
    description: "Military spouses considering federal employment can learn how federal hiring works, what application terms mean, and where to begin a USAJOBS search."
  },
  {
    slug: "interview-prep",
    title: "Interview Prep",
    description: "Military spouses preparing for interviews can learn how to choose examples, explain career changes, and practice answers to questions about cybersecurity roles."
  },
  {
    slug: "job-boards",
    title: "Job Boards",
    description: "Military spouses can explore job boards and fellowships, learn how to research openings, and look for work that can continue through future moves."
  },
  {
    slug: "linkedin",
    title: "LinkedIn",
    description: "Military spouses can learn how to explain relocations and career changes on LinkedIn and show recruiters how their experience fits a target role."
  },
  {
    slug: "relocation-survival-kit",
    title: "Relocation Survival Kit",
    description: "Military spouses preparing for a PCS move can learn how to plan a job search around housing changes, family needs, and the demands of relocation."
  },
  {
    slug: "remote-red-flags",
    title: "Remote Red Flags",
    description: "Military spouses looking for flexible work can learn how to spot fake remote jobs, check suspicious offers, and protect their information during a search."
  },
  {
    slug: "resume",
    title: "Resume",
    description: "Military spouses can learn how to organize a resume around relevant skills and explain volunteer work, frequent moves, and changes in career direction."
  }
];

export default function MilitarySpouseCareerPage() {
  return (
    <>
      <Navbar />
      <main className="msh-page where-start-page">
        <section className="where-path-section">
          <header className="msh-section-heading">
            <Link className="msh-eyebrow" href="/military-spouse-hub">Military Spouse Hub</Link>
            <h1>Career Guides</h1>
          </header>
          <div className="where-path-grid">
            {guides.map(({ slug, title, description }) => (
              <Link key={slug} className="where-path-card" href={`/military-spouse-hub/career/${slug}`}>
                <h2>{title}</h2>
                <p>{description}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
