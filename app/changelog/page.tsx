import { pageMetadata } from "@/app/pageMetadata";
import Link from "next/link";
import LocalBanner from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ChangelogExplorer from "./ChangelogExplorer";
import { siteUpdates, type ChangelogItem } from "./siteUpdates";
import "../home.css";

export const metadata = pageMetadata({
  title: "Site Updates and Changelog",
  description:
    "Returning readers can see what has changed on Cyber Grad Chronicles, explore recent improvements, and learn which updates are planned for the site.",
  alternates: { canonical: "/changelog" },
});

const planned: ChangelogItem[] = [
  { date: "Coming next", title: "Digital Twin", description: "A connected, interactive view of the founder story, credentials, projects, research, and career direction behind the Chronicles.", href: "/next-chapter#next-01", items: ["Interactive profile", "Career timeline", "Connected proof", "Archive navigation"] },
  { date: "Coming next", title: "Career Roadmap", description: "A guided path connecting learning, credentials, projects, applications, and interviews to practical career direction.", href: "/next-chapter#next-07", items: ["Starting points", "Career milestones", "Multiple pathways", "Recommended resources"] },
  { date: "Coming next", title: "Academy Quizzes & Practice", description: "Low-pressure knowledge checks and scenario-based practice for building confidence through repetition.", href: "/next-chapter#next-03", items: ["Lesson checks", "Scenario questions", "Practice modes", "Progress indicators"] },
  { date: "Coming next", title: "Academy Achievements", description: "Visible milestones for lessons, quizzes, labs, projects, and consistent learning progress.", href: "/next-chapter#next-04", items: ["Learning markers", "Project milestones", "Progress record", "Shareable proof"] },
  { date: "Coming next", title: "Research Intelligence", description: "A deeper research experience connecting intelligence files, technical projects, sources, and practical takeaways.", href: "/next-chapter#next-06", items: ["Intelligence products", "Research collections", "Analyst notes", "Archive discovery"] },
  { date: "Coming next", title: "Community & Connection", description: "More resources, stories, and shared momentum for learners, career changers, military spouses, and early-career professionals.", href: "/next-chapter#next-08", items: ["Resource collections", "Community stories", "Career transition", "Shared momentum"] },
];

export default function ChangelogPage() {
  return <><LocalBanner /><main className="home-page cg-changelog-page"><section className="cg-changelog-hero"><p className="cg-eyebrow">The archive of progress</p><h1>What&apos;s New</h1><p>Follow the ideas, improvements, and small decisions shaping Cyber Grad Chronicles over time.</p></section><ChangelogExplorer updates={siteUpdates} planned={planned} /><div className="cg-changelog-back"><Link href="/" className="cg-btn secondary">Back to the homepage</Link></div></main><Footer /></>;
}
