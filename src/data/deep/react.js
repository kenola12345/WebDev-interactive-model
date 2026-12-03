export default {
  'ts-basics': {
    en: [
      "## What the type system really does",
      "TypeScript is a static analyser plus a compiler that erases types, so the emitted JavaScript contains no trace of interfaces or annotations. That means types cannot validate data arriving at runtime from `fetch` or `JSON.parse`; for that you need runtime validation such as Zod, and then infer the static type from the schema. Typing is structural: any value with the required properties is assignable, regardless of declared names, which fits JavaScript's duck typing.",
      "Inference does most of the work, so annotate function parameters, exported APIs and return types where they form a contract, and let locals infer. With `strict` on (including `strictNullChecks`), `null` and `undefined` are separate types, which removes a large class of runtime errors. Excess property checks only apply to fresh object literals, which surprises many people.",
      "## Generics, narrowing and utility types",
      "Generics parameterise types over other types: `function first<T>(xs: T[]): T | undefined` works for any element type and preserves it. Constrain with `extends` (`<T extends { id: string }>`) when you need certain properties. Utility types derive new types: `Partial`, `Required`, `Pick`, `Omit`, `Record<K, V>`, `ReturnType`, `Awaited`, which avoids duplicating definitions.",
      "Prefer `unknown` over `any` for untrusted input and narrow with `typeof`, `instanceof`, `in`, or custom type guards (`x is User`). `interface` versus `type`: both describe object shapes, interfaces can be merged and extended, types can express unions and mapped types. Interviewers like to ask about `as` assertions (they override the checker and can lie) and the non-null `!` operator, which should be used sparingly."
    ],
    ja: [
      "## 型システムが実際にやっていること",
      "TypeScriptは静的解析器と型を消去するコンパイラであり、出力されるJavaScriptにはインターフェースや型注釈の痕跡はありません。つまり `fetch` や `JSON.parse` から実行時に届くデータは型では検証できず、Zodのような実行時バリデーションが必要で、そのスキーマから静的型を推論します。型付けは構造的で、必要なプロパティを持つ値は宣言された名前に関係なく代入でき、JavaScriptのダックタイピングと相性が良いです。",
      "型推論が大半の作業をしてくれるので、契約となる関数の引数、公開API、戻り値には注釈を付け、ローカル変数は推論に任せます。`strict`（`strictNullChecks` を含む）を有効にすると `null` と `undefined` が別の型になり、実行時エラーの大きな分類が防げます。余剰プロパティチェックは新規のオブジェクトリテラルにのみ適用され、多くの人が驚くポイントです。",
      "## ジェネリクス、絞り込み、ユーティリティ型",
      "ジェネリクスは型を他の型でパラメータ化します。`function first<T>(xs: T[]): T | undefined` はどんな要素型でも動作し、その型を保持します。特定のプロパティが必要なら `extends` で制約します（`<T extends { id: string }>`）。ユーティリティ型は新しい型を導出します。`Partial`、`Required`、`Pick`、`Omit`、`Record<K, V>`、`ReturnType`、`Awaited` などで、定義の重複を避けられます。",
      "信頼できない入力には `any` ではなく `unknown` を使い、`typeof`、`instanceof`、`in`、独自の型ガード（`x is User`）で絞り込みます。`interface` と `type` はどちらもオブジェクトの形を表せますが、interfaceはマージと拡張ができ、typeはユニオンやマップ型を表現できます。面接では、型チェックを上書きして嘘をつけてしまう `as` アサーションと、控えめに使うべき非nullの `!` 演算子についてよく聞かれます。"
    ],
  },

  'ts-advanced': {
    en: [
      "## Modelling states with unions",
      "A discriminated union combines types that share a literal field, the discriminant, such as `status`. When you check `r.status === 'ok'`, TypeScript narrows `r` to the matching member, so `r.data` is only accessible in that branch. Ending a `switch` with `const _x: never = r` gives exhaustiveness checking: adding a new variant later produces a compile error at every place that forgot to handle it.",
      "This is the idea of making illegal states unrepresentable. Instead of `{ loading: boolean; data?: T; error?: Error }`, where `loading: true` with `data` set is possible, each state carries exactly the fields that make sense. Reducers, state machines and API response types all benefit, and the pattern maps directly to Redux actions and React component props.",
      "## Type-level programming",
      "Conditional types choose a type based on a relation, `T extends string ? 'text' : 'other'`, and they distribute over unions when `T` is a naked type parameter. `infer` captures a part of a matched type, which is how `ReturnType<F>` is built: `F extends (...a: any) => infer R ? R : never`. Mapped types transform each key, such as `{ [K in keyof T]?: T[K] }` for optional, with modifiers like `readonly` or `-?` to add or remove flags.",
      "Template literal types build string types (`on${Capitalize<K>}`), and `keyof`, indexed access `T[K]` and `typeof` connect values with types. `satisfies` validates a value against a type while keeping its narrow inferred type, unlike an annotation, which widens it. Use these tools to get precision at library boundaries, but beware of over-engineering: deeply recursive types slow the compiler and produce unreadable errors, so stop when the call site becomes clearer."
    ],
    ja: [
      "## ユニオンで状態をモデリングする",
      "判別可能ユニオンは、`status` のようなリテラル型の共通フィールド（判別子）を持つ型を組み合わせたものです。`r.status === 'ok'` を確認すると、TypeScriptは `r` を該当するメンバーに絞り込み、そのブランチでのみ `r.data` にアクセスできます。`switch` の末尾で `const _x: never = r` とすると網羅性チェックになり、後でバリアントを追加したときに未対応の箇所すべてでコンパイルエラーになります。",
      "これは「不正な状態を表現不可能にする」という考え方です。`{ loading: boolean; data?: T; error?: Error }` では `loading: true` なのに `data` がある状態も作れてしまいますが、判別ユニオンなら各状態が意味のあるフィールドだけを持ちます。リデューサー、状態機械、APIレスポンスの型に有効で、Reduxのアクションやコンポーネントのpropsにもそのまま応用できます。",
      "## 型レベルプログラミング",
      "条件型は関係に基づいて型を選びます（`T extends string ? 'text' : 'other'`）。`T` が裸の型パラメータの場合はユニオンに分配されます。`infer` はマッチした型の一部を捕捉し、`ReturnType<F>` は `F extends (...a: any) => infer R ? R : never` のように作られています。マップ型は各キーを変換し、`{ [K in keyof T]?: T[K] }` はオプショナル化で、`readonly` や `-?` などの修飾子でフラグを追加・削除できます。",
      "テンプレートリテラル型は文字列型を組み立て（`on${Capitalize<K>}`）、`keyof`、インデックスアクセス `T[K]`、`typeof` が値と型をつなぎます。`satisfies` は値が型に合うか検証しつつ、注釈のように型を広げず、絞り込まれた推論結果を保ちます。ライブラリの境界で精度を出すのに役立ちますが、作り込みすぎには注意が必要です。深く再帰する型はコンパイラを遅くし、読めないエラーを生むため、呼び出し側が分かりやすくなった時点で止めましょう。"
    ],
  },

  'react-core': {
    en: [
      "## UI as a function of state",
      "A component is a function from props and state to a description of the UI (React elements). JSX is syntax sugar for `createElement` or the JSX runtime calls, so `<Button/>` is an object, not DOM. React calls your function to render, compares the result with the previous one, and updates the DOM. This declarative model means you describe what the screen should look like for the current state, and React figures out the changes.",
      "State is a snapshot: within one render, `n` is a constant, so `setN(n + 1)` three times in a handler still adds only 1, because each call uses the same captured `n`. The updater form `setN(n => n + 1)` queues functions applied in order and yields 3. Updates are batched (automatically in React 18, including inside timeouts and promises) so the component re-renders once per event.",
      "## Immutability, keys and common mistakes",
      "React detects changes using `Object.is`, so mutating an array or object in place (`items.push(x); setItems(items)`) keeps the same reference and the update is skipped or children using `memo` miss it. Create copies with spread, `map`, `filter`, or use Immer. Treat props as read-only too.",
      "Keys tell React which child is which across renders. With index keys, inserting at the front of a list shifts every key, so inputs and local state stick to the wrong rows. Use stable ids from the data, and never `Math.random()` because that remounts items on every render. Changing a component's `key` deliberately resets its state, a useful trick for resetting a form. Interviewers also ask about controlled versus uncontrolled inputs and why lifting state up avoids duplicated state."
    ],
    ja: [
      "## 状態の関数としてのUI",
      "コンポーネントは、propsとstateからUIの記述（Reactエレメント）を返す関数です。JSXは `createElement` またはJSXランタイム呼び出しの構文糖なので、`<Button/>` はDOMではなくオブジェクトです。Reactは関数を呼んでレンダリングし、前回の結果と比較してDOMを更新します。この宣言的なモデルでは、現在の状態に対して画面がどう見えるべきかを記述するだけで、変更点の特定はReactが行います。",
      "stateはスナップショットです。1回のレンダー内では `n` は定数なので、ハンドラ内で `setN(n + 1)` を3回呼んでも、毎回同じキャプチャ済みの `n` を使うため1しか増えません。更新関数形式の `setN(n => n + 1)` は関数をキューに積んで順に適用するので3になります。更新はバッチ処理され（React 18ではタイムアウトやPromise内でも自動）、イベントごとの再レンダーは1回になります。",
      "## イミュータビリティ、key、よくある間違い",
      "Reactは `Object.is` で変更を検出するため、配列やオブジェクトを直接変更して（`items.push(x); setItems(items)`）同じ参照を渡すと、更新がスキップされたり `memo` を使う子が気づかなかったりします。スプレッド、`map`、`filter` でコピーを作るか、Immerを使います。propsも読み取り専用として扱います。",
      "keyは、レンダーをまたいでどの子がどれかをReactに伝えます。indexをkeyにすると、リスト先頭への挿入ですべてのkeyがずれ、入力欄やローカルstateが別の行に残ります。データ由来の安定したidを使い、`Math.random()` は毎レンダーで再マウントされるので使ってはいけません。意図的に `key` を変えるとstateがリセットされ、フォームのリセットに使える手法です。面接では制御・非制御コンポーネントの違いや、stateのリフトアップで重複を避ける理由もよく問われます。"
    ],
  },

  'react-hooks': {
    en: [
      "## Why the rules exist",
      "React stores hook state in a linked list attached to each component's fiber, in call order. That is why hooks must be called unconditionally at the top level: if a hook were skipped on one render, every later hook would read the wrong slot. The linter rule `react-hooks/rules-of-hooks` enforces this, and `exhaustive-deps` checks dependency arrays.",
      "`useEffect` runs after the browser paints, so it is for synchronising with external systems: subscriptions, timers, network, imperative widgets. Each render's effect closes over that render's values; when dependencies change, React runs the previous cleanup, then the new effect. In development, Strict Mode deliberately mounts, unmounts and remounts to expose missing cleanup, which is why a fetch effect fires twice locally.",
      "## Memoisation and refs",
      "`useRef` returns a stable object whose `.current` you can mutate without triggering a render, suitable for DOM nodes, timer ids or the previous value. `useMemo` and `useCallback` cache a value or function between renders when dependencies are unchanged. They are optimisations, not semantic guarantees, and are useful when passing props to `memo` children or when a calculation is truly expensive. Overusing them adds comparison cost and noise.",
      "Common bugs: stale closures (an interval reading old state, fixed with functional updates or refs), missing dependencies, effects that set state from props (derive during render instead), and object or function dependencies recreated every render. Custom hooks (`useDebounce`, `useLocalStorage`) are plain functions that call other hooks, letting you share stateful logic without sharing state. In interviews, expect to implement `useDebounce` or `usePrevious` and to explain cleanup ordering."
    ],
    ja: [
      "## ルールが存在する理由",
      "Reactはフックの状態を、各コンポーネントのfiberに紐づく連結リストに呼び出し順で保存します。そのためフックは条件分岐なしでトップレベルで呼ぶ必要があります。あるレンダーでフックが1つ飛ばされると、以降のフックすべてが誤ったスロットを読んでしまうからです。ESLintの `react-hooks/rules-of-hooks` がこれを強制し、`exhaustive-deps` が依存配列を検査します。",
      "`useEffect` はブラウザの描画後に実行されるため、購読、タイマー、ネットワーク、命令的なウィジェットなど外部システムとの同期に使います。各レンダーのエフェクトはそのレンダーの値をクロージャで捕捉し、依存が変わるとReactは前回のクリーンアップを実行してから新しいエフェクトを実行します。開発中のStrict Modeはクリーンアップ漏れを見つけるため、意図的にマウント、アンマウント、再マウントを行い、ローカルでfetchが2回走るのはこのためです。",
      "## メモ化とref",
      "`useRef` は、再レンダーを起こさずに `.current` を書き換えられる安定したオブジェクトを返し、DOMノード、タイマーID、前回値の保持に向いています。`useMemo` と `useCallback` は、依存が変わらない間、値や関数をレンダー間でキャッシュします。これは最適化であって意味上の保証ではなく、`memo` した子にpropsを渡す場合や、本当に重い計算で有効です。使いすぎると比較コストとノイズが増えます。",
      "よくあるバグは、古いクロージャ（intervalが古いstateを読む。関数形式の更新やrefで解決）、依存の漏れ、propsからstateを設定するエフェクト（レンダー中に導出すべき）、毎レンダー再生成されるオブジェクトや関数の依存です。カスタムフック（`useDebounce`、`useLocalStorage`）は他のフックを呼ぶ普通の関数で、stateそのものではなくステートフルなロジックを共有できます。面接では `useDebounce` や `usePrevious` の実装、クリーンアップの実行順の説明が求められます。"
    ],
  },

  'state-management': {
    en: [
      "## Classify state before choosing a tool",
      "Most state-management pain comes from putting different kinds of state in one store. Server state is a cache of remote data with its own concerns: loading and error flags, staleness, refetch on focus, deduplication, pagination and invalidation after a mutation. Libraries such as TanStack Query and SWR solve these, so storing fetched lists in Redux means rebuilding them by hand.",
      "UI state (open modal, selected tab) belongs in the closest component. Form state is often better handled by a form library or uncontrolled inputs to avoid re-rendering on every keystroke. URL state (filters, page, sort) should live in the query string so links, refresh and the back button work. Only what remains, such as the logged-in user or theme, is truly global client state.",
      "## Sharing state and trade-offs",
      "Start by lifting state to the nearest common parent. Context avoids prop drilling, but every consumer re-renders when the context value changes, so it suits rarely changing values (theme, locale, auth) and not fast-changing data. Split contexts, memoise the value, or use a store with selectors. Zustand and Jotai allow components to subscribe to slices, and Redux Toolkit adds conventions, devtools, and middleware.",
      "A few principles apply everywhere: derive values instead of storing them (a filtered list is computed from the list and the filter), keep one source of truth, and normalise relational data by id to avoid inconsistent copies. Interviewers like asking you to justify a choice, so frame it in terms of requirements: team size, debuggability, amount of cross-component state, and performance, rather than naming a favourite library."
    ],
    ja: [
      "## ツールを選ぶ前にstateを分類する",
      "状態管理の苦労の多くは、種類の異なるstateを1つのストアに詰め込むことから生じます。サーバーstateはリモートデータのキャッシュで、ロード・エラーのフラグ、鮮度、フォーカス時の再取得、重複排除、ページネーション、ミューテーション後の無効化といった固有の関心事があります。TanStack QueryやSWRはこれらを解決するため、取得したリストをReduxに入れると同じものを手作業で作り直すことになります。",
      "UI state（モーダルの開閉、選択中のタブ）は最も近いコンポーネントに置きます。フォームstateは、キー入力ごとの再レンダーを避けるため、フォームライブラリや非制御の入力で扱う方が適切なことが多いです。URL state（フィルタ、ページ、ソート）はクエリ文字列に置き、リンク共有、リロード、戻るボタンが機能するようにします。残るもの、たとえばログインユーザーやテーマだけが本当のグローバルなクライアントstateです。",
      "## stateの共有とトレードオフ",
      "まず最も近い共通の親へstateをリフトアップします。Contextはprops中継を避けられますが、値が変わると全コンシューマが再レンダーされるため、テーマ、ロケール、認証のように変化が少ない値に向き、頻繁に変わるデータには不向きです。Contextを分割する、値をメモ化する、セレクタ付きのストアを使うなどで対応します。ZustandやJotaiはコンポーネントが一部分だけを購読でき、Redux Toolkitは規約、devtools、ミドルウェアを提供します。",
      "どこでも通用する原則がいくつかあります。値は保存せず導出する（フィルタ済みリストはリストとフィルタから計算する）、信頼できる情報源は1つにする、リレーショナルなデータはidで正規化して矛盾するコピーを避ける、です。面接では選択の理由を問われるので、好きなライブラリ名ではなく、チーム規模、デバッグ性、コンポーネント間で共有するstateの量、パフォーマンスといった要件に沿って説明しましょう。"
    ],
  },

  'react-internals': {
    en: [
      "## Render and commit phases",
      "When state changes, React schedules work on a tree of fiber objects, one per component or element, holding props, state, effects and links to parent, child and sibling. The render phase calls your components and builds a work-in-progress tree, comparing it with the current one. It has no side effects so React may pause, restart or discard it, which is why Strict Mode double-invokes components and why render must be pure.",
      "The commit phase is synchronous. React applies the collected DOM mutations, runs layout effects (`useLayoutEffect`) before the browser paints, then passive effects (`useEffect`) afterwards. The work-in-progress tree then becomes the current tree. Rendering a component therefore does not touch the DOM; only the differences found by diffing are written.",
      "## Diffing and scheduling",
      "A full tree diff would be O(n^3), so React uses two heuristics making it O(n). Elements of different types are assumed to produce different trees, so the old subtree is unmounted and its state destroyed (changing `<div>` to `<section>` remounts children). Within a list, keys identify which children moved. Defining a component inside another component creates a new type on each render and causes a remount, a classic bug.",
      "A parent re-render re-renders all children by default, even if props are unchanged; `React.memo` skips a child when props are shallow-equal, and context changes bypass it. Concurrent rendering lets React split work into small units and prioritise: `startTransition` marks an update as non-urgent so typing stays responsive while a heavy list updates, and Suspense lets parts of the tree wait for data. Interviewers typically ask what triggers a render, why keys matter, and the difference between render and commit."
    ],
    ja: [
      "## レンダーフェーズとコミットフェーズ",
      "stateが変わると、Reactはfiberオブジェクトのツリー（コンポーネントや要素ごとに1つ、props、state、エフェクト、親・子・兄弟へのリンクを保持）に対して作業をスケジュールします。レンダーフェーズではコンポーネントを呼び出して作業中ツリー（work-in-progress）を構築し、現在のツリーと比較します。副作用がないため、Reactは作業を中断、再開、破棄でき、Strict Modeがコンポーネントを二重に呼ぶのも、レンダーが純粋でなければならないのもそのためです。",
      "コミットフェーズは同期的です。Reactは収集したDOM変更を適用し、ブラウザの描画前に layout effect（`useLayoutEffect`）、描画後にpassive effect（`useEffect`）を実行します。その後、作業中ツリーが現在のツリーになります。つまりコンポーネントのレンダーはDOMに触れず、差分検出で見つかった違いだけが書き込まれます。",
      "## 差分検出とスケジューリング",
      "ツリー全体の厳密な差分はO(n^3)になるため、ReactはO(n)にする2つのヒューリスティクスを使います。型が異なる要素は異なるツリーを生むと仮定し、古いサブツリーをアンマウントしてstateを破棄します（`<div>` を `<section>` に変えると子が再マウントされます）。リスト内ではkeyがどの子が移動したかを識別します。コンポーネントの内側で別のコンポーネントを定義すると、レンダーごとに新しい型になり再マウントされるのが定番のバグです。",
      "親が再レンダーされると、propsが同じでも既定では全ての子が再レンダーされます。`React.memo` はpropsが浅く等しければ子をスキップしますが、Contextの変更はこれをバイパスします。並行レンダリングにより、Reactは作業を小さな単位に分割して優先順位を付けられます。`startTransition` は更新を緊急でないと示し、重いリストの更新中でも入力の応答性を保ち、Suspenseはツリーの一部をデータ待ちにできます。面接では、何がレンダーを引き起こすか、keyが重要な理由、レンダーとコミットの違いがよく聞かれます。"
    ],
  },

  'react-perf': {
    en: [
      "## Measure, then fix the structure",
      "Performance work starts with a measurement. The React DevTools Profiler shows which components rendered, why, and how long each commit took, and the browser Performance panel shows long tasks and layout cost. Many slowdowns are not slow renders but too many renders, or the wrong state living too high so that a keystroke re-renders the whole page.",
      "Structural fixes beat memoisation. Move state down into the component that uses it, extract the frequently changing part into its own component, or pass slow subtrees as `children` so that the parent element reference is unchanged and React skips them. Debouncing input, deferring a derived value with `useDeferredValue`, and wrapping non-urgent updates in `useTransition` keep the UI responsive without changing the data flow.",
      "## Memoisation, lists and loading",
      "`React.memo`, `useMemo` and `useCallback` only help if the props they guard are stable; passing a fresh inline object or arrow function to a memoised child defeats it. Memoising everything adds overhead and complexity, so apply it where the profiler points. The React Compiler analyses components and inserts memoisation automatically, but it assumes you follow the rules of React (pure renders, no mutation).",
      "For long lists, virtualisation (react-window, TanStack Virtual) mounts only visible rows plus a small buffer, cutting DOM size from thousands of nodes to dozens. For load time, use route-level `React.lazy`, Suspense boundaries, image sizing, and fewer or lighter dependencies. In interviews, describe a method: reproduce, profile, identify the cause, apply the smallest fix, and re-measure, instead of listing hooks."
    ],
    ja: [
      "## 計測してから構造を直す",
      "パフォーマンス改善は計測から始まります。React DevToolsのProfilerは、どのコンポーネントが、なぜレンダーされ、各コミットにどれだけ時間がかかったかを示し、ブラウザのPerformanceパネルはロングタスクとレイアウトコストを示します。遅さの原因の多くは、1回のレンダーが重いことではなく、レンダー回数が多すぎること、あるいはstateが高すぎる位置にあって1回のキー入力でページ全体が再レンダーされることです。",
      "メモ化より構造の修正が優先です。stateを使うコンポーネントまで下に移す、頻繁に変わる部分を別コンポーネントに切り出す、遅いサブツリーを `children` として渡して親要素の参照を変えずReactにスキップさせる、といった方法があります。入力のデバウンス、`useDeferredValue` による導出値の遅延、非緊急の更新を `useTransition` で包むことで、データフローを変えずにUIの応答性を保てます。",
      "## メモ化、リスト、読み込み",
      "`React.memo`、`useMemo`、`useCallback` は、守っているpropsが安定している場合にのみ効果があります。メモ化した子に毎回新しいインラインのオブジェクトやアロー関数を渡すと無効になります。すべてをメモ化するとオーバーヘッドと複雑さが増すため、Profilerが示した箇所に適用します。React Compilerはコンポーネントを解析して自動でメモ化を挿入しますが、Reactのルール（純粋なレンダー、ミューテーションなし）に従っていることが前提です。",
      "長いリストには仮想化（react-window、TanStack Virtual）を使い、見える行と少しのバッファだけをマウントして、DOMを数千ノードから数十ノードに減らします。読み込み時間は、ルート単位の `React.lazy`、Suspense境界、画像サイズの指定、依存の削減と軽量化で改善します。面接ではフックを列挙するのではなく、再現、プロファイル、原因特定、最小限の修正、再計測という手順を説明しましょう。"
    ],
  },

  'nextjs-rendering': {
    en: [
      "## Where and when HTML is produced",
      "SSG renders pages at build time and serves static files from a CDN, giving the best latency and cost for content that is identical for all users. SSR renders on every request, so output can depend on cookies or headers, at the cost of server work and slower first byte. ISR (or revalidation in the App Router with `revalidate` or on-demand tags) serves a cached page and regenerates it in the background, which suits catalogues or blogs that change occasionally.",
      "In the App Router, pages are Server Components by default and routes are static unless they use dynamic functions such as `cookies()` or `headers()`, uncached fetches or dynamic params. Caching behaviour has changed between Next.js versions, so check the docs for the version you use rather than assuming defaults. Mixing strategies per route is normal: a static marketing page, a dynamic dashboard, and a revalidating product page in the same app.",
      "## Server and Client Components, hydration, streaming",
      "Server Components run only on the server, can `await` data directly or access a database, and send no component JavaScript to the browser, so heavy libraries used there cost zero client bytes. A file marked `'use client'` creates a boundary: that component and its imports ship to the browser and can use state, effects and event handlers. Server Components can pass props (serialisable) to Client Components, and can render them as children, but Client Components cannot import Server Components directly.",
      "Hydration attaches React to server-rendered HTML; the initial client render must match the server output, otherwise you get hydration errors, commonly from `Date.now()`, `Math.random()`, `window` checks or browser-only values. Streaming with `loading.tsx` and Suspense sends the shell first and fills slower sections as their data arrives, improving perceived speed. Server Actions handle mutations. In interviews, justify rendering choices by data freshness, personalisation, SEO and performance."
    ],
    ja: [
      "## HTMLをどこで、いつ生成するか",
      "SSGはビルド時にページを生成し、CDNから静的ファイルとして配信するため、全ユーザーに同じコンテンツならレイテンシとコストが最良です。SSRはリクエストごとにレンダリングするので、クッキーやヘッダーに依存した出力ができる一方、サーバー負荷が増えTTFBが遅くなります。ISR（App Routerでは `revalidate` やオンデマンドのタグによる再検証）はキャッシュ済みページを返しつつバックグラウンドで再生成し、更新頻度の低いカタログやブログに向きます。",
      "App Routerではページは既定でServer Componentsで、`cookies()` や `headers()` などの動的関数、キャッシュされないfetch、動的パラメータを使わない限りルートは静的です。キャッシュの挙動はNext.jsのバージョン間で変わっているため、既定値を決めつけず、使っているバージョンのドキュメントを確認してください。ルートごとに戦略を混在させるのは普通で、静的なマーケティングページ、動的なダッシュボード、再検証する商品ページが同じアプリに共存します。",
      "## Server/Client Components、ハイドレーション、ストリーミング",
      "Server Componentsはサーバーでのみ実行され、データを直接 `await` したりデータベースにアクセスしたりでき、コンポーネントのJavaScriptをブラウザに送らないため、そこで使う重いライブラリのクライアント側コストはゼロです。`'use client'` を付けたファイルは境界を作り、そのコンポーネントとimportがブラウザに送られ、state、エフェクト、イベントハンドラが使えます。Server Componentsはシリアライズ可能なpropsをClient Componentsに渡したりchildrenとして描画させたりできますが、Client Componentsから直接Server Componentsをimportすることはできません。",
      "ハイドレーションはサーバーが描画したHTMLにReactを結びつける処理で、最初のクライアント描画はサーバー出力と一致する必要があり、一致しないとハイドレーションエラーになります。原因は `Date.now()`、`Math.random()`、`window` の判定、ブラウザ専用の値であることが多いです。`loading.tsx` やSuspenseによるストリーミングは、まずシェルを送り、遅い部分をデータが届き次第埋めるため、体感速度が上がります。ミューテーションにはServer Actionsを使います。面接では、データの鮮度、パーソナライズ、SEO、パフォーマンスの観点でレンダリング方式の選択を説明しましょう。"
    ],
  },
}
