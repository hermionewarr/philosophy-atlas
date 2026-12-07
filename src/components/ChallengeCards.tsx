import { useRef, useState } from "react"
import { challengesByPhilosopher, type Challenge } from "../data/challenges.ts"
import { philosopherById } from "../data/index.ts"
import type { Philosopher } from "../data/types.ts"
import { localProgressStore, withAttempt, type PhilosopherProgress, type ProgressStore } from "../lib/progress.ts"
import "../styles/challenges.css"

type CardStatus = "new" | "first-try" | "solved" | "tried"

const STATUS_LABEL: Record<CardStatus, string> = {
  new: "Not tried yet",
  "first-try": "Best answer on the first try",
  solved: "Best answer found after a retry",
  tried: "Tried, best answer not found yet",
}

function statusOf(progress: PhilosopherProgress, cardId: string): CardStatus {
  const attempts = progress.challenges[cardId]?.attempts ?? []
  if (attempts.length === 0) return "new"
  if (attempts[0].best) return "first-try"
  return attempts.some((attempt) => attempt.best) ? "solved" : "tried"
}

function shuffledIndices(length: number) {
  const order = Array.from({ length }, (_, index) => index)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

export function ChallengeCards({
  philosopher,
  onPick,
  store = localProgressStore,
}: {
  philosopher: Philosopher
  onPick: (id: string) => void
  store?: ProgressStore
}) {
  const cards = challengesByPhilosopher[philosopher.id] ?? []
  const [progress, setProgress] = useState(() => store.read(philosopher.id))
  const [index, setIndex] = useState(0)
  const [order, setOrder] = useState(() => shuffledIndices(cards[0]?.options.length ?? 0))
  const [choice, setChoice] = useState<number | null>(null)
  const top = useRef<HTMLElement>(null)

  if (cards.length === 0) return null

  const card = cards[index]
  const statuses = cards.map((item) => statusOf(progress, item.id))
  const firstTry = statuses.filter((status) => status === "first-try").length
  const tried = statuses.filter((status) => status !== "new").length

  const open = (next: number) => {
    setIndex(next)
    setOrder(shuffledIndices(cards[next].options.length))
    setChoice(null)
    top.current?.scrollIntoView({ block: "start", behavior: "smooth" })
  }

  const answer = (optionIndex: number) => {
    if (choice !== null) return
    setChoice(optionIndex)
    const next = withAttempt(progress, card.id, {
      choice: optionIndex,
      best: Boolean(card.options[optionIndex].best),
      at: new Date().toISOString(),
    })
    setProgress(next)
    store.write(philosopher.id, next)
  }

  return (
    <section className="challenges" ref={top} aria-labelledby="challenge-heading">
      <div className="challenges-head">
        <h3 id="challenge-heading">Challenge yourself</h3>
        <p className="challenges-score">
          {tried === 0
            ? `${cards.length} cards`
            : `${firstTry} of ${cards.length} right first time`}
        </p>
      </div>
      <p className="challenges-intro">
        Argue with {philosopher.name}. Each card has one strongest answer; the others are tempting but flawed.
      </p>
      <nav className="challenge-tabs" aria-label="Challenge cards">
        {cards.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`challenge-tab is-${statuses[i]}`}
            aria-current={i === index ? "step" : undefined}
            aria-label={`Card ${i + 1}: ${STATUS_LABEL[statuses[i]]}`}
            title={STATUS_LABEL[statuses[i]]}
            onClick={() => open(i)}
          >
            {i + 1}
          </button>
        ))}
      </nav>
      <ChallengeCard card={card} order={order} choice={choice} onAnswer={answer} onPick={onPick} />
      {choice !== null ? (
        <div className="challenge-actions">
          <button type="button" className="challenge-button is-quiet" onClick={() => open(index)}>
            Try again
          </button>
          {cards.length > 1 ? (
            <button type="button" className="challenge-button" onClick={() => open((index + 1) % cards.length)}>
              Next card
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

function ChallengeCard({
  card,
  order,
  choice,
  onAnswer,
  onPick,
}: {
  card: Challenge
  order: number[]
  choice: number | null
  onAnswer: (optionIndex: number) => void
  onPick: (id: string) => void
}) {
  const answered = choice !== null
  const objector = card.objection?.byId ? philosopherById.get(card.objection.byId) : undefined
  const question =
    card.kind === "defend" ? "Which reply best defends the view?" : "Which objection does the most damage to this view?"
  const bestLabel = card.kind === "defend" ? "Strongest reply" : "Most damaging"
  const gotIt = answered && Boolean(card.options[choice].best)

  return (
    <article className="challenge-card">
      <p className="challenge-kind">{card.kind === "defend" ? "Defend the view" : "Find the weak spot"}</p>
      <p className="challenge-claim">{card.claim}</p>
      {card.objection ? (
        <div className="challenge-objection">
          <p className="challenge-by">
            Objection from{" "}
            {objector ? (
              <button type="button" className="challenge-person" onClick={() => onPick(objector.id)}>
                {card.objection.by}
              </button>
            ) : (
              card.objection.by
            )}
          </p>
          <p>{card.objection.text}</p>
        </div>
      ) : null}
      <p className="challenge-question" id={`${card.id}-question`}>
        {question}
      </p>
      {answered ? (
        <p className={`challenge-result${gotIt ? " is-right" : ""}`} role="status">
          {gotIt ? "You found it." : "Not the strongest. Each option's flaw is explained below."}
        </p>
      ) : null}
      <ol className="challenge-options" aria-labelledby={`${card.id}-question`}>
        {order.map((optionIndex, position) => {
          const option = card.options[optionIndex]
          const picked = choice === optionIndex
          const state = !answered ? "" : option.best ? " is-best" : picked ? " is-wrong" : " is-other"
          return (
            <li key={optionIndex} className={`challenge-option${state}`}>
              <button
                type="button"
                disabled={answered}
                aria-pressed={answered ? picked : undefined}
                onClick={() => onAnswer(optionIndex)}
              >
                <span className="challenge-letter" aria-hidden="true">
                  {String.fromCharCode(65 + position)}
                </span>
                <span>{option.text}</span>
              </button>
              {answered ? (
                <div className="challenge-why">
                  {option.best || picked ? (
                    <p className="challenge-tag">
                      {option.best ? bestLabel : null}
                      {option.best && picked ? " · " : null}
                      {picked ? "Your answer" : null}
                    </p>
                  ) : null}
                  <p>{option.why}</p>
                </div>
              ) : null}
            </li>
          )
        })}
      </ol>
      {answered ? (
        <div className="challenge-reveal">
          <h4>How the debate went</h4>
          <p>{card.debate}</p>
          <h4>Sources</h4>
          <ul className="challenge-sources">
            {card.sources.map((source) => (
              <li key={source.label}>
                {source.url ? (
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.label}
                  </a>
                ) : (
                  source.label
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="challenge-cite">
          Drawn from{" "}
          {card.sources
            .filter((source) => source.url)
            .map((source, i) => (
              <span key={source.label}>
                {i > 0 ? ", " : null}
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.label}
                </a>
              </span>
            ))}
        </p>
      )}
    </article>
  )
}
