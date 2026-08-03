import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Der Snapshot ist rein statisch; ein Export laesst sich direkt hosten.
  // Fuer `next dev` / `next start` ohne Wirkung.
  output: 'export',
  // Erzeugt product/index.html statt product.html, damit die Links im Markup
  // (href="/product") auf jedem statischen Host aufloesen -- so wie im Original.
  trailingSlash: true,
  images: {
    // Die Bilder kommen unveraendert aus dem Snapshot und liegen in public/media.
    unoptimized: true,
  },
}

export default nextConfig
