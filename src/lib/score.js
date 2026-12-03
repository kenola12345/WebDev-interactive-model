// Fuzzy, client-side rating of a spoken/typed answer against the model answer.
// No AI or server: it measures how many of the model answer's key terms you covered.
//  - English: matches word stems ("caches", "caching", "cached" count as one idea).
//  - Japanese: matches kanji/katakana terms, with partial credit via character bigrams, so
//    near-misses and different okurigana still count.

const STOP = new Set(
  'the and for are but not you your with that this from they them then than into onto over under about when what which while where who whom whose how why can could should would will shall may might must has have had was were been being its it is in on at to of a an as by or if so do does did done just also only more most some any each both such very use used using like make makes made get gets one two per via etc'.split(' '),
)

const stem = (w) => w.replace(/(ing|ed|es|ly|s)$/, '').slice(0, 6)

const enTokens = (s) => (s.toLowerCase().match(/[a-z0-9+#]+/g) || []).filter((w) => w.length > 2 && !STOP.has(w))

const bigrams = (s) => {
  const out = new Set()
  for (let i = 0; i < s.length - 1; i++) out.add(s.slice(i, i + 2))
  return out
}

const label = (pct) => (pct >= 75 ? 0 : pct >= 50 ? 1 : pct >= 25 ? 2 : 3)
const LABELS_EN = ['Interview-ready', 'Solid', 'Getting there', 'Keep going']
const LABELS_JA = ['面接でそのまま使えます', 'しっかり説明できています', 'あと少し', 'もう一歩']

function rateEnglish(answer, model) {
  const words = answer.trim().split(/\s+/).filter(Boolean).length
  const keys = new Map()
  enTokens(model).forEach((w) => { const k = stem(w); if (!keys.has(k)) keys.set(k, w) })
  const mine = new Set(enTokens(answer).map(stem))
  const hit = [...keys.keys()].filter((k) => mine.has(k))
  const missed = [...keys.entries()].filter(([k]) => !mine.has(k)).map(([, w]) => w)
  let score = Math.min(1, hit.length / Math.max(keys.size * 0.5, 1))
  const tooShort = words < 8
  if (tooShort) score = Math.min(score, 0.3)
  return { score, missed, tooShort, size: words }
}

// Key terms in Japanese: runs of kanji / katakana (2+ chars) and Latin words.
const JA_TERM = /[゠-ヿ一-鿿]{2,}|[A-Za-z0-9+#]{3,}/g

function rateJapanese(answer, model) {
  const chars = answer.replace(/\s/g, '').length
  const terms = [...new Set((model.match(JA_TERM) || []).map((x) => x.toLowerCase()))]
  const mine = answer.toLowerCase()
  const mineBi = bigrams(mine.replace(/\s/g, ''))
  const hit = (term) => {
    if (mine.includes(term)) return true
    if (term.length < 4) return false
    const tb = [...bigrams(term)]
    return tb.filter((b) => mineBi.has(b)).length / tb.length >= 0.6
  }
  const hits = terms.filter(hit)
  const missed = terms.filter((x) => !hit(x))
  let score = Math.min(1, hits.length / Math.max(terms.length * 0.45, 1))
  const tooShort = chars < 25
  if (tooShort) score = Math.min(score, 0.3)
  return { score, missed, tooShort, size: chars }
}

export function rateAnswer(answer, model, lang = 'en') {
  const ja = lang === 'ja'
  const r = ja ? rateJapanese(answer, model) : rateEnglish(answer, model)
  const pct = Math.round(r.score * 100)
  const i = label(pct)
  return {
    pct,
    label: (ja ? LABELS_JA : LABELS_EN)[i],
    stars: 3 - i,
    tooShort: r.tooShort,
    missed: r.missed.sort((a, b) => b.length - a.length).slice(0, 6),
  }
}
