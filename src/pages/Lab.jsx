import Journey from '../labs/Journey'
import LoadBalancer from '../labs/LoadBalancer'
import BoxModel from '../labs/BoxModel'
import Sorting from '../labs/Sorting'
import EventLoop from '../labs/EventLoop'
import Flexbox from '../labs/Flexbox'
import BigO from '../labs/BigO'
import { LABS } from '../data'

const MAP = { journey: Journey, loadbalancer: LoadBalancer, boxmodel: BoxModel, sorting: Sorting, eventloop: EventLoop, flexbox: Flexbox, bigo: BigO }

export default function Lab({ id }) {
  const meta = LABS.find((l) => l.id === id)
  const Comp = MAP[id]
  if (!Comp) return <div className="wrap pad"><p>Lab not found. <a href="#/lab">All labs</a></p></div>
  return (
    <div className="wrap pad">
      <p className="crumbs"><a href="#/lab">Labs</a> / {meta.title}</p>
      <h1>{meta.icon} {meta.title}</h1>
      <p className="muted">{meta.blurb}</p>
      <Comp />
    </div>
  )
}
