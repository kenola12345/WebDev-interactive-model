import { c } from '../helpers'

export default {
  id: 'sysdesign',
  stage: 5,
  title: 'System Design',
  icon: '🏗️',
  color: '#818cf8',
  blurb: 'Scalability, load balancing, caching, CDNs, sharding, replication, and a framework for interviews.',
  sources: [
    ['system-design-primer', 'https://github.com/donnemartin/system-design-primer'],
    ['ByteByteGo', 'https://bytebytego.com/'],
    ['AWS Well-Architected Framework', 'https://aws.amazon.com/architecture/well-architected/'],
    ['High Scalability', 'https://highscalability.com/'],
  ],
  concepts: [
    c('sd-framework', 'A framework for system design interviews', 'intermediate',
      'Structure your answer: requirements → estimates → API → data model → high-level design → deep dives → trade-offs.',
      [
        'Clarify functional and non-functional requirements (scale, latency, availability, consistency).',
        'Do back-of-envelope maths: QPS, storage, bandwidth.',
        'Start simple (client → LB → app → DB), then scale the bottleneck you identified.',
        'State trade-offs out loud: that is what interviewers score.',
      ],
      [['How do you start a system design interview?', 'Ask clarifying questions to pin down scope and scale, state assumptions, estimate load, define APIs and data model, sketch a simple design, then iterate on bottlenecks with explicit trade-offs.']],
      null,
      { mcq: ['What should come before drawing boxes?', ['Requirements and scale', 'Choosing Kafka', 'Naming the DB', 'Writing code'], 0] }),

    c('scaling', 'Scaling: vertical vs horizontal, stateless services', 'intermediate',
      'Vertical scaling adds power to a machine; horizontal adds machines. Stateless services scale horizontally with ease.',
      [
        'Keep servers stateless: put sessions in Redis, files in object storage.',
        'The database is usually the first bottleneck. Add read replicas, caching, then sharding.',
        'Autoscale on metrics; design for failure in any single instance.',
      ],
      [['Why make services stateless?', 'Any instance can serve any request, so you can add/remove instances behind a load balancer freely and survive instance failure.']],
      null,
      { lab: 'loadbalancer', mcq: ['Stateless servers store session data…', ['In memory per server', 'In a shared store such as Redis', 'Nowhere', 'In the CDN'], 1] }),

    c('load-balancing', 'Load balancing and CDNs', 'intermediate',
      'Distribute traffic across healthy instances, and serve static content close to users.',
      [
        'L4 (TCP) vs L7 (HTTP-aware) balancers. Algorithms: round robin, least connections, consistent hashing.',
        'Health checks remove bad instances. Sticky sessions are usually a smell.',
        'CDNs cache static assets at edge locations, cutting latency and origin load.',
      ],
      [['Round robin vs least connections?', 'Round robin rotates evenly and suits uniform requests. Least connections routes to the least busy server, which handles uneven or long-lived requests better.']],
      null,
      { lab: 'loadbalancer', mcq: ['Which component removes failed instances from rotation?', ['Health checks', 'CSS', 'Cookies', 'Git'], 0] }),

    c('db-scaling', 'Replication, sharding and partitioning', 'advanced',
      'Scale databases by copying (replication) and splitting (sharding) data.',
      [
        'Primary–replica replication scales reads; replicas lag, so beware stale reads.',
        'Sharding splits data by key (hash/range). Pick keys to avoid hotspots; cross-shard queries and joins are painful.',
        'Consistent hashing minimises data movement when nodes are added or removed.',
      ],
      [['How do you shard users?', 'Hash user_id to pick a shard (consistent hashing so adding shards moves little data). Avoid keys that create hotspots, and plan for cross-shard queries via denormalisation or a search index.']],
      null,
      { mcq: ['Replication primarily helps…', ['Read scaling and availability', 'Cheaper CSS', 'Smaller indexes', 'Encryption'], 0] }),

    c('rate-limiting', 'Rate limiting and API protection', 'advanced',
      'Protect services and enforce fairness. Algorithms: token bucket, leaky bucket, fixed/sliding window.',
      [
        'Token bucket allows bursts but enforces an average rate.',
        'Implement with Redis (atomic INCR + TTL or Lua scripts) for distributed limits.',
        'Return 429 with Retry-After; limit per user, IP and API key.',
      ],
      [['Design a rate limiter.', 'Per-key token bucket stored in Redis with atomic updates; middleware or gateway checks before handling; returns 429 + Retry-After; handle clock/distribution issues with Lua scripts and consider local caching for performance.']],
      null,
      { mcq: ['Which algorithm allows bursts?', ['Token bucket', 'Fixed window with no burst', 'Round robin', 'Bubble sort'], 0] }),

    c('design-url-shortener', 'Worked example: URL shortener', 'professional',
      'A classic: generate short codes, store mappings, redirect fast, scale reads massively.',
      [
        'Read-heavy (100:1). Use Base62 codes from an ID generator or hash with collision checks.',
        'Store code → URL in a KV/relational store; cache hot keys in Redis; serve 301/302 redirects.',
        'Scale: shard by code, CDN/edge cache, async analytics via queue.',
        'Consider expiration, custom aliases, abuse/spam detection.',
      ],
      [['How do you generate unique short codes?', 'Use an auto-increment/distributed ID (Snowflake or ranges allocated per server) encoded in Base62, avoiding collisions; or random 7-char codes with uniqueness check. Counter-based avoids collisions and is predictable; random is harder to guess.']],
      null,
      { mcq: ['A URL shortener is mostly…', ['Read-heavy', 'Write-heavy', 'CPU-bound', 'GPU-bound'], 0] }),
  ],
}
