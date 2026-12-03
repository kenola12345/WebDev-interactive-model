// Content helpers. Keeps the curriculum files compact.

export const LEVELS = [
  { id: 'beginner', label: 'Beginner', ja: '初級', color: '#34d399' },
  { id: 'intermediate', label: 'Intermediate', ja: '中級', color: '#60a5fa' },
  { id: 'advanced', label: 'Advanced', ja: '上級', color: '#f59e0b' },
  { id: 'professional', label: 'Professional', ja: 'プロ', color: '#f472b6' },
]

export const levelOf = (id) => LEVELS.find((l) => l.id === id) || LEVELS[0]

/**
 * c(id, title, level, summary, points, qa, code, opts)
 *  - summary / points  -> Understand
 *  - code              -> Implement
 *  - opts.lab          -> Visualize (id of an interactive lab)
 *  - opts.mcq          -> Practice  [question, [options], correctIndex]
 *  - qa                -> Explain   [[question, model answer], ...]
 *  - opts.tool         -> true if it is a fast-changing tool (default: lasting foundation)
 */
export const c = (id, title, level, summary, points, qa, code, opts = {}) => ({
  id,
  title,
  level,
  summary,
  points,
  qa,
  code,
  ...opts,
})
