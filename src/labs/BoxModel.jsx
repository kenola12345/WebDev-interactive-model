import { useState } from 'react'
import Label from '../three/Label'
import Stage from '../three/Stage'
import { useT } from '../lib/i18n'

const U = 0.012 // world units per CSS pixel
const T = 0.1 // slab thickness

function Slab({ w, h, y, color, opacity, label }) {
  return (
    <group position={[0, y, 0]}>
      <mesh>
        <boxGeometry args={[w * U, T, h * U]} />
        <meshStandardMaterial color={color} transparent opacity={opacity} />
      </mesh>
      <Label text={label} position={[(w * U) / 2 - 0.3, 0.1, (h * U) / 2 + 0.12]} height={0.2} color={color} />
    </group>
  )
}

export default function BoxModel() {
  const t = useT()
  const [pad, setPad] = useState(20)
  const [bor, setBor] = useState(8)
  const [mar, setMar] = useState(24)
  const [explode, setExplode] = useState(60)
  const [sizing, setSizing] = useState('content-box')

  const W = 200
  const H = 120
  // content-box: padding and border grow the element; border-box: they eat into the declared width.
  const cw = sizing === 'content-box' ? W : Math.max(0, W - 2 * (pad + bor))
  const ch = sizing === 'content-box' ? H : Math.max(0, H - 2 * (pad + bor))
  const pw = cw + 2 * pad, ph = ch + 2 * pad
  const bw = pw + 2 * bor, bh = ph + 2 * bor
  const mw = bw + 2 * mar, mh = bh + 2 * mar
  const gap = explode / 100

  return (
    <>
      <Stage halfW={2.6} halfH={1.9} elev={0.7}>
        <group position={[0, -0.6, 0]}>
          <Slab w={mw} h={mh} y={0} color="#fb923c" opacity={0.35} label={t('margin', 'マージン')} />
          <Slab w={bw} h={bh} y={T + gap} color="#fbbf24" opacity={0.85} label={t('border', 'ボーダー')} />
          <Slab w={pw} h={ph} y={2 * T + gap * 2} color="#34d399" opacity={0.8} label={t('padding', 'パディング')} />
          <Slab w={cw} h={ch} y={3 * T + gap * 3} color="#60a5fa" opacity={1} label={t('content', 'コンテンツ')} />
        </group>
      </Stage>
      <div className="controls">
        <label>{t('Padding', 'パディング')}: {pad}px<input type="range" min="0" max="50" value={pad} onChange={(e) => setPad(+e.target.value)} /></label>
        <label>{t('Border', 'ボーダー')}: {bor}px<input type="range" min="0" max="30" value={bor} onChange={(e) => setBor(+e.target.value)} /></label>
        <label>{t('Margin', 'マージン')}: {mar}px<input type="range" min="0" max="50" value={mar} onChange={(e) => setMar(+e.target.value)} /></label>
        <label>{t('Explode layers', 'レイヤーを分解')}<input type="range" min="0" max="100" value={explode} onChange={(e) => setExplode(+e.target.value)} /></label>
        <label>box-sizing
          <select value={sizing} onChange={(e) => setSizing(e.target.value)}>
            <option value="content-box">content-box{t(' (default)', '（デフォルト）')}</option>
            <option value="border-box">border-box</option>
          </select>
        </label>
      </div>
      <pre className="code"><code>{`.box {
  box-sizing: ${sizing};
  width: ${W}px;
  padding: ${pad}px;
  border: ${bor}px solid;
  margin: ${mar}px;
}
/* content width: ${cw}px
   visible box width: ${bw}px
   space it takes in layout: ${mw}px */`}</code></pre>
      <p className="hint">{t('Switch to border-box and watch the blue content shrink while the outer box stays 200px. That is why resets use it.', 'border-box に切り替えると、外側のボックスは 200px のまま青いコンテンツが縮みます。リセット CSS で使われる理由です。')}</p>
    </>
  )
}
