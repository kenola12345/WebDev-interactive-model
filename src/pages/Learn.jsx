import { useState } from 'react'
import { CONCEPTS, LEVELS, levelOf, trackById, trackL, conceptL, levelLabel } from '../data'
import { CATEGORIES, categoryOfTrack } from '../data/categories'
import { useProgress } from '../lib/store'
import { useLang, useT } from '../lib/i18n'

// Searchable list of every concept, filterable by domain, level and foundation vs tool.
export default function Learn() {
  const t = useT()
  const lang = useLang()
  const p = useProgress()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [lvl, setLvl] = useState('all')
  const [kind, setKind] = useState('all')

  const list = CONCEPTS.map((c) => conceptL(c, lang)).filter((c) => {
    if (cat !== 'all' && categoryOfTrack(c.track)?.id !== cat) return false
    if (lvl !== 'all' && c.level !== lvl) return false
    if (kind === 'foundation' && c.tool) return false
    if (kind === 'tool' && !c.tool) return false
    const hay = (c.title + ' ' + c.summary + ' ' + c.points.join(' ')).toLowerCase()
    return hay.includes(q.toLowerCase())
  })

  // Group the visible concepts by domain, keeping category order.
  const groups = CATEGORIES.map((g) => ({ g, items: list.filter((c) => g.tracks.includes(c.track)) })).filter((x) => x.items.length)
  const countIn = (g) => CONCEPTS.filter((c) => g.tracks.includes(c.track)).length

  const kinds = { all: t('Foundations + tools', '基礎＋ツール'), foundation: t('Foundations', '基礎'), tool: t('Tools', 'ツール') }

  return (
    <div className="wrap pad">
      <h1>{t('Learn', '学ぶ')}</h1>
      <p className="muted">{t(
        `${CONCEPTS.length} concepts. Foundations last decades; tools change, so learn the idea before the framework.`,
        `${CONCEPTS.length} のコンセプト。基礎は何十年も通用しますが、ツールは変わります。フレームワークより先に考え方を学びましょう。`,
      )}</p>
      <input className="search" type="search" placeholder={t('Search concepts (e.g. closure, index, CORS)', 'コンセプトを検索（例: クロージャ、インデックス、CORS）')} value={q} onChange={(e) => setQ(e.target.value)} aria-label={t('Search concepts', 'コンセプトを検索')} />

      <div className="chips" role="group" aria-label={t('Category', 'カテゴリ')}>
        <button className="chip" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>{t('All categories', 'すべてのカテゴリ')}</button>
        {CATEGORIES.map((g) => (
          <button key={g.id} className="chip" aria-pressed={cat === g.id} onClick={() => setCat(g.id)}>
            <span aria-hidden="true">{g.icon}</span> {t(g.en, g.ja)}
          </button>
        ))}
      </div>
      <div className="chips" role="group" aria-label={t('Level', 'レベル')}>
        <button className="chip" aria-pressed={lvl === 'all'} onClick={() => setLvl('all')}>{t('All levels', 'すべてのレベル')}</button>
        {LEVELS.map((l) => (
          <button key={l.id} className="chip" aria-pressed={lvl === l.id} onClick={() => setLvl(l.id)}>{levelLabel(l, lang)}</button>
        ))}
      </div>
      <div className="chips" role="group" aria-label={t('Kind', '種類')}>
        {Object.entries(kinds).map(([k, label]) => (
          <button key={k} className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>{label}</button>
        ))}
      </div>
      <p className="mini">{t(`${list.length} results`, `${list.length} 件`)} · <a href="#/">{t('Browse by stage', 'ステージ別に見る')}</a></p>

      {groups.length === 0 && <p className="card">{t('No concepts match these filters.', '条件に合うコンセプトがありません。')}</p>}
      {groups.map(({ g, items }) => {
        const done = CONCEPTS.filter((c) => g.tracks.includes(c.track) && p.done[c.id]).length
        return (
          <section key={g.id} className="catsec">
            <h2 className="cathead">
              <span aria-hidden="true">{g.icon}</span> {t(g.en, g.ja)}
              <span className="mini catcount">{t(`${done}/${countIn(g)} done`, `${done}/${countIn(g)} 完了`)}</span>
            </h2>
            <div className="grid">
              {items.map((c) => {
                const tr = trackL(trackById(c.track), lang)
                const l = levelOf(c.level)
                return (
                  <a key={c.id} href={'#/concept/' + c.id} className="card track" style={{ '--c': tr.color }}>
                    <h3>{p.done[c.id] ? '✅ ' : ''}{c.title}</h3>
                    <p>{c.summary}</p>
                    <span className="badge" style={{ color: l.color }}>{levelLabel(l, lang)}</span>{' '}
                    <span className="mini">{tr.icon} {tr.title}{c.tool ? t(' · tool', ' · ツール') : ''}</span>
                  </a>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
