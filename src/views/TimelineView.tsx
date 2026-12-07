import { useMemo, useRef, useState, useEffect } from "react"
import { schools } from "../data/index.ts"
import type { Philosopher } from "../data/types.ts"
import { inSpotlight } from "../lib/people.ts"
import { useAtlas } from "../state/atlas-context.ts"

const START = -650
const END = 2026

export function TimelineView() {
  const { filtered, selectedId, select, spotlight, openSchool } = useAtlas()
  const trackRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(1100)

  useEffect(() => {
    const element = trackRef.current
    if (!element) return
    const measure = () => setWidth(Math.max(1100, element.clientWidth))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const xOf = (year: number) => ((year - START) / (END - START)) * width

  const rows = useMemo(() => {
    return schools
      .map((school) => {
        const members = filtered
          .filter((person) => person.schoolId === school.id)
          .sort((a, b) => a.birth - b.birth)
        const lanes: number[] = []
        const placed = members.map((person) => {
          const x = xOf(person.birth)
          let lane = 0
          while (lanes[lane] !== undefined && lanes[lane] > x + 8) lane += 1
          lanes[lane] = x + 108
          return { person, x, lane }
        })
        return { school, placed, laneCount: Math.max(1, lanes.length) }
      })
      .filter((row) => row.placed.length > 0)
    // xOf depends on width, which is what we want this memo to follow.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtered, width])

  const ticks = [-500, 0, 500, 1000, 1500, 1900]

  return (
    <div className="timeline-view">
      {filtered.length === 0 ? (
        <p className="empty-copy">No philosophers match these filters.</p>
      ) : (
        <div className="timeline" ref={trackRef}>
          <div className="time-axis" style={{ width }}>
            {ticks.map((year) => (
              <span key={year} style={{ left: xOf(year) }}>
                {year < 0 ? `${Math.abs(year)} BCE` : year === 0 ? "1 CE" : String(year)}
              </span>
            ))}
          </div>
          {rows.map((row) => (
            <section key={row.school.id} className="time-row" style={{ minHeight: 36 + row.laneCount * 22 }}>
              <h2>
                <button
                  type="button"
                  className="time-school"
                  style={{ color: row.school.ink }}
                  title={`Open ${row.school.name} in order`}
                  onClick={() => openSchool(row.school.id)}
                >
                  {row.school.name}
                </button>
              </h2>
              <div className="time-track" style={{ width }}>
                <span className="time-rail" style={{ background: row.school.wash }} />
                {row.placed.map(({ person, x, lane }) => (
                  <PersonMark
                    key={person.id}
                    person={person}
                    x={x}
                    lane={lane}
                    life={Math.max(8, xOf(person.death) - x)}
                    color={row.school.ring}
                    selected={person.id === selectedId}
                    quiet={Boolean(spotlight) && !inSpotlight(person, spotlight)}
                    onSelect={() => select(person.id)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

function PersonMark({
  person,
  x,
  lane,
  life,
  color,
  selected,
  quiet,
  onSelect,
}: {
  person: Philosopher
  x: number
  lane: number
  life: number
  color: string
  selected: boolean
  quiet: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      className={selected ? "time-person is-selected" : "time-person"}
      style={{ left: x, top: 8 + lane * 22, opacity: quiet ? 0.28 : 1 }}
      onClick={onSelect}
    >
      <span className="time-dot" style={{ background: color, width: selected ? 11 : 8 }} />
      <span className="time-life" style={{ width: life, background: color }} />
      <span className="time-label">{person.label}</span>
    </button>
  )
}
