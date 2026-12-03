import { c } from '../helpers'

export default {
  id: 'web',
  stage: 1,
  title: 'Web Foundations',
  icon: '🌐',
  color: '#34d399',
  blurb: 'HTML, the DOM, how browsers render, HTTP, DNS, Git, the command line and accessibility.',
  sources: [
    ['MDN: Learn web development', 'https://developer.mozilla.org/en-US/docs/Learn_web_development'],
    ['web.dev: Learn', 'https://web.dev/learn'],
    ['W3C WAI: Accessibility fundamentals', 'https://www.w3.org/WAI/fundamentals/'],
  ],
  concepts: [
    c('how-the-web-works', 'What happens when you type a URL', 'beginner',
      'The single best interview question to master: URL → DNS → TCP/TLS → HTTP → server → response → browser render.',
      [
        'DNS resolves the hostname to an IP (browser cache → OS → recursive resolver → root/TLD/authoritative).',
        'TCP handshake then TLS handshake gives an encrypted connection (HTTP/3 uses QUIC over UDP instead).',
        'Browser sends an HTTP request; server returns status, headers and body (HTML).',
        'Browser parses HTML, fetches CSS/JS/images, builds the DOM and CSSOM, then lays out and paints.',
      ],
      [['Walk me through what happens when you type google.com and press Enter.', 'Check caches, DNS lookup, TCP + TLS handshake (or QUIC), send GET request (possibly via CDN and load balancer), server responds with HTML, browser parses it, discovers subresources, builds DOM/CSSOM, computes layout, paints and composites. Mention caching, HSTS and redirects to show depth.']],
      `GET / HTTP/1.1
Host: example.com
Accept: text/html
Accept-Encoding: br, gzip`,
      { lab: 'journey', mcq: ['Which step converts a hostname into an IP address?', ['TLS handshake', 'DNS resolution', 'CSS layout', 'TCP teardown'], 1] }),

    c('semantic-html', 'Semantic HTML', 'beginner',
      'Use elements for their meaning (header, nav, main, article, button), not just their look. It drives accessibility, SEO and maintainability.',
      [
        'Landmarks (header, nav, main, footer) let screen readers jump around the page.',
        'Use <button> for actions and <a href> for navigation. Never a clickable div.',
        'Headings form an outline: one h1, then h2/h3 in order, never skipped for styling.',
        'Free wins: keyboard support, focus handling and form semantics come built in.',
      ],
      [['Why not use div for everything?', 'Divs carry no meaning, so assistive tech, search engines and other developers cannot infer structure. Native elements give you keyboard behaviour, roles and states for free, whereas rebuilding them with divs needs ARIA and JS.']],
      `<main>
  <article>
    <h1>Post title</h1>
    <p>Body…</p>
  </article>
  <button type="button">Save</button>
</main>`,
      { mcq: ['What should you use for an action that does not navigate?', ['<a href="#">', '<div onclick>', '<button>', '<span role="link">'], 2] }),

    c('dom-events', 'The DOM and event model', 'beginner',
      'The DOM is a live tree of objects the browser builds from HTML. Events bubble up it, which is the basis for delegation.',
      [
        'Query with querySelector; mutate with textContent, classList, append.',
        'Events have a capture phase (down), target phase, then bubble phase (up).',
        'Event delegation: one listener on a parent handles many children via event.target.',
        'Prefer textContent over innerHTML for untrusted data to avoid XSS.',
      ],
      [['What is event delegation and why use it?', 'Attach one listener to an ancestor and inspect event.target. It uses less memory and automatically covers elements added later. It relies on events bubbling, so it does not work for non-bubbling events like focus (use focusin).']],
      `list.addEventListener('click', (e) => {
  const li = e.target.closest('li')
  if (li) li.classList.toggle('done')
})`,
      { mcq: ['Which phase moves from the target up to the document?', ['Capture', 'Bubble', 'Target', 'Compile'], 1] }),

    c('http-essentials', 'HTTP: methods, status codes, headers', 'beginner',
      'HTTP is a stateless request/response protocol. Knowing methods, idempotency, status classes and key headers is core interview material.',
      [
        'GET is safe and idempotent; PUT and DELETE are idempotent; POST is neither.',
        'Status classes: 2xx success, 3xx redirect, 4xx client error, 5xx server error.',
        'Cache-Control, ETag, Content-Type, Authorization and Set-Cookie are the headers you will meet daily.',
        'HTTP/2 multiplexes streams over one connection; HTTP/3 runs on QUIC to avoid head-of-line blocking.',
      ],
      [['What is the difference between PUT and PATCH?', 'PUT replaces the whole resource and is idempotent. PATCH applies a partial update and is not guaranteed idempotent. Use PUT when the client sends the full representation.'],
       ['401 vs 403?', '401 means unauthenticated (we do not know who you are). 403 means authenticated but not allowed.']],
      null,
      { mcq: ['Which method is NOT idempotent by definition?', ['GET', 'PUT', 'DELETE', 'POST'], 3] }),

    c('rendering-path', 'Critical rendering path and Core Web Vitals', 'intermediate',
      'How HTML/CSS/JS become pixels, and which metrics (LCP, INP, CLS) measure the experience.',
      [
        'HTML → DOM, CSS → CSSOM, combined into the render tree, then layout, paint, composite.',
        'CSS blocks rendering; synchronous JS blocks parsing. Use defer/async and preload critical assets.',
        'LCP: loading, INP: responsiveness, CLS: visual stability. Google ranks pages on these.',
        'Animate transform and opacity: they skip layout and paint and run on the compositor.',
      ],
      [['How would you improve a slow LCP?', 'Find the LCP element, then cut server time (CDN, caching), preload and properly size the hero image (modern formats, fetchpriority), remove render-blocking CSS/JS, and avoid lazy-loading the LCP image.']],
      `<script src="app.js" defer></script>
<link rel="preload" as="image" href="hero.avif" fetchpriority="high">`,
      { mcq: ['Which CSS properties are cheapest to animate?', ['width and height', 'top and left', 'transform and opacity', 'margin'], 2] }),

    c('accessibility', 'Accessibility (WCAG, ARIA, focus)', 'intermediate',
      'Build for everyone: keyboard, screen reader, low vision, motor. Accessibility is a legal and quality requirement.',
      [
        'First rule of ARIA: do not use ARIA if a native element does the job.',
        'Every interactive element must be reachable and operable by keyboard with a visible focus ring.',
        'Contrast: 4.5:1 for body text, 3:1 for large text and UI components (WCAG AA).',
        'Provide text alternatives, label every input, and respect prefers-reduced-motion.',
      ],
      [['How do you test accessibility?', 'Automated checks (axe, Lighthouse) catch roughly a third of issues. Then test by keyboard only, use a screen reader (VoiceOver/NVDA), zoom to 200%, and check contrast and reduced-motion.']],
      `<label for="email">Email</label>
<input id="email" type="email" autocomplete="email" required>`,
      { mcq: ['What is the minimum text contrast ratio for WCAG AA?', ['2:1', '3:1', '4.5:1', '7:1'], 2] }),

    c('git-cli', 'Git and the command line', 'beginner',
      'Version control and the shell are daily tools. Know the mental model: commits are snapshots, branches are pointers.',
      [
        'Working tree → staging area → local repo → remote. add, commit, push.',
        'Branch + pull request is the standard collaboration flow; keep commits small and meaningful.',
        'rebase rewrites history to keep it linear; merge preserves it. Never rebase shared branches.',
        'Learn grep, find, curl, ssh, pipes and redirects; they pay off for years.',
      ],
      [['Merge vs rebase?', 'Merge creates a merge commit and preserves true history. Rebase replays your commits on top of the target for a linear history, but rewrites commit hashes, so only do it on unpublished work.']],
      `git switch -c feature/login
git add -p && git commit -m "feat: add login form"
git fetch && git rebase origin/main
git push -u origin feature/login`,
      { tool: false, mcq: ['Which command makes a new branch and switches to it?', ['git switch -c', 'git merge', 'git stash', 'git blame'], 0] }),
  ],
}
