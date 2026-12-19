import type { Metadata } from "next";

export function brandedTitle(title: string) {
  return `${title} | Cyber Grad Chronicles`;
}

export function pageMetadata(page: {
  title: string;
  description: string;
  alternates?: { canonical: string };
  robots?: Metadata["robots"];
}): Metadata {
  return {
    ...page,
    openGraph: {
      type: "website",
      siteName: "Cyber Grad Chronicles",
      locale: "en_US",
      url: page.alternates?.canonical,
      title: brandedTitle(page.title),
      description: page.description,
    },
  };
}
