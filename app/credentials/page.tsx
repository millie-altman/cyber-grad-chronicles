import { pageMetadata } from "@/app/pageMetadata";
import Link from "next/link";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "./credentials.css";

export const metadata = pageMetadata({
  title: "Millie Altman’s IT Credentials",
  description:
    "Employers and collaborators can review Millie Altman’s experience, education, technical skills, and projects in IT operations, cybersecurity, AI, and software.",
  alternates: { canonical: "/credentials" },
});

const experience = [
  {
    title: "Founder",
    company: "Cyber Grad Chronicles",
    dates: "2026–Present",
    highlights: [
      "Built and maintain the Cyber Grad Chronicles platform with Next.js and TypeScript.",
      "Develop cybersecurity lessons and hands-on labs for learners entering the field.",
      "Publish threat intelligence research, AI security projects, and career reflections.",
    ],
  },
  {
    title: "IT Operations Coordinator",
    company: "Brice Inc.",
    location: "Fairbanks, Alaska",
    dates: "2026",
    highlights: [
      "Consolidated tracking for 50+ Starlink devices and built internal tools to manage equipment and accounts.",
      "Coordinated device purchasing, deployment, tracking, and retirement across 10+ subsidiaries.",
      "Standardized documentation and data entry for software administration, licensing, and vendor coordination.",
    ],
  },
];

const certifications = [
  {
    title: "B.S. Cybersecurity",
    type: "Degree",
    detail: "3.95 GPA · Summa cum laude",
    link: "https://www.parchment.com/lp/award/a869175a-334a-4a78-8bd9-ea7a4b437736",
  },
  {
    title: "CompTIA Security+",
    type: "Verified",
    link: "https://www.credly.com/badges/e46844d0-12ec-438f-a86b-2ee6e5a9b77a/public_url",
  },
  {
    title: "Google Cybersecurity Certificate",
    type: "Verified",
    link: "https://www.coursera.org/account/accomplishments/professional-cert/T7S9WKQBXUES",
  },
  {
    title: "NCAE-Cyber Defense",
    type: "Verified",
    link: "https://www.credly.com/badges/6b08e170-fc93-4d72-bd78-8fc296403ea7/public_url",
  },
  {
    title: "Microsoft Office Specialist",
    type: "Verified",
    link: "https://www.credly.com/badges/ecd18267-0425-4f74-ab58-d12851f41b90/public_url",
  },
  {
    title: "Cybersecurity Certificate - AMU",
    type: "Completed",
  },
  {
    title: "Cybercrime Certificate - AMU",
    type: "Completed",
  },
  {
    title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents",
    type: "Completed · Udemy",
    link: "https://ude.my/UC-d955cd12-b3e2-4834-bbb3-620b54377cd2",
  },
  {
    title: "AI Leader: Generative AI & Agentic AI for Leaders & Founders",
    type: "Completed · Udemy",
    link: "https://ude.my/UC-64f70ca2-5a9d-41f1-8b03-287260cf16a1",
  },
  {
    title: "AI Builder: Create Agents, Voice Agents & Automations in n8n",
    type: "Completed · Udemy",
    link: "https://ude.my/UC-b22cd92b-29c8-40cb-809b-4ef05db4fcbf",
  },
  {
    title: "AI Coder: Complete Claude Code & Coding Agents Course",
    type: "Completed · Udemy",
    link: "https://ude.my/UC-e2362499-d7cf-4c21-98e7-c5a0f96eb29e",
  },
  {
    title: "AI-Powered IT Operations and Infrastructure",
    type: "Completed · Udemy",
    link: "https://ude.my/UC-a26c2bea-775d-492b-89c5-96e62ce51892",
  },
  {
    title: "Microsoft Azure Fundamentals (AZ-900)",
    type: "In Progress",
  },
  {
    title: "CompTIA CySA+",
    type: "In Progress",
  },
];

