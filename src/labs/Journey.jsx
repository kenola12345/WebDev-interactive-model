import { useMemo, useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import Label from '../three/Label'
import * as THREE from 'three'
import Stage from '../three/Stage'
import { useT } from '../lib/i18n'

const NODES = [
  { name: 'Browser', ja: 'ブラウザ', color: '#7c9cff' },
  { name: 'DNS', ja: 'DNS', color: '#fbbf24' },
  { name: 'CDN edge', ja: 'CDNエッジ', color: '#34d399' },
  { name: 'Load balancer', ja: 'ロードバランサ', color: '#f472b6' },
  { name: 'App server', ja: 'アプリサーバ', color: '#a78bfa' },
  { name: 'Redis cache', ja: 'Redisキャッシュ', color: '#fb923c' },
  { name: 'Database', ja: 'データベース', color: '#22d3ee' },
]

const STEPS = [
  [0, { en: 'You press Enter', ja: 'Enterキーを押す' }, { en: 'The browser checks its HTTP cache, service workers and the HSTS list, then needs an IP address for the hostname.', ja: 'ブラウザは HTTP キャッシュ、Service Worker、HSTS リストを確認し、ホスト名に対応する IP アドレスを求めます。' }],
  [1, { en: 'DNS lookup', ja: 'DNS 検索' }, { en: 'Resolver cache → recursive resolver → root → TLD → authoritative server. Answers are cached for the record TTL.', ja: 'リゾルバキャッシュ → 再帰リゾルバ → ルート → TLD → 権威サーバの順に問い合わせます。回答はレコードの TTL の間キャッシュされます。' }],
  [2, { en: 'TCP + TLS to the CDN edge', ja: 'CDN エッジへの TCP + TLS' }, { en: 'Anycast routes you to a nearby edge. Handshake (TCP+TLS 1.3, or QUIC) happens here. Static assets can be served straight from the edge cache.', ja: 'Anycast により近くのエッジへ誘導されます。ここでハンドシェイク (TCP+TLS 1.3 または QUIC) を行います。静的アセットはエッジキャッシュから直接返せます。' }],
  [3, { en: 'Load balancer', ja: 'ロードバランサ' }, { en: 'A Layer-7 balancer terminates TLS, runs health checks and picks an instance by round robin or least connections.', ja: 'L7 ロードバランサが TLS を終端し、ヘルスチェックを行い、ラウンドロビンや最小接続数でインスタンスを選びます。' }],
  [4, { en: 'App server', ja: 'アプリサーバ' }, { en: 'Middleware runs: request ID, auth, validation, rate limit, then the controller → service → repository layers.', ja: 'ミドルウェア (リクエスト ID、認証、バリデーション、レート制限) が動き、その後コントローラ → サービス → リポジトリの各層へ進みます。' }],
  [5, { en: 'Cache lookup', ja: 'キャッシュ参照' }, { en: 'Cache-aside: check Redis first. A hit returns in ~1 ms and the database never sees the request.', ja: 'Cache-aside 方式: まず Redis を確認します。ヒットすれば約 1 ms で返り、データベースにはリクエストが届きません。' }],
  [6, { en: 'Database on a miss', ja: 'ミス時のデータベース' }, { en: 'Query PostgreSQL using an index, then write the result back to the cache with a TTL.', ja: 'インデックスを使って PostgreSQL に問い合わせ、結果を TTL 付きでキャッシュに書き戻します。' }],
  [0, { en: 'Response and render', ja: 'レスポンスと描画' }, { en: 'The server compresses the body (br/gzip) and sets Cache-Control. The browser parses HTML, builds DOM/CSSOM, then lays out and paints.', ja: 'サーバは本文を圧縮 (br/gzip) し、Cache-Control を設定します。ブラウザは HTML を解析して DOM/CSSOM を構築し、レイアウトと描画を行います。' }],
]

const R = 2.7

function Scene({ step }) {
  const t = useT()
  const packet = useRef()
  const nodeRefs = useRef([])
  const pos = useMemo(
    () => NODES.map((_, i) => {
      const a = (i / NODES.length) * Math.PI * 2 - Math.PI / 2
      return new THREE.Vector3(Math.cos(a) * R, 0.3, Math.sin(a) * R)
    }),
    [],
  )
  const ring = useMemo(() => [...pos, pos[0]], [pos])
  const active = STEPS[step][0]

  useFrame((s, dt) => {
    const target = pos[active]
    packet.current.position.lerp(target, 1 - Math.exp(-dt * 4))
    packet.current.position.y = 0.9 + Math.sin(s.clock.elapsedTime * 4) * 0.08
    nodeRefs.current.forEach((m, i) => {
      if (!m) return
      const k = i === active ? 1.25 : 1
      m.scale.lerp({ x: k, y: k, z: k }, 0.15)
    })
  })

  return (
    <group>
      <Line points={ring} color="#3a4770" lineWidth={1.5} />
      {NODES.map((n, i) => (
        <group key={n.name} position={pos[i]}>
          <mesh ref={(m) => (nodeRefs.current[i] = m)}>
            <boxGeometry args={[0.7, 0.6, 0.7]} />
            <meshStandardMaterial color={n.color} emissive={n.color} emissiveIntensity={i === active ? 0.8 : 0.15} />
          </mesh>
          <Label text={t(n.name, n.ja)} position={[0, 0.95, 0]} height={0.34} />
        </group>
      ))}
      <mesh ref={packet} position={pos[0]}>
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

export default function Journey() {
  const t = useT()
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(false)

  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2600)
    return () => clearInterval(id)
  }, [auto])

  const [, title, text] = STEPS[step]
  return (
    <>
      <Stage halfW={3.9} halfH={3.4} elev={0.85}>
        <Scene step={step} />
      </Stage>
      <p className="hint">{t('Drag the scene to orbit it. Step through to follow the packet.', 'ドラッグでシーンを回転できます。ステップを進めてパケットの動きを追いましょう。')}</p>
      <div className="card" aria-live="polite">
        <p className="mini">{t('Step', 'ステップ')} {step + 1} / {STEPS.length}</p>
        <h3>{t(title.en, title.ja)}</h3>
        <p style={{ margin: 0 }}>{t(text.en, text.ja)}</p>
      </div>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn btn--ghost" onClick={() => setStep((s) => (s + STEPS.length - 1) % STEPS.length)}>{t('← Back', '← 戻る')}</button>
        <button className="btn" onClick={() => setStep((s) => (s + 1) % STEPS.length)}>{t('Next →', '次へ →')}</button>
        <button className="btn btn--ghost" onClick={() => setAuto((a) => !a)}>{auto ? t('Pause', '一時停止') : t('Auto-play', '自動再生')}</button>
      </div>
      <p className="hint">{t('Interview tip: tell this story out loud, and add caching, HSTS, redirects and failure handling at each hop.', '面接のコツ: この流れを声に出して説明し、各ホップでキャッシュ、HSTS、リダイレクト、障害対応も付け加えましょう。')}</p>
    </>
  )
}
