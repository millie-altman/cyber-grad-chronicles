# Cyber Grad Chronicles

Dark academia meets cybersecurity. Use warm light, real study materials and restrained technical detail. Give each section one clear next step.

## Color

Use the [website tokens](app/globals.css) as the reference for CGC, Intelligence Hub, Path Lens, ThreatLens and Cognitive OS.

| Role | Token | Color |
| --- | --- | --- |
| Lamp gold for links, labels, focus and selected states | `--accent-light` | #d6b87b |
| Brass for outlines, the crest and large accents | `--accent` | #b88a44 |
| Page | `--bg-primary` | #0b0e0f |
| Alternating section | `--bg-secondary` | #111718 |
| Card | `--bg-card` | #182022 |
| Divider | `--border` | #293334 |
| Heading | `--text-primary` | #f4f0e8 |
| Body | `--text-reading` | #d5cfc4 |
| Supporting text | `--text-secondary` | #b8b1a5 |

## Type and imagery

- Use Cinzel for the wordmark, product titles and major display headings. Scale the homepage headline from about 50px on desktop to 26-43px on phones.
- Use Libre Baskerville for section headings, agent names and editorial content.
- Use Inter for the dashboard, navigation, descriptions, buttons and form controls. Set body copy at 17px or larger and small notes at 15px or larger. Keep paragraphs around 50 characters wide.
- Use JetBrains Mono for agent logs, code, technical data and system statuses.
- Place the crest beside the headline on wide screens and above it on phones. Keep text clear of detailed artwork. Use a dark overlay for text on photographs.

## Components

- Give the main action a lamp gold fill and dark text. Use outlined buttons or underlined links for other actions.
- Use 8px corners for buttons and fields and 14px corners for flat cards. Keep keyboard focus visible.
- Put labels above fields. Pair status icons with plain language and explain how to fix errors.
- Mark selected choices with a border and a programmatic state. Label sample data clearly, especially progress and results.

See the [homepage](app/page.tsx), [path picker](app/StartPicker.tsx) and [responsive styles](app/landing.css) for examples.
