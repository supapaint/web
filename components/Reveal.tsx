'use client'

import { useEffect } from 'react'

/**
 * Blendet die Inhalte ein, die im Markup auf opacity:0 stehen.
 *
 * Im Original lag das bei framer-motion: useInView loeste einmalig aus,
 * introItem und die Wort-Varianten machten den Rest. Die Chunks sind weg,
 * die inline-Styles stehen aber noch im Markup -- ohne Ersatz bleiben auf
 * der Startseite 81 Elemente unsichtbar, darunter sieben Headlines, die
 * wortweise erscheinen sollten.
 *
 * Nachgebaut mit IntersectionObserver, Werte aus reference/chunks/:
 *
 *   Woerter (DEFAULT_TIMING)  stagger .05s, delay .3s, Dauer .55s
 *                             -> Klasse reveal-word, Delay hier gesetzt
 *   introItem                 y 26 -> 0, Dauer .7s, ease [.16,1,.3,1],
 *                             staggerChildren .14s
 *
 * Beides loest einmalig aus, wie im Original (once: true).
 */

const WORD_DELAY = 0.3
const WORD_STAGGER = 0.05

const ITEM_DURATION = 700
const ITEM_EASE = 'cubic-bezier(.16,1,.3,1)'
const ITEM_STAGGER = 140

export function Reveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Wortweise Headlines: Container tragen aria-label, die Woerter darin
    // sind aria-hidden mit inline opacity:0 und der Blitzfarbe.
    const headlines = new Set<HTMLElement>()
    document
      .querySelectorAll<HTMLElement>('span[aria-hidden="true"][style*="#221fc3"]')
      .forEach((w) => {
        if (w.parentElement) headlines.add(w.parentElement)
      })

    // Uebrige Elemente mit inline opacity:0 (introItem und Verwandte).
    const items = Array.from(
      document.querySelectorAll<HTMLElement>('[style*="opacity:0"]'),
    ).filter((el) => !el.matches('span[aria-hidden="true"][style*="#221fc3"]'))

    if (reduce) {
      headlines.forEach((h) =>
        h.querySelectorAll<HTMLElement>('span[aria-hidden="true"]').forEach((w) => {
          w.style.opacity = '1'
          w.style.color = 'inherit'
        }),
      )
      items.forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
      return
    }

    const showHeadline = (el: HTMLElement) => {
      const words = el.querySelectorAll<HTMLElement>('span[aria-hidden="true"]')
      words.forEach((w, i) => {
        w.style.animationDelay = `${WORD_DELAY + i * WORD_STAGGER}s`
        w.classList.add('reveal-word')
      })
    }

    const showItem = (el: HTMLElement, index: number) => {
      el.style.transition =
        `opacity ${ITEM_DURATION}ms ${ITEM_EASE} ${index * ITEM_STAGGER}ms,` +
        ` transform ${ITEM_DURATION}ms ${ITEM_EASE} ${index * ITEM_STAGGER}ms`
      // Die direkte Angabe wieder entfernen, sobald das Einblenden durch ist:
      // sie ist staerker als jede Klasse und wuerde sonst die Hover-Uebergaenge
      // des Elements dauerhaft auf 700 ms samt Verzoegerung ziehen.
      const clear = () => {
        el.style.transition = ''
        el.removeEventListener('transitionend', clear)
      }
      el.addEventListener('transitionend', clear)
      window.setTimeout(clear, ITEM_DURATION + index * ITEM_STAGGER + 100)
      requestAnimationFrame(() => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
    }

    const seen = new WeakSet<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || seen.has(entry.target)) return
          seen.add(entry.target)
          observer.unobserve(entry.target)
          const el = entry.target as HTMLElement
          if (headlines.has(el)) showHeadline(el)
          else showItem(el, items.indexOf(el) % 6)
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
    )

    headlines.forEach((el) => observer.observe(el))
    items.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return null
}