const professionalMemberships = [
  {
    title: "National Society of Leadership and Success (NSLS)",
    affiliation: "American Military University Alumni Chapter",
    type: "Member",
    description:
      "Pursuing leadership development, mentorship, and professional networking to support my continued growth in technology and the development of Cyber Grad Chronicles.",
  },
  {
    title: "Women in CyberSecurity (WiCyS)",
    affiliation: "Professional Membership",
    type: "Member",
    description:
      "Connected to a global community supporting the recruitment, retention, and advancement of women in cybersecurity.",
  },
  {
    title: "Golden Key International Honour Society",
    affiliation: "Academic Honor Society",
    type: "Member",
    description:
      "Recognized for academic excellence while completing a Bachelor of Science in Cybersecurity at American Military University.",
  },
];

const projects = [
  {
    title: "ThreatLens",
    tag: "Cyber Threat Intelligence & Agentic AI",
    description:
      "AI-assisted vulnerability intelligence platform with automated data collection, analysis, human review, and publishing.",
    skills: "Python · APIs · CTI · AI · Security Testing",
    status: "MVP completed",
    link: "https://github.com/millie-altman/threat-lens",
  },
  {
    title: "Cognitive OS",
    tag: "Software & Product Engineering",
    description:
      "Personal workflow management system designed to simplify complex tasks, organization, and decision-making.",
    skills: "Application Development · UX/UI · System Design",
    status: "Working prototype",
  },
  {
    title: "Cyber Grad Chronicles",
    tag: "Full-Stack Development",
    description:
      "Independently developed cybersecurity education, research, and professional development platform.",
    skills: "Next.js · TypeScript · Authentication · Deployment",
    status: "Live platform",
    link: "https://github.com/millie-altman/cyber-grad-chronicles",
  },
  {
    title: "Cybersecurity Toolkit",
    tag: "Cybersecurity Foundations",
    description:
      "Collection of Python security tools and practical research demonstrating foundational defensive security capabilities.",
    skills: "Python · Phishing Analysis · OSINT · CTI",
    status: "Project collection",
    link: "https://github.com/millie-altman/python-security-tools",
  },
];

const skillGroups = [
  {
    title: "IT Operations",
    skills: ["Systems Administration", "Device Lifecycle Management", "Software Administration", "Technical Troubleshooting"],
  },
  {
    title: "Threat Intelligence",
    skills: ["Threat Actor Research", "OSINT", "MITRE ATT&CK", "Ransomware Analysis"],
  },
  {
    title: "Security Operations",
    skills: ["Incident Triage", "Phishing Analysis", "Wazuh", "Sysmon", "Wireshark"],
  },
  {
    title: "Software Engineering & AI",
    skills: ["Python", "TypeScript", "Next.js", "API Integration", "AI-assisted Workflows"],
  },
];

const selectedWritings = [
  {
    title: "The Opportunity Finally Came",
    description:
      "What changed when years of building proof became my first professional IT opportunity.",
    link: "/research/opportunity-finally-came",
  },
  {
    title: "Proof Before Permission",
    description:
      "Why I stopped waiting to be chosen and started building visible evidence of what I could do.",
    link: "/research/building-proof-before-opportunity",
  },
  {
    title: "The CTI Research Workbench",
    description:
      "How I built a hands-on environment for threat intelligence, ATT&CK mapping, detection, and adversary analysis.",
    link: "/research/cti-research-lab",
  },
  {
    title: "Building from the Interior",
    description:
      "A reflection on building a cybersecurity career from Fairbanks, Alaska, and documenting the work anyway.",
    link: "/research/building-from-alaska",
  },
];

