import { GeistMono } from "geist/font/mono";
import { Caveat, Inter, Instrument_Serif } from "next/font/google";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  // Next 14.0.1 has no fallback metrics for Instrument Serif.
  adjustFontFallback: false,
  fallback: ["Georgia", "serif"],
});

const hand = Caveat({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-hand",
});

export const fontVariables = [
  sans.variable,
  serif.variable,
  hand.variable,
  GeistMono.variable,
  "font-root",
].join(" ");
