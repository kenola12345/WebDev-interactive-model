import { c } from '../helpers'

export default {
  id: 'eng',
  stage: 5,
  title: 'Software Engineering Craft',
  icon: '🧭',
  color: '#c084fc',
  blurb: 'SOLID, design patterns, clean architecture, code review, trade-offs and technical leadership.',
  sources: [
    ['Refactoring Guru: patterns', 'https://refactoring.guru/design-patterns'],
    ['Google Engineering Practices', 'https://google.github.io/eng-practices/'],
    ['martinfowler.com', 'https://martinfowler.com/'],
    ['The Pragmatic Programmer', 'https://pragprog.com/titles/tpp20/'],
  ],
  concepts: [
    c('solid-dry', 'SOLID, DRY, KISS, YAGNI', 'intermediate',
      'Principles for code that is easy to change. Treat them as heuristics, not laws.',
      [
        'S: one reason to change. O: extend without modifying. L: subtypes substitutable. I: small interfaces. D: depend on abstractions.',
        'DRY: avoid duplicated knowledge, but wrong abstraction is worse than duplication.',
        'KISS and YAGNI: do the simplest thing that works; build for today.',
      ],
      [['Explain dependency inversion with an example.', 'High-level code depends on an interface, not a concrete class. A OrderService takes a PaymentGateway interface, so Stripe or a fake in tests can be injected without changing the service.']],
      `class OrderService {
  constructor(private pay: PaymentGateway) {}
  checkout(o: Order) { return this.pay.charge(o.total) }
}`,
      { mcq: ['The "D" in SOLID is…', ['Dependency inversion', 'Data design', 'Dynamic dispatch', 'Duplication'], 0] }),

    c('design-patterns', 'Design patterns that matter', 'intermediate',
      'Reusable solutions: Factory, Strategy, Observer, Adapter, Decorator, Singleton, Repository, Dependency Injection.',
      [
        'Strategy swaps algorithms at runtime; Observer powers events and reactive UIs.',
        'Adapter wraps incompatible interfaces; Decorator adds behaviour (middleware).',
        'Beware singletons as hidden global state. Prefer dependency injection.',
      ],
      [['Where have you seen the Observer pattern?', 'DOM events, Node EventEmitter, RxJS, Redux subscriptions and React state updates all notify subscribers when something changes.']],
      null,
      { mcq: ['Express middleware chains resemble…', ['Decorator / chain of responsibility', 'Singleton', 'Prototype', 'Flyweight'], 0] }),

    c('clean-architecture', 'Clean/hexagonal architecture and DDD', 'advanced',
      'Keep business rules at the centre; frameworks, DBs and UIs are replaceable details at the edges.',
      [
        'Dependencies point inward: UI/infra → application → domain.',
        'Ports (interfaces) and adapters (implementations) keep the core testable.',
        'DDD: ubiquitous language, bounded contexts, aggregates.',
        'Do not over-engineer: apply when domain complexity justifies it.',
      ],
      [['Is clean architecture always worth it?', 'No. For CRUD apps it adds ceremony. It pays off when business rules are complex and long-lived, or when you expect to swap infrastructure.']],
      null,
      { mcq: ['In clean architecture, dependencies point…', ['Inward to the domain', 'Outward to frameworks', 'Randomly', 'To the DB'], 0] }),

    c('code-review', 'Code review and collaboration', 'professional',
      'Reviews catch defects and spread knowledge. Review the code, not the person.',
      [
        'Keep PRs small; describe why, not only what.',
        'Check correctness, tests, readability, security, performance and design; automate style with linters.',
        'Give specific, kind, actionable comments; distinguish blocking from nits.',
      ],
      [['How do you handle a disagreement in review?', 'Seek to understand their reasoning, reference principles or data rather than preference, propose a small experiment if unclear, and escalate to a quick call or the team convention if stuck.']],
      null,
      { tool: false, mcq: ['A good PR is…', ['Small and focused', 'Huge', 'Untested', 'Undocumented'], 0] }),

    c('tradeoffs-leadership', 'Engineering trade-offs and technical leadership', 'professional',
      'Seniority is making good decisions under constraints and explaining them clearly.',
      [
        'Everything is a trade-off: speed vs quality, consistency vs availability, build vs buy.',
        'Write short design docs / ADRs capturing options, decision and consequences.',
        'Manage technical debt deliberately; estimate with ranges; communicate risk early.',
        'Mentor, unblock others, and optimise for team throughput, not personal output.',
      ],
      [['Tell me about a technical decision you made and its trade-offs. (STAR)', 'Situation and goal, the options considered with pros/cons, why you chose one, how you validated it and what you would do differently. Use numbers (latency, cost, delivery time) where possible.']],
      null,
      { tool: false, mcq: ['An ADR records…', ['An architectural decision and its rationale', 'A CSS bug', 'A server log', 'A sprint'], 0] }),

    c('agile-process', 'Agile, estimation and delivery', 'intermediate',
      'Deliver value in small increments, get feedback, and adapt.',
      [
        'Scrum (sprints, ceremonies) and Kanban (flow, WIP limits).',
        'Slice work vertically so each piece is shippable; define done.',
        'Trunk-based development and feature flags support continuous delivery.',
      ],
      [['Why slice work vertically?', 'Each slice cuts through UI, API and data to deliver usable value and feedback early, rather than finishing layers that deliver nothing until the end.']],
      null,
      { tool: false, mcq: ['Kanban limits…', ['Work in progress', 'Team size', 'Code length', 'Sprints'], 0] }),
  ],
}
