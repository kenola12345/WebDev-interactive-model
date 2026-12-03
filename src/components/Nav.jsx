const ITEMS = [
  ['home', '', 'Home', '🏠'],
  ['learn', 'learn', 'Learn', '📚'],
  ['lab', 'lab', 'Lab', '🧪'],
  ['practice', 'practice', 'Practice', '🎯'],
  ['frameworks', 'frameworks', 'Stacks', '🧱'],
]

// Top bar on desktop, thumb-reachable tab bar on phones.
export default function Nav({ page }) {
  const active = page === 'track' || page === 'concept' ? 'learn' : page
  return (
    <>
      <header className="topbar">
        <div className="wrap topbar__in">
          <a className="brand" href="#/">
            <span className="brand__mark" aria-hidden="true">⬡</span> Web Engineering Academy
          </a>
          <nav className="topnav" aria-label="Primary">
            {ITEMS.map(([k, path, label]) => (
              <a key={k} href={'#/' + path} aria-current={active === k ? 'page' : undefined}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <nav className="tabbar" aria-label="Primary">
        {ITEMS.map(([k, path, label, icon]) => (
          <a key={k} href={'#/' + path} aria-current={active === k ? 'page' : undefined}>
            <span aria-hidden="true">{icon}</span>
            {label}
          </a>
        ))}
      </nav>
    </>
  )
}
