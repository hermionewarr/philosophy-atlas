import { useEffect, useRef, useState } from "react"
import { philosopherById, philosophers, schoolById } from "../data/index.ts"
import { WORLD } from "../data/index.ts"
import type { Philosopher } from "../data/types.ts"
import {
  anchorFor,
  layoutMap,
  mapExtent,
  positionOf,
  requiredTier,
  scaleForTier,
  spreadRatio,
  tierForScale,
  type SchoolLayout,
} from "../lib/layout.ts"
import { connectedIds, inSpotlight } from "../lib/people.ts"
import { useAtlas } from "../state/atlas-context.ts"
import { Portrait } from "../components/Portrait.tsx"

type View = { x: number; y: number; scale: number }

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
  const drag = useRef<{ id: number; x: number; y: number; vx: number; vy: number } | null>(null)
  const didInit = useRef(false)
  const fitRef = useRef<(() => void) | null>(null)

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
      setAnimated(false)
      const current = viewRef.current
      const rect = stage.getBoundingClientRect()
      const px = event.clientX - rect.left
      const py = event.clientY - rect.top
      const worldX = (px - current.x) / current.scale
      const worldY = (py - current.y) / current.scale
      const scale = Math.min(1.7, Math.max(0.32, current.scale * Math.exp(-event.deltaY * 0.0011)))
      const ratio = spreadRatio(tierForScale(current.scale), tierForScale(scale))
      const next = { scale, x: px - worldX * ratio.x * scale, y: py - worldY * ratio.y * scale }
      viewRef.current = next
      setView(next)
    }
    stage.addEventListener("wheel", onWheel, { passive: false })
    return () => stage.removeEventListener("wheel", onWheel)
  }, [])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const apply = (next: View) => {
      viewRef.current = next
      setView(next)
    }

    const fit = () => {
      const minX = 70
      const minY = 30
      const maxX = 2140
      const maxY = 1280
      const scale = Math.min(
        (stage.clientWidth - 36) / (maxX - minX),
        (stage.clientHeight - 36) / (maxY - minY),
      )
      const clamped = Math.min(0.72, Math.max(0.32, scale))
      setAnimated(true)
      apply({
        scale: clamped,
        x: (stage.clientWidth - (maxX - minX) * clamped) / 2 - minX * clamped,
        y: (stage.clientHeight - (maxY - minY) * clamped) / 2 - minY * clamped,
      })
      window.setTimeout(() => setAnimated(false), 560)
    }
    fitRef.current = fit

    const centerOn = (person: Philosopher) => {
      const needed = requiredTier(person, philosophers)
      const scale = Math.max(viewRef.current.scale, scaleForTier(needed))
      const pos = positionOf(person, philosophers, tierForScale(scale))
      if (!pos) return
      setAnimated(true)
      apply({
        scale,
        x: stage.clientWidth / 2 - pos.x * scale,
        y: stage.clientHeight / 2 - pos.y * scale,
      })
      window.setTimeout(() => setAnimated(false), 560)
    }

    const focus = (schoolId: Philosopher["schoolId"], scale = scaleForTier(1)) => {
      const anchor = anchorFor(schoolById[schoolId], tierForScale(scale))
      setAnimated(true)
      apply({
        scale,
        x: stage.clientWidth / 2 - anchor.x * scale,
        y: stage.clientHeight / 2 - anchor.y * scale,
      })
      window.setTimeout(() => setAnimated(false), 560)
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

  }, [pendingReveal, pendingSchool, consumeReveal, consumeSchool])

  function zoomBy(factor: number) {
    const stage = stageRef.current
    if (!stage) return
    const current = viewRef.current
    const px = stage.clientWidth / 2
    const py = stage.clientHeight / 2
    const worldX = (px - current.x) / current.scale
    const worldY = (py - current.y) / current.scale
    const scale = Math.min(1.7, Math.max(0.32, current.scale * factor))
    const ratio = spreadRatio(tierForScale(current.scale), tierForScale(scale))
    const next = { scale, x: px - worldX * ratio.x * scale, y: py - worldY * ratio.y * scale }
    viewRef.current = next
    setAnimated(true)
    setView(next)
    window.setTimeout(() => setAnimated(false), 280)
  }

  useEffect(() => {
    const previous = beforeFocus.current
    if (focusedSchool || !previous) return
    beforeFocus.current = null
    viewRef.current = previous
    setAnimated(true)
    setView(previous)
    const timer = window.setTimeout(() => setAnimated(false), 560)
    return () => window.clearTimeout(timer)
  }, [focusedSchool])

  function focusSchool(layout: SchoolLayout) {
    const stage = stageRef.current
    if (!stage) return
    beforeFocus.current = viewRef.current
    const scale = Math.max(view.scale, scaleForTier(2))
    const target =
      layoutMap(filtered, tierForScale(scale)).find((item) => item.school.id === layout.school.id) ?? layout
    const next = {
      scale,
      x: stage.clientWidth / 2 - target.bounds.cx * scale,
      y: stage.clientHeight / 2 - target.bounds.cy * scale,
    }
    viewRef.current = next
    setAnimated(true)
    setView(next)
    window.setTimeout(() => setAnimated(false), 560)
    openSchool(layout.school.id)
  }

  const status =
    tier === 0 ? "Three central figures in each school" : tier === 1 ? "A wider circle in each school" : "Full schools"

  return (
    <div
      className="map-stage"
      ref={stageRef}
      onPointerDown={(event) => {
        const target = event.target as HTMLElement
        if (target.closest("[data-interactive]")) return
        drag.current = {
          id: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          vx: viewRef.current.x,
          vy: viewRef.current.y,
        }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={(event) => {
        const active = drag.current
        if (!active || active.id !== event.pointerId) return
        const next = {
          ...viewRef.current,
          x: active.vx + event.clientX - active.x,
          y: active.vy + event.clientY - active.y,
        }
        viewRef.current = next
        setView(next)
      }}
      onPointerUp={() => {
        drag.current = null
      }}
    >
      <div
        className={animated ? "world is-animated" : "world"}
        style={{
          width: world.width,
          height: world.height,
          transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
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
              fill={layout.school.wash}
              filter="url(#soften)"
            />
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
              data-interactive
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
                data-interactive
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
                data-interactive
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
