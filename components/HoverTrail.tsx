'use client'

import { useEffect, useRef, useState } from 'react'

// Blaue Quadrate auf einem 26-px-Raster, die der Maus im Elternelement folgen
// und nach kurzer Zeit wieder verschwinden. Werte wie im urspruenglichen Build:
// Raster 26, Quadrat 20x20 mit Versatz 3, Mindestbewegung 13, Sicherheitsabstand
// 28 zu bedienbaren Elementen, Lebensdauer 240-660 ms, hoechstens 70 gleichzeitig.
const GRID = 26
const OFFSET = 2
const SIZE = 20
const MIN_MOVE = 13
const KEEP_CLEAR = 28
const MAX_BOXES = 70

const INTERACTIVE =
  'a, button, input, select, textarea, label, summary, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"]), [data-no-trail]'

type Box = { id: number; x: number; y: number }

export default function HoverTrail() {
  const ref = useRef<HTMLDivElement>(null)
  const [boxes, setBoxes] = useState<Box[]>([])

  useEffect(() => {
    const node = ref.current
    const surface = node?.parentElement
    if (!surface) return

    let lastX = -Infinity
    let lastY = -Infinity
    let nextId = 0
    const timers = new Set<ReturnType<typeof setTimeout>>()
    const taken = new Set<string>()

    const add = (x: number, y: number) => {
      const key = `${x}:${y}`
      if (taken.has(key)) return
      taken.add(key)
      const id = nextId++
      setBoxes((current) => {
        const next = [...current, { id, x: x + OFFSET, y: y + OFFSET }]
        return next.length > MAX_BOXES ? next.slice(-MAX_BOXES) : next
      })
      const timer = setTimeout(() => {
        timers.delete(timer)
        taken.delete(key)
        setBoxes((current) => current.filter((box) => box.id !== id))
      }, 240 + 420 * Math.random())
      timers.add(timer)
    }

    const onMove = (event: MouseEvent) => {
      const rect = surface.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      if (Math.hypot(x - lastX, y - lastY) < MIN_MOVE) return
      lastX = x
      lastY = y

      const blocked = Array.from(surface.querySelectorAll(INTERACTIVE)).map((el) =>
        el.getBoundingClientRect(),
      )
      const isFree = (bx: number, by: number) => {
        const px = rect.left + bx + MIN_MOVE
        const py = rect.top + by + MIN_MOVE
        return !blocked.some(
          (b) =>
            px >= b.left - KEEP_CLEAR &&
            px <= b.right + KEEP_CLEAR &&
            py >= b.top - KEEP_CLEAR &&
            py <= b.bottom + KEEP_CLEAR,
        )
      }

      const gx = GRID * Math.floor(x / GRID)
      const gy = GRID * Math.floor(y / GRID)
      if (isFree(gx, gy)) add(gx, gy)

      if (Math.random() < 0.6) {
        const step = [-GRID, GRID][Math.floor(Math.random() * 2)]
        const [nx, ny] = Math.random() < 0.5 ? [gx + step, gy] : [gx, gy + step]
        if (isFree(nx, ny)) add(nx, ny)
      }
    }

    const onLeave = () => {
      lastX = -Infinity
      lastY = -Infinity
    }

    surface.addEventListener('mousemove', onMove)
    surface.addEventListener('mouseleave', onLeave)
    return () => {
      surface.removeEventListener('mousemove', onMove)
      surface.removeEventListener('mouseleave', onLeave)
      timers.forEach(clearTimeout)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {boxes.map((box) => (
        <span
          key={box.id}
          className="hover-trail-box absolute bg-[#221fc3]"
          style={{ left: box.x, top: box.y, width: SIZE, height: SIZE }}
        />
      ))}
    </div>
  )
}
