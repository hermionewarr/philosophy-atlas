import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import { philosopherById, philosophers, schoolById } from "../data/index.ts"
import { WORLD } from "../data/index.ts"
import type { Philosopher, ZoomTier } from "../data/types.ts"
import {
  anchorFor,
  carryPoint,
  layoutMap,
  mapBounds,
  mapExtent,
  positionOf,
  requiredTier,
  scaleForTier,
  tierForScale,
  type SchoolLayout,
} from "../lib/layout.ts"
import { connectedIds, inSpotlight } from "../lib/people.ts"
import { useAtlas } from "../state/atlas-context.ts"
import { Portrait } from "../components/Portrait.tsx"

type View = { x: number; y: number; scale: number }

const MIN_SCALE = 0.32
const MAX_SCALE = 1.7
/** Labels keep a fixed on-screen size, so below this scale neighbouring names start to collide. */
const LEGIBLE_SCALE = 0.5
const DATES_SCALE = 0.6
const NAMES_SCALE = 0.45
const TAP_SLOP = 6
const TOOLS_HEIGHT = 52
const DOUBLE_TAP_MS = 320

function clampScale(scale: number) {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale))
}

/** Zooms so the screen point (px, py) stays over the same place, allowing for schools moving between tiers. */
function zoomAbout(current: View, px: number, py: number, scale: number): View {
  const world = { x: (px - current.x) / current.scale, y: (py - current.y) / current.scale }
  const carried = carryPoint(world, tierForScale(current.scale), tierForScale(scale))
  return { scale, x: px - carried.x * scale, y: py - carried.y * scale }
}

type Pointer = { x: number; y: number }
type Gesture = {
  pointers: Map<number, Pointer>
  start: Pointer & { vx: number; vy: number }
  moved: boolean
  pinch: { distance: number; mid: Pointer } | null
}

function pinchOf(pointers: Map<number, Pointer>) {
  const [a, b] = [...pointers.values()]
  return { distance: Math.hypot(a.x - b.x, a.y - b.y) || 1, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } }
}

function curve(
  from: { x: number; y: number },
  to: { x: number; y: number },
  obstacles: { x: number; y: number }[],
  lane: number,
) {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const length = Math.hypot(dx, dy) || 1
  const inset = 48
  const startX = from.x + (dx / length) * inset
  const startY = from.y + (dy / length) * inset
  const endX = to.x - (dx / length) * inset
  const endY = to.y - (dy / length) * inset
  const nx = -dy / length
  const ny = dx / length
  const sdx = endX - startX
  const sdy = endY - startY
  const span = sdx * sdx + sdy * sdy || 1
  const blocked = obstacles.some((node) => {
    const along = ((node.x - startX) * sdx + (node.y - startY) * sdy) / span
    if (along <= 0.04 || along >= 0.96) return false
    const closestX = startX + sdx * along
    const closestY = startY + sdy * along
    return Math.hypot(node.x - closestX, node.y - closestY) < 100
  })
  const laneBias = lane * 26
  let bestU = 0.5
  let bestOffset = laneBias === 0 ? 24 : laneBias
  if (blocked) {
    const samples = [0.14, 0.28, 0.42, 0.56, 0.7, 0.84]
    let bestScore = -Infinity
    for (const u of [0.35, 0.5, 0.65]) {
      for (const amount of [36, 72, 112, 156]) {
        for (const sign of [1, -1]) {
          const offset = sign * amount + laneBias
          const cx = startX + sdx * u + nx * offset
          const cy = startY + sdy * u + ny * offset
          let nearest = Infinity
          for (const t of samples) {
            const a = 1 - t
            const x = a * a * startX + 2 * a * t * cx + t * t * endX
            const y = a * a * startY + 2 * a * t * cy + t * t * endY
            for (const node of obstacles) nearest = Math.min(nearest, Math.hypot(x - node.x, y - node.y))
          }
          const score = Math.min(nearest, 96) - Math.abs(offset) * 0.05
          if (score > bestScore) {
            bestScore = score
            bestU = u
            bestOffset = offset
          }
        }
      }
    }
  }
  const controlX = startX + sdx * bestU + nx * bestOffset
  const controlY = startY + sdy * bestU + ny * bestOffset
  return `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`
}

