import { useEffect, useRef, useState } from 'react'
import { rateAnswer } from '../lib/score'
import { actions, useProgress } from '../lib/store'
import { useLang, useT } from '../lib/i18n'

const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null

// One interview question: answer by typing or speaking, get a fuzzy rating, then see the model answer.
export default function ExplainBox({ id, q, model }) {
  const t = useT()
  const lang = useLang()
  const saved = useProgress().answers[id]
  const [text, setText] = useState(saved?.text || '')
  const [result, setResult] = useState(saved ? rateAnswer(saved.text, model, lang) : null)
  const [revealed, setRevealed] = useState(!!saved)
  const [listening, setListening] = useState(false)
  const rec = useRef(null)

  useEffect(() => () => rec.current?.stop(), [])
  // Re-rate saved answers when the language (and so the model answer) changes.
  useEffect(() => { if (result) setResult(rateAnswer(text, model, lang)) }, [lang, model]) // eslint-disable-line react-hooks/exhaustive-deps

  // Editing the answer hides the previous rating and the model answer so you can retry cleanly.
  const hide = () => { setResult(null); setRevealed(false) }

  const toggleMic = () => {
    if (listening) { rec.current?.stop(); return }
    const r = new SR()
    r.lang = lang === 'ja' ? 'ja-JP' : 'en-US'
    r.continuous = true
    r.interimResults = false
    r.onresult = (e) => {
      const said = Array.from(e.results).slice(e.resultIndex).map((x) => x[0].transcript).join(lang === 'ja' ? '' : ' ')
      hide()
      setText((prev) => (prev ? prev.trimEnd() + (lang === 'ja' ? '' : ' ') : '') + said.trim())
    }
    r.onend = () => setListening(false)
    r.onerror = () => setListening(false)
    rec.current = r
    r.start()
    setListening(true)
  }

  const check = () => {
    rec.current?.stop()
    const res = rateAnswer(text, model, lang)
    setResult(res)
    setRevealed(true)
    actions.setAnswer(id, text, res.pct)
  }

  return (
    <div className="card explain">
      <h3>{q}</h3>
      <label className="sr" htmlFor={'a-' + id}>{t('Your answer', 'あなたの回答')}</label>
      <textarea
        id={'a-' + id}
        className="explain__ta"
        rows={4}
        value={text}
        placeholder={t(
          'Explain it in your own words. Typing or voice both work. It does not need to be exact.',
          '自分の言葉で説明してみましょう。入力でも音声でもOK。完璧でなくて大丈夫です。',
        )}
        onChange={(e) => { setText(e.target.value); hide() }}
      />
      <div className="row">
        {SR && (
          <button type="button" className={'btn btn--ghost' + (listening ? ' rec' : '')} onClick={toggleMic} aria-pressed={listening}>
            {listening ? t('⏹ Stop', '⏹ 停止') : t('🎤 Speak', '🎤 話す')}
          </button>
        )}
        <button type="button" className="btn" onClick={check} disabled={!text.trim()}>{t('Rate my answer', '回答を採点')}</button>
        {!revealed && <button type="button" className="btn btn--ghost" onClick={() => setRevealed(true)}>{t('Skip, show answer', 'スキップして解答を見る')}</button>}
      </div>
      {!SR && <p className="hint">{t("Tip: your phone keyboard's 🎤 dictation key works in the box above.", 'ヒント: スマホのキーボードにある🎤音声入力も、上の入力欄で使えます。')}</p>}

      {result && (
        <div className="explain__res" aria-live="polite">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <b>{'★'.repeat(result.stars)}{'☆'.repeat(3 - result.stars)} {result.label}</b>
            <span className="muted">{result.pct}%</span>
          </div>
          <div className="bar" style={{ margin: '8px 0' }}><i style={{ width: result.pct + '%' }} /></div>
          {result.tooShort && <p className="mini">{t('Too short to score well. Aim for a few full sentences.', '短すぎると高得点になりません。数文で説明してみましょう。')}</p>}
          {result.missed.length > 0 && (
            <p className="mini">{t('Ideas you could add: ', '加えるとよいキーワード: ')}{result.missed.map((w) => <span key={w} className="pill">{w}</span>)}</p>
          )}
        </div>
      )}
      {revealed && <div className="explain__model"><p className="mini" style={{ marginBottom: 4 }}>{t('Model answer', '解答例')}</p>{model}</div>}
    </div>
  )
}
