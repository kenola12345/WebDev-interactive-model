import { c } from '../helpers'

export default {
  id: 'cs',
  stage: 6,
  title: 'Computer Science Core',
  icon: '🧠',
  color: '#4ade80',
  blurb: 'Big O, data structures, algorithms, memory, operating systems, networking and how compilers work.',
  sources: [
    ['CS50 (Harvard)', 'https://cs50.harvard.edu/x/'],
    ['MIT OpenCourseWare 6.006', 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/'],
    ['OSTEP (free OS book)', 'https://pages.cs.wisc.edu/~remzi/OSTEP/'],
    ['Beej’s Guide to Network Programming', 'https://beej.us/guide/bgnet/'],
    ['Crafting Interpreters', 'https://craftinginterpreters.com/'],
  ],
  concepts: [
    c('big-o', 'Big O notation', 'beginner',
      'Describes how runtime or memory grows with input size, ignoring constants. The vocabulary of algorithm talk.',
      [
        'Common classes: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ).',
        'Drop constants and lower-order terms; focus on worst case unless stated.',
        'Also analyse space complexity and amortised cost (dynamic array append is amortised O(1)).',
      ],
      [['What is the complexity of looking up a key in a hash map?', 'Average O(1), worst O(n) with many collisions. Good hash functions and resizing keep it O(1) in practice.']],
      null,
      { lab: 'bigo', mcq: ['Binary search is…', ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], 1] }),

    c('data-structures', 'Core data structures', 'beginner',
      'Arrays, linked lists, stacks, queues, hash maps, trees, heaps and graphs, with the trade-offs of each.',
      [
        'Array: O(1) index, O(n) insert middle. Linked list: O(1) insert at known node, O(n) search.',
        'Hash map: fast average lookup. Heap: fast min/max (priority queues). BST/balanced trees: ordered O(log n).',
        'Graphs model networks and dependencies; traverse with BFS (shortest path unweighted) or DFS.',
        'Pick the structure by the operations you need most.',
      ],
      [['When would you use a stack vs a queue?', 'Stack (LIFO) for undo, DFS, parsing and call stacks. Queue (FIFO) for BFS, task scheduling and buffering.']],
      `const seen = new Set(); const q = [start]
while (q.length) { const n = q.shift(); if (seen.has(n)) continue; seen.add(n); q.push(...graph[n]) }`,
      { mcq: ['Which structure is ideal for a priority queue?', ['Heap', 'Stack', 'Linked list', 'Array only'], 0] }),

    c('sorting-search', 'Sorting and searching', 'intermediate',
      'Know when to use which sort and why comparison sorts are bounded by O(n log n).',
      [
        'Bubble/insertion/selection: O(n²), simple. Merge sort: O(n log n) stable, extra memory. Quicksort: O(n log n) average, in-place.',
        'Binary search needs sorted data: O(log n).',
        'Built-in sorts (Timsort) are usually the right choice.',
      ],
      [['Quicksort vs merge sort?', 'Quicksort is in-place with great cache behaviour but O(n²) worst case with bad pivots. Merge sort guarantees O(n log n) and is stable but needs O(n) extra space.']],
      null,
      { lab: 'sorting', mcq: ['Which sort is stable and always O(n log n)?', ['Merge sort', 'Quicksort', 'Bubble sort', 'Selection sort'], 0] }),

    c('recursion-dp', 'Recursion, dynamic programming and patterns', 'advanced',
      'Break problems into subproblems; cache overlapping work. Most interview problems fit a few patterns.',
      [
        'Recursion needs a base case; watch the stack depth.',
        'DP = recursion + memoisation (top-down) or table filling (bottom-up).',
        'Patterns: two pointers, sliding window, binary search on answer, BFS/DFS, backtracking, greedy.',
      ],
      [['How do you recognise a DP problem?', 'Overlapping subproblems and optimal substructure: a naive recursion recomputes the same states. Define the state, the transition and the base case, then memoise.']],
      `const fib = (n, memo = {}) => n < 2 ? n : memo[n] ??= fib(n-1, memo) + fib(n-2, memo)`,
      { mcq: ['Memoisation avoids…', ['Recomputing subproblems', 'Base cases', 'Recursion', 'Memory use'], 0] }),

    c('os-processes', 'Operating systems: processes, threads, memory', 'intermediate',
      'The OS schedules processes/threads, manages virtual memory and file I/O.',
      [
        'Process: isolated memory. Thread: shares memory with siblings, cheaper to create, needs synchronisation.',
        'Virtual memory gives each process its own address space; paging moves data to disk.',
        'Context switches cost time; I/O multiplexing (epoll) lets one thread handle many sockets.',
      ],
      [['Process vs thread?', 'A process has its own address space and resources; threads in a process share memory and run concurrently. Threads are lighter but shared state requires locks.']],
      null,
      { mcq: ['Threads of one process share…', ['Memory', 'Nothing', 'CPU registers', 'Stack'], 0] }),

    c('networking', 'Networking: TCP/UDP, TLS, DNS, HTTP evolution', 'intermediate',
      'The layers under every web request. Understand reliability, latency and handshakes.',
      [
        'TCP: reliable, ordered, congestion-controlled. UDP: unordered, low overhead (QUIC, video, games).',
        'Layers: link, IP, transport, application. NAT, ports, sockets.',
        'Latency is dominated by round trips; TLS 1.3 and HTTP/3 cut them.',
        'WebSockets for bidirectional realtime; SSE for server push.',
      ],
      [['TCP vs UDP?', 'TCP guarantees delivery and order with handshakes and retransmission; UDP is connectionless, faster and lets the application decide about loss. Pick TCP for web APIs, UDP for realtime media or custom protocols like QUIC.']],
      null,
      { lab: 'journey', mcq: ['Which protocol is connectionless?', ['UDP', 'TCP', 'HTTP/1.1', 'TLS'], 0] }),

    c('compilers-paradigms', 'Compilers, interpreters and paradigms', 'advanced',
      'How code becomes execution (lex → parse → AST → bytecode/machine code) and the major programming paradigms.',
      [
        'Transpilers (Babel/TS) transform ASTs; bundlers analyse the module graph.',
        'JIT compilers optimise at runtime; AOT compile ahead of time.',
        'Paradigms: imperative, OO, functional (pure functions, immutability), declarative. JS supports all.',
      ],
      [['Why does understanding ASTs help a web developer?', 'Linters, formatters, Babel/TypeScript, codemods and bundlers all operate on ASTs, so you can write custom lint rules or automated refactors.']],
      null,
      { mcq: ['An AST is…', ['A tree representation of code', 'A server type', 'A CSS file', 'A network packet'], 0] }),
  ],
}
