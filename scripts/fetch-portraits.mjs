import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const source = await readFile(path.join(root, "src/data/philosophers.ts"), "utf8")
const people = [...source.matchAll(/id: "([^"]+)",\s*\n\s*name: "([^"]+)",\s*\n\s*label: "([^"]+)"/g)].map(
  (match) => ({
    id: match[1],
    name: match[2],
    label: match[3],
  }),
)

const endpoint = "https://commons.wikimedia.org/w/api.php"
const headers = {
  "User-Agent": "PhilosophyAtlas/0.1 (personal educational atlas; local portraits)",
  "Api-User-Agent": "PhilosophyAtlas/0.1 (personal educational atlas; local portraits)",
}

const preferred = {
  socrates: "Socrates_Louvre.jpg",
  plato: "Plato_Silanion_Musei_Capitolini_MC1377.jpg",
  aristotle: "Aristotle_Altemps_Inv8575.jpg",
  heraclitus: "Heraclitus,_Johannes_Moreelse.jpg",
  epicurus: "Epikouros_BM_1843.jpg",
  augustine: "Saint_Augustine_by_Philippe_de_Champaigne.jpg",
  aquinas: "Carlo_Crivelli_007.jpg",
  descartes: "Frans_Hals_-_Portret_van_René_Descartes.jpg",
  spinoza: "Spinoza.jpg",
  leibniz: "Gottfried_Wilhelm_Leibniz,_Bernhard_Christoph_Francke.jpg",
  locke: "JohnLocke.png",
  berkeley: "George_Berkeley_by_John_Smibert.jpg",
  hume: "David_Hume.jpg",
  kant: "Kant_gemaelde_3.jpg",
  rousseau: "Jean-Jacques_Rousseau_(painted_portrait).jpg",
  voltaire: "Nicolas_de_Largillière,_François-Marie_Arouet_dit_Voltaire_(vers_1724-1725)_-001.jpg",
  wollstonecraft: "Mary_Wollstonecraft_by_John_Opie_(c._1797).jpg",
  hegel: "Hegel_portrait_by_Schlesinger_1831.jpg",
  nietzsche: "Friedrich_Nietzsche.jpg",
  schopenhauer: "Arthur_Schopenhauer_by_J_Schäfer,_1859.jpg",
  kierkegaard: "Kierkegaard.jpg",
  marx: "Karl_Marx_001.jpg",
  mill: "John_Stuart_Mill_by_London_Stereoscopic_Company,_c1870.jpg",
  frege: "Young_frege.jpg",
  peirce: "Charles_Sanders_Peirce_theb3558.jpg",
  james: "William_James_b1842c.jpg",
  buddha: "Gandhara_Buddha_(tnm).jpeg",
  confucius: "Konfuzius-1770.jpg",
  laozi: "Laozi.jpg",
}

function isPublicDomain(meta) {
  const shortName = `${meta?.LicenseShortName?.value ?? ""}`
  const license = `${meta?.License?.value ?? ""}`
  const blob = `${shortName} ${license}`
  if (/cc[- ]?by|gfdl|all rights reserved|fair use/i.test(blob) && !/public domain|cc0|pd-old/i.test(blob)) {
    return false
  }
  return /public domain|cc0|cc-zero|pd-old|no restrictions/i.test(blob)
}

function sleep(ms) {
  return new Promise((resolveSleep) => setTimeout(resolveSleep, ms))
}

