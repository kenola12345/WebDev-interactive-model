// Content helpers. Keeps the curriculum files compact.

export const LEVELS = [
  { id: 'beginner', label: 'Beginner', color: '#34d399' },
  { id: 'intermediate', label: 'Intermediate', color: '#60a5fa' },
  { id: 'advanced', label: 'Advanced', color: '#f59e0b' },
  { id: 'professional', label: 'Professional', color: '#f472b6' },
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
