export default {
  'types-coercion': {
    en: [
      "## Why coercion exists",
      "JavaScript was designed to be forgiving, so operators convert operands when types differ. The abstract operation `ToPrimitive` turns objects into primitives by calling `valueOf` and `toString` (or `Symbol.toPrimitive`), and then `ToNumber`, `ToString` or `ToBoolean` finish the job. `+` prefers string concatenation if either side is a string, while `-`, `*` and `/` always convert to numbers, which is why `'5' + 1` is `'51'` but `'5' - 1` is `4`.",
      "With `==`, the spec's Abstract Equality algorithm applies a chain of conversions: `null == undefined` is true and equals nothing else, strings and booleans become numbers, and objects become primitives. That is how `[] == false` ends up as `0 == 0`. `===` skips all of it and compares type and value directly, with the single exception that `NaN !== NaN`.",
      "## Pitfalls interviewers probe",
      "`NaN` is the only value not equal to itself, so use `Number.isNaN(x)` (not the global `isNaN`, which coerces) or `Object.is`. `Object.is` also distinguishes `0` from `-0`. `typeof null === 'object'` is a legacy bug from the original value representation that can never be fixed without breaking the web, so check `x === null` explicitly.",
      "Floating point is another classic: numbers are IEEE 754 doubles, so `0.1 + 0.2 !== 0.3` and integers are only exact up to `Number.MAX_SAFE_INTEGER`. Use `BigInt` for larger integers (it cannot be mixed with numbers without explicit conversion) or compare with an epsilon. In interviews, explain the rule rather than memorising trivia: prefer `===`, convert explicitly with `Number()` or `String()`, and know the falsy list."
    ],
    ja: [
      "## 型強制が存在する理由",
      "JavaScriptは寛容な言語として設計されたため、型が異なるとオペランドを自動変換します。内部の抽象操作 `ToPrimitive` が `valueOf` と `toString`（または `Symbol.toPrimitive`）を呼んでオブジェクトをプリミティブにし、その後 `ToNumber`、`ToString`、`ToBoolean` が変換を完了します。`+` はどちらかが文字列なら連結を優先し、`-`、`*`、`/` は常に数値へ変換するため、`'5' + 1` は `'51'`、`'5' - 1` は `4` になります。",
      "`==` では仕様上の抽象等価比較アルゴリズムが段階的な変換を行います。`null == undefined` は真でそれ以外とは等しくならず、文字列や真偽値は数値に、オブジェクトはプリミティブに変換されます。`[] == false` が `0 == 0` になるのはこのためです。`===` は変換を一切せず型と値を直接比較します（例外は `NaN !== NaN` のみ）。",
      "## 面接で突かれる落とし穴",
      "`NaN` は自分自身と等しくない唯一の値なので、`Number.isNaN(x)`（暗黙変換するグローバルの `isNaN` ではなく）か `Object.is` を使います。`Object.is` は `0` と `-0` も区別します。`typeof null === 'object'` は初期の値表現に由来する歴史的バグで、Webを壊さずに直すことはできないため、`x === null` と明示的に判定します。",
      "浮動小数点も定番です。数値はIEEE 754の倍精度なので `0.1 + 0.2 !== 0.3` であり、整数が正確なのは `Number.MAX_SAFE_INTEGER` までです。より大きな整数には `BigInt`（数値と混在させるには明示的な変換が必要）を使うか、イプシロンで比較します。面接では雑学の暗記ではなくルールを説明しましょう。`===` を使い、`Number()` や `String()` で明示的に変換し、falsyな値の一覧を把握しておくことが要点です。"
    ],
  },

  'scope-closures': {
    en: [
      "## How scope and closures work",
      "Each function call creates an environment record that holds its variables plus a reference to the outer environment, forming the scope chain. Lookup walks outward from the innermost scope, and the chain is fixed by where the code is written (lexical scoping), not where it is called. A closure is simply a function that keeps that outer reference alive, so the engine cannot free those variables while the function is reachable.",
      "Because the reference is to the environment and not a copy, closures see later updates. In `const next = counter()`, the inner arrow function increments the same `n` every call, and no other code can touch it. This is the basis of the module pattern, memoization caches, debounce utilities, partial application and the way React hooks remember state between renders.",
      "## Hoisting, TDZ and the loop bug",
      "Declarations are processed before execution. `var` is hoisted and initialised to `undefined`, function declarations are hoisted with their bodies, and `let`, `const` and `class` are hoisted but left uninitialised until their line runs, so access earlier throws a `ReferenceError` (the temporal dead zone). This makes bugs fail loudly instead of silently yielding `undefined`.",
      "The classic interview question is `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i))`, which prints `3 3 3` because all callbacks share one function-scoped `i`. With `let`, each iteration gets a fresh binding and it prints `0 1 2`. Pre-ES6 fixes used an IIFE to create a new scope. Also remember closures can retain large objects longer than you expect, which links to memory leaks."
    ],
    ja: [
      "## スコープとクロージャの仕組み",
      "関数が呼ばれるたびに、その変数と外側の環境への参照を持つ環境レコードが作られ、スコープチェーンを形成します。変数の探索は最も内側のスコープから外へ向かい、チェーンは呼び出された場所ではなくコードが書かれた場所で決まります（レキシカルスコープ）。クロージャとは、この外側への参照を保持し続ける関数のことで、関数に到達できる限りエンジンはそれらの変数を解放できません。",
      "参照されるのは値のコピーではなく環境そのものなので、クロージャは後からの更新も見えます。`const next = counter()` では、内側のアロー関数が呼び出しのたびに同じ `n` をインクリメントし、他のコードからは触れません。これはモジュールパターン、メモ化キャッシュ、debounce、部分適用、そしてReactのフックがレンダー間で状態を覚える仕組みの土台です。",
      "## ホイスティング、TDZ、ループのバグ",
      "宣言は実行前に処理されます。`var` はホイストされ `undefined` で初期化され、関数宣言は本体ごとホイストされます。一方 `let`、`const`、`class` はホイストされるものの該当行まで未初期化で、手前でアクセスすると `ReferenceError` になります（一時的デッドゾーン）。これにより、黙って `undefined` になる代わりにバグが早期に表面化します。",
      "定番の質問が `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i))` で、すべてのコールバックが関数スコープの単一の `i` を共有するため `3 3 3` と出力されます。`let` なら反復ごとに新しいバインディングが作られ `0 1 2` になります。ES6以前はIIFEで新しいスコープを作って対処しました。また、クロージャは想定以上に大きなオブジェクトを保持し続けることがあり、メモリリークにつながる点も押さえましょう。"
    ],
  },

  'this-prototypes': {
    en: [
      "## How this is resolved",
      "`this` is not tied to where a function is defined but to how it is invoked. In priority order: `new` binds a fresh object, `call`/`apply`/`bind` bind explicitly, a method call `obj.fn()` binds `obj`, and a plain call binds `undefined` in strict mode (or the global object in sloppy mode). Detaching a method, as in `const f = obj.fn; f()`, or passing it as a callback loses the receiver, which is the most common source of `this` bugs.",
      "Arrow functions have no `this` of their own and resolve it lexically like any other variable, so they are ideal for callbacks inside methods but wrong for object methods or prototype methods that need the receiver. `bind` returns a new function with `this` fixed, and class field arrow functions (`handle = () => {}`) are a common way to keep the receiver in event handlers.",
      "## Prototype chain and classes",
      "Every object has an internal `[[Prototype]]` link, exposed through `Object.getPrototypeOf`. When you read `obj.x`, the engine checks `obj`, then its prototype, and so on until `null`; writes always go to the object itself and shadow inherited properties. Methods defined once on a prototype are shared by all instances, which saves memory compared with creating closures per object.",
      "A `class` is syntax over this mechanism: methods live on `Dog.prototype`, `extends` links prototypes, and `super` calls the parent. Differences are that classes are not callable without `new`, are in the TDZ before declaration, and support `#private` fields. In interviews, be ready to draw the chain for `new Dog()`, explain `instanceof` as a prototype chain check, and implement `new` or `bind` by hand."
    ],
    ja: [
      "## this の決まり方",
      "`this` は関数が定義された場所ではなく、どう呼び出されたかで決まります。優先順位は、`new` が新しいオブジェクトを束縛し、次に `call`/`apply`/`bind` による明示的な束縛、`obj.fn()` のようなメソッド呼び出しでは `obj`、通常の関数呼び出しではstrictモードで `undefined`（非strictではグローバルオブジェクト）です。`const f = obj.fn; f()` のようにメソッドを切り離したりコールバックとして渡したりするとレシーバが失われ、これが `this` バグの最大の原因です。",
      "アロー関数は自前の `this` を持たず、他の変数と同じようにレキシカルに解決します。そのためメソッド内のコールバックには最適ですが、レシーバが必要なオブジェクトメソッドやプロトタイプメソッドには不向きです。`bind` は `this` を固定した新しい関数を返し、クラスフィールドのアロー関数（`handle = () => {}`）はイベントハンドラでレシーバを保つ一般的な方法です。",
      "## プロトタイプチェーンとクラス",
      "すべてのオブジェクトは内部の `[[Prototype]]` リンクを持ち、`Object.getPrototypeOf` で参照できます。`obj.x` を読むとエンジンは `obj`、そのプロトタイプ、と `null` に達するまで順に探します。書き込みは常にオブジェクト自身に対して行われ、継承したプロパティをシャドーイングします。プロトタイプに一度だけ定義したメソッドは全インスタンスで共有されるため、オブジェクトごとにクロージャを作るよりメモリ効率が良くなります。",
      "`class` はこの仕組みの構文糖で、メソッドは `Dog.prototype` に置かれ、`extends` がプロトタイプをつなぎ、`super` が親を呼びます。違いとして、クラスは `new` なしでは呼べず、宣言前はTDZになり、`#private` フィールドをサポートします。面接では `new Dog()` のチェーンを図示できること、`instanceof` がプロトタイプチェーンの確認であると説明できること、`new` や `bind` を自作できることが求められます。"
    ],
  },

  'event-loop': {
    en: [
      "## The model in detail",
      "The engine runs one call stack, while the host environment (browser or Node) supplies timers, network, and DOM events and queues their callbacks. The event loop repeatedly takes one task from the macrotask queue, runs it to completion, then drains the entire microtask queue, including microtasks queued by other microtasks, before the browser may render and pick the next task. That is why a promise chain can starve rendering if it never stops queuing.",
      "Microtasks come from `Promise.then/catch/finally`, `await` continuations, `queueMicrotask` and `MutationObserver`. Macrotasks include `setTimeout`, `setInterval`, UI events and message events. `setTimeout(fn, 0)` is not immediate: it is clamped to a minimum delay and always runs after the current task and its microtasks. `requestAnimationFrame` runs before the next paint, and `requestIdleCallback` runs when the browser is idle.",
      "## Predicting output and avoiding jank",
      "For ordering questions, walk through it step by step: run all sync code, drain microtasks, then take the next timer. An `async` function runs synchronously until its first `await`, and the rest is scheduled as a microtask. So in `console.log('A'); setTimeout(...B); Promise.resolve().then(...C); console.log('D')` the output is A, D, C, B.",
      "In practice, a 200 ms synchronous loop freezes clicks, scrolling and animations because nothing else can run on the main thread. Fixes include splitting work into chunks with `setTimeout` or `scheduler.yield()`, using `requestIdleCallback` for low-priority work, or moving computation to a Web Worker. Node has extra phases (`process.nextTick` runs before promise microtasks, `setImmediate` runs in the check phase), which are common follow-up questions."
    ],
    ja: [
      "## モデルの詳細",
      "エンジンが持つコールスタックは1つで、タイマー、ネットワーク、DOMイベントはホスト環境（ブラウザやNode）が提供し、そのコールバックをキューに積みます。イベントループはマクロタスクキューからタスクを1つ取り出して最後まで実行し、その後マイクロタスクキュー全体（マイクロタスクが積んだ新しいマイクロタスクも含む）を空にしてから、ブラウザが描画して次のタスクに進みます。Promiseチェーンが積み続けると描画が飢餓状態になるのはこのためです。",
      "マイクロタスクの発生源は `Promise.then/catch/finally`、`await` の継続、`queueMicrotask`、`MutationObserver` です。マクロタスクには `setTimeout`、`setInterval`、UIイベント、メッセージイベントなどがあります。`setTimeout(fn, 0)` は即時実行ではなく最小遅延が適用され、現在のタスクとそのマイクロタスクの後に必ず実行されます。`requestAnimationFrame` は次の描画前に、`requestIdleCallback` はブラウザのアイドル時に実行されます。",
      "## 出力順の予測とジャンク回避",
      "実行順の問題は、同期コードをすべて実行し、マイクロタスクを空にし、次にタイマー、と順に追えば解けます。`async` 関数は最初の `await` まで同期的に実行され、残りがマイクロタスクとして予約されます。したがって `console.log('A'); setTimeout(...B); Promise.resolve().then(...C); console.log('D')` の出力は A、D、C、B です。",
      "実務では、200msの同期ループがあるとメインスレッドで他に何も実行できず、クリック、スクロール、アニメーションが固まります。対策は、`setTimeout` や `scheduler.yield()` で処理を分割する、低優先度の処理に `requestIdleCallback` を使う、計算をWeb Workerに移す、などです。Nodeには追加のフェーズがあり（`process.nextTick` はPromiseのマイクロタスクより先、`setImmediate` はcheckフェーズ）、これもよくある追加質問です。"
    ],
  },

  'async-patterns': {
    en: [
      "## Promises under the hood",
      "A promise is a state machine with three states, pending, fulfilled and rejected, and it settles only once. `.then` always returns a new promise, so chains flatten: returning a value fulfils the next link, returning a promise adopts its outcome, and throwing rejects it. Handlers run as microtasks, never synchronously, which makes timing predictable.",
      "`async/await` is syntax over promises. An `async` function always returns a promise, `await` pauses only that function and resumes in a microtask, and a thrown error becomes a rejection you can catch with `try/catch`. The common mistake is writing `for (const id of ids) await fetchOne(id)` when the requests are independent, which serialises latency; `await Promise.all(ids.map(fetchOne))` runs them together.",
      "## Concurrency control and pitfalls",
      "Pick the combinator by failure semantics: `all` fails fast on the first rejection (other promises still run, only their results are ignored), `allSettled` always resolves with each status, `race` takes the first settled result, and `any` takes the first fulfilment and rejects with an `AggregateError` only if all fail. Firing thousands of requests at once can overload the server or hit browser limits, so use a small pool or a library like `p-limit` to cap concurrency.",
      "Unhandled rejections trigger `unhandledrejection` in browsers and can crash Node, so always catch. A forgotten `await` or `return` inside a `.then` silently detaches an error path. Promises themselves cannot be cancelled; `AbortController` cancels the underlying `fetch` and rejects with `AbortError`, which you should ignore in effects to avoid stale UI updates. Add timeouts with `AbortSignal.timeout(ms)` or `Promise.race`."
    ],
    ja: [
      "## Promiseの内部動作",
      "Promiseはpending、fulfilled、rejectedの3状態を持つ状態機械で、決着するのは一度だけです。`.then` は常に新しいPromiseを返すためチェーンはフラットになります。値を返せば次がfulfilled、Promiseを返せばその結果を引き継ぎ、例外を投げればrejectedになります。ハンドラは常にマイクロタスクとして実行され、同期的には呼ばれないためタイミングが予測可能です。",
      "`async/await` はPromiseの構文糖です。`async` 関数は常にPromiseを返し、`await` はその関数だけを一時停止してマイクロタスクで再開し、投げられたエラーは `try/catch` で捕捉できるrejectionになります。よくある間違いは、独立したリクエストなのに `for (const id of ids) await fetchOne(id)` と書いて遅延を直列化してしまうことで、`await Promise.all(ids.map(fetchOne))` なら並列に実行されます。",
      "## 並行制御と落とし穴",
      "失敗時の挙動でコンビネータを選びます。`all` は最初のrejectで即失敗（他のPromiseは動き続けるが結果は無視される）、`allSettled` は常に各ステータスを返して解決、`race` は最初に決着した結果、`any` は最初のfulfillを採用し全て失敗した場合のみ `AggregateError` でrejectします。数千のリクエストを同時に投げるとサーバー過負荷やブラウザの制限に当たるため、小さなプールや `p-limit` のようなライブラリで同時実行数を制限します。",
      "未処理のrejectionはブラウザで `unhandledrejection` を発火し、Nodeではクラッシュの原因になるため、必ず捕捉します。`.then` 内の `await` や `return` の書き忘れはエラー経路を黙って切り離します。Promise自体はキャンセルできず、`AbortController` が基になる `fetch` を中止して `AbortError` でrejectします。古いUI更新を避けるため、エフェクト内ではこれを無視します。タイムアウトは `AbortSignal.timeout(ms)` か `Promise.race` で実装します。"
    ],
  },

  'modules-es': {
    en: [
      "## Static structure and why it matters",
      "ES module `import` and `export` declarations are static: they must be top-level and use string literals, so tools can build the dependency graph without running code. Imports are live read-only bindings to the exporting module's variables, not copies, and modules are evaluated once and cached. Modules are strict by default, have their own scope (no accidental globals), and load asynchronously with `<script type='module'>`, which is deferred by default.",
      "CommonJS, by contrast, uses `require()` at runtime: it is synchronous, dynamic and exports a copied value object. That is hard to analyse statically, which is why bundlers can tree-shake ESM far better. Interop pain shows up with default exports (`module.exports` versus `export default`), `__dirname` being absent in ESM, and packages shipping dual builds via the `exports` field in `package.json`.",
      "## Bundling, tree shaking and splitting",
      "A bundler (Vite, webpack, Rollup, esbuild) starts at entry points, follows imports, transforms code, and emits optimised chunks. Tree shaking drops unused exports, but only when it can prove removal is safe, so side-effectful top-level code or `import * as` patterns on CommonJS packages can defeat it. Mark packages with `\"sideEffects\": false` when appropriate, and prefer named imports such as `import { debounce } from 'lodash-es'`.",
      "Dynamic `import()` returns a promise and creates a separate chunk loaded on demand, which is how route-based splitting and `React.lazy` work. Splitting reduces initial bytes but adds a network round trip, so preload critical chunks and avoid over-splitting. Interviewers often ask how to diagnose bundle size: use a visualiser such as `rollup-plugin-visualizer` or webpack-bundle-analyzer, then replace heavy dependencies or lazy-load them."
    ],
    ja: [
      "## 静的構造が重要な理由",
      "ESモジュールの `import` と `export` は静的で、トップレベルに置き文字列リテラルを使う必要があるため、ツールはコードを実行せずに依存グラフを構築できます。importはエクスポート側の変数へのライブな読み取り専用バインディングであり、コピーではありません。モジュールは一度だけ評価されキャッシュされます。デフォルトでstrictモード、独自スコープ（意図しないグローバルがない）を持ち、`<script type='module'>` は非同期に読み込まれ既定でdeferされます。",
      "対照的にCommonJSは実行時に `require()` を使い、同期的かつ動的で、値のコピーをエクスポートします。静的解析が難しいため、バンドラはESMの方がはるかに効果的にツリーシェイキングできます。相互運用の問題は、デフォルトエクスポート（`module.exports` と `export default`）、ESMに `__dirname` がないこと、`package.json` の `exports` フィールドによるデュアルビルド配布などで現れます。",
      "## バンドル、ツリーシェイキング、分割",
      "バンドラ（Vite、webpack、Rollup、esbuild）はエントリポイントからimportをたどり、コードを変換し、最適化したチャンクを出力します。ツリーシェイキングは未使用のエクスポートを削除しますが、削除が安全だと証明できる場合に限られるため、副作用のあるトップレベルコードやCommonJSパッケージへの `import * as` は効かなくする原因になります。適切な場合は `\"sideEffects\": false` を指定し、`import { debounce } from 'lodash-es'` のような名前付きimportを使います。",
      "動的な `import()` はPromiseを返し、必要時に読み込まれる別チャンクを作ります。ルート単位の分割や `React.lazy` はこれで動いています。分割は初期バイト数を減らしますが、ネットワークの往復を増やすため、重要なチャンクはpreloadし、過剰な分割は避けます。面接ではバンドルサイズの調査方法がよく問われます。`rollup-plugin-visualizer` やwebpack-bundle-analyzerで可視化し、重い依存を置き換えるか遅延読み込みします。"
    ],
  },

  'memory-gc': {
    en: [
      "## How garbage collection decides what to free",
      "JavaScript engines free memory by reachability, not by reference counting: starting from roots (globals, the current stack, active closures), the collector marks everything reachable and sweeps the rest. V8 is generational. New objects go into a small young generation collected frequently and cheaply by a scavenger, and survivors are promoted to the old generation, which is collected with incremental, concurrent mark-sweep and compaction to limit pauses.",
      "This means a leak in JavaScript is not forgotten `free()`; it is an object that is still reachable when you no longer need it. Circular references are fine because unreachable cycles are collected. What matters is the path from a root, so removing that path, for example by nulling a field, deleting a map entry, or unsubscribing, makes the object collectable.",
      "## Typical leaks and how to hunt them",
      "Frequent culprits: `setInterval` or `addEventListener` never cleaned up, subscriptions in SPA components that outlive the view, unbounded caches or arrays, global variables, and closures capturing large objects. Detached DOM nodes, removed from the document but still referenced from JS, are a classic. Fix with cleanup functions, `AbortController` signals for listeners, bounded LRU caches, and `WeakMap` for metadata attached to objects you do not own.",
      "`WeakMap` and `WeakSet` hold keys weakly, so an entry disappears when nothing else references the key (keys must be objects). `WeakRef` and `FinalizationRegistry` exist but their timing is unspecified, so avoid relying on them for logic. To diagnose, open DevTools Memory, take a heap snapshot, perform the suspect action several times, take another, and use the comparison view; also watch the Performance monitor for a sawtooth that trends upward."
    ],
    ja: [
      "## GCが解放対象を決める方法",
      "JavaScriptエンジンは参照カウントではなく到達可能性でメモリを解放します。ルート（グローバル、現在のスタック、アクティブなクロージャ）から到達できるものすべてにマークを付け、残りを回収します。V8は世代別で、新しいオブジェクトは小さな新世代領域に入りスカベンジャーによって頻繁かつ低コストに回収され、生き残ったものは旧世代に昇格し、停止時間を抑えるためインクリメンタル・並行のマーク＆スイープとコンパクションで回収されます。",
      "つまりJavaScriptのリークは `free()` の呼び忘れではなく、不要になったのにまだ到達可能なオブジェクトのことです。到達不能な循環参照は回収されるので問題ありません。重要なのはルートからの経路で、フィールドを `null` にする、Mapのエントリを削除する、購読を解除するなどでその経路を断てば回収可能になります。",
      "## 典型的なリークと調査方法",
      "よくある原因は、解除されない `setInterval` や `addEventListener`、ビューより長く生きるSPAコンポーネントの購読、上限のないキャッシュや配列、グローバル変数、大きなオブジェクトを捕捉するクロージャです。ドキュメントから外されたのにJSから参照され続けるdetached DOMノードも定番です。対策はクリーンアップ関数、リスナー用の `AbortController` のsignal、上限付きLRUキャッシュ、自分が所有しないオブジェクトのメタデータには `WeakMap` を使うことです。",
      "`WeakMap` と `WeakSet` はキーを弱参照で保持するため、他に参照がなくなるとエントリが消えます（キーはオブジェクトである必要があります）。`WeakRef` と `FinalizationRegistry` もありますが、タイミングが仕様で規定されておらず、ロジックの根拠にしてはいけません。調査はDevToolsのMemoryでヒープスナップショットを取り、疑わしい操作を数回繰り返して再度取得し、比較ビューで確認します。Performance monitorで右肩上がりののこぎり波がないかも見ます。"
    ],
  },

  'engine-internals': {
    en: [
      "## From source to machine code",
      "V8 parses source into an AST and compiles it to bytecode for the Ignition interpreter, which starts executing immediately and gathers type feedback. Functions that run often (hot) are handed to optimising compilers (Sparkplug as a baseline and TurboFan as the optimiser) that generate machine code specialised for the observed types. If a later call violates those assumptions, the code is deoptimised and falls back to the interpreter.",
      "This is why consistent types matter. A function that always receives numbers is compiled to fast integer or float arithmetic, while one that sometimes receives strings or `undefined` becomes polymorphic or megamorphic and slower. Micro-optimisations are rarely worth it outside hot paths, so profile first with the DevTools Performance panel or `node --prof` before restructuring code.",
      "## Hidden classes, inline caches and workers",
      "Objects with the same property names added in the same order share a hidden class (shape), which records property offsets. An inline cache at each property access remembers the shape it saw, so repeated access is a fast offset load. Adding properties in different orders, deleting properties, or mixing many shapes at one site makes it polymorphic. So initialise all fields in the constructor in a stable order and avoid `delete`.",
      "For true parallelism, Web Workers run scripts on separate threads with their own event loop and no DOM access. Data moves with `postMessage` using structured cloning, and large buffers can be transferred without copying. `SharedArrayBuffer` with `Atomics` allows shared memory but requires cross-origin isolation headers (COOP and COEP) and careful synchronisation. Typical uses are parsing, image processing and crypto; in interviews, contrast workers with async I/O, which is concurrency, not parallelism."
    ],
    ja: [
      "## ソースコードからマシンコードまで",
      "V8はソースをASTにパースしてバイトコードにコンパイルし、Ignitionインタープリタが即座に実行を開始して型フィードバックを収集します。頻繁に実行される（ホットな）関数は最適化コンパイラ（ベースラインのSparkplugと最適化のTurboFan）に渡され、観測された型に特化したマシンコードが生成されます。後の呼び出しがその前提を破るとデオプティマイズされ、インタープリタに戻ります。",
      "型の一貫性が重要なのはこのためです。常に数値を受け取る関数は高速な整数または浮動小数点演算にコンパイルされますが、文字列や `undefined` が混じる関数はポリモーフィックやメガモーフィックになり遅くなります。ホットパス以外のマイクロ最適化はほとんど割に合わないので、コードを書き換える前にDevToolsのPerformanceパネルや `node --prof` でプロファイルします。",
      "## 隠しクラス、インラインキャッシュ、Worker",
      "同じプロパティ名を同じ順序で追加したオブジェクトは、プロパティのオフセットを記録する隠しクラス（シェイプ）を共有します。各プロパティアクセスのインラインキャッシュが見たシェイプを記憶するため、繰り返しのアクセスは高速なオフセット読み出しになります。異なる順序でのプロパティ追加、プロパティの削除、1か所で多数のシェイプが混在する状態はポリモーフィックにします。そのためコンストラクタで全フィールドを一定の順序で初期化し、`delete` は避けます。",
      "真の並列処理にはWeb Workerを使います。独自のイベントループを持つ別スレッドでスクリプトを実行し、DOMには触れません。データは構造化複製を使う `postMessage` で受け渡し、大きなバッファはコピーなしで転送できます。`SharedArrayBuffer` と `Atomics` で共有メモリも使えますが、cross-origin isolationヘッダ（COOPとCOEP）と慎重な同期が必要です。用途はパース、画像処理、暗号などで、面接では非同期I/O（並行性であって並列性ではない）との違いを説明できると良いでしょう。"
    ],
  },
}
