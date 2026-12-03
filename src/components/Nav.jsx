import { setLang, useLang, useT } from '../lib/i18n'

const ITEMS = [
  ['home', '', 'Home', 'ホーム', '🏠'],
  ['learn', 'learn', 'Learn', '学ぶ', '📚'],
  ['lab', 'lab', 'Lab', 'ラボ', '🧪'],
  ['practice', 'practice', 'Practice', '練習', '🎯'],
  ['frameworks', 'frameworks', 'Stacks', '技術', '🧱'],
]

// Top bar on desktop, thumb-reachable tab bar on phones. Includes the EN / 日本語 switch.
export default function Nav({ page }) {
  const t = useT()
  const lang = useLang()
  const active = page === 'track' || page === 'concept' ? 'learn' : page
  return (
    <>
      <header className="topbar">
        <div className="wrap topbar__in">
          <a className="brand" href="#/">
            <span className="brand__mark" aria-hidden="true">⬡</span> {t('Web Engineering Academy', 'Web エンジニアリング・アカデミー')}
          </a>
          <div className="row" style={{ gap: 4, flexWrap: 'nowrap' }}>
            <nav className="topnav" aria-label="Primary">
              {ITEMS.map(([k, path, en, ja]) => (
                <a key={k} href={'#/' + path} aria-current={active === k ? 'page' : undefined}>{t(en, ja)}</a>
              ))}
            </nav>
            <button
              type="button"
              className="langbtn"
              onClick={() => setLang(lang === 'ja' ? 'en' : 'ja')}
              aria-label={t('Switch to Japanese', '英語に切り替え')}
            >
              {lang === 'ja' ? 'EN' : '日本語'}
            </button>
          </div>
        </div>
      </header>
      <nav className="tabbar" aria-label="Primary">
        {ITEMS.map(([k, path, en, ja, icon]) => (
          <a key={k} href={'#/' + path} aria-current={active === k ? 'page' : undefined}>
            <span aria-hidden="true">{icon}</span>
            {t(en, ja)}
          </a>
        ))}
      </nav>
    </>
  )
}
