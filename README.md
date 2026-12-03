# Web Engineering Academy

An interactive, mobile-first study site for going from web fundamentals to system design, and being able to explain it all in interviews. React + three.js, 100% frontend, no backend. Progress is saved in `localStorage`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173 (also reachable from your phone on the same Wi-Fi)
npm run build    # production build into dist/
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. On vercel.com choose **Add New → Project**, import the repo.
3. Vercel auto-detects Vite (build `npm run build`, output `dist`). Click **Deploy**.

Routing uses the URL hash (`#/concept/...`), so no rewrite rules are needed. Open the Vercel URL on your phone and use "Add to Home Screen".

## How it is organised

Each concept follows five learning dimensions: **Understand** (summary and key points), **Implement** (code), **Visualize** (interactive lab), **Practice** (knowledge check) and **Explain** (interview Q&A). Concepts are also tagged as lasting *foundations* or changing *tools*.

Six stages: Web foundations, Modern frontend, Backend engineering, Advanced engineering, Professional engineering, Computer science. 13 tracks, 85 concepts.

| Path | Purpose |
| --- | --- |
| `src/data/tracks/*.js` | Curriculum content, one file per track (edit or add concepts here) |
| `src/data/frameworks.js` | Popular frameworks and trade-offs |
| `src/data/challenges.js` | System design practice prompts |
| `src/labs/*` | Interactive labs (4 in 3D, 3 in 2D) |
| `src/three/*` | Shared three.js helpers (camera fitting, labels, galaxy) |
| `src/lib/store.js` | localStorage progress store |

## Languages

English and Japanese (EN / 日本語 switch in the header; defaults to your browser language). Japanese content lives in `src/data/ja/` (`tracks/<id>.js`, `frameworks.js`, `challenges.js`), keyed by the English ids, and falls back to English if something is missing. UI and lab strings use `t('English', '日本語')` from `src/lib/i18n.js`. Voice input and answer rating also switch to Japanese.

## Adding a concept

```js
c('my-id', 'Title', 'intermediate', 'Summary', ['point 1', 'point 2'],
  [['Interview question?', 'Model answer']], 'code snippet',
  { lab: 'journey', tool: true, mcq: ['Question?', ['a', 'b', 'c'], 1] })
```

## Sources

Content is written from authoritative references: MDN, web.dev, react.dev, the TypeScript Handbook, Node.js docs, PostgreSQL docs, OWASP, W3C WAI, Google SRE, AWS Well-Architected, Nielsen Norman Group, CS50 and OSTEP. Every track page links its sources. Verify version-specific details against the official docs before relying on them in an interview.
