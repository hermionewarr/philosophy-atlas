import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react"
import { useSearchParams } from "react-router-dom"
import { ERAS, philosopherById } from "../data/index.ts"
import type { EraId, SchoolId, ThemeId } from "../data/types.ts"
import { filterPeople, type Filters } from "../lib/people.ts"
import { AtlasContext, type SelectOptions } from "./atlas-context.ts"

const STORAGE_KEY = "philosophy-atlas-bookmarks"

function readBookmarks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const ids = raw ? (JSON.parse(raw) as unknown) : []
    if (!Array.isArray(ids)) return new Set<string>()
    return new Set(ids.filter((id): id is string => typeof id === "string" && philosopherById.has(id)))
  } catch {
    return new Set<string>()
  }
}

function toggleMember<T>(current: Set<T>, value: T) {
  const next = new Set(current)
  if (next.has(value)) next.delete(value)
  else next.add(value)
  return next
}

export function AtlasProvider({ children }: { children: ReactNode }) {
  const [params, setSearchParams] = useSearchParams()
  const initialId = params.get("p")
  const [selectedId, setSelectedId] = useState<string | null>(
    initialId && philosopherById.has(initialId) ? initialId : null,
  )
  const [schools, setSchools] = useState<Set<SchoolId>>(new Set())
  const [eras, setEras] = useState<Set<EraId>>(new Set())
  const [themes, setThemes] = useState<Set<ThemeId>>(new Set())
  const [spotlight, setSpotlight] = useState<EraId | null>(null)
  const [playing, setPlaying] = useState(false)
  const [bookmarks, setBookmarks] = useState<Set<string>>(readBookmarks)
  const [pendingReveal, setPendingReveal] = useState<string | null>(
    initialId && philosopherById.has(initialId) ? initialId : null,
  )
  const [pendingSchool, setPendingSchool] = useState<SchoolId | null>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...bookmarks]))
  }, [bookmarks])

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setSpotlight((current) => {
        const index = ERAS.findIndex((era) => era.id === current)
        const next = ERAS[index + 1]
        if (!next) {
          setPlaying(false)
          return null
        }
        return next.id
      })
    }, 1700)
    return () => window.clearInterval(timer)
  }, [playing])

  const select = useCallback(
    (id: string | null, options?: SelectOptions) => {
      if (options?.reveal) {
        setSchools(new Set())
        setEras(new Set())
        setThemes(new Set())
        setSpotlight(null)
        setPlaying(false)
        if (id) setPendingReveal(id)
      }
      setSelectedId(id)
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous)
          if (id) next.set("p", id)
          else next.delete("p")
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") select(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [select])

  const filters = useMemo<Filters>(() => ({ schools, eras, themes }), [schools, eras, themes])
  const filtered = useMemo(() => filterPeople(filters), [filters])

  const clearFilters = useCallback(() => {
    setSchools(new Set())
    setEras(new Set())
    setThemes(new Set())
    setSpotlight(null)
    setPlaying(false)
  }, [])

  const togglePlay = useCallback(() => {
    setPlaying((on) => {
      if (on) {
        setSpotlight(null)
        return false
      }
      setSpotlight(ERAS[0].id)
      return true
    })
  }, [])

  const showSchool = useCallback((id: SchoolId) => {
    setSchools(new Set([id]))
    setEras(new Set())
    setThemes(new Set())
    setSpotlight(null)
    setPlaying(false)
    setPendingSchool(id)
  }, [])

  const consumeReveal = useCallback(() => setPendingReveal(null), [])
  const consumeSchool = useCallback(() => setPendingSchool(null), [])

  const value = useMemo(
    () => ({
      selectedId,
      selected: selectedId ? (philosopherById.get(selectedId) ?? null) : null,
      schools,
      eras,
      themes,
      spotlight,
      playing,
      bookmarks,
      pendingReveal,
      pendingSchool,
      filtered,
      toggleSchool: (id: SchoolId) => setSchools((current) => toggleMember(current, id)),
      toggleEra: (id: EraId) => setEras((current) => toggleMember(current, id)),
      toggleTheme: (id: ThemeId) => setThemes((current) => toggleMember(current, id)),
      clearFilters,
      select,
      toggleBookmark: (id: string) => setBookmarks((current) => toggleMember(current, id)),
      togglePlay,
      showSchool,
      consumeReveal,
      consumeSchool,
    }),
    [
      selectedId,
      schools,
      eras,
      themes,
      spotlight,
      playing,
      bookmarks,
      pendingReveal,
      pendingSchool,
      filtered,
      clearFilters,
      select,
      togglePlay,
      showSchool,
      consumeReveal,
      consumeSchool,
    ],
  )

  return <AtlasContext value={value}>{children}</AtlasContext>
}
