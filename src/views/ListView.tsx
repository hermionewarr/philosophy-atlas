import { schools } from "../data/index.ts"
import { inSpotlight, oneLine } from "../lib/people.ts"
import { useAtlas } from "../state/atlas-context.ts"
import { Portrait } from "../components/Portrait.tsx"

export function ListView() {
  const { filtered, selectedId, select, spotlight } = useAtlas()
  const groups = schools
    .map((school) => ({
      school,
      people: filtered.filter((person) => person.schoolId === school.id).sort((a, b) => a.birth - b.birth),
    }))
    .filter((group) => group.people.length > 0)

  if (groups.length === 0) {
    return <p className="empty-copy">No philosophers match these filters.</p>
  }

  return (
    <div className="list-view">
      {groups.map((group) => (
        <section key={group.school.id}>
          <h2 style={{ color: group.school.ink }}>{group.school.name}</h2>
          <ul>
            {group.people.map((person) => {
              const selected = person.id === selectedId
              const quiet = Boolean(spotlight) && !inSpotlight(person, spotlight)
              return (
                <li key={person.id}>
                  <button
                    type="button"
                    className={selected ? "list-row is-selected" : "list-row"}
                    style={{ opacity: quiet ? 0.45 : 1, borderColor: selected ? group.school.ring : undefined }}
                    onClick={() => select(person.id)}
                  >
                    <span className="list-portrait" style={{ borderColor: group.school.ring }}>
                      <Portrait id={person.id} name={person.label} wash={group.school.wash} ink={group.school.ink} />
                    </span>
                    <span>
                      <strong>{person.name}</strong>
                      <small>
                        {person.dates}
                        {person.tradition ? ` · ${person.tradition[0].toUpperCase()}${person.tradition.slice(1)}` : ""}
                      </small>
                      <em>{oneLine(person.summary)}</em>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
