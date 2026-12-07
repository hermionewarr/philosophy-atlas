import { ERAS, philosopherById, philosophers, schoolById } from "../data/index.ts"
import type { EraId, Philosopher, SchoolId, ThemeId } from "../data/types.ts"

export type Filters = {
  schools: Set<SchoolId>
  eras: Set<EraId>
  themes: Set<ThemeId>
}

export function matchesFilters(person: Philosopher, filters: Filters) {
  if (filters.schools.size > 0 && !filters.schools.has(person.schoolId)) return false
  if (filters.themes.size > 0 && !person.themes.some((theme) => filters.themes.has(theme))) return false
  if (filters.eras.size > 0) {
    const hit = ERAS.some(
      (era) =>
        filters.eras.has(era.id) && person.death >= era.start && person.birth <= era.end,
    )
    if (!hit) return false
  }
  return true
}

export function filterPeople(filters: Filters) {
  return philosophers.filter((person) => matchesFilters(person, filters))
}

export function inSpotlight(person: Philosopher, eraId: EraId | null) {
  if (!eraId) return true
  const era = ERAS.find((item) => item.id === eraId)
  if (!era) return true
  return person.death >= era.start && person.birth <= era.end
}

export function oneLine(summary: string) {
  const cut = summary.indexOf(". ")
  return cut === -1 ? summary : summary.slice(0, cut + 1)
}

export function searchPeople(query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const scored = philosophers
    .map((person) => {
      const school = schoolById[person.schoolId]
      const hay = [
        person.name,
        person.label,
        person.dates,
        school.name,
        person.tradition ?? "",
        person.summary,
        ...person.keyIdeas,
        ...person.themes,
      ]
        .join(" ")
        .toLowerCase()
      if (!hay.includes(q)) return null
      const name = person.name.toLowerCase()
      const score = name.startsWith(q) ? 0 : name.includes(q) ? 1 : person.label.toLowerCase().includes(q) ? 2 : 3
      return { person, score }
    })
    .filter((item): item is { person: Philosopher; score: number } => item !== null)
    .sort((a, b) => a.score - b.score || a.person.birth - b.person.birth)
  return scored.slice(0, 8).map((item) => item.person)
}

export function connectedIds(id: string | null) {
  const ids = new Set<string>()
  if (!id) return ids
  ids.add(id)
  const person = philosopherById.get(id)
  if (!person) return ids
  for (const sourceId of person.influencedBy) ids.add(sourceId)
  for (const other of philosophers) {
    if (other.influencedBy.includes(id)) ids.add(other.id)
  }
  return ids
}

export function themeLabel(theme: ThemeId) {
  return theme.charAt(0).toUpperCase() + theme.slice(1)
}
