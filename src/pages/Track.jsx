import { LEVELS, trackById, trackL, conceptL, levelLabel } from '../data'
import { useProgress } from '../lib/store'
import { useLang, useT } from '../lib/i18n'

export default function Track({ id }) {
  const t = useT()
  const lang = useLang()
  const p = useProgress()
  const t0 = trackById(id)
  if (!t0) return <div className="wrap pad"><p>{t('Track not found. ', 'トラックが見つかりません。')}<a href="#/learn">{t('Back to Learn', '学ぶに戻る')}</a></p></div>
  const tr = trackL(t0, lang)
  const concepts = tr.concepts.map((c) => conceptL({ ...c, track: tr.id }, lang))
  const done = concepts.filter((c) => p.done[c.id]).length

  return (
    <div className="wrap pad">
      <p className="crumbs"><a href="#/">{t('Home', 'ホーム')}</a> / {t('Stage', 'ステージ')} 0{tr.stage}</p>
      <h1>{tr.icon} {tr.title}</h1>
      <p className="muted">{tr.blurb}</p>
      <div className="bar" style={{ margin: '12px 0 4px' }}><i style={{ width: (done / concepts.length) * 100 + '%' }} /></div>
      <p className="mini">{t(`${done}/${concepts.length} complete`, `${done}/${concepts.length} 完了`)}</p>

      {LEVELS.map((l) => {
        const items = concepts.filter((c) => c.level === l.id)
        if (!items.length) return null
        return (
          <section key={l.id} style={{ margin: '22px 0' }}>
            <h2 style={{ color: l.color, fontSize: '1.1rem' }}>{levelLabel(l, lang)}</h2>
            <div className="grid">
              {items.map((c) => (
                <a key={c.id} href={'#/concept/' + c.id} className="card track" style={{ '--c': l.color }}>
                  <h3>{p.done[c.id] ? '✅ ' : ''}{c.title}</h3>
                  <p style={{ marginBottom: 0 }}>{c.summary}</p>
                </a>
              ))}
            </div>
          </section>
        )
      })}

      <h2 style={{ fontSize: '1.1rem' }}>{t('Authoritative sources', '参考にした一次情報')}</h2>
      <ul>
        {tr.sources.map(([label, url]) => (
          <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a></li>
        ))}
      </ul>
    </div>
  )
}
