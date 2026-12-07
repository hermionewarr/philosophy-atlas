export type SchoolId =
  | "ancient"
  | "medieval"
  | "rationalism"
  | "empiricism"
  | "enlightenment"
  | "continental"
  | "analytic"
  | "pragmatism"
  | "eastern"

export type TraditionId = "buddhist" | "confucian" | "daoist" | "indian"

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

export type Tradition = {
  id: TraditionId
  name: string
}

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
  traditions?: Tradition[]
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
  tradition?: TraditionId
  traditionRank?: number
  overview?: boolean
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

export type Era = {
  id: EraId
  label: string
  range: string
  start: number
  end: number
  color: string
}
