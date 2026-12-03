import { useState } from 'react'
import { useT } from '../lib/i18n'

const CODE = [
  "console.log('A')",
  "setTimeout(() => console.log('B'), 0)",
  "Promise.resolve().then(() => console.log('C'))",
  "console.log('D')",
]

// [highlighted line, stack, web APIs, microtasks, macrotasks, console output, explanation]
const S = (line, stack, web, micro, macro, out, note) => ({ line, stack, web, micro, macro, out, note })
const STEPS = [
  S(-1, ['main()'], [], [], [], [], ['The script itself runs as one task on the call stack.', 'スクリプト全体が 1 つのタスクとしてコールスタック上で実行されます。']),
  S(0, ['main()', "log('A')"], [], [], [], [], ['Line 1 pushes console.log onto the stack.', '1 行目で console.log がスタックに積まれます。']),
  S(0, ['main()'], [], [], [], ['A'], ['Synchronous code runs immediately: "A" prints.', '同期コードはすぐに実行され、"A" が出力されます。']),
  S(1, ['main()', 'setTimeout'], [], [], [], ['A'], ['setTimeout is called. It does not run the callback now.', 'setTimeout が呼ばれますが、コールバックはまだ実行されません。']),
  S(1, ['main()'], ['timer → cb(B)'], [], [], ['A'], ['The browser (Web API) owns the timer, off the stack.', 'タイマーはスタックの外でブラウザ (Web API) が管理します。']),
  S(1, ['main()'], [], [], ['cb(B)'], ['A'], ['Timer done (0 ms), so the callback waits in the macrotask queue. It still needs an empty stack.', 'タイマー完了 (0 ms)。コールバックはマクロタスクキューで待機します。実行にはスタックが空になる必要があります。']),
  S(2, ['main()', 'promise.then'], [], [], ['cb(B)'], ['A'], ['The promise is already resolved, so .then schedules its callback.', 'Promise は解決済みなので、.then がコールバックを予約します。']),
  S(2, ['main()'], [], ['cb(C)'], ['cb(B)'], ['A'], ['Promise callbacks go in the microtask queue, which has priority over macrotasks.', 'Promise のコールバックはマイクロタスクキューに入り、マクロタスクより優先されます。']),
  S(3, ['main()', "log('D')"], [], ['cb(C)'], ['cb(B)'], ['A'], ['Back to synchronous code.', '同期コードに戻ります。']),
  S(3, ['main()'], [], ['cb(C)'], ['cb(B)'], ['A', 'D'], ['"D" prints. Still synchronous.', '"D" が出力されます。まだ同期処理です。']),
  S(-1, [], [], ['cb(C)'], ['cb(B)'], ['A', 'D'], ['main() finished and the stack is empty. The event loop now checks the queues.', 'main() が終了しスタックが空になりました。イベントループがキューを確認します。']),
  S(-1, ['cb(C)'], [], [], ['cb(B)'], ['A', 'D'], ['It drains ALL microtasks first, so cb(C) runs.', 'まずマイクロタスクをすべて処理するため、cb(C) が実行されます。']),
  S(-1, [], [], [], ['cb(B)'], ['A', 'D', 'C'], ['"C" prints before the timer callback.', 'タイマーのコールバックより先に "C" が出力されます。']),
  S(-1, ['cb(B)'], [], [], [], ['A', 'D', 'C'], ['Microtasks empty, so the loop takes the next macrotask: cb(B).', 'マイクロタスクが空になったので、次のマクロタスク cb(B) を取り出します。']),
  S(-1, [], [], [], [], ['A', 'D', 'C', 'B'], ['Final order: A, D, C, B. Sync, then microtasks, then macrotasks.', '最終的な順序は A, D, C, B。同期処理、マイクロタスク、マクロタスクの順です。']),
]

function Box({ title, items, cls = '' }) {
  const t = useT()
  return (
    <div className="card" style={{ minHeight: 110 }}>
      <p className="mini" style={{ marginBottom: 6 }}>{title}</p>
      {items.length ? items.map((x, i) => <span key={x + i} className={'pill ' + cls}>{x}</span>) : <span className="mini">{t('empty', '空')}</span>}
    </div>
  )
}

export default function EventLoop() {
  const t = useT()
  const [i, setI] = useState(0)
  const s = STEPS[i]
  return (
    <>
      <pre className="code"><code>
        {CODE.map((l, n) => (
          <div key={n} style={{ background: s.line === n ? '#26365f' : 'transparent', margin: '0 -14px', padding: '0 14px' }}>{n + 1}  {l}</div>
        ))}
      </code></pre>
      <div className="card" style={{ margin: '12px 0' }} aria-live="polite">
        <p className="mini">{t('Step', 'ステップ')} {i + 1} / {STEPS.length}</p>
        <p style={{ margin: 0 }}>{t(s.note[0], s.note[1])}</p>
      </div>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
        <Box title={t('Call stack', 'コールスタック')} items={s.stack} />
        <Box title="Web APIs" items={s.web} />
        <Box title={t('Microtask queue', 'マイクロタスクキュー')} items={s.micro} cls="m" />
        <Box title={t('Macrotask queue', 'マクロタスクキュー')} items={s.macro} cls="t" />
      </div>
      <div className="card" style={{ margin: '12px 0' }}>
        <p className="mini" style={{ marginBottom: 6 }}>{t('Console output', 'コンソール出力')}</p>
        <code>{s.out.join('  ') || '—'}</code>
      </div>
      <div className="row">
        <button className="btn btn--ghost" disabled={i === 0} onClick={() => setI(i - 1)}>{t('← Back', '← 戻る')}</button>
        <button className="btn" disabled={i === STEPS.length - 1} onClick={() => setI(i + 1)}>{t('Next →', '次へ →')}</button>
        <button className="btn btn--ghost" onClick={() => setI(0)}>{t('Reset', 'リセット')}</button>
      </div>
    </>
  )
}
