import { c } from '../helpers'

export default {
  id: 'distributed',
  stage: 4,
  title: 'Distributed & Event-Driven Systems',
  icon: '🕸️',
  color: '#2dd4bf',
  blurb: 'Message queues, event-driven design, microservices, concurrency, consistency and observability.',
  sources: [
    ['Designing Data-Intensive Applications (book)', 'https://dataintensive.net/'],
    ['microservices.io patterns', 'https://microservices.io/patterns/'],
    ['Google SRE Book', 'https://sre.google/sre-book/table-of-contents/'],
    ['AWS Builders Library', 'https://aws.amazon.com/builders-library/'],
  ],
  concepts: [
    c('queues-events', 'Message queues and event-driven architecture', 'advanced',
      'Decouple producers and consumers with a broker. Work happens asynchronously and survives spikes.',
      [
        'Queue (SQS/RabbitMQ): one consumer handles each message. Log/stream (Kafka): many consumers replay an ordered log.',
        'Delivery is at-least-once in practice, so consumers must be idempotent.',
        'Use dead-letter queues for poison messages, with retry + exponential backoff.',
        'Event-driven systems are eventually consistent: design UI and logic for it.',
      ],
      [['How do you make a consumer idempotent?', 'Store a processed-event/idempotency key and skip duplicates, or design operations as upserts/conditional updates so repeating them has no extra effect.']],
      null,
      { mcq: ['At-least-once delivery means…', ['Duplicates are possible', 'Messages never arrive', 'Exactly one delivery', 'Order is guaranteed'], 0] }),

    c('microservices', 'Monolith vs microservices', 'advanced',
      'Microservices trade simplicity for independent deployment and scaling. Most teams should start with a modular monolith.',
      [
        'Split along business boundaries (bounded contexts), not technical layers.',
        'Costs: network failures, distributed transactions, observability, versioning, operations.',
        'Patterns: API gateway, service discovery, circuit breaker, saga, outbox.',
      ],
      [['When should you not use microservices?', 'Small teams or unclear domain boundaries. The operational overhead outweighs benefits; a well-structured monolith ships faster and can be split later.']],
      null,
      { mcq: ['Microservice boundaries should follow…', ['Business capabilities', 'Table names', 'File sizes', 'Team lunch'], 0] }),

    c('consistency-cap', 'CAP, consistency models and consensus', 'professional',
      'During a network partition you choose consistency or availability. Real systems pick per operation.',
      [
        'CAP: under partition pick CP or AP. PACELC adds the latency vs consistency trade-off otherwise.',
        'Models: strong, causal, eventual, read-your-writes.',
        'Consensus (Raft, Paxos) elects leaders and replicates logs; etcd and Consul use Raft.',
        'Sagas coordinate multi-service workflows with compensating actions instead of 2PC.',
      ],
      [['Explain CAP in plain words.', 'If the network splits nodes apart, you cannot both answer every request (availability) and guarantee everyone sees the latest write (consistency). Banks lean CP; social feeds lean AP.']],
      null,
      { mcq: ['During a partition, an AP system favours…', ['Availability', 'Strict consistency', 'Neither', 'Deleting data'], 0] }),

    c('concurrency', 'Concurrency, race conditions and locks', 'advanced',
      'Concurrent access to shared state causes races. Understand threads, locks, deadlocks and lock-free alternatives.',
      [
        'Race condition: outcome depends on timing. Fix with atomic ops, locks, or message passing.',
        'Deadlock needs mutual exclusion, hold-and-wait, no pre-emption and circular wait. Break one.',
        'Optimistic concurrency (version columns) scales better under low contention.',
        'In Node, races still occur across awaits and across processes.',
      ],
      [['Give an example of a race in a web app.', 'Two requests read a stock count of 1, both decrement and both succeed. Fix with an atomic conditional UPDATE or a transaction with row locking.']],
      null,
      { mcq: ['Which breaks a deadlock?', ['Consistent lock ordering', 'More threads', 'Larger RAM', 'Retry forever'], 0] }),

    c('observability', 'Observability: logs, metrics, traces', 'advanced',
      'You cannot fix what you cannot see. Instrument systems with the three pillars and alert on symptoms.',
      [
        'Structured logs with request IDs; metrics for rates, errors, latency (RED) and saturation (USE).',
        'Distributed tracing (OpenTelemetry) follows a request across services.',
        'Alert on user-visible symptoms and SLOs, not every CPU spike.',
      ],
      [['An endpoint is slow in production. How do you investigate?', 'Check dashboards for latency percentiles and error rate, find the slow span in a trace, inspect DB query plans or downstream calls, correlate with deploys, then fix and add an alert/regression test.']],
      null,
      { tool: false, mcq: ['Traces show…', ['Request path across services', 'CPU temperature', 'Git history', 'CSS usage'], 0] }),

    c('resilience', 'Resilience: retries, timeouts, circuit breakers', 'professional',
      'Assume dependencies fail. Contain failures so they do not cascade.',
      [
        'Always set timeouts; retry only idempotent calls with exponential backoff + jitter.',
        'Circuit breakers stop calling a failing service; bulkheads isolate resources.',
        'Degrade gracefully (cached/fallback data), and apply backpressure and rate limits.',
      ],
      [['Why add jitter to retries?', 'Without it, clients retry in sync and create thundering herds that keep a recovering service down. Randomising delays spreads the load.']],
      null,
      { mcq: ['A circuit breaker…', ['Stops calls to a failing dependency', 'Speeds up CSS', 'Encrypts traffic', 'Caches DNS'], 0] }),
  ],
}
