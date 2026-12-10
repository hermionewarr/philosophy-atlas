import { philosophers, schoolById, schools } from "../data/index.ts"
import type { Philosopher, School, SchoolId, ZoomTier } from "../data/types.ts"

const COLUMN = 132
const ROW = 148

/**
 * Western schools read like text, left to right and then down, one row per broad era. The Eastern traditions
 * form their own block to the right. Every school in `schools` must appear exactly once.
 */
const WEST: SchoolId[][] = [
  ["ancient", "medieval", "renaissance"],
  ["rationalism", "empiricism", "enlightenment"],
  ["pragmatism", "continental", "existentialism"],
  ["critical", "analytic", "structuralism"],
]
const EAST: SchoolId[][] = [
  ["indian", "confucian"],
  ["buddhist", "daoist"],
]

/** How far a wash's blur reaches past its ellipse. */
export const WASH_BLUR = 28
const ORIGIN = { x: 80, y: 120 }
/** Room between neighbouring washes: blur on both sides plus clear space, and above each row for its title. */
const GAP = { x: 2 * WASH_BLUR + 80, y: 2 * WASH_BLUR + 70 }
const BLOCK_GAP = 200

export function tierForScale(scale: number): ZoomTier {
  if (scale < 0.78) return 0
  if (scale < 1.2) return 1
  return 2
}

export function scaleForTier(tier: ZoomTier) {
  if (tier === 0) return 0.5
  if (tier === 1) return 0.96
  return 1.38
}

function byBirth(a: Philosopher, b: Philosopher) {
  return a.birth - b.birth || a.name.localeCompare(b.name)
}

export function pickVisible(members: Philosopher[], tier: ZoomTier) {
  if (tier === 2 || members.length <= 3) return [...members].sort(byBirth)
  const limit = tier === 0 ? 3 : 6
  return [...members].sort((a, b) => a.rank - b.rank).slice(0, limit).sort(byBirth)
}

export type NodePlacement = { id: string; x: number; y: number }

export type SchoolLayout = {
  school: School
  nodes: NodePlacement[]
  hiddenCount: number
  bounds: { cx: number; cy: number; rx: number; ry: number }
}

type Box = { left: number; top: number; right: number; bottom: number }
type Slot = { anchor: { x: number; y: number }; box: Box }

function chronoColumns(people: Philosopher[], maxRows: number) {
  const columns: Philosopher[][] = []
  let current: Philosopher[] = []
  for (const person of [...people].sort(byBirth)) {
    if (current.length >= maxRows) {
      columns.push(current)
      current = []
    }
    current.push(person)
  }
  if (current.length > 0) columns.push(current)
  return columns
}

function placeColumns(columns: Philosopher[][], centerX: number, topY: number) {
  return columns.flatMap((column, columnIndex) => {
    const x = centerX + (columnIndex - (columns.length - 1) / 2) * COLUMN
    return column.map((person, rowIndex) => ({
      id: person.id,
      x,
      y: topY + rowIndex * ROW,
    }))
  })
}

function placeFlow(people: Philosopher[], centerX: number, centerY: number): NodePlacement[] {
  if (people.length === 0) return []
  const maxRows = people.length <= 3 ? 1 : people.length <= 6 ? 2 : people.length <= 13 ? 3 : people.length <= 20 ? 4 : 5
  const columns = chronoColumns(people, maxRows)
  const flowRows = Math.max(...columns.map((column) => column.length))
  const flowHeight = Math.max(0, flowRows - 1) * ROW
  return placeColumns(columns, centerX, centerY - flowHeight / 2)
}

