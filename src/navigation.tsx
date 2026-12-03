import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Globe2, Menu, X } from 'lucide-react'
import { isLanguage, languages, type Language } from './i18n'
import type { Dictionary } from './i18n/en'

export const sections = ['about', 'apartments', 'amenities', 'gallery', 'location', 'contact'] as const

export function Brand({ label }: { label: string }) {
  return (
    <a className="brand" href="#top" aria-label={label}>
      <svg aria-hidden="true" width="52" height="51" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 37V24l15-9 15 9v13M27 35V25h10v10M12 43c7-5 13-5 20 0s13 5 20 0M12 51c7-5 13-5 20 0s13 5 20 0" />
      </svg>
      <span><strong>AZURE</strong>{' '}<small>APARTMENTS</small></span>
    </a>
  )
}

function LanguageSelect({ label, value, onChange }: {
  label: string
  value: Language
  onChange: (language: Language) => void
}) {
  return (
    <label className="language">
      <Globe2 aria-hidden="true" size={17} />
      <select aria-label={label} value={value} onChange={(event) => {
        if (isLanguage(event.target.value)) onChange(event.target.value)
      }}>
        {languages.map(({ code, label, tag }) => <option key={code} value={code} lang={tag}>{label}</option>)}
      </select>
      <ChevronDown className="language-chevron" aria-hidden="true" size={14} />
    </label>
  )
}

export function Header({ copy, language, onLanguage }: {
  copy: Dictionary
  language: Language
  onLanguage: (language: Language) => void
}) {
  const [solid, setSolid] = useState(() => window.scrollY > 24)
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 24)
    const desktop = matchMedia('(min-width: 1081px)')
    const closeOnDesktop = () => setExpanded(false)
    window.addEventListener('scroll', update, { passive: true })
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      window.removeEventListener('scroll', update)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [])

  useEffect(() => {
    if (!expanded) return
    const onOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setExpanded(false)
    }
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setExpanded(false)
      toggle.current?.focus()
    }
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('keydown', onEscape)
    return () => {
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('keydown', onEscape)
    }
  }, [expanded])

  return (
    <header ref={header} className={`site-header${solid ? ' is-solid' : ''}${expanded ? ' is-open' : ''}`} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false)
    }}>
      <div className="nav-frame">
        <div onClick={() => setExpanded(false)}><Brand label={copy.a11y.home} /></div>
        <button ref={toggle} type="button" className="menu-toggle icon-button" aria-expanded={expanded} aria-controls="site-menu"
          aria-label={expanded ? copy.a11y.closeMenu : copy.a11y.menu} onClick={() => setExpanded(!expanded)}>
          {expanded ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <div className="nav-menu" id="site-menu">
          <nav aria-label={copy.a11y.nav}>
            {sections.map((section) => <a key={section} href={`#${section}`} onClick={() => setExpanded(false)}>{copy.nav[section]}</a>)}
          </nav>
          <LanguageSelect label={copy.a11y.language} value={language} onChange={onLanguage} />
        </div>
      </div>
    </header>
  )
}
