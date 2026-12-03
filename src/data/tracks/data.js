import { c } from '../helpers'

export default {
  id: 'data',
  stage: 3,
  title: 'Databases & Caching',
  icon: '🗄️',
  color: '#fb923c',
  blurb: 'SQL, PostgreSQL, indexes, transactions, ORMs, Redis and caching strategies.',
  sources: [
    ['PostgreSQL docs', 'https://www.postgresql.org/docs/current/'],
    ['Use The Index, Luke', 'https://use-the-index-luke.com/'],
    ['Redis docs', 'https://redis.io/docs/latest/'],
  ],
  concepts: [
    c('sql-joins', 'SQL fundamentals and joins', 'beginner',
      'Relational data lives in tables. SELECT, WHERE, GROUP BY and JOIN solve most questions.',
      [
        'INNER JOIN keeps matches; LEFT JOIN keeps all left rows plus matches.',
        'Aggregate with GROUP BY + HAVING; filter rows with WHERE.',
        'Primary keys identify rows; foreign keys enforce relationships.',
      ],
      [['INNER vs LEFT JOIN?', 'INNER returns only rows with matches on both sides. LEFT returns every row from the left table and NULLs for unmatched right columns.']],
      `SELECT u.name, COUNT(o.id) AS orders
FROM users u LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id ORDER BY orders DESC;`,
      { mcq: ['Which join keeps all rows from the left table?', ['INNER', 'LEFT', 'CROSS', 'SELF only'], 1] }),

    c('normalization', 'Schema design and normalisation', 'intermediate',
      'Model entities and relationships, remove redundancy (3NF), and denormalise deliberately for reads.',
      [
        '1NF atomic values, 2NF no partial dependencies, 3NF no transitive dependencies.',
        'One-to-many via foreign key; many-to-many via join table.',
        'Denormalise (copies, counters) only when measured reads justify the write cost.',
        'Use constraints (NOT NULL, UNIQUE, CHECK, FK) so the DB enforces integrity.',
      ],
      [['When would you denormalise?', 'When a hot read path needs joins that are too slow even with indexes, and you can tolerate the complexity of keeping copies consistent (triggers, jobs, or event updates).']],
      null,
      { mcq: ['A many-to-many relationship needs…', ['A join table', 'A bigger column', 'No keys', 'A view only'], 0] }),

    c('indexes', 'Indexes and query plans', 'intermediate',
      'Indexes (usually B-trees) trade write cost and space for fast lookups. Read EXPLAIN to verify.',
      [
        'Index columns used in WHERE, JOIN, ORDER BY. Composite index column order matters (left-prefix).',
        'Low-selectivity columns (booleans) rarely benefit.',
        'EXPLAIN ANALYZE reveals seq scans vs index scans.',
        'Every index slows INSERT/UPDATE, so do not index everything.',
      ],
      [['A query on (a, b) filters by b only. Will an index on (a, b) help?', 'Usually not efficiently: B-tree composite indexes follow the left-prefix rule, so b alone cannot use it well. Add an index starting with b or reorder.']],
      `CREATE INDEX idx_orders_user_created ON orders (user_id, created_at DESC);
EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42 ORDER BY created_at DESC LIMIT 20;`,
      { mcq: ['What is the downside of many indexes?', ['Slower writes and more storage', 'Slower reads', 'No downside', 'Breaks joins'], 0] }),

    c('transactions-acid', 'Transactions, ACID and isolation levels', 'advanced',
      'Transactions group operations atomically. Isolation levels trade anomalies for concurrency.',
      [
        'ACID: Atomicity, Consistency, Isolation, Durability.',
        'Anomalies: dirty read, non-repeatable read, phantom read, lost update.',
        'Postgres default is Read Committed; Serializable gives strongest guarantees; use SELECT … FOR UPDATE or optimistic locking for lost updates.',
      ],
      [['How do you prevent double-spending a balance?', 'Do the check and update in one transaction with a row lock (SELECT … FOR UPDATE), or an atomic conditional UPDATE (balance = balance - x WHERE balance >= x), or optimistic concurrency with a version column.']],
      `BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1 AND balance >= 100;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;`,
      { mcq: ['Which ACID property means all-or-nothing?', ['Atomicity', 'Isolation', 'Durability', 'Consistency'], 0] }),

    c('orm-n-plus-1', 'ORMs and the N+1 problem', 'intermediate',
      'ORMs map rows to objects but can hide inefficient queries. N+1 is the classic trap.',
      [
        'N+1: one query for the list plus one per item to fetch relations.',
        'Fix with eager loading/joins (include, JOIN FETCH) or DataLoader batching.',
        'Know the SQL your ORM generates; use raw SQL when needed.',
      ],
      [['How do you detect N+1?', 'Log queries or use APM and look for repeated similar queries per request; then batch them using joins, eager loading or DataLoader.']],
      `// Prisma
await prisma.user.findMany({ include: { posts: true } }) // 1–2 queries, not N+1`,
      { tool: true, mcq: ['N+1 means…', ['1 query per item plus the list query', 'N indexes', 'N servers', 'N tables'], 0] }),

    c('redis-caching', 'Redis and caching strategies', 'intermediate',
      'An in-memory store used for caching, sessions, rate limits, queues and leaderboards.',
      [
        'Cache-aside: read cache, on miss load from DB and populate. Write-through / write-back are alternatives.',
        'Set TTLs and invalidate on writes; "there are only two hard things: cache invalidation…".',
        'Beware cache stampede (many misses at once): use locks, jittered TTLs, request coalescing.',
        'Data structures: strings, hashes, lists, sets, sorted sets, streams.',
      ],
      [['What is a cache stampede and how do you avoid it?', 'When a popular key expires and many requests hit the database simultaneously. Avoid with request coalescing/locks, stale-while-revalidate, and randomised TTLs.']],
      `const key = 'user:42'
let u = await redis.get(key)
if (!u) { u = await db.user.find(42); await redis.set(key, JSON.stringify(u), 'EX', 300) }`,
      { lab: 'loadbalancer', mcq: ['Cache-aside means…', ['App checks cache then DB on miss', 'DB writes to cache itself', 'No TTL', 'Cache is the source of truth'], 0] }),

    c('nosql-choices', 'SQL vs NoSQL: choosing a datastore', 'advanced',
      'Match data shape and access patterns to the store: relational, document, key-value, wide-column, graph, search.',
      [
        'Default to PostgreSQL; it handles JSON, full-text and scale for most products.',
        'Document stores for flexible aggregates; key-value for caches; wide-column for huge write throughput.',
        'Search engines (Elasticsearch/OpenSearch) for relevance queries, not as a primary DB.',
      ],
      [['Why not just use MongoDB for everything?', 'Joins and multi-document transactions are weaker, and relationships tend to get re-implemented in app code. Pick by access patterns and consistency needs, and default to relational until proven otherwise.']],
      null,
      { mcq: ['Best default datastore for most apps?', ['A relational DB such as PostgreSQL', 'A graph DB', 'Local files', 'DNS'], 0] }),
  ],
}