function placeSchool(
  school: School,
  members: Philosopher[],
  tier: ZoomTier,
  anchor: { x: number; y: number },
): SchoolLayout {
  const visible = pickVisible(members, tier)
  const nodes = placeFlow(visible, anchor.x, anchor.y)

  if (nodes.length === 0) {
    return {
      school,
      nodes,
      hiddenCount: members.length,
      bounds: { cx: anchor.x, cy: anchor.y, rx: 150, ry: 78 },
    }
  }

  const xs = nodes.map((node) => node.x)
  const ys = nodes.map((node) => node.y)
  const minX = Math.min(...xs) - 78
  const maxX = Math.max(...xs) + 78
  const minY = Math.min(...ys) - 70
  const maxY = Math.max(...ys) + 78

  return {
    school,
    nodes,
    hiddenCount: Math.max(0, members.length - visible.length),
    bounds: {
      cx: (minX + maxX) / 2,
      cy: (minY + maxY) / 2,
      rx: Math.max(150, (maxX - minX) / 2),
      ry: Math.max(86, (maxY - minY) / 2),
    },
  }
}

function membersOf(people: Philosopher[], id: SchoolId) {
  return people.filter((person) => person.schoolId === id)
}

/** Lays a block out as a table: each column as wide as its widest school, each row as tall as its tallest. */
function placeBlock(rows: SchoolId[][], left: number, top: number, tier: ZoomTier, slots: Map<SchoolId, Slot>) {
  const sizes = rows.map((row) =>
    row.map((id) => placeSchool(schoolById[id], membersOf(philosophers, id), tier, { x: 0, y: 0 }).bounds),
  )
  const columnCount = Math.max(...rows.map((row) => row.length))
  const widths = Array.from({ length: columnCount }, (_, column) =>
    Math.max(...sizes.map((row) => (row[column] ? row[column].rx * 2 : 0))),
  )
  let y = top
  rows.forEach((row, rowIndex) => {
    let x = left
    row.forEach((id, column) => {
      const size = sizes[rowIndex][column]
      const cx = x + widths[column] / 2
      slots.set(id, {
        anchor: { x: cx - size.cx, y: y + size.ry - size.cy },
        box: { left: cx - size.rx, right: cx + size.rx, top: y, bottom: y + size.ry * 2 },
      })
      x += widths[column] + GAP.x
    })
    y += Math.max(...sizes[rowIndex].map((size) => size.ry * 2)) + GAP.y
  })
  return left + widths.reduce((sum, width) => sum + width, 0) + GAP.x * (columnCount - 1)
}

const slotCache = new Map<ZoomTier, Map<SchoolId, Slot>>()

/**
 * Each school's place at a tier, sized for all of its members. Filters only ever show fewer people, so a
 * filtered school stays inside its slot and the map doesn't shift when filters change.
 */
function slotsFor(tier: ZoomTier) {
  const cached = slotCache.get(tier)
  if (cached) return cached
  const slots = new Map<SchoolId, Slot>()
  const westRight = placeBlock(WEST, ORIGIN.x, ORIGIN.y, tier, slots)
  placeBlock(EAST, westRight + BLOCK_GAP, ORIGIN.y, tier, slots)
  slotCache.set(tier, slots)
  return slots
}

export function anchorFor(school: School, tier: ZoomTier) {
  const slot = slotsFor(tier).get(school.id)
  if (!slot) throw new Error(`No map slot for ${school.id}`)
  return slot.anchor
}

/** Everything the map draws at a tier, with room for the first row's titles. */
export function mapBounds(tier: ZoomTier) {
  const boxes = [...slotsFor(tier).values()].map((slot) => slot.box)
  return {
    minX: Math.min(...boxes.map((box) => box.left)) - WASH_BLUR,
    minY: Math.min(...boxes.map((box) => box.top)) - 90,
    maxX: Math.max(...boxes.map((box) => box.right)) + WASH_BLUR,
    maxY: Math.max(...boxes.map((box) => box.bottom)) + WASH_BLUR,
  }
}

function distanceToBox(point: { x: number; y: number }, box: Box) {
  const dx = Math.max(box.left - point.x, 0, point.x - box.right)
  const dy = Math.max(box.top - point.y, 0, point.y - box.bottom)
  return Math.hypot(dx, dy)
}

/**
 * Where a world point at one tier ends up at another: it keeps its place relative to the nearest school, so a
 * zoom across tiers holds that school under the cursor or fingers.
 */
