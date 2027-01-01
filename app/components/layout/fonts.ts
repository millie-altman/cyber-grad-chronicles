import { Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next, Newsreader } from "next/font/google";

const heading = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap" });
const body = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-atkinson", display: "swap", adjustFontFallback: false });
const mono = Atkinson_Hyperlegible_Mono({ subsets: ["latin"], variable: "--font-atkinson-mono", display: "swap", adjustFontFallback: false, preload: false });

/** Makes the fonts available to palette.css. The header, footer and landing page use it. */
export const siteFonts = `${heading.variable} ${body.variable} ${mono.variable}`;

/** Put this on the element that wraps a page using the landing page design system. */
export const landingTheme = `lp-theme ${siteFonts}`;
