import { c } from '../helpers'

export default {
  id: 'quality',
  stage: 4,
  title: 'Testing & Web Security',
  icon: '🛡️',
  color: '#f87171',
  blurb: 'The test pyramid, TDD, OWASP Top 10, XSS, CSRF, CORS, TLS and secure defaults.',
  sources: [
    ['OWASP Top 10', 'https://owasp.org/www-project-top-ten/'],
    ['MDN: Web security', 'https://developer.mozilla.org/en-US/docs/Web/Security'],
    ['web.dev: Testing', 'https://web.dev/learn/testing'],
    ['Testing Library principles', 'https://testing-library.com/docs/guiding-principles'],
  ],
  concepts: [
    c('test-pyramid', 'Testing strategy: pyramid, unit, integration, E2E', 'intermediate',
      'Many fast unit tests, fewer integration tests, few end-to-end tests. Test behaviour, not implementation.',
      [
        'Unit tests: pure logic, fast. Integration: modules plus real DB/HTTP. E2E (Playwright): critical user journeys.',
        'Test what users see (roles, text) rather than internals; avoid brittle snapshots.',
        'Mock at the boundary (network), not everything. Keep tests deterministic.',
        'TDD: red → green → refactor drives simpler design.',
      ],
      [['How do you decide what to test?', 'Prioritise by risk and value: core business logic and critical user flows first. Cover edge cases and bugs found. Do not chase 100% coverage; chase confidence per cost.']],
      `test('adds numbers', () => { expect(add(2, 3)).toBe(5) })`,
      { tool: true, mcq: ['Which test type should be fewest?', ['Unit', 'Integration', 'End-to-end', 'Lint'], 2] }),

    c('xss-csrf', 'XSS and CSRF', 'intermediate',
      'XSS injects script into your page; CSRF tricks a logged-in browser into sending unwanted requests.',
      [
        'XSS defence: escape/encode output (frameworks do by default), avoid dangerouslySetInnerHTML, add a Content-Security-Policy.',
        'CSRF defence: SameSite cookies, CSRF tokens, check Origin; do not use GET for changes.',
        'Store session tokens in httpOnly cookies so XSS cannot read them.',
      ],
      [['XSS vs CSRF?', 'XSS runs attacker script in your origin (the site trusts the user input). CSRF abuses the browser automatically attaching cookies to a forged request (the site trusts the browser). Different defences.']],
      `Content-Security-Policy: default-src 'self'; script-src 'self'`,
      { mcq: ['SameSite cookies mainly mitigate…', ['CSRF', 'SQL injection', 'DDoS', 'XSS'], 0] }),

    c('injection-owasp', 'SQL injection and the OWASP Top 10', 'intermediate',
      'Never build queries by string concatenation. Know the OWASP categories: broken access control, injection, crypto failures, misconfiguration…',
      [
        'Use parameterised queries / ORMs. Validate and sanitise input, but parameterisation is the real fix.',
        'Broken access control is #1: always authorise on the server (check object ownership).',
        'Keep dependencies patched; scan for secrets; apply least privilege.',
      ],
      [['How do you prevent SQL injection?', 'Parameterised queries with bound variables so input is never parsed as SQL, plus least-privileged DB users and input validation as defence in depth.']],
      `// Bad:  db.query("SELECT * FROM users WHERE id = " + id)
// Good: db.query("SELECT * FROM users WHERE id = $1", [id])`,
      { mcq: ['Best defence against SQL injection?', ['Parameterised queries', 'Hide the DB', 'Longer passwords', 'HTTPS'], 0] }),

    c('cors-tls', 'CORS, HTTPS and TLS', 'intermediate',
      'The same-origin policy blocks cross-origin reads; CORS is how servers opt in. TLS encrypts and authenticates transport.',
      [
        'CORS is enforced by browsers; it is not server-side protection. Preflight (OPTIONS) precedes non-simple requests.',
        'Never use Access-Control-Allow-Origin: * with credentials.',
        'TLS: certificate chain proves identity, key exchange creates session keys. Enable HSTS.',
      ],
      [['Why do I get a CORS error from my frontend?', 'The browser blocks reading a cross-origin response unless the server returns matching Access-Control-Allow-Origin (and handles the OPTIONS preflight). Fix it on the server for your trusted origins, not by disabling checks.']],
      null,
      { mcq: ['CORS is enforced by…', ['The browser', 'The DNS server', 'The database', 'Git'], 0] }),

    c('secure-defaults', 'Secrets, dependencies and secure defaults', 'advanced',
      'Most breaches are boring: leaked keys, outdated packages, over-broad permissions.',
      [
        'Never commit secrets. Use env vars / secret managers and rotate them.',
        'Pin and audit dependencies (npm audit, Dependabot); beware supply-chain attacks.',
        'Rate limit, log security events, and apply least privilege to services and IAM roles.',
      ],
      [['You accidentally committed an API key. What now?', 'Revoke/rotate the key immediately, remove it from history if needed, check logs for misuse, and add secret scanning plus pre-commit hooks.']],
      null,
      { mcq: ['First step after leaking a key?', ['Rotate it', 'Delete the repo', 'Ignore it', 'Rename it'], 0] }),
  ],
}
