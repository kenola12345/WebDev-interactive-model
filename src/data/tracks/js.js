import { c } from '../helpers'

export default {
  id: 'js',
  stage: 1,
  title: 'JavaScript Deep Dive',
  icon: '⚡',
  color: '#fbbf24',
  blurb: 'Scope, closures, this, the event loop, async patterns, memory and engine internals.',
  sources: [
    ['MDN: JavaScript', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'],
    ['javascript.info', 'https://javascript.info/'],
    ['V8 blog', 'https://v8.dev/blog'],
  ],
  concepts: [
    c('types-coercion', 'Types, equality and coercion', 'beginner',
      'Seven primitives plus objects. Prefer === to avoid implicit coercion surprises.',
      [
        'Primitives: string, number, bigint, boolean, undefined, null, symbol. Everything else is an object.',
        '== coerces types; === does not. Use ===.',
        'Falsy values: false, 0, -0, 0n, "", null, undefined, NaN.',
        'typeof null === "object" is a historical bug.',
      ],
      [['What does [] == false evaluate to and why?', 'true. [] converts to "" via toString, then to 0, and false converts to 0, so 0 == 0. It illustrates why === is safer.']],
      `console.log(0 === -0, Object.is(0, -0)) // true false
console.log(typeof null) // "object"`,
      { mcq: ['Which is falsy?', ['"0"', '[]', 'NaN', '{}'], 2] }),

    c('scope-closures', 'Scope, hoisting and closures', 'beginner',
      'A closure is a function plus the lexical environment it was created in. It is how private state and callbacks work.',
      [
        'let/const are block scoped and live in the temporal dead zone before declaration; var is function scoped and hoisted.',
        'A closure keeps access to outer variables even after the outer function returns.',
        'Classic bug: var in a loop with async callbacks shares one binding. let creates one per iteration.',
      ],
      [['Explain closures with a practical example.', 'A counter factory: the inner function retains count from the outer scope, so each call increments private state no one else can touch. Closures power module patterns, memoization and React hooks.']],
      `const counter = () => { let n = 0; return () => ++n }
const next = counter(); next(); next() // 2`,
      { mcq: ['What does a closure capture?', ['A copy of values', 'Its lexical environment (by reference)', 'The call stack', 'Nothing'], 1] }),

    c('this-prototypes', 'this, prototypes and classes', 'intermediate',
      'this is decided by how a function is called. Objects inherit through the prototype chain; classes are syntax sugar over it.',
      [
        'Method call: this = receiver. Plain call: undefined (strict). Arrow functions capture this lexically.',
        'call/apply/bind set this explicitly. new creates an object linked to the constructor prototype.',
        'Property lookup walks the prototype chain until null.',
      ],
      [['Why do arrow functions not work as object methods that use this?', 'Arrow functions do not have their own this; they inherit it from the enclosing scope, so this will not be the object. Use method shorthand when you need the receiver.']],
      `class Dog { constructor(n){ this.n = n } speak(){ return this.n + ' barks' } }
console.log(Object.getPrototypeOf(new Dog('Rex')) === Dog.prototype) // true`,
      { mcq: ['Arrow functions bind this…', ['Dynamically', 'Lexically', 'To window always', 'To the caller'], 1] }),

    c('event-loop', 'Event loop, microtasks and macrotasks', 'intermediate',
      'JS is single-threaded. The event loop pulls tasks from queues when the call stack is empty. Microtasks (promises) run before the next macrotask (timers, I/O).',
      [
        'Call stack runs synchronous code to completion.',
        'After each task, the microtask queue is drained fully (Promise.then, queueMicrotask).',
        'Then the next macrotask runs (setTimeout, events); rendering happens between tasks.',
        'Long synchronous work blocks the UI. Chunk it or move it to a Worker.',
      ],
      [['What is the output order of sync log, setTimeout 0, and Promise.then?', 'Sync first, then the promise callback (microtask), then the timeout (macrotask).']],
      `console.log('A')
setTimeout(() => console.log('B'), 0)
Promise.resolve().then(() => console.log('C'))
console.log('D') // A D C B`,
      { lab: 'eventloop', mcq: ['Which runs first after the stack empties?', ['setTimeout callback', 'Promise.then callback', 'Event listener', 'requestIdleCallback'], 1] }),

    c('async-patterns', 'Promises, async/await and concurrency control', 'intermediate',
      'Promises model eventual values; async/await is syntax on top. Know when to run in parallel and how errors propagate.',
      [
        'await in a loop is sequential. Use Promise.all for parallel, allSettled to tolerate failures, race/any for first-wins.',
        'Always handle rejections: try/catch around await or .catch().',
        'AbortController cancels fetches; use it to prevent stale responses and leaks.',
      ],
      [['Promise.all vs allSettled?', 'all rejects immediately when any promise rejects. allSettled waits for all and reports each outcome, so use it when partial success is acceptable.']],
      `const [user, posts] = await Promise.all([getUser(id), getPosts(id)])
const ctrl = new AbortController()
fetch(url, { signal: ctrl.signal })`,
      { mcq: ['Which runs promises in parallel and fails fast?', ['for await', 'Promise.all', 'Promise.allSettled', 'sequential await'], 1] }),

    c('modules-es', 'Modules, bundling and tree shaking', 'intermediate',
      'ES modules give static imports that bundlers analyse to drop unused code and split chunks.',
      [
        'import/export are static, enabling tree shaking and top-level await.',
        'Dynamic import() powers code splitting and lazy loading.',
        'CommonJS (require) is the legacy Node format; interop is a common pain point.',
      ],
      [['What is tree shaking?', 'Removing exports that are never imported, using the static structure of ES modules. It requires side-effect-free modules (sideEffects: false hints).']],
      `const Chart = lazy(() => import('./Chart'))`,
      { tool: true, mcq: ['Code splitting uses…', ['require()', 'dynamic import()', 'eval', 'iframes'], 1] }),

    c('memory-gc', 'Memory management and leaks', 'advanced',
      'V8 uses generational garbage collection (mark-and-sweep). Leaks come from lingering references.',
      [
        'Common leaks: forgotten timers/listeners, detached DOM nodes, growing caches, closures holding big objects.',
        'WeakMap/WeakSet/WeakRef hold keys without preventing collection.',
        'Use the DevTools Memory tab and heap snapshots to find retained objects.',
      ],
      [['How would you find a memory leak in a SPA?', 'Take heap snapshots before and after repeating an action, compare retained objects, look for detached DOM nodes and listeners, then remove listeners/timers in cleanup functions.']],
      `useEffect(() => { const id = setInterval(tick, 1000); return () => clearInterval(id) }, [])`,
      { mcq: ['Which structure does not prevent GC of its keys?', ['Map', 'Array', 'WeakMap', 'Set'], 2] }),

    c('engine-internals', 'V8 internals and web workers', 'professional',
      'JIT compilation, hidden classes and inline caches make hot code fast. Workers give true parallelism.',
      [
        'Ignition interprets, TurboFan optimises hot functions. Changing object shapes or types deoptimises.',
        'Initialise object properties in a consistent order to keep shapes monomorphic.',
        'Web Workers run off the main thread; SharedArrayBuffer + Atomics enable shared memory.',
      ],
      [['Why can changing property order hurt performance?', 'V8 tracks object shapes (hidden classes). Different orders create different shapes, making property access sites polymorphic and defeating inline caching.']],
      null,
      { tool: false, mcq: ['Workers communicate via…', ['Shared DOM', 'postMessage', 'Global variables', 'localStorage only'], 1] }),
  ],
}
