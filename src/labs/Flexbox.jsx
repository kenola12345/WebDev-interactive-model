import { useState } from 'react'
import { useT } from '../lib/i18n'

const OPTS = {
  'flex-direction': ['row', 'row-reverse', 'column', 'column-reverse'],
  'justify-content': ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'],
  'align-items': ['stretch', 'flex-start', 'center', 'flex-end', 'baseline'],
  'flex-wrap': ['nowrap', 'wrap', 'wrap-reverse'],
}

export default function Flexbox() {
  const t = useT()
  const [v, setV] = useState({ 'flex-direction': 'row', 'justify-content': 'flex-start', 'align-items': 'stretch', 'flex-wrap': 'nowrap' })
  const [gap, setGap] = useState(8)
  const [count, setCount] = useState(4)
  const style = { display: 'flex', gap, ...Object.fromEntries(Object.entries(v).map(([k, val]) => [k.replace(/-(\w)/g, (_, c) => c.toUpperCase()), val])) }

  return (
    <>
      <div className="flexbox-demo" style={style}>
        {Array.from({ length: count }, (_, i) => (
          <div key={i} style={{ height: i % 2 ? 70 : 44, width: 54 + (i % 3) * 22 }}>{i + 1}</div>
        ))}
      </div>
      <div className="controls">
        {Object.entries(OPTS).map(([k, list]) => (
          <label key={k}>{k}
            <select value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })}>
              {list.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
        ))}
        <label>gap: {gap}px<input type="range" min="0" max="32" value={gap} onChange={(e) => setGap(+e.target.value)} /></label>
        <label>{t('items', 'アイテム数')}: {count}<input type="range" min="1" max="9" value={count} onChange={(e) => setCount(+e.target.value)} /></label>
      </div>
      <pre className="code"><code>{`.container {
  display: flex;
${Object.entries(v).map(([k, val]) => `  ${k}: ${val};`).join('\n')}
  gap: ${gap}px;
}`}</code></pre>
      <p className="hint">{t('Main axis = flex-direction. justify-content works along it, align-items across it. Switch to column and see them swap roles.', '主軸は flex-direction で決まります。justify-content は主軸方向、align-items は交差軸方向に働きます。column に切り替えると役割が入れ替わるのを確認できます。')}</p>
    </>
  )
}
