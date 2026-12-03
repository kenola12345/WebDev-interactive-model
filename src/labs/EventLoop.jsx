import { useState } from 'react'

const CODE = [
  "console.log('A')",
  "setTimeout(() => console.log('B'), 0)",
  "Promise.resolve().then(() => console.log('C'))",
  "console.log('D')",
]

// [highlighted line, stack, web APIs, microtasks, macrotasks, console output, explanation]
const S = (line, stack, web, micro, macro, out, note) => ({ line, stack, web, micro, macro, out, note })
const STEPS = [
  S(-1, ['main()'], [], [], [], [], 'The script itself runs as one task on the call stack.'),
  S(0, ['main()', "log('A')"], [], [], [], [], 'Line 1 pushes console.log onto the stack.'),
  S(0, ['main()'], [], [], [], ['A'], 'Synchronous code runs immediately: "A" prints.'),
  S(1, ['main()', 'setTimeout'], [], [], [], ['A'], 'setTimeout is called. It does not run the callback now.'),
  S(1, ['main()'], ['timer → cb(B)'], [], [], ['A'], 'The browser (Web API) owns the timer, off the stack.'),
  S(1, ['main()'], [], [], ['cb(B)'], ['A'], 'Timer done (0 ms), so the callback waits in the macrotask queue. It still needs an empty stack.'),
  S(2, ['main()', 'promise.then'], [], [], ['cb(B)'], ['A'], 'The promise is already resolved, so .then schedules its callback.'),
  S(2, ['main()'], [], ['cb(C)'], ['cb(B)'], ['A'], 'Promise callbacks go in the microtask queue, which has priority over macrotasks.'),
  S(3, ['main()', "log('D')"], [], ['cb(C)'], ['cb(B)'], ['A'], 'Back to synchronous code.'),
  S(3, ['main()'], [], ['cb(C)'], ['cb(B)'], ['A', 'D'], '"D" prints. Still synchronous.'),
  S(-1, [], [], ['cb(C)'], ['cb(B)'], ['A', 'D'], 'main() finished and the stack is empty. The event loop now checks the queues.'),
  S(-1, ['cb(C)'], [], [], ['cb(B)'], ['A', 'D'], 'It drains ALL microtasks first, so cb(C) runs.'),
  S(-1, [], [], [], ['cb(B)'], ['A', 'D', 'C'], '"C" prints before the timer callback.'),
  S(-1, ['cb(B)'], [], [], [], ['A', 'D', 'C'], 'Microtasks empty, so the loop takes the next macrotask: cb(B).'),
  S(-1, [], [], [], [], ['A', 'D', 'C', 'B'], 'Final order: A, D, C, B. Sync, then microtasks, then macrotasks.'),
]

function Box({ title, items, cls = '' }) {
  return (
    <div className="card" style={{ minHeight: 110 }}>
      <p className="mini" style={{ marginBottom: 6 }}>{title}</p>
      {items.length ? items.map((x, i) => <span key={x + i} className={'pill ' + cls}>{x}</span>) : <span className="mini">empty</span>}
    </div>
  )
}

export default function EventLoop() {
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
        <p className="mini">Step {i + 1} / {STEPS.length}</p>
        <p style={{ margin: 0 }}>{s.note}</p>
      </div>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
        <Box title="Call stack" items={s.stack} />
        <Box title="Web APIs" items={s.web} />
        <Box title="Microtask queue" items={s.micro} cls="m" />
        <Box title="Macrotask queue" items={s.macro} cls="t" />
      </div>
      <div className="card" style={{ margin: '12px 0' }}>
        <p className="mini" style={{ marginBottom: 6 }}>Console output</p>
        <code>{s.out.join('  ') || '—'}</code>
      </div>
      <div className="row">
        <button className="btn btn--ghost" disabled={i === 0} onClick={() => setI(i - 1)}>← Back</button>
        <button className="btn" disabled={i === STEPS.length - 1} onClick={() => setI(i + 1)}>Next →</button>
        <button className="btn btn--ghost" onClick={() => setI(0)}>Reset</button>
      </div>
    </>
  )
}
