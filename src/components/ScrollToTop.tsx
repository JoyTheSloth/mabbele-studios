import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getLenis } from './SmoothScroll'
import { getProject } from '../data/projects'

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Mabbelle Studios — Websites & School ERP Systems for Northeast India',
    description:
      'Mabbelle Studios partners with schools, cafes, and growing businesses across Northeast India to build VidyaSetu ERP systems and fast, custom websites.',
  },
  '/about': {
    title: 'About — Mabbelle Studios · Imphal, Manipur',
    description:
      'Meet Mabbelle Studios: a bespoke design and software engineering studio in Imphal building custom school ERP systems and modern websites.',
  },
  '/services': {
    title: 'Projects — Deployed Work by Mabbelle Studios',
    description:
      'Deployed projects and sample builds by Mabbelle Studios: VidyaSetu School ERP, After Class, Flatzy Kolkata and two concept studies.',
  },
  '/work': {
    title: 'Selected Work & Concept Studies — Mabbelle Studios',
    description:
      'Live deployments and sample builds by Mabbelle Studios, including VidyaSetu School ERP, After Class, Flatzy Kolkata, MOKSA Coffee House and Hamlet Tea Room.',
  },
  '/process': {
    title: 'How We Work — 4-Phase Process & Straight Terms | Mabbelle Studios',
    description:
      'How Mabbelle Studios scopes, designs, builds and launches school software and websites, with a mutual NDA and a plain-language contract.',
  },
  '/contact': {
    title: 'Start a Project — Contact Mabbelle Studios',
    description:
      'Send your project brief and get an honest reply and timeline within one working day.',
  },
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    let meta = ROUTE_META[pathname]
    if (!meta && pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '')
      const project = getProject(slug)
      if (project) {
        meta = {
          title: `${project.title} — ${project.status} project | Mabbelle Studios`,
          description: project.summary,
        }
      }
    }
    if (!meta) {
      meta = {
        title: 'Mabbelle Studios',
        description: ROUTE_META['/'].description,
      }
    }

    document.title = meta.title
    const descEl = document.querySelector('meta[name="description"]')
    if (descEl) {
      descEl.setAttribute('content', meta.description)
    }

    if (hash) {
      const scrollToHash = () => {
        const el = document.querySelector(hash)
        if (!el) return false
        const lenis = getLenis()
        if (lenis) {
          lenis.scrollTo(el as HTMLElement, { offset: -72 })
        } else {
          el.scrollIntoView({ behavior: 'smooth' })
        }
        return true
      }

      if (!scrollToHash()) {
        const timer = window.setTimeout(scrollToHash, 120)
        return () => window.clearTimeout(timer)
      }
      return
    }

    const lenis = getLenis()
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [pathname, hash])

  return null
}
