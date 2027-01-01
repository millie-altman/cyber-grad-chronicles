import { brandedTitle, pageMetadata } from "@/app/pageMetadata";
import { firstLessonHref } from "./components/layout/firstLesson";
import { landingTheme } from "./components/layout/fonts";
import "./components/layout/palette.css";
import "./components/home/tokens.css";
import "./components/home/links.css";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/home/Hero";
import ProofStrip from "./components/home/ProofStrip";
import PathPicker from "./components/home/PathPicker";
import ChronicleConsole from "./components/home/ChronicleConsole";
import AcademyPath from "./components/home/AcademyPath";
import ResearchBriefs from "./components/home/ResearchBriefs";
import Community from "./components/home/Community";
import CareerPricing from "./components/home/CareerPricing";
import Founder from "./components/home/Founder";
import FinalCta from "./components/home/FinalCta";
import Footer from "./components/layout/Footer";

const title = "Cybersecurity Lessons and Career Help";
const description =
  "Learn cybersecurity basics, read real research, and turn your experience into a career. Made for beginners, career changers, military spouses, and rural learners.";

export const metadata = {
  ...pageMetadata({ title, description, alternates: { canonical: "/" } }),
  title: { absolute: brandedTitle(title) },
  twitter: { card: "summary_large_image", title: brandedTitle(title), description },
};

export default function LandingPage() {
  return (
    <div className={landingTheme}>
      <a className="lp-skip" href="#content">Skip to content</a>
      <Navbar />
      <main className="lp" id="content" tabIndex={-1}>
        <Hero lessonHref={firstLessonHref} />
        <ProofStrip />
        <PathPicker lessonHref={firstLessonHref} />
        <ChronicleConsole />
        <AcademyPath lessonHref={firstLessonHref} />
        <ResearchBriefs />
        <Community />
        <CareerPricing />
        <Founder />
        <FinalCta lessonHref={firstLessonHref} />
      </main>
      <Footer />
    </div>
  );
}
