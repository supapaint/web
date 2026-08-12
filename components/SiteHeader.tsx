import Link from 'next/link'
import { MobileMenu } from '@/components/MobileMenu'
import { Wordmark } from '@/components/Wordmark'

// Kopfleiste im Stil der "Local Nav" von developer.apple.com (z. B. die
// HIG-Seiten): kompakte Leiste mit Milchglas-Hintergrund, Haarlinie unten,
// links die Wortmarke, rechts schlichte kleine Textlinks. Die Stile stehen
// in overrides.css (.site-nav*), weil globals.css nur die Klassen des alten
// Builds kennt und es keinen Tailwind-Durchlauf gibt.
export function SiteHeader() {
  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <Link aria-label="supapaint home" href="/">
          <Wordmark className="site-nav-wordmark text-black" />
        </Link>
        <nav aria-label="Main" className="site-nav-links">
          <Link href="/product">Product</Link>
          <Link href="/careers">Careers</Link>
          <a href="mailto:hello@supapaint.com">Work With Us</a>
        </nav>
        <MobileMenu className="site-nav-menu" />
      </div>
    </header>
  )
}
