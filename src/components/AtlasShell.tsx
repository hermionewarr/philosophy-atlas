import { useLocation } from "react-router-dom"
import { Outlet } from "react-router-dom"
import { useState } from "react"
import { DetailPanel } from "./DetailPanel.tsx"
import { EraBar } from "./EraBar.tsx"
import { FilterSidebar } from "./FilterSidebar.tsx"
import { Header } from "./Header.tsx"
import { SchoolFocus } from "./SchoolFocus.tsx"
import { useAtlas } from "../state/atlas-context.ts"

const copy: Record<string, { title: string; text: string }> = {
  "/": {
    title: "The Philosophers",
    text: "A connected timeline of key thinkers, ideas, and schools across history.",
  },
  "/timeline": {
    title: "Timeline",
    text: "The same thinkers, set against the years they lived.",
  },
  "/list": {
    title: "List",
    text: "Everyone who passes the filters, grouped by school.",
  },
}

export function AtlasShell() {
  const location = useLocation()
  const explore = location.pathname === "/" || location.pathname === "/timeline" || location.pathname === "/list"
  const [filtersOpen, setFiltersOpen] = useState(false)
  const intro = copy[location.pathname]
  const { focusedSchool } = useAtlas()
  const focusable = location.pathname === "/" || location.pathname === "/timeline"

  return (
    <div className="app">
      <Header />
      {explore && intro ? (
        <div className="workspace">
          <div className="intro">
            <div>
              <h1>{intro.title}</h1>
              <p>{intro.text}</p>
            </div>
            <button type="button" className="filters-toggle" onClick={() => setFiltersOpen(true)}>
              Filters
            </button>
          </div>
          <FilterSidebar open={filtersOpen} onClose={() => setFiltersOpen(false)} />
          <div className="stage">
            <Outlet />
            {focusable && focusedSchool ? (
              <SchoolFocus
                key={focusedSchool}
                schoolId={focusedSchool}
                backLabel={location.pathname === "/timeline" ? "Back to timeline" : "Back to map"}
              />
            ) : null}
          </div>
          <DetailPanel />
          <EraBar />
        </div>
      ) : (
        <main className="page">
          <Outlet />
        </main>
      )}
    </div>
  )
}
