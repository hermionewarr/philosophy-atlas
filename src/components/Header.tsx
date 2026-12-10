import { useEffect, useRef, useState } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { philosopherById, schoolById } from "../data/index.ts"
import { searchPeople } from "../lib/people.ts"
import { useAtlas } from "../state/atlas-context.ts"
import { IconBookmark, IconClose, IconMenu, IconSearch } from "./Icons.tsx"

const links = [
  { to: "/", label: "Explore", end: true },
  { to: "/timeline", label: "Timeline", end: false },
  { to: "/schools", label: "Schools", end: false },
  { to: "/about", label: "About", end: false },
]

const menuLinks = [
  { to: "/", label: "Map", end: true },
  { to: "/timeline", label: "Timeline", end: false },
  { to: "/list", label: "List", end: false },
  { to: "/schools", label: "Schools", end: false },
  { to: "/about", label: "About", end: false },
]

export function Header() {
  const navigate = useNavigate()
  const { select, bookmarks } = useAtlas()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [bookmarksOpen, setBookmarksOpen] = useState(false)
  // Phone only: the search field and nav collapse behind icon buttons.
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const savedRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const results = searchPeople(query)

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node
      if (!searchRef.current?.contains(target)) setOpen(false)
      if (!savedRef.current?.contains(target)) setBookmarksOpen(false)
      if (!menuRef.current?.contains(target)) setMenuOpen(false)
    }
    window.addEventListener("pointerdown", onPointer)
    return () => window.removeEventListener("pointerdown", onPointer)
  }, [])

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus()
  }, [searchOpen])

  function closeSearch() {
    setSearchOpen(false)
    setOpen(false)
    setQuery("")
  }

  function choose(id: string) {
    select(id, { reveal: true })
    setQuery("")
    setOpen(false)
    setBookmarksOpen(false)
    setSearchOpen(false)
    void navigate({ pathname: "/", search: `?p=${id}` })
  }

  return (
    <header className={searchOpen ? "header is-searching" : "header"}>
      <Link to="/" className="brand">
        <span className="phi" aria-hidden="true">
          φ
        </span>
        <span className="brand-name">Philosophers</span>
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
        <button
          type="button"
          className="icon-button search-toggle"
          aria-label="Search"
          aria-expanded={searchOpen}
          onClick={() => setSearchOpen(true)}
        >
          <IconSearch />
        </button>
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
              ref={inputRef}
              value={query}
              placeholder="Search philosophers, ideas, or schools..."
              autoComplete="off"
              onChange={(event) => {
                setQuery(event.target.value)
                setOpen(true)
              }}
              onFocus={() => setOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Escape" && searchOpen) closeSearch()
              }}
            />
          </form>
          <button type="button" className="icon-button search-close" aria-label="Close search" onClick={closeSearch}>
            <IconClose />
          </button>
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
        <div className="menu" ref={menuRef}>
          <button
            type="button"
            className="icon-button menu-toggle"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <IconMenu />
          </button>
          {menuOpen ? (
            <nav className="menu-list" aria-label="Menu">
              {menuLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => (isActive ? "menu-link is-active" : "menu-link")}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          ) : null}
        </div>
      </div>
    </header>
  )
}
