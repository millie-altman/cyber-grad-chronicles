import Link from "next/link";
import "./journey.css";

const timeline = [
  {
    year: "Now",
    title: "Leading Cyber Grad Chronicles",
    text: "After leaving my IT Operations Coordinator role in Fairbanks, I’m focused on growing Cyber Grad Chronicles and exploring job opportunities in Wisconsin.",
  },
  {
    year: "Looking ahead",
    title: "Graduate school in Germany",
    text: "I plan to pursue a master’s in Germany and build a career in Europe focused on threat intelligence and cybercrime.",
  },
  {
    year: "August 2026",
    title: "My first IT role",
    text: "I accepted an IT Operations Coordinator position in Fairbanks, Alaska.",
  },
  {
    year: "2026",
    title: "Graduation",
    text: "I earned my B.S. in Cybersecurity, graduating summa cum laude.",
  },
  {
    year: "2024–2026",
    title: "Building a portfolio from Alaska",
    text: "I published threat briefs, built Python tools, and started Cyber Grad Chronicles to document my work.",
  },
  {
    year: "August 2024",
    title: "Starting my degree",
    text: "I began studying cybersecurity with a concentration in cybercrime.",
  },
  {
    year: "August 2023",
    title: "Military spouse life",
    text: "I got married and began learning how to adapt to military life.",
  },
  {
    year: "July 2023",
    title: "Moving to Alaska",
    text: "I settled into a new community and a different pace of life.",
  },
];

const reflections = [
  {
    title: "I Moved Across the Country for My Career. Four Days Later, I Was Flying Home.",
    text: "What a short-lived move from Alaska to Utah taught me about ambition, boundaries, and changing direction.",
    link: "/research/moved-across-the-country",
  },
  {
    title: "Proof Before Permission",
    text: "Why I stopped waiting to be chosen and started building visible evidence through labs, research, projects, and public work.",
    link: "/research/building-proof-before-opportunity",
  },
  {
    title: "The Portable Career",
    text: "How relocation, military spouse life, and rebuilding shaped the kind of career I wanted to create.",
    link: "/research/military-spouse-cybersecurity",
  },
];

export default function FounderJourney() {
  return (
    <>
      <section className="about-wrap about-section" id="founders-journey" tabIndex={-1}>
        <header>
          <p className="about-label">Milestones</p>
          <h2>Founder&rsquo;s Journey</h2>
          <div className="journey-map" aria-hidden="true" />
          <blockquote>You can never fail if you do not stop trying.</blockquote>
          <details className="journey-note">
            <summary>My first opportunity in IT</summary>
            <p>
              The labs, research, certifications, projects, applications, and
              hours spent building from Alaska eventually led to my first
              professional IT role in Fairbanks.
            </p>
            <p>
              That role taught me how systems, vendors, devices, budgets,
              and security decisions connect inside an organization.
            </p>
            <Link href="/research/opportunity-finally-came">Read the full story &rarr;</Link>
          </details>
        </header>

        <ol className="journey-timeline">
          {timeline.map((item) => (
            <li key={item.title}>
              <span>{item.year}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-wrap about-section" id="career-journal" tabIndex={-1}>
        <header>
          <p className="about-label">Personal reflections</p>
          <h2>Career Journal</h2>
          <p>
            Three reflections on building a portfolio, moving for work,
            and deciding when to change course.
          </p>
        </header>
        <ul className="journey-reading">
          {reflections.map((post) => (
            <li key={post.link}>
              <Link href={post.link}>
                <div>
                  <h3>{post.title}</h3>
                  <p>{post.text}</p>
                </div>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