export default function CredentialsPage() {
  return (
    <>
      <Navbar />

      <main className="credentials-page">
        {/* HERO */}
        <section className="credentials-hero">
          <div className="credentials-overlay" />

          <div className="credentials-hero-copy">
            <p className="credentials-eyebrow">
              Credentials • Experience • Proof
            </p>

            <h1>
              Intelligence is built.
              <span>Resilience is earned.</span>
            </h1>

            <div className="credentials-title-line" />

            <p>
              My work in IT operations, cybersecurity, AI, and software engineering.
            </p>

            <div className="credentials-actions">
              <a
                href="https://github.com/millie-altman"
                target="_blank"
                rel="noopener noreferrer"
                className="credentials-btn primary"
              >
                View GitHub
              </a>

              <Link href="/connect" className="credentials-btn secondary">
                Connect With Me
              </Link>
            </div>
          </div>
        </section>

        <section className="credential-section">
          <div className="credential-section-heading">
            <h2><span>01.</span> Professional Overview</h2>
            <p>
              As founder of Cyber Grad Chronicles, I build software, publish
              cybersecurity research, and develop practical learning resources.
              I draw on my experience in IT operations in Fairbanks, Alaska,
              and I&rsquo;m exploring job opportunities in Wisconsin.
            </p>
          </div>
        </section>

        <section className="credential-section">
          <div className="credential-section-heading">
            <h2><span>02.</span> Professional Experience</h2>
          </div>
          <div className="experience-timeline">
            {experience.map((role) => (
              <article className="experience-dossier" key={role.company + role.dates}>
                <div className="experience-dossier-sidebar">
                  <p className="credential-tag">{role.dates}</p>

                  <h3>{role.title}</h3>

                  <p className="experience-company">
                    {role.company}
                    {role.location && <><br />{role.location}</>}
                  </p>
                </div>

                <div className="experience-dossier-main">
                  <ul className="experience-highlights">
                    {role.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="credentials-actions">
            <a
              href="https://drive.google.com/file/d/1_MLDOZMFEYXnMMvU65HtnbKzNmOqDkcQ/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="credentials-btn primary"
            >
              View Resume
            </a>
          </div>
        </section>

        <section className="credential-section">
          <div className="credential-section-heading">
            <h2><span>03.</span> Education &amp; Credentials</h2>
          </div>
          <div className="credential-list">
            {certifications.map((item) => (
              <article className="credential-row" key={item.title}>
                <div>
                  <p className="credential-tag">{item.type}</p>
                  <h3>{item.title}</h3>
                  {item.detail && <p>{item.detail}</p>}
                </div>

                {item.link && (
                  <a
                    href={item.link}
                    aria-label={`Verify ${item.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify →
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="credential-section">
          <div className="credential-section-heading">
            <h2><span>04.</span> Technical Competencies</h2>
          </div>
          <div className="skill-group-grid">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>

                <div className="skills-cloud">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="credential-section">
          <div className="credential-section-heading">
            <p className="credentials-eyebrow">Applied Knowledge &amp; Engineering</p>

            <h2><span>05.</span> Featured Projects</h2>

            <p>
              Bridging cybersecurity foundations, software development, and
              intelligent systems through hands-on engineering.
            </p>
          </div>

          <div className="project-showcase">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <h3>{project.title}</h3>
                <p className="credential-tag">{project.tag}</p>
                <p>{project.description}</p>
                <p className="project-skills">{project.skills}</p>
                <div className="card-links">
                  <span>{project.status}</span>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View project: ${project.title} on GitHub`}
                    >
                      View project <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className="card-links project-collection">
            <a
              href="https://github.com/millie-altman/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore the Intelligence Collection
            </a>
          </div>

          <details className="project-writing">
            <summary>Selected Writing</summary>
            <div className="writing-list">
              {selectedWritings.map((post) => (
                <Link
                  href={post.link}
                  className="writing-row"
                  key={post.title}
                >
                  <div>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                  </div>

                  <span>Read →</span>
                </Link>
              ))}
            </div>
          </details>
        </section>

        <section className="credential-section">
          <div className="credential-section-heading">
            <h2><span>06.</span> Awards &amp; Professional Affiliations</h2>
          </div>
          <div className="credential-list">
            {professionalMemberships.map((membership) => (
              <article className="credential-row" key={membership.title}>
                <div>
                  <p className="credential-tag">{membership.type}</p>
                  <h3>{membership.title}</h3>
                  <p>{membership.affiliation}</p>
                  <p>{membership.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
