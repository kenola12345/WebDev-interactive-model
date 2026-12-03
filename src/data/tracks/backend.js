import { c } from '../helpers'

export default {
  id: 'backend',
  stage: 3,
  title: 'Backend Engineering',
  icon: '🛠️',
  color: '#a78bfa',
  blurb: 'Node.js, REST and GraphQL, layered architecture, middleware, authentication and authorization.',
  sources: [
    ['Node.js docs', 'https://nodejs.org/en/learn'],
    ['MDN: Server-side', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side'],
    ['OWASP Cheat Sheet Series', 'https://cheatsheetseries.owasp.org/'],
    ['Microsoft REST API guidelines', 'https://github.com/microsoft/api-guidelines'],
  ],
  concepts: [
    c('node-runtime', 'Node.js runtime and event loop', 'beginner',
      'Node runs JS on V8 with libuv for async I/O. One thread for JS, a thread pool for some native work.',
      [
        'Non-blocking I/O makes Node great for I/O-heavy APIs, poor for CPU-heavy work unless offloaded.',
        'Never block the event loop (sync fs, heavy JSON, crypto loops). Use worker_threads or queues.',
        'Streams process data in chunks, avoiding loading whole files in memory.',
        'Cluster / multiple processes use all CPU cores.',
      ],
      [['Why is Node good for I/O but bad for CPU-bound work?', 'One thread runs your JS. I/O waits are handed to the OS/libuv so the thread stays free, but a CPU-heavy function occupies the thread and blocks every other request. Offload to workers or another service.']],
      `import http from 'node:http'
http.createServer((req, res) => res.end('ok')).listen(3000)`,
      { tool: true, mcq: ['What can block Node event loop?', ['await fetch()', 'A large synchronous loop', 'setTimeout', 'Streams'], 1] }),

    c('rest-design', 'REST API design', 'beginner',
      'Resources as nouns, HTTP verbs for actions, consistent status codes, pagination and idempotency.',
      [
        'GET /users/42, POST /users, PATCH /users/42, DELETE /users/42.',
        'Return meaningful status codes and a consistent error shape.',
        'Paginate lists (cursor-based scales better than offset).',
        'Version deliberately, and make unsafe retries safe with idempotency keys.',
      ],
      [['Offset vs cursor pagination?', 'Offset (LIMIT/OFFSET) is simple but slow on deep pages and unstable when rows are inserted. Cursor pagination uses a stable key (e.g. id or created_at) so it is fast and consistent.']],
      `app.get('/users/:id', async (req, res) => {
  const user = await users.find(req.params.id)
  if (!user) return res.status(404).json({ error: 'not_found' })
  res.json(user)
})`,
      { mcq: ['Which verb should create a resource?', ['GET', 'POST', 'TRACE', 'HEAD'], 1] }),

    c('rest-graphql-grpc', 'REST vs GraphQL vs gRPC', 'intermediate',
      'Three styles of API; choose by clients, coupling and performance needs.',
      [
        'REST: cacheable over HTTP, simple, can over/under-fetch.',
        'GraphQL: client chooses fields, one endpoint; watch N+1, caching and query cost.',
        'gRPC: binary Protobuf over HTTP/2, strongly typed, great for service-to-service.',
      ],
      [['When would you pick GraphQL?', 'Multiple clients with different data needs (web, mobile) and deeply nested data, where over/under-fetching hurts. Mitigate N+1 with DataLoader and limit query depth/cost.']],
      null,
      { mcq: ['Which fits internal microservice calls best?', ['gRPC', 'SOAP in browser', 'JSONP', 'FTP'], 0] }),

    c('layered-architecture', 'Controllers, services, repositories', 'intermediate',
      'Separate HTTP concerns, business logic and data access so each can change and be tested alone.',
      [
        'Controller: parse/validate request, call service, shape response.',
        'Service: business rules, transactions, orchestration.',
        'Repository: persistence only. Swap DBs or mock in tests.',
        'Validate at the boundary (zod/joi), keep domain logic framework-free.',
      ],
      [['Why separate services from controllers?', 'Business logic then does not depend on HTTP. It can be reused from jobs/CLI and unit-tested without spinning up a server.']],
      `// controller → service → repository
const createUser = (req, res) => res.json(await userService.register(schema.parse(req.body)))`,
      { mcq: ['Where should SQL live?', ['Controller', 'Repository', 'Frontend', 'Middleware only'], 1] }),

    c('middleware', 'Middleware and request lifecycle', 'intermediate',
      'A pipeline of functions that run before handlers: logging, auth, validation, rate limiting, error handling.',
      [
        'Order matters: security → parsing → auth → routes → error handler.',
        'Centralised error handling gives consistent responses.',
        'Add request IDs for tracing across logs.',
      ],
      [['How would you add request logging and auth to every route?', 'Register global middleware in order: request-id + logger, then an auth middleware that verifies the token and attaches req.user, then routes, and finally a central error handler.']],
      `app.use(requestId); app.use(logger); app.use(authenticate)
app.use(routes); app.use(errorHandler)`,
      { tool: true, mcq: ['Error-handling middleware belongs…', ['First', 'Last', 'Anywhere', 'In the DB'], 1] }),

    c('authn-authz', 'Authentication and authorization', 'advanced',
      'AuthN proves who you are; AuthZ decides what you can do. Know sessions vs JWT, OAuth2/OIDC and RBAC.',
      [
        'Sessions: server-stored, easy to revoke. JWT: stateless, hard to revoke, keep short-lived + refresh tokens.',
        'Store tokens in httpOnly, Secure, SameSite cookies, not localStorage, to limit XSS theft.',
        'Hash passwords with Argon2id/bcrypt. Never roll your own crypto.',
        'OAuth2 delegates access; OIDC adds identity. Use authorization code + PKCE.',
        'RBAC/ABAC: check permissions on the server for every request.',
      ],
      [['JWT or sessions?', 'Sessions for a typical first-party web app (simple, revocable). JWT when you need stateless verification across services, with short expiry, rotation and a revocation strategy. Both should live in httpOnly cookies on the web.']],
      `res.cookie('sid', token, { httpOnly: true, secure: true, sameSite: 'lax', maxAge: 36e5 })`,
      { mcq: ['Safest browser storage for session tokens?', ['localStorage', 'httpOnly cookie', 'URL query', 'window.name'], 1] }),
  ],
}
