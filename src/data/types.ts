export type SchoolId =
  | "ancient"
  | "medieval"
  | "renaissance"
  | "rationalism"
  | "empiricism"
  | "enlightenment"
  | "continental"
  | "existentialism"
  | "structuralism"
  | "critical"
  | "analytic"
  | "pragmatism"
  | "buddhist"
  | "confucian"
  | "daoist"
  | "indian"

export type EraId =
  | "ancient"
  | "medieval"
  | "early-modern"
  | "enlightenment"
  | "nineteenth"
  | "twentieth"

export type ThemeId =
  | "ethics"
  | "epistemology"
  | "metaphysics"
  | "politics"
  | "logic"
  | "mind"
  | "language"
  | "aesthetics"

export type ZoomTier = 0 | 1 | 2

export type School = {
  id: SchoolId
  name: string
  period: string
  blurb: string
  wash: string
  ring: string
  ink: string
  x: number
  y: number
}

export type Philosopher = {
  id: string
  name: string
  label: string
  birth: number
  death: number
  dates: string
  mapDates?: string
  dateNote?: string
  schoolId: SchoolId
  themes: ThemeId[]
  /** Lower numbers stay visible when the cluster is collapsed. */
  rank: number
  summary: string
  keyIdeas: string[]
  influencedBy: string[]
}

export type KeyWork = {
  title: string
  /** Display string, e.g. "1781", "c. 375 BCE", "1739–40". */
  date: string
  note?: string
}

export type KeyWorks = {
  works: KeyWork[]
  /** Shown above the list, e.g. when a thinker wrote nothing or authorship is traditional. */
  note?: string
}

export type ReadingLink = {
  label: string
  url: string
}

export type ReadingStep = {
  title: string
  /** Author or translator, publisher and year, e.g. "Julia Annas. Oxford, 2003". */
  by?: string
  why: string
  /** ISBN of the recommended edition; scripts/check-reading.mjs checks it against Open Library. */
  isbn?: string
  links?: ReadingLink[]
}

/** A graded path from finishing a podcast episode to reading the philosopher's own work. */
export type ReadingPath = {
  /** A free, reputable overview to read straight after the episode. */
  overview: ReadingStep
  /** An accessible introductory book. Left out when no suitable one exists. */
  introduction?: ReadingStep
  /** A guide or companion for reading the primary text. Left out when no suitable one exists. */
  companion?: ReadingStep
  /** Where to start in the philosopher's own work (or the ancient sources, if none survives). */
  primary: ReadingStep
}

export type Era = {
  id: EraId
  label: string
  range: string
  start: number
  end: number
  color: string
}
