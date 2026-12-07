import type { School } from "./types.ts"

export const schools: School[] = [
  {
    id: "ancient",
    name: "Ancient / Classical",
    period: "c. 600 BCE – 300 CE",
    blurb:
      "Greek and Roman philosophy from the first naturalists through Plato and Aristotle, and on to the Epicurean, Stoic, and Neoplatonist schools.",
    wash: "#e6def4",
    ring: "#8d74b8",
    ink: "#5c4a82",
    x: 360,
    y: 230,
  },
  {
    id: "medieval",
    name: "Medieval",
    period: "c. 350 – 1400",
    blurb:
      "Jewish, Christian, and Islamic thinkers who carried Greek philosophy into monotheistic traditions and argued about God, law, and the intellect.",
    wash: "#f6e6c8",
    ring: "#c4963e",
    ink: "#8a6420",
    x: 1000,
    y: 210,
  },
  {
    id: "rationalism",
    name: "Rationalism",
    period: "17th century",
    blurb:
      "Seventeenth-century philosophers who looked to reason, rather than to experience alone, for the structure of reality and of knowledge.",
    wash: "#d7e6f8",
    ring: "#5d87c0",
    ink: "#2e5688",
    x: 280,
    y: 530,
  },
  {
    id: "empiricism",
    name: "Empiricism",
    period: "17th – 19th century",
    blurb:
      "A line of thought that builds knowledge from experience, running from Bacon's experimental program through Hume and on to Mill.",
    wash: "#d5eee4",
    ring: "#3e9a78",
    ink: "#1f6d54",
    x: 300,
    y: 880,
  },
  {
    id: "enlightenment",
    name: "Enlightenment",
    period: "18th century",
    blurb:
      "Eighteenth-century arguments for reason, toleration, and self-rule, with Kant at the center of the cluster.",
    wash: "#e3f0c8",
    ring: "#6f9a32",
    ink: "#4a6e1c",
    x: 690,
    y: 600,
  },
  {
    id: "continental",
    name: "Continental",
    period: "19th – 20th century",
    blurb:
      "European philosophy after Kant: history, existence, power, and the critique of a settled picture of the human subject.",
    wash: "#f8dbe6",
    ring: "#d16b8c",
    ink: "#9a3d5c",
    x: 1100,
    y: 530,
  },
  {
    id: "analytic",
    name: "Analytic",
    period: "20th century – present",
    blurb:
      "A tradition shaped by modern logic, which treats philosophical problems through the analysis of language, science, and argument.",
    wash: "#e4dff6",
    ring: "#8b7ec4",
    ink: "#564b8e",
    x: 1060,
    y: 900,
  },
  {
    id: "pragmatism",
    name: "Pragmatism",
    period: "19th century – present",
    blurb:
      "An American tradition that ties the meaning of an idea to its consequences for inquiry and for a shared life.",
    wash: "#fde7cf",
    ring: "#e09a45",
    ink: "#9a5e16",
    x: 690,
    y: 1120,
  },
  {
    id: "eastern",
    name: "Eastern",
    period: "c. 6th century BCE – 16th century",
    blurb:
      "Indian, Chinese, and Japanese traditions gathered as one school so the overview stays readable. Zoom in and the cloud opens into Buddhist, Confucian, Daoist, and Indian rows. It is a way into those traditions, not a survey of them.",
    wash: "#f8d9cf",
    ring: "#c45c3e",
    ink: "#8d3824",
    x: 1760,
    y: 640,
    traditions: [
      { id: "buddhist", name: "Buddhist" },
      { id: "confucian", name: "Confucian" },
      { id: "daoist", name: "Daoist" },
      { id: "indian", name: "Indian" },
    ],
  },
]

export const schoolById = Object.fromEntries(schools.map((school) => [school.id, school])) as Record<
  School["id"],
  School
>
