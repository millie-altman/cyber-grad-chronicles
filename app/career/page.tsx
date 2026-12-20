import { pageMetadata } from "@/app/pageMetadata";
import Link from "next/link";
import "./career-home.css";

export const metadata = pageMetadata({
  title: "Free Career Guides",
  description:
    "Job seekers and military spouses can learn where to look for work, how to explain career breaks, and how to spot warning signs in remote job listings.",
  alternates: { canonical: "/career" },
});

const militarySpouseResources = [
  { title: "AI Tools", text: "Use practical prompts for resumes, LinkedIn, interviews, career pivots, and portfolio planning.", href: "/military-spouse-hub/career/ai-tools" },
  { title: "Career Breaks", text: "Translate PCS, caregiving, education, and life transitions into an honest career story.", href: "/military-spouse-hub/career/career-breaks" },
  { title: "Federal Jobs", text: "Understand USAJOBS, spouse preference, GS levels, and federal hiring pathways.", href: "/military-spouse-hub/career/federal-jobs" },
  { title: "Job Boards", text: "Find curated boards for military spouses, remote work, fellowships, and cybersecurity.", href: "/military-spouse-hub/career/job-boards" },
  { title: "LinkedIn", text: "Build a portable professional presence and become easier for recruiters to discover.", href: "/military-spouse-hub/career/linkedin" },
  { title: "Relocation Kit", text: "Protect your momentum during PCS with planning tools, timelines, and reset points.", href: "/military-spouse-hub/career/relocation-survival-kit" },
  { title: "Remote Red Flags", text: "Learn how to spot fake jobs, recruiter scams, and suspicious hiring practices.", href: "/military-spouse-hub/career/remote-red-flags" },
];

export default function CareerPage() {
  return (
    <main className="career-page">
      <div className="career-container">
        <Link className="guides-banner" href="/services">
          Looking for personalized help? <strong>View services &rarr;</strong>
        </Link>
      </div>
      <section className="career-section career-military-resources" id="military-spouse-resources">
        <div className="career-container">
          <div className="career-support-heading">
            <h1>Free career guides</h1>
            <p>Explore job searches, career breaks, and resources for military spouses.</p>
          </div>
          <div className="career-support-grid">
            {militarySpouseResources.map((resource) => (
              <article className="career-support-card" key={resource.href}>
                <h3>{resource.title}</h3>
                <p>{resource.text}</p>
                <Link href={resource.href}>Open {resource.title} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
