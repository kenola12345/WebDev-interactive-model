import { useSyncExternalStore } from 'react'

// Two languages: 'en' and 'ja'. Stored in localStorage; defaults to the browser language.
const KEY = 'web-engineering-academy:lang'

const initial = () => {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'en' || saved === 'ja') return saved
  } catch { /* storage blocked */ }
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('ja') ? 'ja' : 'en'
}

let lang = initial()
if (typeof document !== 'undefined') document.documentElement.lang = lang
const subs = new Set()

export const getLang = () => lang

export function setLang(next) {
  lang = next
  try { localStorage.setItem(KEY, next) } catch { /* ignore */ }
  if (typeof document !== 'undefined') document.documentElement.lang = next
  subs.forEach((f) => f())
}

const subscribe = (f) => {
  subs.add(f)
  return () => subs.delete(f)
}

export const useLang = () => useSyncExternalStore(subscribe, () => lang)

/**
 * const t = useT()
 * t('Next →', '次へ →')   // returns the Japanese text when the language is ja (falls back to English)
 */
export function useT() {
  const l = useLang()
  return (en, ja) => (l === 'ja' && ja != null ? ja : en)
}
