import { influencedByOf, influencedOf, keyWorks, portraits, primaryEra, schoolById, wikipediaUrl } from "../data/index.ts"
import { themeLabel } from "../lib/people.ts"
import { useAtlas } from "../state/atlas-context.ts"
import { FurtherReading } from "./FurtherReading.tsx"
import { EpisodeLinks } from "./EpisodeLinks.tsx"
import { IconBookmark, IconClose } from "./Icons.tsx"
import { Portrait } from "./Portrait.tsx"

export function DetailPanel() {
  const { selected, select, bookmarks, toggleBookmark } = useAtlas()

  if (!selected) {
    return (
      <aside className="detail" aria-label="Philosopher">
        <div className="detail-empty">
          <p className="eyebrow">Atlas</p>
          <h2>Choose a thinker</h2>
          <p>Select someone on the map, or start with a figure who sits near the middle of a tradition.</p>
          <div className="suggest">
            {["kant", "confucius", "buddha"].map((id) => (
              <button key={id} type="button" onClick={() => select(id, { reveal: true })}>
                {id === "kant" ? "Kant" : id === "confucius" ? "Confucius" : "The Buddha"}
              </button>
            ))}
          </div>
        </div>
      </aside>
    )
  }

  const school = schoolById[selected.schoolId]
  const era = primaryEra(selected)
  const credit = portraits[selected.id]
  const wiki = wikipediaUrl(selected.id)
  const sources = influencedByOf(selected)
  const onward = influencedOf(selected)
  const saved = bookmarks.has(selected.id)
  const works = keyWorks[selected.id]

  return (
    <aside className="detail is-selected" aria-label="Philosopher">
      <div className="detail-toolbar">
        <button type="button" className="icon-button" aria-label="Close details" onClick={() => select(null)}>
          <IconClose />
        </button>
        <button
          type="button"
          className="icon-button"
          aria-pressed={saved}
          aria-label={saved ? "Remove bookmark" : "Bookmark"}
          onClick={() => toggleBookmark(selected.id)}
        >
          <IconBookmark filled={saved} />
        </button>
      </div>
      <h2>{selected.name}</h2>
      <p className="dates">{selected.dates}</p>
      {selected.dateNote ? <p className="date-note">{selected.dateNote}</p> : null}
      <div className="detail-portrait" style={{ background: school.wash }}>
        <Portrait id={selected.id} name={selected.name} alt={selected.name} wash={school.wash} ink={school.ink} />
      </div>
      {credit ? (
        <p className="credit">
          {credit.artist}. {credit.license}.{" "}
          <a href={credit.source} target="_blank" rel="noreferrer">
            Source
          </a>
        </p>
      ) : null}
      <div className="chips">
        <span className="chip" style={{ background: school.wash, color: school.ink }}>
          {school.name}
        </span>
        <span className="chip chip-quiet">{era.label}</span>
        {selected.themes.map((theme) => (
          <span key={theme} className="chip chip-quiet">
            {themeLabel(theme)}
          </span>
        ))}
      </div>
      <p className="summary">{selected.summary}</p>
      {wiki ? (
        <p className="wiki">
          <a href={wiki} target="_blank" rel="noreferrer">
            {selected.name} on Wikipedia
          </a>
        </p>
      ) : null}
      <h3>Key ideas</h3>
      <ul className="ideas">
        {selected.keyIdeas.map((idea) => (
          <li key={idea}>{idea}</li>
        ))}
      </ul>
      {works ? (
        <>
          <h3>Key works</h3>
          {works.note ? <p className="works-note">{works.note}</p> : null}
          {works.works.length > 0 ? (
            <ul className="works">
              {works.works.map((work) => (
                <li key={work.title}>
                  <span className="work-title">{work.title}</span>
                  <span className="work-date">{work.date}</span>
                  {work.note ? <span className="work-note">{work.note}</span> : null}
                </li>
              ))}
            </ul>
          ) : null}
        </>
      ) : null}
      <FurtherReading id={selected.id} />
      <EpisodeLinks id={selected.id} name={selected.name} />
      <h3>
        Influenced by <span className="heading-count">({sources.length})</span>
      </h3>
      <InfluenceList people={sources} empty="No one else in this atlas is recorded as a direct source." onPick={(id) => select(id, { reveal: true })} />
      <h3>
        Influenced <span className="heading-count">({onward.length})</span>
      </h3>
      <InfluenceList people={onward} empty="No one else in this atlas is linked onward from here." onPick={(id) => select(id, { reveal: true })} />
    </aside>
  )
}

function InfluenceList({
  people,
  empty,
  onPick,
}: {
  people: { id: string; name: string }[]
  empty: string
  onPick: (id: string) => void
}) {
  if (people.length === 0) return <p className="quiet">{empty}</p>
  return (
    <div className="chips">
      {people.map((person) => (
        <button key={person.id} type="button" className="chip chip-link" onClick={() => onPick(person.id)}>
          {person.name}
        </button>
      ))}
    </div>
  )
}
