import { readingPaths } from "../data/index.ts"
import type { ReadingPath } from "../data/types.ts"

const STEPS: { key: keyof ReadingPath; label: string }[] = [
  { key: "overview", label: "After the episode" },
  { key: "introduction", label: "Introductory book" },
  { key: "companion", label: "Reading companion" },
  { key: "primary", label: "Primary text" },
]

export function FurtherReading({ id }: { id: string }) {
  const path = readingPaths[id]
  if (!path) return null
  return (
    <>
      <h3>Further reading</h3>
      <p className="works-note">A path from the podcast to the philosopher's own words, easiest first.</p>
      <ol className="reading">
        {STEPS.map(({ key, label }, index) => {
          const step = path[key]
          return (
            <li key={key}>
              <span className="reading-num" aria-hidden="true">
                {index + 1}
              </span>
              <div className="reading-body">
                <span className="reading-label">{label}</span>
                <span className="reading-title">{step.title}</span>
                {step.by ? <span className="reading-by">{step.by}</span> : null}
                <span className="reading-why">{step.why}</span>
                {step.links && step.links.length > 0 ? (
                  <span className="reading-links">
                    {step.links.map((link) => (
                      <a key={link.url + link.label} href={link.url} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    ))}
                  </span>
                ) : null}
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}
