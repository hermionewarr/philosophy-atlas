import { readingPaths } from "../data/index.ts"
import { episodesFor } from "../data/episodes.ts"
import type { ReadingPath, ReadingStep } from "../data/types.ts"

const STEPS: { key: keyof ReadingPath; label: string }[] = [
  { key: "overview", label: "After the episode" },
  { key: "introduction", label: "Introductory book" },
  { key: "companion", label: "Reading companion" },
  { key: "primary", label: "Primary text" },
]

export function FurtherReading({ id }: { id: string }) {
  const path = readingPaths[id]
  if (!path) return null
  const hasEpisode = Boolean(episodesFor(id))
  const steps = STEPS.flatMap(({ key, label }) => {
    const step = path[key]
    if (!step) return []
    return [{ key, step, label: key === "overview" && !hasEpisode ? "Start here" : label }]
  })
  return (
    <>
      <h3>Further reading</h3>
      <p className="works-note">A path from the podcast to the philosopher's own words, easiest first.</p>
      <ol className="reading">
        {steps.map(({ key, step, label }, index) => (
          <li key={key}>
            <span className="reading-num" aria-hidden="true">
              {index + 1}
            </span>
            <StepBody step={step} label={label} />
          </li>
        ))}
      </ol>
    </>
  )
}

function StepBody({ step, label }: { step: ReadingStep; label: string }) {
  const links = [...(step.links ?? [])]
  if (step.isbn) links.push({ label: "Find a copy", url: `https://openlibrary.org/isbn/${step.isbn}` })
  return (
    <div className="reading-body">
      <span className="reading-label">{label}</span>
      <span className="reading-title">{step.title}</span>
      {step.by ? <span className="reading-by">{step.by}</span> : null}
      <span className="reading-why">{step.why}</span>
      {links.length > 0 ? (
        <span className="reading-links">
          {links.map((link) => (
            <a key={link.url + link.label} href={link.url} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </span>
      ) : null}
    </div>
  )
}
