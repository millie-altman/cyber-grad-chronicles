import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

export default function ResearchMarkdown({ body }: { body: string }) {
  const html = sanitizeHtml(marked.parse(body, { async: false }), {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, "img", "del"],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title"],
      section: ["class"],
      div: ["class"],
      ol: ["start"],
      code: ["class"],
    },
    allowedClasses: {
      section: ["analyst-snapshot"],
      div: ["snapshot-grid"],
      code: ["language-*"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => {
        const attributes: Record<string, string> = {};
        if (attribs.href) attributes.href = attribs.href;
        if (attribs.title) attributes.title = attribs.title;
        if (/^https?:\/\//i.test(attribs.href ?? "")) {
          attributes.target = "_blank";
          attributes.rel = "noopener noreferrer";
        }
        return { tagName, attribs: attributes };
      },
    },
  });

  return <div className="research-markdown" dangerouslySetInnerHTML={{ __html: html }} />;
}
