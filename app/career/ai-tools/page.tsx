import { pageMetadata } from "@/app/pageMetadata";
import { AIToolsPage } from "../../military-spouse-hub/career/ai-tools/page";

export const metadata = pageMetadata({
  title: "AI Tools for Your Job Search",
  description:
    "Job seekers can use sample AI prompts to draft resume content, refine a LinkedIn profile, and practice interview answers while keeping their own voice.",
  alternates: { canonical: "/military-spouse-hub/career/ai-tools" },
});

export default function CareerAIToolsPage() {
  return <AIToolsPage includeSiteChrome={false} />;
}
