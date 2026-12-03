import { c } from '../helpers'

export default {
  id: 'react',
  stage: 2,
  title: 'Modern Frontend: TypeScript & React',
  icon: '⚛️',
  color: '#22d3ee',
  blurb: 'TypeScript, React hooks, state management, rendering internals, Next.js and performance.',
  sources: [
    ['react.dev: Learn React', 'https://react.dev/learn'],
    ['TypeScript Handbook', 'https://www.typescriptlang.org/docs/handbook/intro.html'],
    ['Next.js docs', 'https://nextjs.org/docs'],
  ],
  concepts: [
    c('ts-basics', 'TypeScript: types, interfaces, generics', 'intermediate',
      'TypeScript adds a static type system to JS. Types are erased at build time; they catch bugs before runtime.',
      [
        'Structural typing: shapes matter, not names.',
        'Prefer type inference; annotate function boundaries and public APIs.',
        'Generics make reusable, type-safe utilities. Avoid any; use unknown and narrow.',
        'Utility types: Partial, Pick, Omit, Record, ReturnType.',
      ],
      [['unknown vs any?', 'any disables type checking. unknown is the type-safe counterpart: you must narrow it (typeof, instanceof, schema validation) before use.']],
      `function first<T>(xs: T[]): T | undefined { return xs[0] }
type User = { id: string; name: string }
type Draft = Partial<Pick<User, 'name'>>`,
      { tool: true, mcq: ['Are TypeScript types present at runtime?', ['Yes', 'No, erased at compile time', 'Only in dev', 'Only for classes'], 1] }),

    c('ts-advanced', 'Advanced types: narrowing, conditional, mapped', 'advanced',
      'Discriminated unions, conditional and mapped types let you model domain states precisely.',
      [
        'Discriminated unions + exhaustive switch (never) make illegal states unrepresentable.',
        'Conditional types (T extends U ? X : Y) and infer enable type-level logic.',
        'satisfies checks a value against a type without widening it.',
      ],
      [['How do you model async request state in types?', 'A discriminated union: { status: "idle" } | { status: "loading" } | { status: "ok"; data: T } | { status: "error"; error: Error }. The compiler then forces you to handle each state.']],
      `type Req<T> = { s: 'loading' } | { s: 'ok'; data: T } | { s: 'err'; e: Error }
function view<T>(r: Req<T>) { switch (r.s) { case 'loading': return 'spin'; case 'ok': return r.data; case 'err': return r.e.message } }`,
      { tool: true, mcq: ['A discriminated union relies on…', ['A shared literal tag field', 'Classes', 'Generics only', 'any'], 0] }),

    c('react-core', 'Components, props, state, JSX', 'beginner',
      'UI = f(state). Components are functions returning JSX; state changes trigger re-renders.',
      [
        'Props flow down; events flow up. Data is one-way.',
        'State is a snapshot per render; updates are queued and batched.',
        'Never mutate state; create new objects/arrays.',
        'Lists need stable keys (ids, not array index when order changes).',
      ],
      [['Why do we need keys?', 'Keys let React match elements between renders to preserve state and reorder efficiently. Using unstable keys (like index in a reorderable list) causes wrong state to stick to wrong items.']],
      `function Counter() {
  const [n, setN] = useState(0)
  return <button onClick={() => setN(n => n + 1)}>{n}</button>
}`,
      { tool: true, mcq: ['Why use setN(n => n + 1)?', ['It is faster', 'It uses the latest queued state', 'It avoids JSX', 'It skips rendering'], 1] }),

    c('react-hooks', 'Hooks: useEffect, useMemo, useRef, custom hooks', 'intermediate',
      'Hooks let function components hold state and side effects. Rules: call at top level, only in components/hooks.',
      [
        'useEffect synchronises with external systems; return a cleanup. It is not for deriving state.',
        'Dependency arrays must list every reactive value used (lint with exhaustive-deps).',
        'useRef holds mutable values without re-rendering; useMemo/useCallback cache values/functions.',
        'Extract reusable logic into custom hooks (useDebounce, useFetch).',
      ],
      [['You do not need an effect for…?', 'Deriving data from props/state (compute during render), handling user events (use handlers), and resetting state on prop change (use a key). Effects are for syncing with outside systems like subscriptions or the network.']],
      `useEffect(() => {
  const ctrl = new AbortController()
  fetch('/api/me', { signal: ctrl.signal }).then(r => r.json()).then(setMe)
  return () => ctrl.abort()
}, [])`,
      { tool: true, mcq: ['What does the cleanup function in useEffect do?', ['Runs before the next effect and on unmount', 'Runs only on mount', 'Resets state', 'Nothing'], 0] }),

    c('state-management', 'State management strategy', 'intermediate',
      'Not all state is equal: server state, UI state, URL state and form state need different tools.',
      [
        'Keep state local; lift only when shared; use context for rarely-changing global values.',
        'Server state (cache, refetch, dedupe) belongs in TanStack Query / SWR, not Redux.',
        'Global client state: Zustand, Redux Toolkit, Jotai. The URL is state too.',
        'Colocate, derive instead of duplicating, normalise relational data.',
      ],
      [['When would you reach for Redux?', 'Large apps with complex cross-cutting client state, time-travel debugging or strict event logging. For most apps, local state + context + a server-state library is simpler.']],
      null,
      { tool: true, mcq: ['Server data caching is best handled by…', ['useRef', 'TanStack Query', 'CSS', 'localStorage'], 1] }),

    c('react-internals', 'Reconciliation, Fiber and rendering', 'advanced',
      'React diffs the virtual tree, assigns work to fibers and commits changes to the DOM in two phases.',
      [
        'Render phase is pure and interruptible; commit phase mutates the DOM and runs effects.',
        'Diffing heuristics: different element types rebuild subtrees; keys identify children.',
        'Re-render happens when state/props/context change; React.memo skips when props are shallow-equal.',
        'Concurrent features (transitions, Suspense) let React prioritise urgent updates.',
      ],
      [['Does re-rendering mean the DOM updates?', 'No. A render calls your component and produces a description. React diffs it with the previous one and only commits actual changes to the DOM.']],
      null,
      { tool: true, mcq: ['Which phase must be pure?', ['Commit', 'Render', 'Layout', 'Paint'], 1] }),

    c('react-perf', 'React performance and rendering patterns', 'advanced',
      'Measure first. Fix wasted renders with structure before reaching for memoisation.',
      [
        'Profile with React DevTools Profiler; look for expensive or frequent commits.',
        'Move state down, split components, lift content up as children to avoid re-rendering subtrees.',
        'Virtualise long lists; lazy-load routes; useTransition for heavy updates.',
        'React Compiler can auto-memoise, reducing manual useMemo.',
      ],
      [['Your list of 5000 items is janky. What do you do?', 'Virtualise (render only visible rows with react-window/TanStack Virtual), memoise row components with stable props, avoid inline object props, and debounce expensive filters with useDeferredValue.']],
      null,
      { tool: true, mcq: ['Best fix for rendering 10k rows?', ['More useMemo', 'Virtualisation', 'Bigger server', 'Remove keys'], 1] }),

    c('nextjs-rendering', 'Next.js: SSR, SSG, ISR and Server Components', 'professional',
      'Choose where and when HTML is generated: build time, request time, or on the client.',
      [
        'SSG: fastest, cached on CDN. SSR: fresh per request. ISR: static with background revalidation.',
        'Server Components render on the server with zero client JS; Client Components add interactivity.',
        'Hydration attaches event handlers to server HTML; mismatches cause bugs.',
        'Streaming + Suspense deliver content progressively.',
      ],
      [['How do you choose between SSR and SSG?', 'If content is the same for everyone and changes rarely, use SSG/ISR for CDN speed. If it depends on the request or user and must be fresh, use SSR (or fetch on the client behind a shell). Hybrid per route is normal.']],
      `// app/page.tsx (Server Component)
export default async function Page() {
  const posts = await getPosts() // runs on the server
  return <PostList posts={posts} />
}`,
      { tool: true, mcq: ['Which ships the least client JS?', ['Client Component', 'Server Component', 'CSR SPA', 'jQuery'], 1] }),
  ],
}
