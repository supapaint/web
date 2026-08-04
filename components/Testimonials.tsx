'use client'

import { useEffect } from 'react'

/**
 * Macht das Testimonial-Karussell auf der Startseite wieder bedienbar.
 *
 * Fuenf Buttons -- "Previous story", "Next story" und je einer pro Marke --
 * standen mit cursor-pointer im Markup und taten nichts, seit die Chunks
 * weg sind. Sichtbar war dauerhaft AIG, SOFI und CHIME unerreichbar.
 *
 * Zitate und Avatare liegen bereits alle drei im DOM uebereinander
 * (col-start-1 row-start-1) und werden nur ein- und ausgeblendet. Name,
 * Rolle und der grosse Markenname stehen dagegen nur einmal da -- die
 * Werte der anderen beiden Marken waren Props der Komponente und stammen
 * hier aus reference/chunks/home-sections.js.
 *
 * Die Klassen sind die des Originals, damit transition-opacity greift:
 *   aktiv    opacity-100
 *   inaktiv  pointer-events-none invisible opacity-0   (Zitate)
 *            invisible opacity-0                       (Avatare)
 *            opacity-30 hover:opacity-60               (Marken-Buttons)
 */

const STORIES = [
  { brand: 'AIG', name: 'Peter Zaffino', company: 'Executive Chairman, AIG' },
  { brand: 'SOFI', name: 'Anthony Noto', company: 'Chief Executive Officer, SoFi' },
  { brand: 'CHIME', name: 'Janelle Sallenave', company: 'Chief Operations Officer, Chime' },
]

function setClasses(el: HTMLElement, add: string[], remove: string[]) {
  el.classList.add(...add)
  el.classList.remove(...remove)
}

export function Testimonials() {
  useEffect(() => {
    const buttons = Array.from(
      document.querySelectorAll<HTMLButtonElement>('button[aria-label^="Show "]'),
    ).filter((b) => /^Show .+ story$/.test(b.getAttribute('aria-label') ?? ''))
    if (buttons.length !== STORIES.length) return

    const quotes = document.querySelectorAll<HTMLElement>('p.col-start-1.row-start-1')
    const avatars = document.querySelectorAll<HTMLElement>('img.col-start-1.row-start-1')
    if (quotes.length !== STORIES.length) return

    // Name, Rolle und der grosse Markenname stehen jeweils nur einmal im DOM.
    // Sie werden ueber ihren Ausgangstext gefunden -- der ist der erste Eintrag.
    const byText = (text: string) =>
      Array.from(document.querySelectorAll<HTMLElement>('p, span, h3, h4')).find(
        (el) => el.children.length === 0 && el.textContent?.trim() === text,
      )
    const nameEl = byText(STORIES[0].name)
    const companyEl = byText(STORIES[0].company)
    const brandEl = Array.from(
      document.querySelectorAll<HTMLElement>('p.uppercase'),
    ).find((el) => el.textContent?.trim() === STORIES[0].brand)

    let current = 0

    const show = (next: number) => {
      current = (next + STORIES.length) % STORIES.length

      quotes.forEach((el, i) =>
        i === current
          ? setClasses(el, ['opacity-100'], ['pointer-events-none', 'invisible', 'opacity-0'])
          : setClasses(el, ['pointer-events-none', 'invisible', 'opacity-0'], ['opacity-100']),
      )
      quotes.forEach((el, i) => el.setAttribute('aria-hidden', String(i !== current)))

      avatars.forEach((el, i) =>
        i === current
          ? setClasses(el, ['opacity-100'], ['invisible', 'opacity-0'])
          : setClasses(el, ['invisible', 'opacity-0'], ['opacity-100']),
      )
      avatars.forEach((el, i) => el.setAttribute('aria-hidden', String(i !== current)))

      buttons.forEach((el, i) => {
        el.setAttribute('aria-current', String(i === current))
        if (i === current) setClasses(el, ['opacity-100'], ['opacity-30', 'hover:opacity-60'])
        else setClasses(el, ['opacity-30', 'hover:opacity-60'], ['opacity-100'])
      })

      const story = STORIES[current]
      if (nameEl) nameEl.textContent = story.name
      if (companyEl) companyEl.textContent = story.company
      if (brandEl) brandEl.textContent = story.brand
    }

    const handlers: Array<[HTMLElement, () => void]> = []
    buttons.forEach((b, i) => {
      const fn = () => show(i)
      b.addEventListener('click', fn)
      handlers.push([b, fn])
    })

    const step = (delta: number) => {
      const el = document.querySelector<HTMLButtonElement>(
        `button[aria-label="${delta < 0 ? 'Previous' : 'Next'} story"]`,
      )
      if (!el) return
      const fn = () => show(current + delta)
      el.addEventListener('click', fn)
      handlers.push([el, fn])
    }
    step(-1)
    step(1)

    return () => handlers.forEach(([el, fn]) => el.removeEventListener('click', fn))
  }, [])

  return null
}
