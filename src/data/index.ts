import { episodeAlternatives, episodeLinks, episodes } from "./episodes.ts"
import { ERAS } from "./eras.ts"
import { philosophers } from "./philosophers.ts"
import { readingPaths } from "./reading.ts"
import { schoolById, schools } from "./schools.ts"
import type { Era, Philosopher } from "./types.ts"
import { wikipediaUrl } from "./wikipedia.ts"

export { ERAS, THEMES, WORLD } from "./eras.ts"
export { philosophers } from "./philosophers.ts"
export { portraits } from "./portraits.ts"
export { wikipediaUrl } from "./wikipedia.ts"
export { schoolById, schools } from "./schools.ts"
export { keyWorks } from "./works.ts"
export { readingPaths } from "./reading.ts"

export const philosopherById = new Map(philosophers.map((person) => [person.id, person]))

export function lifeOverlaps(person: Philosopher, start: number, end: number) {
  return person.death >= start && person.birth <= end
}

export function primaryEra(person: Philosopher): Era {
  const mid = (person.birth + person.death) / 2
  return ERAS.find((era) => mid >= era.start && mid < era.end) ?? ERAS[ERAS.length - 1]
}

export function erasFor(person: Philosopher): Era[] {
  return ERAS.filter((era) => lifeOverlaps(person, era.start, era.end))
}

export function influencedByOf(person: Philosopher): Philosopher[] {
  return person.influencedBy
    .map((id) => philosopherById.get(id))
    .filter((item): item is Philosopher => Boolean(item))
}

export function influencedOf(person: Philosopher): Philosopher[] {
  return philosophers
    .filter((other) => other.influencedBy.includes(person.id))
    .sort((a, b) => a.birth - b.birth)
}

export function assertAtlas() {
  const ids = new Set<string>()
  for (const person of philosophers) {
    if (ids.has(person.id)) throw new Error(`Duplicate id ${person.id}`)
    ids.add(person.id)
    if (!schoolById[person.schoolId]) throw new Error(`Unknown school on ${person.id}`)
    if (person.birth > person.death) throw new Error(`Inverted dates on ${person.id}`)
    if (person.keyIdeas.length !== 3) throw new Error(`Expected 3 key ideas on ${person.id}`)
    if (!wikipediaUrl(person.id)) throw new Error(`Missing Wikipedia article for ${person.id}`)
  }
  for (const person of philosophers) {
    for (const sourceId of person.influencedBy) {
      if (!ids.has(sourceId)) throw new Error(`${person.id} cites missing ${sourceId}`)
      if (sourceId === person.id) throw new Error(`${person.id} cites itself`)
    }
  }
  for (const id of Object.keys(readingPaths)) {
    if (!ids.has(id)) throw new Error(`Reading path for missing ${id}`)
  }
  for (const [id, coverage] of Object.entries(episodeLinks)) {
    if (!ids.has(id)) throw new Error(`Episode links for missing ${id}`)
    if (episodeAlternatives[id]) throw new Error(`${id} has both episodes and an alternative`)
    for (const number of [...coverage.main, ...coverage.also]) {
      if (!episodes[number]) throw new Error(`${id} cites missing episode ${number}`)
    }
  }
  for (const id of Object.keys(episodeAlternatives)) {
    if (!ids.has(id)) throw new Error(`Episode alternative for missing ${id}`)
  }
  for (const school of schools) {
    const members = philosophers.filter((person) => person.schoolId === school.id)
    if (members.length < 3) throw new Error(`${school.id} has fewer than 3 people`)
    if (members.filter((person) => person.rank <= 3).length !== 3) {
      throw new Error(`${school.id} does not have exactly 3 overview ranks`)
    }
  }
}
