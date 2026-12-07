export type ChallengeAttempt = {
  /** Index into the card's options at the time it was answered. */
  choice: number
  best: boolean
  at: string
}

export type PhilosopherProgress = {
  version: 1
  challenges: Record<string, { attempts: ChallengeAttempt[] }>
}

/**
 * Everything that reads or writes saved progress goes through this, so a synced
 * backend can replace the localStorage one without touching the components.
 */
export type ProgressStore = {
  read: (philosopherId: string) => PhilosopherProgress
  write: (philosopherId: string, progress: PhilosopherProgress) => void
}

const KEY_PREFIX = "philosophy-atlas-progress:"
const MAX_ATTEMPTS = 20

export function emptyProgress(): PhilosopherProgress {
  return { version: 1, challenges: {} }
}

function parseProgress(raw: string | null): PhilosopherProgress {
  if (!raw) return emptyProgress()
  try {
    const data = JSON.parse(raw) as Partial<PhilosopherProgress> | null
    if (!data || data.version !== 1 || typeof data.challenges !== "object" || !data.challenges) return emptyProgress()
    const challenges: PhilosopherProgress["challenges"] = {}
    for (const [id, entry] of Object.entries(data.challenges)) {
      const attempts = Array.isArray(entry?.attempts)
        ? entry.attempts.filter(
            (item): item is ChallengeAttempt =>
              typeof item?.choice === "number" && typeof item.best === "boolean" && typeof item.at === "string",
          )
        : []
      challenges[id] = { attempts }
    }
    return { version: 1, challenges }
  } catch {
    return emptyProgress()
  }
}

export const localProgressStore: ProgressStore = {
  read: (philosopherId) => {
    try {
      return parseProgress(localStorage.getItem(KEY_PREFIX + philosopherId))
    } catch {
      return emptyProgress()
    }
  },
  write: (philosopherId, progress) => {
    try {
      localStorage.setItem(KEY_PREFIX + philosopherId, JSON.stringify(progress))
    } catch {
      // Storage can be full or blocked (private browsing); progress then lasts only for the session.
    }
  },
}

export function withAttempt(
  progress: PhilosopherProgress,
  challengeId: string,
  attempt: ChallengeAttempt,
): PhilosopherProgress {
  const previous = progress.challenges[challengeId]?.attempts ?? []
  return {
    ...progress,
    challenges: {
      ...progress.challenges,
      [challengeId]: { attempts: [...previous, attempt].slice(-MAX_ATTEMPTS) },
    },
  }
}
