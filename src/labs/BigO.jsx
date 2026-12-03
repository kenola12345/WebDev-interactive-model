import { useState } from 'react'
import { useT } from '../lib/i18n'

const CURVES = [
  { k: 'O(1)', f: () => 1, c: '#34d399' },
  { k: 'O(log n)', f: (n) => Math.log2(n), c: '#22d3ee' },
  { k: 'O(n)', f: (n) => n, c: '#60a5fa' },
  { k: 'O(n log n)', f: (n) => n * Math.log2(n), c: '#fbbf24' },
  { k: 'O(n²)', f: (n) => n * n, c: '#fb923c' },
  { k: 'O(2ⁿ)', f: (n) => 2 ** n, c: '#f87171' },
]
const MAXN = 30
const YMAX = 300
const W = 340
const H = 220

const fmt = (x) => (x >= 1e6 ? x.toExponential(1) : Math.round(x).toLocaleString())

export default function BigO() {
  const t = useT()
  const [n, setN] = useState(10)
  const px = (i) => (i / MAXN) * W
  const py = (y) => H - Math.min(y / YMAX, 1) * H

  return (
    <>
      <div className="card">
        <svg viewBox={`-4 -4 ${W + 8} ${H + 8}`} width="100%" role="img" aria-label={t('Growth curves for common complexities', '代表的な計算量の増加曲線')}>
          <rect x="0" y="0" width={W} height={H} fill="#0e1424" stroke="#232c44" />
          {CURVES.map((cv) => {
            const pts = Array.from({ length: MAXN * 2 }, (_, i) => {
              const x = 1 + i / 2
              return `${px(x)},${py(cv.f(x))}`
            }).join(' ')
            return <polyline key={cv.k} points={pts} fill="none" stroke={cv.c} strokeWidth="2.2" />
          })}
          <line x1={px(n)} x2={px(n)} y1="0" y2={H} stroke="#e8ecf5" strokeDasharray="4 3" />
        </svg>
        <div className="row" style={{ marginTop: 8 }}>
          {CURVES.map((cv) => <span key={cv.k} className="badge" style={{ color: cv.c }}>{cv.k}</span>)}
        </div>
      </div>
      <div className="controls">
        <label>{t('Input size', '入力サイズ')} n = {n}<input type="range" min="1" max={MAXN} value={n} onChange={(e) => setN(+e.target.value)} /></label>
      </div>
      <div className="card" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr><th align="left">{t('Complexity', '計算量')}</th><th align="right">{t('Operations at', '演算回数')} n = {n}</th></tr></thead>
          <tbody>
            {CURVES.map((cv) => (
              <tr key={cv.k} style={{ borderTop: '1px solid var(--line)' }}>
                <td style={{ color: cv.c, padding: '6px 0' }}>{cv.k}</td>
                <td align="right">{fmt(cv.f(n))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="hint">{t('Drag n up to 30. O(2ⁿ) explodes past a billion operations while O(n log n) is barely visible: why brute force fails at scale.', 'n を 30 まで動かしてみましょう。O(2ⁿ) は 10 億回を超えて爆発的に増える一方、O(n log n) はほとんど見えません。総当たりが大規模データで通用しない理由です。')}</p>
    </>
  )
}
