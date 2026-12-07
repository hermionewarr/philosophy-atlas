import { createContext, use } from "react"
import type { Philosopher } from "../data/types.ts"
import type { EraId, SchoolId, ThemeId } from "../data/types.ts"

export type SelectOptions = { reveal?: boolean }

export type AtlasState = {
  selectedId: string | null
  selected: Philosopher | null
  schools: Set<SchoolId>
  eras: Set<EraId>
  themes: Set<ThemeId>
  spotlight: EraId | null
  playing: boolean
  bookmarks: Set<string>
  pendingReveal: string | null
  pendingSchool: SchoolId | null
  focusedSchool: SchoolId | null
  filtered: Philosopher[]
  toggleSchool: (id: SchoolId) => void
  toggleEra: (id: EraId) => void
  toggleTheme: (id: ThemeId) => void
  clearFilters: () => void
  select: (id: string | null, options?: SelectOptions) => void
  toggleBookmark: (id: string) => void
  togglePlay: () => void
  showSchool: (id: SchoolId) => void
  openSchool: (id: SchoolId) => void
  closeSchool: () => void
  consumeReveal: () => void
  consumeSchool: () => void
}

export const AtlasContext = createContext<AtlasState | null>(null)

export function useAtlas() {
  const value = use(AtlasContext)
  if (!value) throw new Error("useAtlas must be used within AtlasProvider")
  return value
}
