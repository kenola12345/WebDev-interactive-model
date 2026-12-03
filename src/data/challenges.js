// System design practice prompts. steps = a checklist to walk through; answer = a model outline.
export const CHALLENGES = [
  {
    id: 'url-shortener',
    title: 'Design a URL shortener',
    level: 'intermediate',
    prompt: 'Users submit long URLs and receive short links that redirect. 100M new URLs per month, 100:1 read-to-write.',
    steps: ['Clarify: custom aliases? expiry? analytics?', 'Estimate: ~40 writes/s, ~4k reads/s, storage over 5 years', 'API: POST /urls, GET /{code}', 'Data model: code (PK), long_url, created_at, expires_at', 'Code generation: Base62 of a unique ID', 'Scale reads: cache + CDN + replicas', 'Failure modes and abuse'],
    answer: 'Stateless app servers behind a load balancer. IDs from a distributed counter (range allocation) encoded in Base62 give 7-char codes without collisions. Store mappings in a sharded KV/relational store keyed by code; cache hot codes in Redis (cache-aside, LRU). Return 302 if you need analytics, 301 if cacheable. Emit click events to a queue for async analytics. Add rate limiting and URL scanning for abuse.',
  },
  {
    id: 'rate-limiter',
    title: 'Design a rate limiter',
    level: 'advanced',
    prompt: 'Limit each API key to 100 requests per minute across a fleet of servers.',
    steps: ['Where does it live: client, gateway, middleware?', 'Algorithm: token bucket vs sliding window', 'Shared state: Redis with atomic ops', 'Response: 429 + Retry-After', 'Race conditions and clock skew', 'Failure: fail open or closed?'],
    answer: 'Enforce at the API gateway/middleware. Use a token bucket per key stored in Redis, updated atomically via a Lua script (refill by elapsed time, decrement if available). Return 429 with Retry-After and rate headers. Shard Redis by key. Decide fail-open for availability on Redis failure, with local approximate limits as a fallback.',
  },
  {
    id: 'chat',
    title: 'Design a chat application',
    level: 'advanced',
    prompt: 'One-to-one and group chat with delivery status, history and presence for 10M daily users.',
    steps: ['Protocol: WebSocket for realtime, HTTP for history', 'Connection servers and routing user → server', 'Message flow: persist then fan-out', 'Ordering and IDs per conversation', 'Offline delivery and push notifications', 'Storage: partition by conversation', 'Presence via heartbeats'],
    answer: 'Clients keep a WebSocket to a gateway; a session registry (Redis) maps users to gateways. A message is written to a durable log/DB partitioned by conversation_id with a monotonic sequence number, then fanned out via a pub/sub bus to recipient gateways; offline users get push notifications and sync on reconnect. Group fan-out is done per member; large groups use pull on read. Presence uses TTL heartbeats.',
  },
  {
    id: 'news-feed',
    title: 'Design a news feed',
    level: 'professional',
    prompt: 'Users follow others and see a ranked, low-latency feed of recent posts.',
    steps: ['Fan-out on write vs on read', 'Celebrity (hot key) problem', 'Feed storage in cache per user', 'Ranking and pagination (cursor)', 'Media via object storage + CDN', 'Consistency expectations'],
    answer: 'Hybrid fan-out: on post, push IDs into followers’ feed caches (Redis lists) for normal users; for celebrities, pull their recent posts at read time and merge. Hydrate IDs from a post store, rank with a lightweight model, and paginate by cursor. Media lives in S3 behind a CDN. Eventual consistency is acceptable for feeds.',
  },
]
