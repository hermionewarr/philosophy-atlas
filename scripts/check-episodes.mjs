// Re-checks src/data/episodes.ts against the live Philosophize This! RSS feed and transcript pages.
// Usage: node scripts/check-episodes.mjs
import { readFile } from "node:fs/promises"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const source = await readFile(path.join(root, "src/data/episodes.ts"), "utf8")
const entries = [
  ...source.matchAll(
    /number: (\d+),\s*title: ("(?:[^"\\]|\\.)*"),\s*date: "[^"]+",\s*guid: "([^"]+)",\s*listen: "([^"]+)",(?:\s*transcript: "([^"]+)",)?/g,
  ),
].map((match) => ({
  number: Number(match[1]),
  title: JSON.parse(match[2]),
  guid: match[3],
  listen: match[4],
  transcript: match[5],
}))

const decode = (text) =>
  text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .trim()

const feed = await (await fetch("https://feeds.megaphone.fm/QCD6036500916")).text()
const items = new Map(
  [...feed.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((match) => {
    const item = match[1]
    const title = decode(item.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "")
    const guid = decode(item.match(/<guid[^>]*>([\s\S]*?)<\/guid>/)?.[1] ?? "")
    return [guid, title]
  }),
)

const problems = []
for (const entry of entries) {
  const feedTitle = items.get(entry.guid)
  if (!feedTitle) {
    problems.push(`#${entry.number}: GUID ${entry.guid} is no longer in the feed`)
    continue
  }
  const number = Number(feedTitle.match(/Episode\s*#?\s*(\d+)/)?.[1])
  if (number !== entry.number) problems.push(`#${entry.number}: feed now numbers it ${number}`)
  if (!feedTitle.replace(/\s+/g, " ").includes(entry.title)) {
    problems.push(`#${entry.number}: title differs from feed "${feedTitle}"`)
  }
}

for (const entry of entries) {
  for (const url of [entry.listen, entry.transcript].filter(Boolean)) {
    const response = await fetch(url, { redirect: "follow" })
    if (!response.ok) problems.push(`#${entry.number}: ${url} returned ${response.status}`)
    await new Promise((resolve) => setTimeout(resolve, 150))
  }
}

console.log(`Checked ${entries.length} episodes against ${items.size} feed items.`)
if (problems.length > 0) {
  console.log(problems.join("\n"))
  process.exitCode = 1
} else {
  console.log("All episode entries match the feed and every link resolves.")
}
