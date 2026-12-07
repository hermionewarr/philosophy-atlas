import { episodeAlternatives, episodesFor, type Episode } from "../data/episodes.ts"

export function EpisodeLinks({ id, name }: { id: string; name: string }) {
  const covered = episodesFor(id)
  const alternative = episodeAlternatives[id]
  if (!covered && !alternative) return null

  return (
    <section className="episodes" aria-label="On Philosophize This!">
      <h3>On Philosophize This!</h3>
      {covered ? (
        <>
          {covered.main.length > 0 ? <EpisodeList episodes={covered.main} /> : null}
          {covered.also.length > 0 ? (
            <>
              <p className="episodes-sub">{covered.main.length > 0 ? "Also discussed in" : "Discussed in"}</p>
              <EpisodeList episodes={covered.also} />
            </>
          ) : null}
        </>
      ) : alternative ? (
        <p className="quiet episodes-none">
          No episode covers {name} yet. For an introduction, try the {alternative.source} entry{" "}
          <a href={alternative.url} target="_blank" rel="noreferrer">
            {alternative.title}
          </a>
          .
        </p>
      ) : null}
    </section>
  )
}

function EpisodeList({ episodes }: { episodes: Episode[] }) {
  return (
    <ul className="episode-list">
      {episodes.map((episode) => (
        <li key={episode.number}>
          <span className="episode-number">#{episode.number}</span>
          <span className="episode-title">{episode.title}</span>
          <span className="episode-actions">
            <a href={episode.listen} target="_blank" rel="noreferrer" aria-label={`Listen to episode ${episode.number}`}>
              Listen
            </a>
            {episode.transcript ? (
              <a
                href={episode.transcript}
                target="_blank"
                rel="noreferrer"
                aria-label={`Transcript of episode ${episode.number}`}
              >
                Transcript
              </a>
            ) : (
              <span className="quiet">No transcript yet</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  )
}
