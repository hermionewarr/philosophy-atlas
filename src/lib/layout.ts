import { schoolById, schools } from "../data/index.ts"
import type { Philosopher, School, ZoomTier } from "../data/types.ts"

const COLUMN = 132
const ROW = 148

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
  const maxRows = people.length <= 3 ? 1 : people.length <= 6 ? 2 : 3
  const columns = chronoColumns(people, maxRows)
  const flowRows = Math.max(...columns.map((column) => column.length))
  const flowHeight = Math.max(0, flowRows - 1) * ROW
  return placeColumns(columns, centerX, centerY - flowHeight / 2)
}

export function layoutSchool(school: School, members: Philosopher[], tier: ZoomTier): SchoolLayout {
  const visible = pickVisible(members, tier)
  const nodes = placeFlow(visible, school.x, school.y)

  if (nodes.length === 0) {
    return {
      school,
      nodes,
      hiddenCount: members.length,
      bounds: { cx: school.x, cy: school.y, rx: 150, ry: 78 },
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

function shiftLayout(layout: SchoolLayout, dx: number, dy: number) {
  for (const node of layout.nodes) {
    node.x += dx
    node.y += dy
  }
  layout.bounds.cx += dx
  layout.bounds.cy += dy
}

function layoutPoints(layout: SchoolLayout) {
  return [
    ...layout.nodes.map((node) => ({ x: node.x, y: node.y, label: false })),
    { x: layout.bounds.cx, y: layout.bounds.cy - layout.bounds.ry + 18, label: true },
  ]
}

function separateSchools(layouts: SchoolLayout[]) {
  for (let pass = 0; pass < 12; pass += 1) {
    let moved = false
    for (let i = 0; i < layouts.length; i += 1) {
      for (let j = i + 1; j < layouts.length; j += 1) {
        let worst = 0
        let pushX = 0
        let pushY = 0
        for (const left of layoutPoints(layouts[i])) {
          for (const right of layoutPoints(layouts[j])) {
            const dx = right.x - left.x
            const dy = right.y - left.y
            const distance = Math.hypot(dx, dy) || 1
            const needed = left.label || right.label ? 156 : 108
            const deficit = needed - distance
            if (deficit <= worst) continue
            worst = deficit
            pushX = (dx / distance) * deficit
            pushY = (dy / distance) * deficit
          }
        }
        if (worst <= 0) continue
        if (pushY >= 0) shiftLayout(layouts[j], pushX, pushY)
        else shiftLayout(layouts[i], -pushX, -pushY)
        moved = true
      }
    }
    if (!moved) break
  }
}

export function layoutMap(people: Philosopher[], tier: ZoomTier) {
  const layouts = schools
    .map((school) => {
      const members = people.filter((person) => person.schoolId === school.id)
      if (members.length === 0) return null
      return layoutSchool(school, members, tier)
    })
    .filter((layout): layout is SchoolLayout => layout !== null)
  separateSchools(layouts)
  return layouts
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
