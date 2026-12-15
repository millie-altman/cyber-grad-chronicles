import { BookOpen, Briefcase, Cpu, FlaskConical, HeartHandshake, NotebookPen, Shield } from "lucide-react";
import type { ResearchCategory } from "./articleData";

const categoryIcons = {
  "The Intelligence Collection": BookOpen,
  "Threat Intelligence": Shield,
  "Labs & Projects": FlaskConical,
  "AI Security Research": Cpu,
  "Career Field Notes": Briefcase,
  "Career Journal": NotebookPen,
  "Community Awareness": HeartHandshake,
} satisfies Record<ResearchCategory, typeof BookOpen>;

export default function ResearchArticleIcon({ category, className, size = 20 }: {
  category: ResearchCategory;
  className?: string;
  size?: number;
}) {
  const Icon = categoryIcons[category];
  return <Icon className={className} size={size} strokeWidth={1.5} aria-hidden="true" />;
}
