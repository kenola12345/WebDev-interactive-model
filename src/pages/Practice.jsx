import { useMemo, useState } from 'react'
import { TRACKS, trackL, trackById, conceptById, conceptL, cardsFor, mcqsFor, challengeL } from '../data'
import { CHALLENGES } from '../data/challenges'
import { actions, useProgress } from '../lib/store'
import { useLang, useT } from '../lib/i18n'

const shuffle = (a) => {
  const x = [...a]
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[x[i], x[j]] = [x[j], x[i]]
  }
  return x
}

function Flashcards() {
  const t = useT()
  const lang = useLang()
  const p = useProgress()
  const [track, setTrack] = useState('all')
  const [onlyOpen, setOnlyOpen] = useState(false)
  const [seed, setSeed] = useState(0)
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)

  const all = useMemo(() => cardsFor(lang), [lang])
  const deck = useMemo(
    () => shuffle(all.filter((c) => (track === 'all' || c.track === track) && (!onlyOpen || p.cards[c.id] !== 'know'))),
    [all, track, onlyOpen, seed],
  )
  const card = deck[i % Math.max(deck.length, 1)]
  const known = all.filter((c) => p.cards[c.id] === 'know').length

  const rate = (v) => {
    actions.setCard(card.id, v)
    setFlip(false)
    setI((n) => n + 1)
  }

  return (
    <>
      <p className="mini">{t(
        `${known}/${all.length} cards marked "know it". Say your answer out loud before flipping.`,
        `${known}/${all.length} 枚を「覚えた」にしています。めくる前に声に出して答えましょう。`,
      )}</p>
      <div className="controls">
        <label>{t('Track', 'トラック')}
          <select value={track} onChange={(e) => { setTrack(e.target.value); setI(0); setFlip(false) }}>
            <option value="all">{t('All tracks', 'すべてのトラック')}</option>
            {TRACKS.map((tr) => <option key={tr.id} value={tr.id}>{trackL(tr, lang).title}</option>)}
          </select>
        </label>
        <label className="row" style={{ alignSelf: 'end' }}>
          <input type="checkbox" checked={onlyOpen} onChange={(e) => { setOnlyOpen(e.target.checked); setI(0) }} /> {t('Hide cards I know', '覚えたカードを隠す')}
        </label>
      </div>
      {!card ? (
        <p className="card">{t('Nothing left in this deck. 🎉', 'このデッキは完了です 🎉')}</p>
      ) : (
        <>
          <button className="card flash" onClick={() => setFlip((f) => !f)} aria-live="polite">
            <small>{trackL(trackById(card.track), lang).title} · {t('card', 'カード')} {(i % deck.length) + 1}/{deck.length}</small>
            {!flip ? (
              <h2 style={{ marginTop: 12 }}>{card.q}</h2>
            ) : (
              <p className="a" style={{ marginTop: 12 }}>{card.a}</p>
            )}
            <small>{flip ? t('Tap to see the question', 'タップで質問に戻る') : t('Tap to reveal the answer', 'タップで解答を表示')}</small>
          </button>
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn btn--bad" onClick={() => rate('review')}>{t('Review again', 'もう一度')}</button>
            <button className="btn btn--good" onClick={() => rate('know')}>{t('I know it', '覚えた')}</button>
            <a className="btn btn--ghost" href={'#/concept/' + card.concept}>{conceptL(conceptById(card.concept), lang).title}</a>
            <button className="btn btn--ghost" onClick={() => { setSeed((s) => s + 1); setI(0); setFlip(false) }}>{t('Shuffle', 'シャッフル')}</button>
          </div>
        </>
      )}
    </>
  )
}

function Quiz() {
  const t = useT()
  const lang = useLang()
  const [round, setRound] = useState(0)
  const [n, setN] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  // Pick the question set once per round (by concept id) so switching language mid-quiz keeps the same questions.
  const ids = useMemo(() => shuffle(mcqsFor('en')).slice(0, 10).map((m) => m.id), [round])
  const qs = useMemo(() => {
    const byId = Object.fromEntries(mcqsFor(lang).map((m) => [m.id, m]))
    return ids.map((id) => byId[id])
  }, [ids, lang])
  const q = qs[n]

  const restart = () => { setRound((r) => r + 1); setN(0); setPicked(null); setScore(0) }
  if (!q) {
    return (
      <div className="card">
        <h2>{t('Score', 'スコア')}: {score} / {qs.length}</h2>
        <p className="muted">{score >= 8 ? t('Strong. Move on to the design challenges.', 'すばらしい！システム設計の課題に進みましょう。') : t('Revisit the topics you missed in the Learn tab.', '間違えたトピックを「学ぶ」で復習しましょう。')}</p>
        <button className="btn" onClick={restart}>{t('New quiz', '新しいクイズ')}</button>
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
      <p className="mini">{t('Question', '問題')} {n + 1}/{qs.length} · {q.concept}</p>
      <h3>{q.q}</h3>
      {q.options.map((o, k) => (
        <button key={o} className={'opt' + (picked !== null ? (k === q.answer ? ' ok' : k === picked ? ' no' : '') : '')} onClick={() => pick(k)}>{o}</button>
      ))}
      {picked !== null && (
        <button className="btn" style={{ marginTop: 10 }} onClick={() => { setN(n + 1); setPicked(null) }}>
          {n + 1 === qs.length ? t('See score', 'スコアを見る') : t('Next', '次へ')}
        </button>
      )}
    </div>
  )
}

function Challenges() {
  const t = useT()
  const lang = useLang()
  const levels = { intermediate: t('intermediate', '中級'), advanced: t('advanced', '上級'), professional: t('professional', 'プロ') }
  return (
    <div className="stackcol">
      <p className="mini">{t(
        'Talk through each step aloud for 30–40 minutes, then compare with the model outline. Interviewers score your trade-offs, not a perfect diagram.',
        '各ステップを声に出して30〜40分かけて説明し、解答の概要と見比べましょう。面接官が見るのは完璧な図ではなく、トレードオフの考え方です。',
      )}</p>
      {CHALLENGES.map((c0) => {
        const c = challengeL(c0, lang)
        return (
          <details className="qa" key={c.id}>
            <summary>{c.title} <span className="badge muted">{levels[c.level] || c.level}</span></summary>
            <div>
              <p><b>{t('Prompt:', 'お題:')}</b> {c.prompt}</p>
              <p><b>{t('Walk through:', '進め方:')}</b></p>
              <ol>{c.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              <details className="qa"><summary>{t('Show model outline', '解答の概要を見る')}</summary><div>{c.answer}</div></details>
            </div>
          </details>
        )
      })}
    </div>
  )
}

export default function Practice() {
  const t = useT()
  const [tab, setTab] = useState('cards')
  const TABS = [['cards', t('Flashcards', 'フラッシュカード')], ['quiz', t('Quiz', 'クイズ')], ['design', t('System design', 'システム設計')]]
  return (
    <div className="wrap pad">
      <h1>{t('Interview practice', '面接練習')}</h1>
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
