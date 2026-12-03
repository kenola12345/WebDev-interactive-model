import { lazy, Suspense } from 'react'
import { useRoute } from './lib/router'
import Nav from './components/Nav'
import Home from './pages/Home'
import Learn from './pages/Learn'
import Track from './pages/Track'
import Concept from './pages/Concept'
import Practice from './pages/Practice'
import Frameworks from './pages/Frameworks'
import LabIndex from './pages/LabIndex'
import { useT } from './lib/i18n'

// Labs pull in three.js, so they load on demand and keep the first paint light on phones.
const Lab = lazy(() => import('./pages/Lab'))

export default function App() {
  const t = useT()
  const [page, id] = useRoute()
  let view
  switch (page) {
    case 'learn':
      view = <Learn />
      break
    case 'track':
      view = <Track id={id} />
      break
    case 'concept':
      view = <Concept id={id} />
      break
    case 'lab':
      view = id ? (
        <Suspense fallback={<p className="wrap muted pad">{t('Loading lab…', 'ラボを読み込み中…')}</p>}>
          <Lab id={id} />
        </Suspense>
      ) : (
        <LabIndex />
      )
      break
    case 'practice':
      view = <Practice />
      break
    case 'frameworks':
      view = <Frameworks />
      break
    default:
      view = <Home />
  }
  return (
    <>
      <Nav page={page || 'home'} />
      <main id="main">{view}</main>
    </>
  )
}
