import { ERAS } from "../data/index.ts"
import { useAtlas } from "../state/atlas-context.ts"

export function EraBar() {
  const { eras, toggleEra, spotlight, playing, togglePlay } = useAtlas()

  return (
    <div className="era-bar">
      <button
        type="button"
        className={playing ? "play is-on" : "play"}
        aria-pressed={playing}
        aria-label={playing ? "Stop era playback" : "Play through the eras"}
        onClick={togglePlay}
      >
        {playing ? <span className="pause" /> : <span className="triangle" />}
      </button>
      <div className="era-track" role="group" aria-label="Filter by era">
        {ERAS.map((era) => {
          const active = eras.has(era.id)
          const lit = spotlight === era.id
          return (
            <button
              key={era.id}
              type="button"
              className={active || lit ? "era-segment is-on" : "era-segment"}
              aria-pressed={active}
              onClick={() => toggleEra(era.id)}
            >
              <span className="era-line" style={{ background: era.color }} />
              <span className="era-name">{era.label}</span>
              <span className="era-range">{era.range}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
