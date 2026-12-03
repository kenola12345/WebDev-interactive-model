import { useMemo, useState } from 'react'
import { CARDS, MCQS, TRACKS, trackById, conceptById } from '../data'
import { CHALLENGES } from '../data/challenges'
import { actions, useProgress } from '../lib/store'

const shuffle = (a) => {
  const x = [...a]
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[x[i], x[j]] = [x[j], x[i]]
  }
  return x
}

function Flashcards() {
  const p = useProgress()
  const [track, setTrack] = useState('all')
  const [onlyOpen, setOnlyOpen] = useState(false)
  const [seed, setSeed] = useState(0)
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)

  const deck = useMemo(
    () => shuffle(CARDS.filter((c) => (track === 'all' || c.track === track) && (!onlyOpen || p.cards[c.id] !== 'know'))),
    [track, onlyOpen, seed],
  )
  const card = deck[i % Math.max(deck.length, 1)]
  const known = CARDS.filter((c) => p.cards[c.id] === 'know').length

  const rate = (v) => {
    actions.setCard(card.id, v)
    setFlip(false)
    setI((n) => n + 1)
  }

  return (
    <>
      <p className="mini">{known}/{CARDS.length} cards marked "know it". Say your answer out loud before flipping.</p>
      <div className="controls">
        <label>Track
          <select value={track} onChange={(e) => { setTrack(e.target.value); setI(0); setFlip(false) }}>
            <option value="all">All tracks</option>
            {TRACKS.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
        <label className="row" style={{ alignSelf: 'end' }}>
          <input type="checkbox" checked={onlyOpen} onChange={(e) => { setOnlyOpen(e.target.checked); setI(0) }} /> Hide cards I know
        </label>
      </div>
      {!card ? (
        <p className="card">Nothing left in this deck. 🎉</p>
      ) : (
        <>
          <button className="card flash" onClick={() => setFlip((f) => !f)} aria-live="polite">
            <small>{trackById(card.track).title} · card {(i % deck.length) + 1}/{deck.length}</small>
            {!flip ? (
              <h2 style={{ marginTop: 12 }}>{card.q}</h2>
            ) : (
              <p className="a" style={{ marginTop: 12 }}>{card.a}</p>
            )}
            <small>{flip ? 'Tap to see the question' : 'Tap to reveal the answer'}</small>
          </button>
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn btn--bad" onClick={() => rate('review')}>Review again</button>
            <button className="btn btn--good" onClick={() => rate('know')}>I know it</button>
            <a className="btn btn--ghost" href={'#/concept/' + card.concept}>{conceptById(card.concept).title}</a>
            <button className="btn btn--ghost" onClick={() => { setSeed((s) => s + 1); setI(0); setFlip(false) }}>Shuffle</button>
          </div>
        </>
      )}
    </>
  )
}

function Quiz() {
  const [round, setRound] = useState(0)
  const qs = useMemo(() => shuffle(MCQS).slice(0, 10), [round])
  const [n, setN] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const q = qs[n]

  const restart = () => { setRound((r) => r + 1); setN(0); setPicked(null); setScore(0) }
  if (!q) {
    return (
      <div className="card">
        <h2>Score: {score} / {qs.length}</h2>
        <p className="muted">{score >= 8 ? 'Strong. Move on to the design challenges.' : 'Revisit the topics you missed in the Learn tab.'}</p>
        <button className="btn" onClick={restart}>New quiz</button>
      </div>
    )
  }
  const pick = (k) => {
    if (picked !== null) return
    setPicked(k)
    if (k === q.answer) setScore((s) => s + 1)
    actions.setQuiz(q.id, k === q.answer)
  }
  return (
    <div className="card">
      <p className="mini">Question {n + 1}/{qs.length} · {q.concept}</p>
      <h3>{q.q}</h3>
      {q.options.map((o, k) => (
        <button key={o} className={'opt' + (picked !== null ? (k === q.answer ? ' ok' : k === picked ? ' no' : '') : '')} onClick={() => pick(k)}>{o}</button>
      ))}
      {picked !== null && (
        <button className="btn" style={{ marginTop: 10 }} onClick={() => { setN(n + 1); setPicked(null) }}>
          {n + 1 === qs.length ? 'See score' : 'Next'}
        </button>
      )}
    </div>
  )
}

function Challenges() {
  return (
    <div className="stackcol">
      <p className="mini">Talk through each step aloud for 30–40 minutes, then compare with the model outline. Interviewers score your trade-offs, not a perfect diagram.</p>
      {CHALLENGES.map((c) => (
        <details className="qa" key={c.id}>
          <summary>{c.title} <span className="badge muted">{c.level}</span></summary>
          <div>
            <p><b>Prompt:</b> {c.prompt}</p>
            <p><b>Walk through:</b></p>
            <ol>{c.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            <details className="qa"><summary>Show model outline</summary><div>{c.answer}</div></details>
          </div>
        </details>
      ))}
    </div>
  )
}

const TABS = [['cards', 'Flashcards'], ['quiz', 'Quiz'], ['design', 'System design']]

export default function Practice() {
  const [tab, setTab] = useState('cards')
  return (
    <div className="wrap pad">
      <h1>Interview practice</h1>
      <div className="chips" role="tablist">
        {TABS.map(([k, l]) => (
          <button key={k} role="tab" className="chip" aria-pressed={tab === k} aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>
      {tab === 'cards' && <Flashcards />}
      {tab === 'quiz' && <Quiz />}
      {tab === 'design' && <Challenges />}
    </div>
  )
}