export function MapView() {
  const {
    filtered,
    selectedId,
    select,
    spotlight,
    pendingReveal,
    pendingSchool,
    consumeReveal,
    consumeSchool,
    focusedSchool,
    openSchool,
  } = useAtlas()
  const beforeFocus = useRef<View | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<View>({ x: 24, y: 16, scale: 0.42 })
  const viewRef = useRef(view)
  const [animated, setAnimated] = useState(false)
  const animationTimer = useRef<number | undefined>(undefined)
  const gesture = useRef<Gesture>({ pointers: new Map(), start: { x: 0, y: 0, vx: 0, vy: 0 }, moved: false, pinch: null })
  const suppressClick = useRef(false)
  const lastTap = useRef<{ x: number; y: number; time: number; school: boolean } | null>(null)
  const didInit = useRef(false)
  const fitRef = useRef<(() => void) | null>(null)

  const apply = useCallback((next: View, duration = 0) => {
    viewRef.current = next
    window.clearTimeout(animationTimer.current)
    setAnimated(duration > 0)
    setView(next)
    if (duration > 0) animationTimer.current = window.setTimeout(() => setAnimated(false), duration)
  }, [])

  const tier = tierForScale(view.scale)
  const layouts = layoutMap(filtered, tier)
  const extent = mapExtent(layouts)
  const world = {
    width: Math.max(WORLD.width, Math.ceil(extent.x + 120)),
    height: Math.max(WORLD.height, Math.ceil(extent.y + 120)),
  }
  const links = connectedIds(selectedId)
  const positions = new Map<string, { x: number; y: number }>()
  for (const layout of layouts) {
    for (const node of layout.nodes) positions.set(node.id, node)
  }

  const edges = filtered.flatMap((person) => {
    const target = positions.get(person.id)
    if (!target) return []
    return person.influencedBy.flatMap((sourceId) => {
      const source = positions.get(sourceId)
      if (!source) return []
      return [{ id: `${sourceId}-${person.id}`, sourceId, targetId: person.id, source, target, lane: 0 }]
    })
  })
  const bySource = new Map<string, number[]>()
  edges.forEach((edge, index) => {
    const bucket = bySource.get(edge.sourceId) ?? []
    bucket.push(index)
    bySource.set(edge.sourceId, bucket)
  })
  for (const indexes of bySource.values()) {
    const ordered = [...indexes].sort((a, b) => {
      const left = edges[a]
      const right = edges[b]
      return (
        Math.atan2(left.target.y - left.source.y, left.target.x - left.source.x) -
        Math.atan2(right.target.y - right.source.y, right.target.x - right.source.x)
      )
    })
    ordered.forEach((edgeIndex, slot) => {
      edges[edgeIndex].lane = slot - (ordered.length - 1) / 2
    })
  }
  const points = [...positions.entries()]

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      const current = viewRef.current
      const rect = stage.getBoundingClientRect()
      const scale = clampScale(current.scale * Math.exp(-event.deltaY * 0.0011))
      apply(zoomAbout(current, event.clientX - rect.left, event.clientY - rect.top, scale))
    }
    stage.addEventListener("wheel", onWheel, { passive: false })
    return () => stage.removeEventListener("wheel", onWheel)
  }, [apply])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const fit = () => {
      const { minX, minY, maxX, maxY } = mapBounds(0)
      const width = stage.clientWidth
      const height = stage.clientHeight
      const whole = Math.min((width - 36) / (maxX - minX), (height - 36) / (maxY - minY))
      const scale = Math.min(0.72, Math.max(LEGIBLE_SCALE, whole))
      const shownWidth = (maxX - minX) * scale
      const shownHeight = (maxY - minY) * scale
      // Keep the bottom strip clear for the map tools when there is room for it.
      const free = height - TOOLS_HEIGHT
      // When the whole map can't be shown legibly, start from the oldest schools at the top left.
      const x = shownWidth <= width ? (width - shownWidth) / 2 : 12
      const y = shownHeight <= free ? (free - shownHeight) / 2 : shownHeight <= height ? 0 : 12
      apply({ scale, x: x - minX * scale, y: y - minY * scale }, 560)
    }
    fitRef.current = fit

    const centerOn = (person: Philosopher) => {
      const needed = Math.max(1, requiredTier(person, philosophers)) as ZoomTier
      const scale = Math.max(viewRef.current.scale, scaleForTier(needed))
      const pos = positionOf(person, philosophers, tierForScale(scale))
      if (!pos) return
      apply({ scale, x: stage.clientWidth / 2 - pos.x * scale, y: stage.clientHeight / 2 - pos.y * scale }, 560)
    }

    const focus = (schoolId: Philosopher["schoolId"], scale = scaleForTier(1)) => {
      const anchor = anchorFor(schoolById[schoolId], tierForScale(scale))
      apply({ scale, x: stage.clientWidth / 2 - anchor.x * scale, y: stage.clientHeight / 2 - anchor.y * scale }, 560)
    }

    if (stage.clientWidth < 20) return
    if (!didInit.current) {
      didInit.current = true
      if (!pendingReveal && !pendingSchool) fit()
    }
    if (pendingReveal) {
      const person = philosopherById.get(pendingReveal)
      if (person) centerOn(person)
      consumeReveal()
    } else if (pendingSchool) {
      focus(pendingSchool, scaleForTier(1))
      consumeSchool()
    }

  }, [pendingReveal, pendingSchool, consumeReveal, consumeSchool, apply])

  function zoomBy(factor: number, px?: number, py?: number) {
    const stage = stageRef.current
    if (!stage) return
    const current = viewRef.current
    const scale = clampScale(current.scale * factor)
    apply(zoomAbout(current, px ?? stage.clientWidth / 2, py ?? stage.clientHeight / 2, scale), 320)
  }

  useEffect(() => {
    const previous = beforeFocus.current
    if (focusedSchool || !previous) return
    beforeFocus.current = null
    apply(previous, 560)
  }, [focusedSchool, apply])

  function focusSchool(layout: SchoolLayout) {
    const stage = stageRef.current
    if (!stage) return
    beforeFocus.current = viewRef.current
    const scale = Math.max(view.scale, scaleForTier(2))
    const target =
      layoutMap(filtered, tierForScale(scale)).find((item) => item.school.id === layout.school.id) ?? layout
    apply(
      { scale, x: stage.clientWidth / 2 - target.bounds.cx * scale, y: stage.clientHeight / 2 - target.bounds.cy * scale },
      560,
    )
    openSchool(layout.school.id)
  }

  /** Brings every member of a school into view on the map itself, as large as the stage allows. */
  function zoomToSchool(schoolId: string) {
    const stage = stageRef.current
    const target = layoutMap(filtered, 2).find((item) => item.school.id === schoolId)
    if (!stage || !target) return
    const { cx, cy, rx, ry } = target.bounds
    const width = stage.clientWidth
    const height = stage.clientHeight
    const fitted = Math.min((width - 32) / (rx * 2), (height - 64) / (ry * 2))
    // 1.2 is the smallest scale at which tierForScale shows whole schools.
    const scale = Math.min(1.5, Math.max(1.2, fitted))
    // A school too big for the stage starts from its title and oldest members, top left.
    const x = rx * 2 * scale <= width - 32 ? width / 2 - cx * scale : 16 - (cx - rx) * scale
    const y = ry * 2 * scale <= height - 64 ? height / 2 - cy * scale + 16 : 56 - (cy - ry + 18) * scale
    apply({ scale, x, y }, 560)
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    const current = gesture.current
    // A touch drag ends without a click, so clear the guard before anything else is pressed.
    if (current.pointers.size === 0) suppressClick.current = false
    const target = event.target as Element
    if (target.closest("[data-interactive]")) return
    if (event.pointerType === "mouse" && event.button !== 0) return
    if (current.pointers.size >= 2) return
    current.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    if (current.pointers.size === 1) {
      current.moved = false
      current.pinch = null
      current.start = { x: event.clientX, y: event.clientY, vx: viewRef.current.x, vy: viewRef.current.y }
      return
    }
    current.moved = true
    suppressClick.current = true
    current.pinch = pinchOf(current.pointers)
    for (const id of current.pointers.keys()) {
      if (!event.currentTarget.hasPointerCapture(id)) event.currentTarget.setPointerCapture(id)
    }
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const current = gesture.current
    const pointer = current.pointers.get(event.pointerId)
    if (!pointer) return
    pointer.x = event.clientX
    pointer.y = event.clientY
    if (current.pinch && current.pointers.size >= 2) {
      const rect = event.currentTarget.getBoundingClientRect()
      const next = pinchOf(current.pointers)
      const previous = current.pinch
      const view = viewRef.current
      const zoomed = zoomAbout(
        view,
        previous.mid.x - rect.left,
        previous.mid.y - rect.top,
        clampScale(view.scale * (next.distance / previous.distance)),
      )
      current.pinch = next
      apply({ ...zoomed, x: zoomed.x + next.mid.x - previous.mid.x, y: zoomed.y + next.mid.y - previous.mid.y })
      return
    }
    const dx = event.clientX - current.start.x
    const dy = event.clientY - current.start.y
    if (!current.moved) {
      if (Math.hypot(dx, dy) < TAP_SLOP) return
      // Capture only once this is clearly a drag, so a plain tap still clicks the node or label beneath it.
      current.moved = true
      suppressClick.current = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    apply({ ...viewRef.current, x: current.start.vx + dx, y: current.start.vy + dy })
  }

  function onPointerEnd(event: ReactPointerEvent<HTMLDivElement>) {
    const current = gesture.current
    if (!current.pointers.delete(event.pointerId)) return
    if (current.pointers.size === 1) {
      const [rest] = [...current.pointers.values()]
      current.pinch = null
      current.start = { ...rest, vx: viewRef.current.x, vy: viewRef.current.y }
      return
    }
    if (current.pointers.size > 0 || current.moved || event.type !== "pointerup") return
    tap(event)
  }

  function tap(event: ReactPointerEvent<HTMLDivElement>) {
    const target = event.target as Element
    if (target.closest("button")) {
      lastTap.current = null
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const px = event.clientX - rect.left
    const py = event.clientY - rect.top
    const now = event.timeStamp
    const previous = lastTap.current
    if (previous && now - previous.time < DOUBLE_TAP_MS && Math.hypot(px - previous.x, py - previous.y) < 32) {
      lastTap.current = null
      if (!previous.school) zoomBy(1.8, px, py)
      return
    }
    lastTap.current = { x: px, y: py, time: now, school: Boolean(target.closest(".school-blob")) }
  }

  const status =
    tier === 0 ? "Three central figures in each school" : tier === 1 ? "A wider circle in each school" : "Full schools"

  return (
    <div
      className="map-stage"
      ref={stageRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onClickCapture={(event) => {
        if (!suppressClick.current) return
        suppressClick.current = false
        event.stopPropagation()
        event.preventDefault()
      }}
    >
      <div
        className={[
          "world",
          animated ? "is-animated" : "",
          view.scale < DATES_SCALE ? "is-far" : "",
          view.scale < NAMES_SCALE ? "is-overview" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          width: world.width,
          height: world.height,
          transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
          ["--label" as string]: 1 / view.scale,
        }}
      >
        <svg className="map-svg" width={world.width} height={world.height}>
          <defs>
            <filter id="soften" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 0 L10 5 L0 10 Z" fill="#b7b1a8" />
            </marker>
          </defs>
          {layouts.map((layout) => (
            <ellipse
              key={layout.school.id}
              cx={layout.bounds.cx}
              cy={layout.bounds.cy}
              rx={layout.bounds.rx}
              ry={layout.bounds.ry}
              className="school-blob"
              data-school={layout.school.id}
              onClick={() => zoomToSchool(layout.school.id)}
              fill={layout.school.wash}
              stroke="transparent"
              strokeWidth={40}
              filter="url(#soften)"
            >
              <title>{`Zoom in on ${layout.school.name}`}</title>
            </ellipse>
          ))}
          {edges.map((edge) => {
            const source = philosopherById.get(edge.sourceId)
            const target = philosopherById.get(edge.targetId)
            const quiet =
              Boolean(spotlight) &&
              (!source || !target || !inSpotlight(source, spotlight) || !inSpotlight(target, spotlight))
            const incident = selectedId === edge.sourceId || selectedId === edge.targetId
            return (
              <path
                key={edge.id}
                d={curve(
                  edge.source,
                  edge.target,
                  points.filter(([id]) => id !== edge.sourceId && id !== edge.targetId).map(([, point]) => point),
                  edge.lane,
                )}
                fill="none"
                stroke={incident ? "#5c534c" : "#b7b1a8"}
                strokeWidth={incident ? 2.2 : 1.4}
                markerEnd="url(#arrow)"
                opacity={quiet ? 0.12 : selectedId && !incident ? 0.28 : 0.9}
              />
            )
          })}
        </svg>
        {layouts.map((layout) => (
          <div key={layout.school.id}>
            <button
              type="button"
              className="school-label"
              style={{ left: layout.bounds.cx, top: layout.bounds.cy - layout.bounds.ry + 18, color: layout.school.ink }}
              title={`Open ${layout.school.name} in order`}
              onClick={() => focusSchool(layout)}
            >
              {layout.school.name}
              <small>{layout.school.period}</small>
            </button>
            {layout.hiddenCount > 0 ? (
              <button
                type="button"
                className="more-badge"
                style={{ left: layout.bounds.cx + layout.bounds.rx - 28, top: layout.bounds.cy - layout.bounds.ry + 36 }}
                aria-label={`Show all ${layout.school.name} philosophers`}
                onClick={() => focusSchool(layout)}
              >
                +{layout.hiddenCount}
              </button>
            ) : null}
          </div>
        ))}
        {layouts.flatMap((layout) =>
          layout.nodes.map((node) => {
            const person = philosopherById.get(node.id)
            if (!person) return null
            const school = schoolById[person.schoolId]
            const selected = person.id === selectedId
            const dim = Boolean(selectedId) && !links.has(person.id)
            const quiet = Boolean(spotlight) && !inSpotlight(person, spotlight)
            return (
              <button
                key={person.id}
                type="button"
                className={["node", selected ? "is-selected" : "", dim ? "is-dim" : "", quiet ? "is-quiet" : ""]
                  .filter(Boolean)
                  .join(" ")}
                style={{ left: node.x, top: node.y, ["--ring" as string]: school.ring }}
                onClick={() => select(person.id)}
              >
                <span className="node-ring" style={{ borderColor: school.ring }}>
                  <Portrait id={person.id} name={person.label} wash={school.wash} ink={school.ink} />
                </span>
                <span className="node-name">{person.label}</span>
                <span className="node-dates">{person.mapDates ?? person.dates}</span>
              </button>
            )
          }),
        )}
      </div>
      <div className="map-tools" data-interactive>
        <p>{status}</p>
        <button type="button" className="fit-button" onClick={() => fitRef.current?.()} aria-label="Fit the map">
          Fit
        </button>
        <button type="button" onClick={() => zoomBy(1.15)} aria-label="Zoom in">
          +
        </button>
        <button type="button" onClick={() => zoomBy(0.87)} aria-label="Zoom out">
          –
        </button>
      </div>
      {filtered.length === 0 ? (
        <div className="empty-map">
          <p>No philosophers match these filters.</p>
        </div>
      ) : null}
    </div>
  )
}
