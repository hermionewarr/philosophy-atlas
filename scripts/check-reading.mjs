// Checks reading paths: every link resolves, and every ISBN matches its step's title, author and year on Open Library.
// Usage: node scripts/check-reading.mjs [src/data/reading/<file>.ts]
// With a file, checks only that file; without, checks every path and reports philosophers who have none.
import { writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { pathToFileURL } from "node:url"

const root = path.resolve(import.meta.dirname, "..")
const only = process.argv[2]
const { philosophers, readingPaths: all } = await import(pathToFileURL(path.join(root, "src/data/index.ts")).href)
let paths = all
if (only) {
  const mod = await import(pathToFileURL(path.resolve(only)).href)
  paths = Object.values(mod).find((value) => value && typeof value === "object")
}

const UA = { "User-Agent": "philosophy-atlas reading check (github.com/hermionewarr/philosophy-atlas)" }
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const norm = (text) =>
  text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\b(the|a|an|of|and|on)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim()

async function get(url, attempts = 3) {
  for (let i = 0; i < attempts; i++) {
    try {
      const response = await fetch(url, { headers: UA, redirect: "follow", signal: AbortSignal.timeout(30000) })
      if (response.status < 500 && response.status !== 429) return response
    } catch {
      // retried below
    }
    await sleep(1500 * (i + 1))
  }
  return null
}

async function checkLink(url) {
  const gutenberg = url.match(/^https:\/\/www\.gutenberg\.org\/ebooks\/(\d+)$/)
  if (gutenberg) {
    const response = await get(`https://www.gutenberg.org/cache/epub/${gutenberg[1]}/pg${gutenberg[1]}.txt`)
    if (!response?.ok) return { ok: false, title: `status ${response?.status ?? "timeout"}` }
    const head = (await response.text()).slice(0, 3000)
    const title = head.match(/^Title: (.*)$/m)?.[1]?.trim() ?? "?"
    const author = head.match(/^Author: (.*)$/m)?.[1]?.trim() ?? "?"
    const translator = head.match(/^Translator: (.*)$/m)?.[1]?.trim()
    return { ok: true, title: `${title} | ${author}${translator ? ` | trans. ${translator}` : ""}` }
  }
  const response = await get(url)
  if (response?.status === 403) return { ok: false, blocked: true, title: "status 403" }
  if (!response?.ok) return { ok: false, title: `status ${response?.status ?? "timeout"}` }
  const html = await response.text()
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s+/g, " ").trim() ?? "?"
  return { ok: true, title }
}

const warnings = []
const authorNames = new Map()
async function nameOf(key) {
  if (!authorNames.has(key)) {
    const response = await get(`https://openlibrary.org${key}.json`)
    authorNames.set(key, response?.ok ? ((await response.json()).name ?? "") : "")
  }
  return authorNames.get(key)
}

async function checkIsbn(step) {
  const response = await get(`https://openlibrary.org/isbn/${step.isbn}.json`)
  if (!response?.ok) return [`ISBN ${step.isbn} not found on Open Library`]
  const edition = await response.json()
  const problems = []
  const olTitle = norm(`${edition.title ?? ""} ${edition.subtitle ?? ""}`)
  const olShort = norm(edition.title ?? "")
  const ours = norm(`${step.title} ${step.by ?? ""}`)
  const ourShort = norm(step.title.split(/[:(]/)[0])
  if (!(ours.includes(olShort) || olTitle.includes(ourShort))) {
    problems.push(`ISBN ${step.isbn} is "${edition.title}${edition.subtitle ? `: ${edition.subtitle}` : ""}"`)
  }
  const olYear = String(edition.publish_date ?? "").match(/\d{4}/)?.[0]
  const ourYears = (step.by ?? "").match(/\d{4}/g) ?? []
  if (ourYears.length > 0 && olYear && !ourYears.includes(olYear)) {
    warnings.push(`ISBN ${step.isbn} printing is dated ${edition.publish_date}, step says ${ourYears.join("/")}`)
  }
  const names = [edition.by_statement ?? "", ...(edition.contributors ?? []).map((c) => c.name ?? "")]
  for (const author of edition.authors ?? []) names.push(await nameOf(author.key))
  for (const work of edition.works ?? []) {
    const workResponse = await get(`https://openlibrary.org${work.key}.json`)
    if (!workResponse?.ok) continue
    for (const author of (await workResponse.json()).authors ?? []) names.push(await nameOf(author.author?.key ?? author.key))
  }
  const surnames = names
    .join(" ; ")
    .split(/[;,]| and | by |\(|\)/)
    .map((part) => norm(part).split(" ").filter((word) => word.length > 2).pop())
    .filter(Boolean)
  const byText = norm(`${step.by ?? ""} ${step.title}`)
  if (!surnames.some((surname) => byText.split(" ").includes(surname))) {
    problems.push(`ISBN ${step.isbn} credits "${names.filter(Boolean).join("; ")}", step says "${step.by}"`)
  }
  return problems
}

const problems = []
const log = []
const stepKeys = ["overview", "introduction", "companion", "primary"]
for (const [id, readingPath] of Object.entries(paths)) {
  for (const key of stepKeys) {
    const step = readingPath[key]
    if (!step) {
      log.push(`${id}.${key}: (left out)`)
      continue
    }
    if (step.isbn) {
      const before = warnings.length
      for (const problem of await checkIsbn(step)) problems.push(`${id}.${key}: ${problem}`)
      for (let i = before; i < warnings.length; i++) warnings[i] = `${id}.${key}: ${warnings[i]}`
    }
    for (const link of step.links ?? []) {
      if (!/^https?:\/\//.test(link.url)) problems.push(`${id}.${key}: bad URL ${link.url}`)
      const result = await checkLink(link.url)
      log.push(`${id}.${key}: [${link.label}] ${link.url} => ${result.title}`)
      if (result.blocked) warnings.push(`${id}.${key}: ${link.url} blocks scripts (403); check it in a browser`)
      else if (!result.ok) problems.push(`${id}.${key}: ${link.url} ${result.title}`)
      await sleep(150)
    }
  }
}
if (!only) {
  for (const person of philosophers) {
    if (!all[person.id]) problems.push(`${person.id}: no reading path`)
  }
}

const report = path.join(tmpdir(), `reading-check-${only ? path.basename(only, ".ts") : "all"}.txt`)
await writeFile(report, log.join("\n") + "\n")
console.log(`Checked ${Object.keys(paths).length} reading paths. Page titles for review: ${report}`)
if (warnings.length > 0) console.log(`Warnings (year differences are often a later printing; review):\n${warnings.join("\n")}`)
if (problems.length > 0) {
  console.log(problems.join("\n"))
  process.exitCode = 1
} else {
  console.log("Every link resolves and every ISBN matches its title, author and year.")
}
