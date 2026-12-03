import { useState } from 'react'
import { FRAMEWORKS, FW_CATS } from '../data/frameworks'
import { fwCat, fwL } from '../data'
import { useLang, useT } from '../lib/i18n'

export default function Frameworks() {
  const t = useT()
  const lang = useLang()
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  const list = FRAMEWORKS.map((f) => fwL(f, lang)).filter(
    (f) => (cat === 'all' || f.cat === cat) && (f.name + f.line + f.lang).toLowerCase().includes(q.toLowerCase()),
  )
  return (
    <div className="wrap pad">
      <h1>{t('Popular stacks', '人気の技術スタック')}</h1>
      <p className="muted">{t(
        'Know what each tool is for and the trade-off you accepted by choosing it. That is the interview answer.',
        '各ツールが何のためにあり、選ぶことで何を受け入れたのか（トレードオフ）を説明できるようにしましょう。それが面接での答えです。',
      )}</p>
      <input className="search" type="search" placeholder={t('Search frameworks', 'フレームワークを検索')} value={q} onChange={(e) => setQ(e.target.value)} aria-label={t('Search frameworks', 'フレームワークを検索')} />
      <div className="chips">
        <button className="chip" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>{t('All', 'すべて')}</button>
        {FW_CATS.map((c) => <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{fwCat(c, lang)}</button>)}
      </div>
      <div className="grid">
        {list.map((f) => (
          <div className="card" key={f.name}>
            <h3>{f.name} <span className="badge muted">{f.lang}</span></h3>
            <p className="mini" style={{ color: 'var(--fg)' }}>{f.line}</p>
            <p className="mini"><b style={{ color: 'var(--good)' }}>{t('Strengths:', '強み:')}</b> {f.pros}</p>
            <p className="mini"><b style={{ color: 'var(--bad)' }}>{t('Trade-offs:', 'トレードオフ:')}</b> {f.cons}</p>
            <p className="mini" style={{ margin: 0 }}><b>{t('Pick when:', '選ぶ場面:')}</b> {f.use}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
