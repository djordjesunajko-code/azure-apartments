import { en, type Dictionary } from './en'
import { sr } from './sr'
import { el } from './el'

export const languages = [
  { code: 'en', label: '🇬🇧 English', tag: 'en' },
  { code: 'sr', label: '🇷🇸 Srpski', tag: 'sr-Latn' },
  { code: 'el', label: '🇬🇷 Ελληνικά', tag: 'el' },
] as const

export type Language = (typeof languages)[number]['code']
const dictionaries: Record<Language, Dictionary> = { en, sr, el }
const storageKey = 'azure-apartments.language'

export function isLanguage(value: string | null): value is Language {
  return languages.some(({ code }) => code === value)
}

function storedLanguage() {
  try { return localStorage.getItem(storageKey) }
  catch { return null }
}

export function getLanguage() {
  const requested = new URLSearchParams(location.search).get('lang')
  if (isLanguage(requested)) return requested
  const stored = storedLanguage()
  return isLanguage(stored) ? stored : 'en'
}

export function setStoredLanguage(language: Language) {
  try { localStorage.setItem(storageKey, language) }
  catch { /* The shareable URL still works when storage is unavailable. */ }
}

function withFallback<T>(fallback: T, translation: T | undefined): T {
  if (Array.isArray(fallback)) {
    const entries = Array.isArray(translation) ? translation : []
    return fallback.map((entry, index) => withFallback(entry, entries[index])) as T
  }

  if (fallback && typeof fallback === 'object') {
    const values = (translation ?? {}) as Record<string, unknown>
    return Object.fromEntries(Object.entries(fallback).map(([key, value]) => [
      key, withFallback(value, values[key]),
    ])) as T
  }

  return (typeof translation === typeof fallback && translation !== '' ? translation : fallback) as T
}

export function getCopy(language: Language) {
  return withFallback(en, dictionaries[language])
}

export function interpolate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (token, name: string) => String(values[name] ?? token))
}
