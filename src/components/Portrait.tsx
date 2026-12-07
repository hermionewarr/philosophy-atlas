import { useState } from "react"
import { portraits } from "../data/portraits.ts"

function letters(name: string) {
  const words = name.replace(/^The\s+/i, "").split(/\s+/).filter(Boolean)
  if (words.length >= 2) return `${words[0][0] ?? ""}${words[words.length - 1][0] ?? ""}`.toUpperCase()
  return (words[0]?.[0] ?? "?").toUpperCase()
}

export function Portrait({
  id,
  name,
  alt = "",
  wash,
  ink,
}: {
  id: string
  name: string
  alt?: string
  wash: string
  ink: string
}) {
  const credit = portraits[id]
  const [failed, setFailed] = useState(false)
  if (!credit || failed) {
    return (
      <span className="monogram" style={{ background: wash, color: ink }} aria-hidden={alt === "" ? true : undefined}>
        {letters(name)}
      </span>
    )
  }
  return <img src={`${import.meta.env.BASE_URL}portraits/${credit.file}`} alt={alt} onError={() => setFailed(true)} />
}
