import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { ERAS, philosopherById, schoolById } from "../data/index.ts"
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
  const navigate = useNavigate()
  const initialId = params.get("p")
  const schoolParam = params.get("school")
  const focusedSchool = schoolParam && schoolParam in schoolById ? (schoolParam as SchoolId) : null
  const focusedRef = useRef(focusedSchool)
  // True when opening the focus pushed a history entry, so leaving it can step back instead of stacking entries.
  const pushedFocus = useRef(false)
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

  const selectedRef = useRef(selectedId)
  useEffect(() => {
    selectedRef.current = selectedId
  }, [selectedId])

  useEffect(() => {
    const wasFocused = focusedRef.current !== null
    focusedRef.current = focusedSchool
    if (focusedSchool || !wasFocused) return
    pushedFocus.current = false
    // Stepping back out of the focus restores the URL from before it opened, which may name another philosopher.
    const id = selectedRef.current
    setSearchParams(
      (previous) => {
        if (previous.get("p") === id || (!id && !previous.has("p"))) return previous
        const next = new URLSearchParams(previous)
        if (id) next.set("p", id)
        else next.delete("p")
        return next
      },
      { replace: true },
    )
  }, [focusedSchool, setSearchParams])

  const openSchool = useCallback(
    (id: SchoolId) => {
      const current = focusedRef.current
      if (current === id) return
      if (!current) pushedFocus.current = true
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous)
          next.set("school", id)
          return next
        },
        { replace: current !== null },
      )
    },
    [setSearchParams],
  )

  const closeSchool = useCallback(() => {
    if (!focusedRef.current) return
    if (pushedFocus.current) {
      pushedFocus.current = false
      void navigate(-1)
      return
    }
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        next.delete("school")
        return next
      },
      { replace: true },
    )
  }, [navigate, setSearchParams])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      if (focusedRef.current) closeSchool()
      else select(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [select, closeSchool])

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
      focusedSchool,
      filtered,
      toggleSchool: (id: SchoolId) => setSchools((current) => toggleMember(current, id)),
      toggleEra: (id: EraId) => setEras((current) => toggleMember(current, id)),
      toggleTheme: (id: ThemeId) => setThemes((current) => toggleMember(current, id)),
      clearFilters,
      select,
      toggleBookmark: (id: string) => setBookmarks((current) => toggleMember(current, id)),
      togglePlay,
      showSchool,
      openSchool,
      closeSchool,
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
      focusedSchool,
      filtered,
      clearFilters,
      select,
      togglePlay,
      showSchool,
      openSchool,
      closeSchool,
      consumeReveal,
      consumeSchool,
    ],
  )

  return <AtlasContext value={value}>{children}</AtlasContext>
}
