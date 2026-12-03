import web from './tracks/web'
import css from './tracks/css'
import js from './tracks/js'
import react from './tracks/react'
import uiux from './tracks/uiux'
import backend from './tracks/backend'
import data from './tracks/data'
import distributed from './tracks/distributed'
import quality from './tracks/quality'
import sysdesign from './tracks/sysdesign'
import devops from './tracks/devops'
import eng from './tracks/eng'
import cs from './tracks/cs'

export { LEVELS, levelOf } from './helpers'

export const STAGES = [
  { n: 1, title: 'Web foundations', level: 'Beginner', blurb: 'HTML, CSS, JavaScript, the DOM, rendering, HTTP, DNS, Git, accessibility.' },
  { n: 2, title: 'Modern frontend', level: 'Intermediate', blurb: 'TypeScript, React, state, Next.js, responsive design, UI/UX.' },
  { n: 3, title: 'Backend engineering', level: 'Intermediate', blurb: 'Node.js, REST/GraphQL, layers, auth, SQL, PostgreSQL, Redis, caching.' },
  { n: 4, title: 'Advanced engineering', level: 'Advanced', blurb: 'Event-driven design, queues, microservices, concurrency, observability, testing, security.' },
  { n: 5, title: 'Professional engineering', level: 'Professional', blurb: 'System design, cloud, Docker, Kubernetes, CI/CD, incidents, leadership.' },
  { n: 6, title: 'Computer science', level: 'All levels', blurb: 'Data structures, algorithms, Big O, OS, networking, compilers.' },
]

export const TRACKS = [web, css, js, react, uiux, backend, data, distributed, quality, sysdesign, devops, eng, cs]

export const CONCEPTS = TRACKS.flatMap((t) =>
  t.concepts.map((c, i) => ({ ...c, track: t.id, stage: t.stage, order: i })),
)

export const trackById = (id) => TRACKS.find((t) => t.id === id)
export const conceptById = (id) => CONCEPTS.find((c) => c.id === id)

// Every explain-it question as a flashcard
export const CARDS = CONCEPTS.flatMap((c) =>
  c.qa.map(([q, a], i) => ({ id: `${c.id}:${i}`, q, a, concept: c.id, track: c.track, level: c.level })),
)

export const MCQS = CONCEPTS.filter((c) => c.mcq).map((c) => ({
  id: c.id,
  concept: c.title,
  track: c.track,
  q: c.mcq[0],
  options: c.mcq[1],
  answer: c.mcq[2],
}))

export const LABS = [
  { id: 'journey', title: 'Request Journey', icon: '🚀', kind: '3D', blurb: 'Follow one HTTP request through DNS, CDN, load balancer, app, cache and database.' },
  { id: 'loadbalancer', title: 'Load Balancer Sim', icon: '⚖️', kind: '3D', blurb: 'Tune servers, traffic and algorithms. Kill a node and watch health checks reroute.' },
  { id: 'boxmodel', title: 'Box Model Explorer', icon: '📦', kind: '3D', blurb: 'Explode content, padding, border and margin layers in 3D.' },
  { id: 'sorting', title: 'Sorting in 3D', icon: '📊', kind: '3D', blurb: 'Watch bubble, insertion, selection and quick sort race through data.' },
  { id: 'eventloop', title: 'Event Loop Stepper', icon: '🔁', kind: '2D', blurb: 'Step through the call stack, microtasks and macrotasks.' },
  { id: 'flexbox', title: 'Flexbox Playground', icon: '🧩', kind: '2D', blurb: 'Change flex properties live and copy the CSS.' },
  { id: 'bigo', title: 'Big-O Visualizer', icon: '📈', kind: '2D', blurb: 'Compare growth curves and operation counts as n grows.' },
]
