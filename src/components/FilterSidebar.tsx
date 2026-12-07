import { useState, type ReactNode } from "react"
import { NavLink } from "react-router-dom"
import { ERAS, THEMES, schools } from "../data/index.ts"
import { useAtlas } from "../state/atlas-context.ts"
import { IconClose, IconList, IconMap, IconTimeline } from "./Icons.tsx"

const views = [
  { to: "/", label: "Map (Connections)", end: true, icon: IconMap },
  { to: "/timeline", label: "Timeline", end: false, icon: IconTimeline },
  { to: "/list", label: "List", end: false, icon: IconList },
]

function Disclosure({
  title,
  children,
  defaultOpen = false,
}: {
  title: string
  children: ReactNode
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <section className="filter-block">
      <button type="button" className="disclosure" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {title}
        <span aria-hidden="true">{open ? "–" : "+"}</span>
      </button>
      {open ? children : null}
    </section>
  )
}

export function FilterSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { schools: activeSchools, eras, themes, toggleSchool, toggleEra, toggleTheme, clearFilters } = useAtlas()
  const active = activeSchools.size + eras.size + themes.size > 0

  return (
    <>
      {open ? <button type="button" className="scrim" aria-label="Close filters" onClick={onClose} /> : null}
      <aside className={open ? "sidebar is-open" : "sidebar"} aria-label="Filters">
        <div className="sidebar-head">
          <span>Filter</span>
          <button type="button" className="text-button" onClick={clearFilters} disabled={!active}>
            Clear all
          </button>
          <button type="button" className="icon-button sidebar-close" aria-label="Close filters" onClick={onClose}>
            <IconClose />
          </button>
        </div>
        <div className="view-switch" role="navigation" aria-label="Views">
          {views.map((view) => (
            <NavLink
              key={view.to}
              to={view.to}
              end={view.end}
              className={({ isActive }) => (isActive ? "view-link is-active" : "view-link")}
              onClick={onClose}
            >
              <view.icon />
              {view.label}
            </NavLink>
          ))}
        </div>
        <Disclosure title="School of thought" defaultOpen>
          <ul className="check-list">
            {schools.map((school) => (
              <li key={school.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={activeSchools.has(school.id)}
                    onChange={() => toggleSchool(school.id)}
                  />
                  <span className="swatch" style={{ background: school.ring }} />
                  {school.name}
                </label>
              </li>
            ))}
          </ul>
        </Disclosure>
        <Disclosure title="Era">
          <ul className="check-list">
            {ERAS.map((era) => (
              <li key={era.id}>
                <label>
                  <input type="checkbox" checked={eras.has(era.id)} onChange={() => toggleEra(era.id)} />
                  <span className="swatch" style={{ background: era.color }} />
                  {era.label}
                </label>
              </li>
            ))}
          </ul>
        </Disclosure>
        <Disclosure title="Key themes">
          <ul className="check-list">
            {THEMES.map((theme) => (
              <li key={theme.id}>
                <label>
                  <input type="checkbox" checked={themes.has(theme.id)} onChange={() => toggleTheme(theme.id)} />
                  {theme.label}
                </label>
              </li>
            ))}
          </ul>
        </Disclosure>
      </aside>
    </>
  )
}
