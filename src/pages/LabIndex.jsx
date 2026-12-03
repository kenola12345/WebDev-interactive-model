import { LABS, labL } from '../data'
import { useLang, useT } from '../lib/i18n'

export default function LabIndex() {
  const t = useT()
  const lang = useLang()
  return (
    <div className="wrap pad">
      <h1>{t('Visual labs', 'ビジュアルラボ')}</h1>
      <p className="muted">{t('Concepts stick when you can poke them. Drag to orbit the 3D scenes.', '触って動かすと理解が定着します。3Dシーンはドラッグで回転できます。')}</p>
      <div className="grid">
        {LABS.map((l0) => {
          const l = labL(l0, lang)
          return (
            <a className="card" href={'#/lab/' + l.id} key={l.id}>
              <h3>{l.icon} {l.title} <span className="badge muted">{l.kind}</span></h3>
              <p className="mini" style={{ margin: 0 }}>{l.blurb}</p>
            </a>
          )
        })}
      </div>
    </div>
  )
}