export function carryPoint(point: { x: number; y: number }, from: ZoomTier, to: ZoomTier) {
  if (from === to) return point
  const source = slotsFor(from)
  const target = slotsFor(to)
  let nearest: SchoolId | null = null
  let best = Infinity
  for (const [id, slot] of source) {
    const distance = distanceToBox(point, slot.box)
    if (distance < best) {
      best = distance
      nearest = id
    }
  }
  const a = nearest ? source.get(nearest) : undefined
  const b = nearest ? target.get(nearest) : undefined
  if (!a || !b) return point
  const ax = (a.box.left + a.box.right) / 2
  const ay = (a.box.top + a.box.bottom) / 2
  const bx = (b.box.left + b.box.right) / 2
  const by = (b.box.top + b.box.bottom) / 2
  return {
    x: bx + ((point.x - ax) * (b.box.right - b.box.left)) / (a.box.right - a.box.left),
    y: by + ((point.y - ay) * (b.box.bottom - b.box.top)) / (a.box.bottom - a.box.top),
  }
}

export function layoutSchool(school: School, members: Philosopher[], tier: ZoomTier): SchoolLayout {
  return placeSchool(school, members, tier, anchorFor(school, tier))
}

export function layoutMap(people: Philosopher[], tier: ZoomTier) {
  return schools
    .map((school) => {
      const members = membersOf(people, school.id)
      if (members.length === 0) return null
      return layoutSchool(school, members, tier)
    })
    .filter((layout): layout is SchoolLayout => layout !== null)
}

/** The far corner of everything drawn, so the world can grow when the full schools need more room. */
export function mapExtent(layouts: SchoolLayout[]) {
  let x = 0
  let y = 0
  for (const layout of layouts) {
    x = Math.max(x, layout.bounds.cx + layout.bounds.rx)
    y = Math.max(y, layout.bounds.cy + layout.bounds.ry)
  }
  return { x, y }
}

export function positionOf(person: Philosopher, people: Philosopher[], tier: ZoomTier) {
  for (const layout of layoutMap(people, tier)) {
    const node = layout.nodes.find((item) => item.id === person.id)
    if (node) return node
  }
  return null
}

export function requiredTier(person: Philosopher, people: Philosopher[]): ZoomTier {
  const school = schoolById[person.schoolId]
  const members = people.filter((item) => item.schoolId === school.id)
  const tiers: ZoomTier[] = [0, 1, 2]
  for (const tier of tiers) {
    if (pickVisible(members, tier).some((item) => item.id === person.id)) return tier
  }
  return 2
}

function washesOverlap(a: SchoolLayout["bounds"], b: SchoolLayout["bounds"]) {
  // Bounding boxes of the blurred ellipses: if these are apart, the washes are too.
  return (
    Math.abs(a.cx - b.cx) < a.rx + b.rx + 2 * WASH_BLUR && Math.abs(a.cy - b.cy) < a.ry + b.ry + 2 * WASH_BLUR
  )
}

/** Throws if a school has no place on the map, or if any two schools' washes touch at any zoom tier. */
export function assertLayout() {
  const placed = [...WEST.flat(), ...EAST.flat()]
  for (const school of schools) {
    const count = placed.filter((id) => id === school.id).length
    if (count !== 1) throw new Error(`${school.id} appears ${count} times in the map layout`)
  }
  const tiers: ZoomTier[] = [0, 1, 2]
  for (const tier of tiers) {
    const layouts = layoutMap(philosophers, tier)
    for (let i = 0; i < layouts.length; i += 1) {
      for (let j = i + 1; j < layouts.length; j += 1) {
        if (washesOverlap(layouts[i].bounds, layouts[j].bounds)) {
          throw new Error(`${layouts[i].school.id} and ${layouts[j].school.id} overlap on the map at tier ${tier}`)
        }
      }
    }
    const westRight = Math.max(...layouts.filter((l) => WEST.flat().includes(l.school.id)).map((l) => l.bounds.cx + l.bounds.rx))
    const eastLeft = Math.min(...layouts.filter((l) => EAST.flat().includes(l.school.id)).map((l) => l.bounds.cx - l.bounds.rx))
    if (eastLeft <= westRight) throw new Error(`Eastern traditions are not all right of the Western schools at tier ${tier}`)
  }
}
