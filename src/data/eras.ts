import type { Era, ThemeId } from "./types.ts"

export const ERAS: Era[] = [
  {
    id: "ancient",
    label: "Ancient",
    range: "c. 600 BCE – 500 CE",
    start: -600,
    end: 500,
    color: "#b7a4d6",
  },
  {
    id: "medieval",
    label: "Medieval",
    range: "500 – 1500",
    start: 500,
    end: 1500,
    color: "#e4c27a",
  },
  {
    id: "early-modern",
    label: "Early Modern",
    range: "1500 – 1700",
    start: 1500,
    end: 1700,
    color: "#8eb0d4",
  },
  {
    id: "enlightenment",
    label: "Enlightenment",
    range: "1700 – 1800",
    start: 1700,
    end: 1800,
    color: "#b5cc86",
  },
  {
    id: "nineteenth",
    label: "19th Century",
    range: "1800 – 1900",
    start: 1800,
    end: 1900,
    color: "#e7b3c6",
  },
  {
    id: "twentieth",
    label: "20th Century +",
    range: "1900 – Present",
    start: 1900,
    end: 2026,
    color: "#c4bde0",
  },
]

export const THEMES: { id: ThemeId; label: string }[] = [
  { id: "ethics", label: "Ethics" },
  { id: "epistemology", label: "Epistemology" },
  { id: "metaphysics", label: "Metaphysics" },
  { id: "politics", label: "Politics" },
  { id: "logic", label: "Logic" },
  { id: "mind", label: "Mind" },
  { id: "language", label: "Language" },
  { id: "aesthetics", label: "Aesthetics" },
]

export const WORLD = { width: 2280, height: 1360 }
