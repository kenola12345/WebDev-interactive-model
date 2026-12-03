// Fuzzy, client-side rating of a spoken/typed answer against the model answer.
// No AI or server: it measures how many of the model answer's key terms you covered,
// matching word stems so "caches", "caching" and "cached" all count as the same idea.

const STOP = new Set(
  'the and for are but not you your with that this from they them then than into onto over under about when what which while where who whom whose how why can could should would will shall may might must has have had was were been being its it is in on at to of a an as by or if so do does did done just also only more most some any each both such very use used using like make makes made get gets one two per via etc'.split(' '),
)

const stem = (w) =>
  w
    .replace(/(ing|ed|es|ly|s)$/, '')
    .slice(0, 6)

const tokens = (s) =>
  (s.toLowerCase().match(/[a-z0-9+#]+/g) || []).filter((w) => w.length > 2 && !STOP.has(w))

export function rateAnswer(answer, model) {
  const words = answer.trim().split(/\s+/).filter(Boolean).length
  const keys = new Map() // stem -> original word
  tokens(model).forEach((w) => { const k = stem(w); if (!keys.has(k)) keys.set(k, w) })
  const mine = new Set(tokens(answer).map(stem))

  const hit = [...keys.keys()].filter((k) => mine.has(k))
  const missed = [...keys.entries()].filter(([k]) => !mine.has(k)).map(([, w]) => w)

  // Covering about half of the key terms already counts as a full answer.
  let score = Math.min(1, hit.length / Math.max(keys.size * 0.5, 1))
  if (words < 8) score = Math.min(score, 0.3) // too short to be a real explanation
  const pct = Math.round(score * 100)

  const label = pct >= 75 ? 'Interview-ready' : pct >= 50 ? 'Solid' : pct >= 25 ? 'Getting there' : 'Keep going'
  const stars = pct >= 75 ? 3 : pct >= 50 ? 2 : pct >= 25 ? 1 : 0
  return {
    pct,
    label,
    stars,
    words,
    missed: missed.sort((a, b) => b.length - a.length).slice(0, 6),
  }
}
