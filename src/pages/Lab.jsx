import Journey from '../labs/Journey'
import LoadBalancer from '../labs/LoadBalancer'
import BoxModel from '../labs/BoxModel'
import Sorting from '../labs/Sorting'
import EventLoop from '../labs/EventLoop'
import Flexbox from '../labs/Flexbox'
import BigO from '../labs/BigO'
import { LABS, labL } from '../data'
import { useLang, useT } from '../lib/i18n'

const MAP = { journey: Journey, loadbalancer: LoadBalancer, boxmodel: BoxModel, sorting: Sorting, eventloop: EventLoop, flexbox: Flexbox, bigo: BigO }

export default function Lab({ id }) {
  const t = useT()
  const lang = useLang()
  const meta = LABS.find((l) => l.id === id)
  const Comp = MAP[id]
  if (!Comp) return <div className="wrap pad"><p>{t('Lab not found. ', 'ラボが見つかりません。')}<a href="#/lab">{t('All labs', 'ラボ一覧')}</a></p></div>
  const m = labL(meta, lang)
  return (
    <div className="wrap pad">
      <p className="crumbs"><a href="#/lab">{t('Labs', 'ラボ')}</a> / {m.title}</p>
      <h1>{m.icon} {m.title}</h1>
      <p className="muted">{m.blurb}</p>
      <Comp />
    </div>
  )
}
