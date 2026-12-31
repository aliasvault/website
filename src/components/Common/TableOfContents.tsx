'use client'

import { useEffect, useState } from 'react'
import type { TocHeading } from '@/lib/lexical'

/**
 * "On this page" navigation for an article. Sticky on large screens, with a
 * scroll-spy that highlights the section at the top of the screen.
 */
export default function TableOfContents({
  headings,
  label,
}: {
  headings: TocHeading[]
  label: string
}) {
  const [active, setActive] = useState<string>(headings[0]?.id ?? '')

  useEffect(() => {
    const update = () => {
      const sections = headings.flatMap((h) => document.getElementById(h.id) ?? [])
      if (!sections.length) return
      const root = document.documentElement
      // Where a clicked heading ends up, with a small margin for rounding.
      const line = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 8
      let current = sections.findLast((el) => el.getBoundingClientRect().top <= line) ?? sections[0]

      // The last sections may be too short to reach the top of the screen.
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
        const below = sections.filter((el) => el.getBoundingClientRect().top > line)
        const target = decodeURIComponent(window.location.hash.slice(1))
        current = below.find((el) => el.id === target) ?? below.at(-1) ?? current
      }
      setActive(current.id)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', update)
    }
  }, [headings])

  if (headings.length < 2) return null

  return (
    <nav aria-label={label} className="text-sm">
      <p className="mb-4 font-semibold text-black dark:text-white">{label}</p>
      <ul className="space-y-2 border-l border-body-color border-opacity-20 dark:border-white dark:border-opacity-20">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className={`-ml-px block border-l-2 py-0.5 transition-colors ${h.level === 3 ? 'pl-7' : 'pl-4'} ${
                active === h.id
                  ? 'border-primary font-medium text-primary'
                  : 'border-transparent text-body-color hover:text-primary'
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
