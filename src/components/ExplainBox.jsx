import { useEffect, useRef, useState } from 'react'
import { rateAnswer } from '../lib/score'
import { actions, useProgress } from '../lib/store'

const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null

// One interview question: answer by typing or speaking, get a fuzzy rating, then see the model answer.
export default function ExplainBox({ id, q, model }) {
  const saved = useProgress().answers[id]
  const [text, setText] = useState(saved?.text || '')
  const [result, setResult] = useState(saved ? rateAnswer(saved.text, model) : null)
  const [revealed, setRevealed] = useState(!!saved)
  const [listening, setListening] = useState(false)
  const rec = useRef(null)

  useEffect(() => () => rec.current?.stop(), [])

  const toggleMic = () => {
    if (listening) { rec.current?.stop(); return }
    const r = new SR()
    r.lang = 'en-US'
    r.continuous = true
    r.interimResults = false
    r.onresult = (e) => {
      const said = Array.from(e.results).slice(e.resultIndex).map((x) => x[0].transcript).join(' ')
      setText((t) => (t ? t.trimEnd() + ' ' : '') + said.trim())
    }
    r.onend = () => setListening(false)
    r.onerror = () => setListening(false)
    rec.current = r
    r.start()
    setListening(true)
  }

  const check = () => {
    rec.current?.stop()
    const res = rateAnswer(text, model)
    setResult(res)
    setRevealed(true)
    actions.setAnswer(id, text, res.pct)
  }

  return (
    <div className="card explain">
      <h3>{q}</h3>
      <label className="sr" htmlFor={'a-' + id}>Your answer</label>
      <textarea
        id={'a-' + id}
        className="explain__ta"
        rows={4}
        value={text}
        placeholder="Explain it in your own words. Typing or voice both work. It does not need to be exact."
        onChange={(e) => setText(e.target.value)}
      />
      <div className="row">
        {SR && (
          <button type="button" className={'btn btn--ghost' + (listening ? ' rec' : '')} onClick={toggleMic} aria-pressed={listening}>
            {listening ? '⏹ Stop' : '🎤 Speak'}
          </button>
        )}
        <button type="button" className="btn" onClick={check} disabled={!text.trim()}>Rate my answer</button>
        {!revealed && <button type="button" className="btn btn--ghost" onClick={() => setRevealed(true)}>Skip, show answer</button>}
      </div>
      {!SR && <p className="hint">Tip: your phone keyboard's 🎤 dictation key works in the box above.</p>}

      {result && (
        <div className="explain__res" aria-live="polite">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <b>{'★'.repeat(result.stars)}{'☆'.repeat(3 - result.stars)} {result.label}</b>
            <span className="muted">{result.pct}%</span>
          </div>
          <div className="bar" style={{ margin: '8px 0' }}><i style={{ width: result.pct + '%' }} /></div>
          {result.words < 8 && <p className="mini">Too short to score well. Aim for a few full sentences.</p>}
          {result.missed.length > 0 && (
            <p className="mini">Ideas you could add: {result.missed.map((w) => <span key={w} className="pill">{w}</span>)}</p>
          )}
        </div>
      )}
      {revealed && <div className="explain__model"><p className="mini" style={{ marginBottom: 4 }}>Model answer</p>{model}</div>}
    </div>
  )
}
