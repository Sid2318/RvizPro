// Pattern-recognition map for DSA: "if you SEE this → THINK this technique".
// Each rule's `doc` is a key into DSA_DOCS (dsaDocs.js) so clicking the technique
// opens its diagram + pseudocode. `note` is the fallback explanation shown when
// there is no full doc. Rendered by DsaMindMap as: Root → Group → Cue → Technique.

export const DSA_PATTERNS = [
  {
    group: 'Arrays & Strings', icon: '📦', color: '#14b8a6',
    rules: [
      { see: 'Sorted array + find a pair with a target sum', think: 'Two pointers (converge)', doc: 'Sorted array + pair/target sum' },
      { see: 'Longest / shortest substring or subarray with a constraint', think: 'Sliding window (variable)', doc: 'Longest/shortest contiguous substring or subarray' },
      { see: 'Max / average of every fixed window of size k', think: 'Fixed sliding window', doc: 'Longest/shortest contiguous substring or subarray', note: 'Keep a running sum; add the new element, drop the one leaving the window.' },
      { see: 'Many range-sum queries on a static array', think: 'Prefix sums', doc: 'Many range-sum queries' },
      { see: 'Count subarrays with sum = k (negatives allowed)', think: 'Prefix sum + hashmap', doc: 'Many range-sum queries', note: 'Store counts of each prefix sum; for each i add count[prefix - k].' },
      { see: 'Maximum-sum contiguous subarray', think: "Kadane's algorithm", doc: 'Maximum sum contiguous subarray' },
      { see: 'Remove / move / dedup elements in place', think: 'Slow & fast pointers', doc: 'Fast & slow pointers', note: 'Slow marks the write position; fast scans; copy only elements to keep.' },
      { see: 'Palindromic substrings', think: 'Expand around center', note: 'Treat each index (and each gap) as a center; expand while s[l]==s[r]. O(n²).' },
    ],
  },
  {
    group: 'Searching & Optimization', icon: '🔍', color: '#0ea5e9',
    rules: [
      { see: 'Sorted array, locate a value', think: 'Binary search', doc: 'Binary search' },
      { see: 'Minimize / maximize X where feasible(X) is monotonic', think: 'Binary search on the answer', doc: 'Binary search on answer' },
      { see: 'Search in a rotated sorted array', think: 'Binary search on the sorted half', doc: 'Rotated array' },
      { see: 'First index with a[i] ≥ target', think: 'lower_bound (bisect_left)', doc: 'Binary search', note: 'Binary search variant: on a[mid] ≥ target move hi = mid, else lo = mid+1.' },
      { see: 'Need the k largest / smallest from a stream', think: 'Heap (priority queue)', doc: 'Heap', note: 'Keep a size-k heap: for k-largest use a min-heap, pop when it exceeds k.' },
    ],
  },
  {
    group: 'Sorting', icon: '🔃', color: '#6366f1',
    rules: [
      { see: 'Need a stable, guaranteed O(n log n) sort', think: 'Merge sort', doc: 'Merge' },
      { see: 'Fastest average in-place sort', think: 'Quick sort', doc: 'Quick' },
      { see: 'O(1) extra space, guaranteed n log n', think: 'Heap sort', doc: 'Heap' },
      { see: 'Small integer keys in a known range', think: 'Counting sort', doc: 'Counting' },
      { see: 'Tiny or nearly-sorted input', think: 'Insertion sort', doc: 'Insertion' },
    ],
  },
  {
    group: 'Linked Lists', icon: '🔗', color: '#22c55e',
    rules: [
      { see: 'Detect a loop in a linked list', think: "Floyd's fast & slow pointers", doc: 'Fast & slow pointers' },
      { see: 'Find the middle node in one pass', think: 'Fast & slow pointers', doc: 'Fast & slow pointers', note: 'When fast reaches the end, slow sits at the middle.' },
      { see: 'Reverse a list or sublist', think: 'Iterative pointer reversal', note: 'Walk with prev/cur/next, flipping cur.next = prev each step. O(n), O(1).' },
      { see: 'Merge sorted lists', think: 'Two-pointer merge (or min-heap for k)', doc: 'Merge', note: 'Repeatedly attach the smaller head; a k-way merge uses a size-k min-heap.' },
    ],
  },
  {
    group: 'Stacks & Queues', icon: '🥞', color: '#f59e0b',
    rules: [
      { see: 'Matching brackets / undo / backtrack', think: 'Stack (LIFO)', note: 'Push on open, pop & check on close; empty at the end means balanced.' },
      { see: 'Next greater / smaller element or spans', think: 'Monotonic stack', doc: 'Monotonic stack' },
      { see: 'Sliding-window maximum / minimum', think: 'Monotonic deque', doc: 'Monotonic stack', note: 'Keep a deque of indices in decreasing value; front is the window max.' },
      { see: 'Process level by level / shortest hops', think: 'Queue (BFS)', doc: 'BFS', note: 'FIFO queue expands one layer at a time.' },
    ],
  },
  {
    group: 'Trees', icon: '🌳', color: '#16a34a',
    rules: [
      { see: 'Need sorted order out of a BST', think: 'Inorder traversal', doc: 'Traversals', note: 'Left → node → right yields ascending order for a BST.' },
      { see: 'Level order / shortest path in a tree', think: 'BFS (level order)', doc: 'Traversals', note: 'Use a queue; process one depth per round.' },
      { see: 'Explore paths or aggregate subtrees', think: 'DFS (pre / post order)', doc: 'Traversals' },
      { see: 'Search / insert in an ordered tree', think: 'BST operations', doc: 'BST ops' },
      { see: 'Longest path between any two nodes', think: 'DFS diameter (combine heights)', note: 'At each node, answer = max(left height + right height); return height upward.' },
    ],
  },
  {
    group: 'Graphs', icon: '🕸️', color: '#a855f7',
    rules: [
      { see: 'Shortest path in an unweighted graph', think: 'BFS', doc: 'BFS' },
      { see: 'Shortest path with non-negative weights', think: "Dijkstra", doc: 'Dijkstra' },
      { see: 'Connected components / "same group?"', think: 'Union-Find (DSU)', doc: 'Union-Find (DSU)' },
      { see: 'Order tasks with dependencies', think: 'Topological sort', doc: 'Topological sort' },
      { see: 'Flood a grid / count islands / maze', think: 'DFS or BFS on the grid', doc: 'DFS', note: 'Treat each cell as a node with up/down/left/right edges; mark visited.' },
      { see: 'Detect a cycle in a graph', think: 'DFS colors (or DSU for undirected)', doc: 'DFS', note: 'White/grey/black coloring: a back-edge to a grey node is a cycle.' },
    ],
  },
  {
    group: 'Dynamic Programming', icon: '🧠', color: '#ec4899',
    rules: [
      { see: 'Overlapping subproblems + optimal substructure', think: 'Memoize, then tabulate', note: 'Define the state, the transition, and base cases; cache results to avoid recompute.' },
      { see: 'Pick items under a capacity, each once', think: '0/1 knapsack', doc: '0/1 knapsack' },
      { see: 'Longest increasing subsequence', think: 'Patience sort / DP', doc: 'LIS' },
      { see: 'Similarity between two sequences', think: 'Longest common subsequence', doc: 'LCS' },
      { see: 'Min edits to turn A into B', think: 'Edit distance', doc: 'Edit distance' },
      { see: 'Count paths / min cost in a grid', think: 'Grid DP', note: 'dp[i][j] = cell + min(dp[i-1][j], dp[i][j-1]); fill row by row.' },
    ],
  },
  {
    group: 'Greedy & Backtracking', icon: '🪙', color: '#eab308',
    rules: [
      { see: 'Max non-overlapping intervals / meetings', think: 'Activity selection (greedy)', note: 'Sort by end time; keep an interval if it starts after the last kept one ends.' },
      { see: 'All subsets / permutations / N-Queens', think: 'Backtracking (DFS + undo)', note: 'Choose → recurse → un-choose; prune invalid branches early.' },
      { see: 'Local best choice seems to work', think: 'Greedy (prove by exchange argument)', note: 'Show no swap of your choice for another improves the result.' },
    ],
  },
  {
    group: 'Math & Bits', icon: '🧮', color: '#06b6d4',
    rules: [
      { see: 'All primes up to N', think: 'Sieve of Eratosthenes', doc: 'Sieve of Eratosthenes' },
      { see: 'Simplify a fraction / common factor', think: "Euclid's GCD", doc: 'GCD (Euclid)' },
      { see: 'Every element appears twice except one', think: 'XOR everything', note: 'a ^ a = 0, so XOR of all leaves only the unique element.' },
      { see: 'Check power of two / count set bits', think: 'Bit tricks: n & (n-1)', note: 'n & (n-1) clears the lowest set bit; == 0 means power of two.' },
    ],
  },
];
