'use client'

import { useEffect, useState } from 'react'
import { Wordmark } from './Wordmark'

/**
 * Die schwarze Startanimation, rekonstruiert aus dem Snapshot.
 *
 * Im Original steckte sie in jeder Seite und wurde per JS entfernt
 * (animate-intro-cover-wipe, zur Laufzeit gesetzt); BurnProvider sorgte
 * ueber isInitial dafuer, dass sie nur einmal lief. Ohne die Chunks blieb
 * der Layer stehen, und da er in allen sechs Seiten steckte, lief er nach
 * dem Umstieg auf next/link bei jedem Routenwechsel erneut.
 *
 * Deshalb liegt er jetzt im Layout statt in den Seiten und merkt sich
 * ueber sessionStorage, dass er schon gelaufen ist. Der Ablauf steckt in
 * app/overrides.css (.animate-intro-outro), die Werte stammen aus der
 * Original-CSS.
 */

const SEEN_KEY = 'supapaint:intro-seen'
const TOTAL_MS = 2220

export function IntroOverlay() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return
    sessionStorage.setItem(SEEN_KEY, '1')
    setShow(true)
    const t = setTimeout(() => setShow(false), TOTAL_MS)
    return () => clearTimeout(t)
  }, [])

  if (!show) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[104] animate-intro-outro flex items-center justify-center bg-black will-change-transform"
    >
      <div className="relative h-[56px] w-[256px] max-sm:scale-[0.7]">
        <Wordmark className="absolute inset-0 size-full text-white animate-intro-logo" />
        <div className="absolute inset-y-0 left-0 w-[312px] overflow-hidden">
          <span className="animate-intro-bar absolute inset-y-0 left-0 w-[56px] bg-[#221fc3]" />
        </div>
      </div>
    </div>
  )
}