function titleOk(title, person) {
  const text = title.toLowerCase().replace(/[_-]+/g, " ")
  if (
    /portal|collage|montage|school of athens|philosophers\.jpg|feuerbach|king of ockham|various heads|thomas moore|pjotr|christianowitsch|lizzie|reddy ambati|foucault met|rudolf and agnes|agnes carnap/.test(
      text,
    )
  ) {
    return false
  }
  if (person.id === "thales") return /milet/.test(text)
  const name = person.name.toLowerCase().replace(/^the /, "")
  const label = person.label.toLowerCase()
  const word = (value) => new RegExp(`\\b${value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(text)
  const compact = text.replace(/[^a-z0-9]+/g, "")
  const folded = label.replace(/[^a-z0-9]+/g, "")
  return word(name) || word(label) || (folded.length >= 5 && compact.includes(folded))
}

async function api(params, attempt = 0) {
  const url = new URL(endpoint)
  url.search = new URLSearchParams({ format: "json", ...params }).toString()
  const response = await fetch(url, { headers })
  if (response.status === 429 && attempt < 6) {
    const wait = 6000 * (attempt + 1)
    console.log(`rate limited, waiting ${wait / 1000}s`)
    await sleep(wait)
    return api(params, attempt + 1)
  }
  if (!response.ok) throw new Error(`Commons ${response.status}`)
  return response.json()
}

async function infoFor(titles) {
  const data = await api({
    action: "query",
    titles: titles.map((title) => (title.startsWith("File:") ? title : `File:${title}`)).join("|"),
    prop: "imageinfo",
    iiprop: "url|mime|size|extmetadata",
    iiurlwidth: "720",
  })
  return Object.values(data.query?.pages ?? {})
}

function pickFromPage(page) {
  const info = page?.imageinfo?.[0]
  if (!info || page.missing !== undefined) return null
  if (!isPublicDomain(info.extmetadata)) return null
  if (!/^image\/(jpeg|png|webp)$/.test(info.mime ?? "")) return null
  const url = info.thumburl || info.url
  if (!url) return null
  if (!info.thumburl && info.size > 2_500_000) return null
  return {
    url,
    mime: info.mime,
    title: page.title.replace(/^File:/, ""),
    source: `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`,
    license: info.extmetadata?.LicenseShortName?.value ?? "Public domain",
    artist: strip(info.extmetadata?.Artist?.value ?? "Unknown"),
  }
}

function strip(value) {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 240)
}

async function searchFile(person) {
  const data = await api({
    action: "query",
    list: "search",
    srsearch: `${person.name} portrait`,
    srnamespace: "6",
    srlimit: "8",
  })
  const titles = (data.query?.search ?? []).map((hit) => hit.title).filter((title) => titleOk(title, person))
  if (titles.length === 0) return null
  const pages = await infoFor(titles)
  for (const page of pages) {
    const picked = pickFromPage(page)
    if (picked && titleOk(picked.title, person)) return picked
  }
  return null
}

async function resolve(person) {
  const file = preferred[person.id]
  if (file) {
    try {
      const pages = await infoFor([file])
      const picked = pickFromPage(pages[0])
      if (picked) return picked
    } catch {
      // Search is the fallback when a preferred file is missing or not public domain.
    }
  }
  return searchFile(person)
}

function extension(mime, url) {
  if (mime === "image/png" || url.includes(".png")) return "png"
  if (mime === "image/webp" || url.includes(".webp")) return "webp"
  return "jpg"
}

const outDir = path.join(root, "public", "portraits")
const portraitFile = path.join(root, "src/data/portraits.ts")
await mkdir(outDir, { recursive: true })

const marker = "export const portraits: Record<string, PortraitCredit> = "
const previousSource = await readFile(portraitFile, "utf8")
const previous = JSON.parse(previousSource.slice(previousSource.indexOf(marker) + marker.length))
const credits = {}
let index = 0
for (const person of people) {
  index += 1
  process.stdout.write(`[${index}/${people.length}] ${person.id} `)
  const kept = previous[person.id]
  if (kept && titleOk(kept.title, person)) {
    credits[person.id] = kept
    console.log("kept")
    continue
  }
  try {
    const found = await resolve(person)
    if (!found) {
      console.log("no public-domain image")
      continue
    }
    const response = await fetch(found.url, { headers })
    if (!response.ok) {
      console.log(`download ${response.status}`)
      continue
    }
    const bytes = Buffer.from(await response.arrayBuffer())
    const ext = extension(found.mime, found.url)
    const file = `${person.id}.${ext}`
    await writeFile(path.join(outDir, file), bytes)
    credits[person.id] = {
      file,
      title: found.title,
      source: found.source,
      license: strip(found.license),
      artist: found.artist || "Unknown",
    }
    console.log(credits[person.id].license)
  } catch (error) {
    console.log(error instanceof Error ? error.message : "failed")
  }
  await sleep(1100)
}

const body =
  `export type PortraitCredit = {\n` +
  `  file: string\n` +
  `  title: string\n` +
  `  source: string\n` +
  `  license: string\n` +
  `  artist: string\n` +
  `}\n\n` +
  `export const portraits: Record<string, PortraitCredit> = ${JSON.stringify(credits, null, 2)}\n`

await writeFile(path.join(root, "src/data/portraits.ts"), body)
console.log(`saved ${Object.keys(credits).length} portraits`)
