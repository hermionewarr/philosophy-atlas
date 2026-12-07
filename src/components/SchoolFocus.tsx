import { useEffect, useRef } from "react"
import { philosophers, schoolById } from "../data/index.ts"
import type { SchoolId } from "../data/types.ts"
import { inSpotlight } from "../lib/people.ts"
import { useAtlas } from "../state/atlas-context.ts"
import { Portrait } from "./Portrait.tsx"

function yearLabel(year: number) {
  return year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`
}

export function SchoolFocus({ schoolId, backLabel }: { schoolId: SchoolId; backLabel: string }) {
  const { selectedId, select, spotlight, closeSchool } = useAtlas()
  const backRef = useRef<HTMLButtonElement>(null)
  const school = schoolById[schoolId]
  const members = philosophers
    .filter((person) => person.schoolId === schoolId)
    .sort((a, b) => a.birth - b.birth || a.name.localeCompare(b.name))
  const start = Math.min(...members.map((person) => person.birth))
  const end = Math.max(...members.map((person) => person.death))
  const span = Math.max(1, end - start)

  useEffect(() => {
    backRef.current?.focus({ preventScroll: true })
  }, [schoolId])

  return (
    <section
      className="school-focus"
      aria-label={`${school.name}, in chronological order`}
      style={{ ["--wash" as string]: school.wash }}
    >
      <header className="focus-head">
        <button type="button" className="focus-back" ref={backRef} onClick={closeSchool}>
          <span aria-hidden="true">←</span> {backLabel}
          <kbd>Esc</kbd>
        </button>
        <p className="eyebrow" style={{ color: school.ink }}>
          {school.period} · {members.length} philosophers
        </p>
        <h2>{school.name}</h2>
        <p className="focus-blurb">{school.blurb}</p>
        <div className="focus-range" aria-hidden="true">
          <span>{yearLabel(start)}</span>
          <span className="focus-range-line" style={{ background: school.ring }} />
          <span>{yearLabel(end)}</span>
        </div>
      </header>
      <ol className="focus-list">
        {members.map((person) => {
          const selected = person.id === selectedId
          const quiet = Boolean(spotlight) && !inSpotlight(person, spotlight)
          return (
            <li key={person.id}>
              <button
                type="button"
                className={["focus-card", selected ? "is-selected" : "", quiet ? "is-quiet" : ""]
                  .filter(Boolean)
                  .join(" ")}
                style={{ ["--ring" as string]: school.ring }}
                onClick={() => select(person.id)}
              >
                <span className="node-ring" style={{ borderColor: school.ring }}>
                  <Portrait id={person.id} name={person.label} wash={school.wash} ink={school.ink} />
                </span>
                <span className="node-name">{person.label}</span>
                <span className="node-dates">{person.mapDates ?? person.dates}</span>
                {person.tradition ? (
                  <span className="focus-tradition" style={{ color: school.ink }}>
                    {person.tradition}
                  </span>
                ) : null}
                <span className="focus-life" aria-hidden="true">
                  <span
                    style={{
                      left: `${((person.birth - start) / span) * 100}%`,
                      width: `${Math.max(3, ((person.death - person.birth) / span) * 100)}%`,
                      background: school.ring,
                    }}
                  />
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
