import { useEffect, useRef, useState } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { philosopherById, schoolById } from "../data/index.ts"
import { searchPeople } from "../lib/people.ts"
import { useAtlas } from "../state/atlas-context.ts"
import { IconBookmark, IconSearch } from "./Icons.tsx"

const links = [
  { to: "/", label: "Explore", end: true },
  { to: "/timeline", label: "Timeline", end: false },
  { to: "/schools", label: "Schools", end: false },
  { to: "/about", label: "About", end: false },
]

export function Header() {
  const navigate = useNavigate()
  const { select, bookmarks } = useAtlas()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [bookmarksOpen, setBookmarksOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const savedRef = useRef<HTMLDivElement>(null)
  const results = searchPeople(query)

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node
      if (!searchRef.current?.contains(target)) setOpen(false)
      if (!savedRef.current?.contains(target)) setBookmarksOpen(false)
    }
    window.addEventListener("pointerdown", onPointer)
    return () => window.removeEventListener("pointerdown", onPointer)
  }, [])

  function choose(id: string) {
    select(id, { reveal: true })
    setQuery("")
    setOpen(false)
    setBookmarksOpen(false)
    void navigate({ pathname: "/", search: `?p=${id}` })
  }

  return (
    <header className="header">
      <Link to="/" className="brand">
        <span className="phi" aria-hidden="true">
          φ
        </span>
        Philosophers
      </Link>
      <nav className="nav" aria-label="Primary">
        {links.map((link) => (
          <NavLink
            key={link.label}
            to={link.to}
            end={link.end}
            className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}
          >
            {link.label}
          </NavLink>
        ))}
        <Link to="/" className="nav-link">
          Map
        </Link>
      </nav>
      <div className="header-tools">
        <div className="search" ref={searchRef}>
          <IconSearch className="search-icon" />
          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (results[0]) choose(results[0].id)
            }}
          >
            <label className="sr-only" htmlFor="atlas-search">
              Search philosophers, ideas, or schools
            </label>
            <input
              id="atlas-search"
              value={query}
              placeholder="Search philosophers, ideas, or schools..."
              autoComplete="off"
              onChange={(event) => {
                setQuery(event.target.value)
                setOpen(true)
              }}
              onFocus={() => setOpen(true)}
            />
          </form>
          {open && query.trim() ? (
            <ul className="search-results">
              {results.length === 0 ? (
                <li className="search-empty">No matches</li>
              ) : (
                results.map((person) => (
                  <li key={person.id}>
                    <button type="button" onClick={() => choose(person.id)}>
                      <span>{person.name}</span>
                      <small>
                        {schoolById[person.schoolId].name}
                        {person.tradition ? ` · ${person.tradition}` : ""}
                      </small>
                    </button>
                  </li>
                ))
              )}
            </ul>
          ) : null}
        </div>
        <div className="bookmark-menu" ref={savedRef}>
          <button
            type="button"
            className="icon-button"
            aria-label="Bookmarks"
            aria-expanded={bookmarksOpen}
            onClick={() => setBookmarksOpen((value) => !value)}
          >
            <IconBookmark filled={bookmarks.size > 0} />
            {bookmarks.size > 0 ? <span className="count">{bookmarks.size}</span> : null}
          </button>
          {bookmarksOpen ? (
            <ul className="bookmark-list">
              {bookmarks.size === 0 ? (
                <li className="search-empty">Save a philosopher from their panel.</li>
              ) : (
                [...bookmarks].map((id) => {
                  const person = philosopherById.get(id)
                  if (!person) return null
                  return (
                    <li key={id}>
                      <button type="button" onClick={() => choose(id)}>
                        {person.name}
                      </button>
                    </li>
                  )
                })
              )}
            </ul>
          ) : null}
        </div>
      </div>
    </header>
  )
}
