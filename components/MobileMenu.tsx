'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Wordmark } from './Wordmark'

/**
 * Mobile-Menue, rekonstruiert aus reference/chunks/mobile-menu.js.
 *
 * Das Original war ein Radix-Sheet. Der State ist hier ein einzelnes
 * useState, deshalb ohne die Abhaengigkeit nachgebaut -- Klassennamen,
 * data-state und die --row-Variablen sind uebernommen, damit die
 * Animationen aus globals.css unveraendert greifen:
 *
 *   .sheet-content[data-state=open]  .menu-row -> menu-item-in,
 *      animation-delay: calc(60ms + var(--row) * 70ms)
 *   .sheet-content[data-state=closed] .menu-row -> menu-item-out
 *
 * Beim Schliessen bleibt das Panel montiert, bis sheet-out (.46s)
 * durchgelaufen ist -- sonst verschwindet es hart.
 */

const NAV = [
  { label: 'Product', href: '/product' },
  { label: 'Careers', href: '/careers' },
]

const CLOSE_MS = 460

function row(i: number) {
  return { '--row': i } as React.CSSProperties
}

export function MobileMenu({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (open) {
      setMounted(true)
      return
    }
    if (!mounted) return
    const t = setTimeout(() => setMounted(false), CLOSE_MS)
    return () => clearTimeout(t)
  }, [open, mounted])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  const state = open ? 'open' : 'closed'

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        data-state={state}
        onClick={() => setOpen(true)}
        className={`inline-flex h-7 w-7 items-center justify-center text-black ${className} hover:underline`}
      >
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" className="h-7 w-7">
          <path d="M3 6h14M3 10h14M3 14h14" strokeWidth={1.5} strokeLinecap="round" />
        </svg>
      </button>

      {mounted && (
        <>
          <div
            className="sheet-overlay fixed inset-0 z-40 bg-black/10"
            data-state={state}
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-state={state}
            className="sheet-content fixed inset-0 z-50 flex flex-col bg-sand-1 text-sand-12 outline-none"
          >
            <div
              className="menu-row flex items-center justify-between px-5 pt-5"
              style={row(0)}
            >
              <Link className="hover:underline" href="/" aria-label="supapaint home" onClick={() => setOpen(false)}>
                <Wordmark className="h-[26px] w-[107.28px] text-black" />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="inline-flex h-7 w-7 items-center justify-center text-black hover:underline"
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" className="h-7 w-7">
                  <path d="M5 5l10 10M15 5L5 15" strokeWidth={1.5} strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-3 px-5 pt-12">
              {NAV.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  style={row(i + 1)}
                  className="menu-row text-[40px] font-semibold capitalize leading-none tracking-[-1.6px] text-black transition-opacity duration-200 ease-out hover:underline"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-3 px-5 pb-12">
              <a
                href="mailto:hello@supapaint.com"
                onClick={() => setOpen(false)}
                style={row(NAV.length + 1)}
                className="menu-row flex items-center justify-center rounded-full bg-black p-4 text-body capitalize text-cream transition-opacity duration-200 ease-out hover:underline"
              >
                Work With Us
              </a>
              <Link
                href="/careers"
                onClick={() => setOpen(false)}
                style={row(NAV.length + 2)}
                className="menu-row flex items-center justify-center rounded-full bg-black/20 p-4 text-body capitalize text-black transition-opacity duration-200 ease-out hover:underline"
              >
                Explore Careers
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  )
}
