// Real C++ solutions pulled verbatim from github.com/Sid2318/DSA (imported with
// Vite's ?raw so nothing is escaped/mangled). Attached to the matching doc below
// as `code` and shown in the modal in place of generic pseudocode.
import c_binary_search from './dsa-code/binary_search.cpp?raw';
import c_bs_on_answer from './dsa-code/bs_on_answer.cpp?raw';
import c_rotated_array from './dsa-code/rotated_array.cpp?raw';
import c_sliding_window from './dsa-code/sliding_window.cpp?raw';
import c_prefix_sum from './dsa-code/prefix_sum.cpp?raw';
import c_tree_traversal from './dsa-code/tree_traversal.cpp?raw';
import c_bst_ops from './dsa-code/bst_ops.cpp?raw';
import c_bfs from './dsa-code/bfs.cpp?raw';
import c_dfs from './dsa-code/dfs.cpp?raw';
import c_dijkstra from './dsa-code/dijkstra.cpp?raw';
import c_dsu from './dsa-code/dsu.cpp?raw';
import c_topo_sort from './dsa-code/topo_sort.cpp?raw';
import c_knapsack from './dsa-code/knapsack.cpp?raw';
import c_lis from './dsa-code/lis.cpp?raw';
import c_lcs from './dsa-code/lcs.cpp?raw';
import c_edit_distance from './dsa-code/edit_distance.cpp?raw';
import c_monotonic_stack from './dsa-code/monotonic_stack.cpp?raw';
import c_gcd from './dsa-code/gcd.cpp?raw';
import c_heap from './dsa-code/heap.cpp?raw';
import c_expand_center from './dsa-code/expand_center.cpp?raw';

const GH = 'https://github.com/Sid2318/DSA/blob/main/';
// doc key -> { code, file (original repo path for display + link) }
const CODE = {
  'Binary search': { code: c_binary_search, file: 'binary_Search/BS on 1D Array/implementation.cpp' },
  'Binary search on answer': { code: c_bs_on_answer, file: 'basicFunctions/binarySearchLogics.cpp' },
  'Rotated array': { code: c_rotated_array, file: 'binary_Search/BS on 1D Array/SearchinRotatedSortedArray.cpp' },
  'Longest/shortest contiguous substring or subarray': { code: c_sliding_window, file: 'sliding window/patterns.cpp' },
  'Many range-sum queries': { code: c_prefix_sum, file: 'prefixSum/Subarray_Sum_Equals_K.cpp' },
  'Traversals': { code: c_tree_traversal, file: 'tree/traversal.cpp' },
  'BST ops': { code: c_bst_ops, file: 'tree/operations_and_views.cpp' },
  'BFS': { code: c_bfs, file: 'graph/BFS.cpp' },
  'DFS': { code: c_dfs, file: 'graph/DFS.cpp' },
  'Dijkstra': { code: c_dijkstra, file: 'graph/shortestPath/Dijkstras_Algorithm.cpp' },
  'Union-Find (DSU)': { code: c_dsu, file: 'graph/Disjoint Set/Union_by_Rank_and_Size.cpp' },
  'Topological sort': { code: c_topo_sort, file: 'graph/topological/Kahns_topological_Sort_BFS.cpp' },
  '0/1 knapsack': { code: c_knapsack, file: 'dynamic Programming/DP on SubSequence/knapsack/1_Knapsack.cpp' },
  'LIS': { code: c_lis, file: 'dynamic Programming/DP on LIS/Longest_Increasing_Subsequence.cpp' },
  'LCS': { code: c_lcs, file: 'dynamic Programming/DP on String/Longest_Common_SubSequnece_Print.cpp' },
  'Edit distance': { code: c_edit_distance, file: 'dynamic Programming/DP on String/string matching/Edit_Distance.cpp' },
  'Monotonic stack': { code: c_monotonic_stack, file: 'Stack&queue/MonotonicStack.cpp' },
  'GCD (Euclid)': { code: c_gcd, file: 'basicFunctions/lcm_and_gd.cpp' },
  'Heap': { code: c_heap, file: 'heap/Min_heap_and_Max_heap.cpp' },
  'Expand around center': { code: c_expand_center, file: 'strings/ExpandAroundCenter.cpp' },
};

// Rich documentation for flagship DSA topics, keyed by the exact cheat-sheet
// item name (first cell of each [key, value] row). When a cheat-sheet row has a
// matching entry here, SubjectCheat makes it clickable and opens DsaDocModal,
// which renders the idea, complexity, an ASCII visualization/diagram and
// pseudocode. Rows without an entry render as plain (non-clickable) text.
//
// Shape:
//   { icon, title, tagline, complexity:[[k,v]...], idea, diagram, pseudo, steps:[] }
// `diagram` and `pseudo` are shown in <pre> blocks, so keep them pre-formatted.

export const DSA_DOCS = {
  /* ───────────────────────── Sorting ───────────────────────── */
  Bubble: {
    icon: '🫧', title: 'Bubble Sort', tagline: 'Swap adjacent out-of-order pairs; the largest "bubbles" to the end each pass.',
    complexity: [['Best', 'O(n)'], ['Avg/Worst', 'O(n²)'], ['Space', 'O(1)'], ['Stable', 'Yes']],
    idea: 'Repeatedly walk the array swapping any neighbour pair that is out of order. After pass k, the last k elements are sorted. Stop early if a full pass makes no swap.',
    diagram:
`pass 1:  [5 1 4 2 8]
          ^-^            5>1 swap -> [1 5 4 2 8]
            ^-^          5>4 swap -> [1 4 5 2 8]
              ^-^        5>2 swap -> [1 4 2 5 8]
                ^-^      5<8 ok    -> [1 4 2 5|8]  (8 locked)
pass 2:  [1 4 2 5|8] -> [1 2 4 5|8]
done (no swaps) -> [1 2 4 5 8]`,
    pseudo:
`bubble(a):
  n = len(a)
  for i in 0..n-1:
      swapped = false
      for j in 0..n-i-2:
          if a[j] > a[j+1]:
              swap(a[j], a[j+1])
              swapped = true
      if not swapped: break   # already sorted`,
    steps: ['Compare each adjacent pair left to right.', 'Swap when left > right — big values drift rightward.', 'After each pass the tail is sorted; shrink the range.', 'A pass with zero swaps means done.'],
  },
  Selection: {
    icon: '🎯', title: 'Selection Sort', tagline: 'Pick the minimum of the unsorted part and place it next.',
    complexity: [['All cases', 'O(n²)'], ['Space', 'O(1)'], ['Swaps', '≤ n-1'], ['Stable', 'No']],
    idea: 'Keep a sorted prefix. Each step scan the remaining elements for the minimum and swap it into the first unsorted slot. Few swaps, but always n² comparisons.',
    diagram:
`[ 64  25  12  22  11 ]
  find min(=11) -> swap with pos0
[ 11 |25  12  22  64 ]
  find min(=12) -> swap with pos1
[ 11  12 |25  22  64 ]
[ 11  12  22 |25  64 ]  -> sorted`,
    pseudo:
`selection(a):
  for i in 0..n-1:
      m = i
      for j in i+1..n-1:
          if a[j] < a[m]: m = j
      swap(a[i], a[m])`,
    steps: ['Treat a[0..i-1] as the sorted prefix.', 'Scan a[i..] for the smallest element.', 'Swap it into position i.', 'Repeat — minimizes number of swaps.'],
  },
  Insertion: {
    icon: '🃏', title: 'Insertion Sort', tagline: 'Grow a sorted prefix by inserting each new item into place.',
    complexity: [['Best', 'O(n)'], ['Avg/Worst', 'O(n²)'], ['Space', 'O(1)'], ['Stable', 'Yes']],
    idea: 'Like sorting a hand of cards: take the next element and shift larger sorted elements right until it fits. Excellent on small or nearly-sorted inputs.',
    diagram:
`sorted|unsorted
[ 3 ]| 1  4  2
pick 1 -> shift 3 right -> [ 1  3 ]| 4  2
pick 4 -> fits          -> [ 1  3  4 ]| 2
pick 2 -> shift 4,3     -> [ 1  2  3  4 ]`,
    pseudo:
`insertion(a):
  for i in 1..n-1:
      key = a[i]; j = i-1
      while j >= 0 and a[j] > key:
          a[j+1] = a[j]; j -= 1
      a[j+1] = key`,
    steps: ['Prefix a[0..i-1] stays sorted.', 'Hold a[i] as the key.', 'Shift larger prefix elements one slot right.', 'Drop the key into the gap.'],
  },
  Merge: {
    icon: '🔀', title: 'Merge Sort', tagline: 'Divide in half, sort each half, merge the two sorted halves.',
    complexity: [['All cases', 'O(n log n)'], ['Space', 'O(n)'], ['Stable', 'Yes']],
    idea: 'Classic divide & conquer. Split until single elements (trivially sorted), then merge pairs of sorted runs by repeatedly taking the smaller front element. Guaranteed n log n, stable.',
    diagram:
`        [38 27 43 3 9 82 10]
        /                  \\
   [38 27 43]            [3 9 82 10]
    /     \\               /      \\
 [38]  [27 43]        [3 9]    [82 10]
          merge  ...  merge      merge
        [27 38 43]           [3 9 10 82]
              \\     merge     /
         [3 9 10 27 38 43 82]`,
    pseudo:
`msort(a):
  if len(a) <= 1: return a
  mid = len(a)//2
  L = msort(a[:mid]); R = msort(a[mid:])
  return merge(L, R)

merge(L, R):
  out = []; i = j = 0
  while i<len(L) and j<len(R):
      if L[i] <= R[j]: out.append(L[i]); i+=1
      else:            out.append(R[j]); j+=1
  return out + L[i:] + R[j:]`,
    steps: ['Recursively split the array into halves.', 'Base case: a run of length ≤ 1 is sorted.', 'Merge two sorted runs with a two-pointer scan.', '≤ keeps equal keys in order → stable.'],
  },
  Quick: {
    icon: '⚡', title: 'Quick Sort', tagline: 'Partition around a pivot, recurse on each side.',
    complexity: [['Avg', 'O(n log n)'], ['Worst', 'O(n²)'], ['Space', 'O(log n)'], ['Stable', 'No']],
    idea: 'Choose a pivot, partition so smaller elements go left and larger go right, then sort the two partitions. Fastest in practice; worst case on already-sorted input with a bad pivot (mitigate with random/median pivot).',
    diagram:
`pivot = 7
[ 2  8  7  1  3  5  6  |4 ]   (Lomuto, pivot=last=4)
 partition around 4:
[ 2  1  3 |4| 8  7  5  6 ]
   sort left        sort right
[1 2 3]            [5 6 7 8]
=> [1 2 3 4 5 6 7 8]`,
    pseudo:
`quick(a, lo, hi):
  if lo >= hi: return
  p = partition(a, lo, hi)
  quick(a, lo, p-1)
  quick(a, p+1, hi)

partition(a, lo, hi):      # Lomuto
  pivot = a[hi]; i = lo
  for j in lo..hi-1:
      if a[j] < pivot:
          swap(a[i], a[j]); i += 1
  swap(a[i], a[hi]); return i`,
    steps: ['Pick a pivot (random/median avoids worst case).', 'Partition: smaller left, larger right.', 'Pivot is now in final position.', 'Recurse on both sides.'],
  },
  Heap: {
    icon: '⛰️', title: 'Heap Sort', tagline: 'Build a max-heap, repeatedly pop the max to the end.',
    complexity: [['All cases', 'O(n log n)'], ['Space', 'O(1)'], ['Stable', 'No']],
    idea: 'Heapify the array into a max-heap, then swap the root (max) with the last slot, shrink the heap, and sift the new root down. In-place with no extra memory. (Also the shape of a priority queue.)',
    diagram:
`array as binary heap (max-heap):
            9
          /   \\
         5     6
        / \\   /
       1  3  4
pop 9 -> swap root/last, shrink, sift-down
=> sorted tail grows: [.. | 9]`,
    pseudo:
`heapsort(a):
  build_max_heap(a)
  for end in n-1 .. 1:
      swap(a[0], a[end])        # max to the back
      sift_down(a, 0, end)      # restore heap on a[0..end-1]

sift_down(a, i, size):
  while 2i+1 < size:
      c = larger_child(i)
      if a[i] >= a[c]: break
      swap(a[i], a[c]); i = c`,
    steps: ['Build a max-heap bottom-up (O(n)).', 'Swap root with the last heap slot.', 'Shrink heap size by one.', 'Sift the new root down; repeat.'],
  },
  Counting: {
    icon: '🔢', title: 'Counting Sort', tagline: 'Count occurrences of each key, then emit in order.',
    complexity: [['Time', 'O(n + k)'], ['Space', 'O(n + k)'], ['Stable', 'Yes']],
    idea: 'For small integer keys in [0, k): count how many of each value, take a prefix sum to find output positions, then place each element. Not comparison-based — beats n log n when k is small.',
    diagram:
`a = [1 4 1 2 1]      k = 5
counts:  0:0 1:3 2:1 3:0 4:1
prefix:  [0 0 3 4 4 5]  (start index per value)
place -> [1 1 1 2 4]`,
    pseudo:
`counting(a, k):
  count = [0]*k
  for x in a: count[x] += 1
  for v in 1..k-1: count[v] += count[v-1]   # prefix
  out = [0]*len(a)
  for x in reversed(a):      # reverse keeps it stable
      count[x] -= 1
      out[count[x]] = x
  return out`,
    steps: ['Tally each value into a count array.', 'Prefix-sum counts → final positions.', 'Scan input in reverse, placing by position.', 'Reverse scan preserves stability.'],
  },

  /* ───────────────────────── Searching ───────────────────────── */
  'Binary search': {
    icon: '🔍', title: 'Binary Search', tagline: 'Halve a sorted range until the target is found.',
    complexity: [['Time', 'O(log n)'], ['Space', 'O(1)'], ['Requires', 'sorted']],
    idea: 'Compare the target to the middle element. If equal, done; if smaller, discard the right half; if larger, discard the left. Each step halves the range.',
    diagram:
`target = 7
[ 1  3  5  7  9 11 13 ]
  lo        mid        hi     mid=7? ... suppose mid=7 -> found
if target < mid: hi = mid-1
if target > mid: lo = mid+1
range halves every step: 7 -> 3 -> 1`,
    pseudo:
`bsearch(a, t):
  lo = 0; hi = len(a)-1
  while lo <= hi:
      mid = lo + (hi-lo)//2       # avoids overflow
      if a[mid] == t: return mid
      if a[mid] < t:  lo = mid+1
      else:           hi = mid-1
  return -1`,
    steps: ['Maintain a [lo, hi] candidate range.', 'Probe the midpoint.', 'Discard the half that cannot contain t.', 'Stop when found or range empties.'],
  },
  'Binary search on answer': {
    icon: '🎚️', title: 'Binary Search on the Answer', tagline: 'Binary-search the value space when feasibility is monotonic.',
    complexity: [['Time', 'O(n log range)'], ['Needs', 'monotone predicate']],
    idea: 'When "is X feasible?" flips from false→true exactly once as X grows (monotonic), binary-search over X instead of the array. Classic for "minimum capacity / max distance" problems.',
    diagram:
`feasible(x):  F F F F T T T T
                      ^ first true = the answer
lo .............. hi
      mid -> feasible? yes -> hi = mid
                      no  -> lo = mid+1`,
    pseudo:
`search_answer(lo, hi):
  while lo < hi:
      mid = lo + (hi-lo)//2
      if feasible(mid): hi = mid       # mid might be the answer
      else:             lo = mid+1
  return lo    # smallest feasible value`,
    steps: ['Identify the monotone predicate feasible(x).', 'Set lo/hi to the value range (not indices).', 'Shrink toward the first feasible value.', 'Return lo.'],
  },
  'Rotated array': {
    icon: '🔄', title: 'Search in Rotated Sorted Array', tagline: 'One half is always sorted — binary-search that half.',
    complexity: [['Time', 'O(log n)'], ['Space', 'O(1)']],
    idea: 'A rotated sorted array splits into two sorted runs. At each mid, exactly one side (lo..mid or mid..hi) is sorted; check whether the target lies within that sorted side and recurse accordingly.',
    diagram:
`[ 4  5  6  7  0  1  2 ]   target = 0
         mid=7
 left [4..7] sorted, right [0..2] sorted
 is target in sorted-left range? no -> go right
[ ...  0  1  2 ]  -> found`,
    pseudo:
`search(a, t):
  lo=0; hi=len(a)-1
  while lo<=hi:
      mid=(lo+hi)//2
      if a[mid]==t: return mid
      if a[lo] <= a[mid]:            # left half sorted
          if a[lo] <= t < a[mid]: hi=mid-1
          else: lo=mid+1
      else:                          # right half sorted
          if a[mid] < t <= a[hi]: lo=mid+1
          else: hi=mid-1
  return -1`,
    steps: ['Find which half is sorted via a[lo] ≤ a[mid].', 'Test if the target is inside that sorted half.', 'Move into it, else into the other half.', 'Standard binary-search shrink.'],
  },

  /* ─────────────────── Patterns ─────────────────── */
  'Sorted array + pair/target sum': {
    icon: '👉👈', title: 'Two Pointers', tagline: 'Converge two ends toward a target on a sorted array.',
    complexity: [['Time', 'O(n)'], ['Space', 'O(1)']],
    idea: 'With the array sorted, a left and right pointer bracket the search. If the sum is too small move left up; too big move right down. Replaces an O(n²) double loop.',
    diagram:
`target = 10
[ 1  3  4  6  8  9 ]
  l                r   1+9=10  -> found!
if sum < target: l++
if sum > target: r--`,
    pseudo:
`two_sum_sorted(a, t):
  l = 0; r = len(a)-1
  while l < r:
      s = a[l] + a[r]
      if s == t: return (l, r)
      if s < t:  l += 1
      else:      r -= 1
  return None`,
    steps: ['Sort if not already sorted.', 'Start pointers at both ends.', 'Shrink the window based on sum vs target.', 'Meet in the middle in one pass.'],
  },
  'Longest/shortest contiguous substring or subarray': {
    icon: '🪟', title: 'Sliding Window', tagline: 'Expand/shrink a window to maintain a constraint.',
    complexity: [['Time', 'O(n)'], ['Space', 'O(k)']],
    idea: 'Grow the window by moving right; when the constraint breaks, shrink from the left until valid again. Each index enters and leaves the window once → linear.',
    diagram:
`"abcabcbb"  longest substring, no repeat
 [a b c] a b c b b   window valid
    shrink when dup:
 a [b c a] b c b b
answer = max window length = 3`,
    pseudo:
`longest(s):
  seen = {}; l = 0; best = 0
  for r in 0..len(s)-1:
      if s[r] in seen and seen[s[r]] >= l:
          l = seen[s[r]] + 1        # jump past the dup
      seen[s[r]] = r
      best = max(best, r-l+1)
  return best`,
    steps: ['Extend the right edge one step.', 'If the window violates the rule, advance left.', 'Track the best valid window seen.', 'Each element processed O(1) amortized.'],
  },
  'Many range-sum queries': {
    icon: '➕', title: 'Prefix Sums', tagline: 'Precompute cumulative sums for O(1) range queries.',
    complexity: [['Build', 'O(n)'], ['Query', 'O(1)']],
    idea: 'Build P where P[i] = a[0]+…+a[i-1]. Then sum(l..r) = P[r+1] − P[l] in constant time. Foundation for subarray-sum tricks.',
    diagram:
`a =    [ 2  4  1  3  5 ]
P = [0  2  6  7 10 15 ]
sum(1..3) = P[4]-P[1] = 10-2 = 8
            (4+1+3)`,
    pseudo:
`build(a):
  P = [0]*(n+1)
  for i in 0..n-1: P[i+1] = P[i] + a[i]
  return P

range_sum(P, l, r):   # inclusive
  return P[r+1] - P[l]`,
    steps: ['Compute a running cumulative array P.', 'P[i] = sum of first i elements.', 'Answer any range with one subtraction.', 'Extends to 2D and prefix XOR/count.'],
  },
  'Maximum sum contiguous subarray': {
    icon: '📈', title: "Kadane's Algorithm", tagline: 'Track the best subarray ending at each index.',
    complexity: [['Time', 'O(n)'], ['Space', 'O(1)']],
    idea: 'At each element decide: extend the running sum or restart from here. The best-ending-here is max(x, cur+x); the global answer is the max over all positions.',
    diagram:
`a = [-2  1  -3  4  -1  2  1  -5  4]
cur: -2  1  -2  4   3  5  6   1  5
best:-2  1   1  4   4  5  6   6  6   -> 6  (subarray [4,-1,2,1])`,
    pseudo:
`kadane(a):
  best = cur = a[0]
  for x in a[1:]:
      cur = max(x, cur + x)   # extend or restart
      best = max(best, cur)
  return best`,
    steps: ['cur = best sum of a subarray ending here.', 'Either extend previous or start fresh at x.', 'best = running maximum of cur.', 'One pass, constant memory.'],
  },

  /* ─────────────────── Trees ─────────────────── */
  Traversals: {
    icon: '🌳', title: 'Tree Traversals', tagline: 'DFS orders (pre/in/post) and BFS level-order.',
    complexity: [['Time', 'O(n)'], ['Space', 'O(h) DFS / O(w) BFS']],
    idea: 'Pre = node before children; In = left, node, right (sorted for a BST); Post = children before node; Level-order visits depth by depth using a queue.',
    diagram:
`        1
       / \\
      2   3
     / \\
    4   5
pre  : 1 2 4 5 3
in   : 4 2 5 1 3
post : 4 5 2 3 1
level: 1 | 2 3 | 4 5`,
    pseudo:
`inorder(node):
  if node is None: return
  inorder(node.left)
  visit(node)
  inorder(node.right)

levelorder(root):          # BFS
  q = [root]
  while q:
      n = q.pop(0); visit(n)
      if n.left:  q.append(n.left)
      if n.right: q.append(n.right)`,
    steps: ['Pre/in/post differ only in when you visit the node.', 'Inorder of a BST yields sorted order.', 'Level-order uses a FIFO queue.', 'Recursion depth = tree height.'],
  },
  'BST ops': {
    icon: '🔎', title: 'Binary Search Tree', tagline: 'Ordered tree: left < node < right; ops are O(height).',
    complexity: [['Balanced', 'O(log n)'], ['Skewed', 'O(n)']],
    idea: 'Every left subtree is smaller and right subtree larger, so search/insert walk one root-to-leaf path. Delete handles 0/1/2 children (replace by inorder successor). Keep it balanced (AVL/RB) to guarantee log n.',
    diagram:
`search 6:
        8
       / \\
      3   10
     / \\    \\
    1   6    14
 8>6 go left, 3<6 go right -> 6 found
(each step prunes a whole subtree)`,
    pseudo:
`search(node, t):
  while node:
      if t == node.val: return node
      node = node.left if t < node.val else node.right
  return None

insert(node, t):
  if node is None: return Node(t)
  if t < node.val: node.left  = insert(node.left,  t)
  else:            node.right = insert(node.right, t)
  return node`,
    steps: ['Compare target to current node.', 'Go left if smaller, right if larger.', 'Insert as a new leaf at the empty spot.', 'Delete: swap with inorder successor.'],
  },

  /* ─────────────────── Graphs ─────────────────── */
  BFS: {
    icon: '🌊', title: 'Breadth-First Search', tagline: 'Explore level by level with a queue — shortest hops.',
    complexity: [['Time', 'O(V + E)'], ['Space', 'O(V)']],
    idea: 'Visit the start, then all neighbours, then their neighbours. A FIFO queue plus a visited set. On unweighted graphs BFS finds the shortest path (fewest edges).',
    diagram:
`start A:
A - B - D
|       |
C ------+
queue: [A] -> [B,C] -> [C,D] -> [D] -> []
order: A B C D   (dist: A0 B1 C1 D2)`,
    pseudo:
`bfs(start):
  q = deque([start]); seen = {start}
  while q:
      u = q.popleft()
      for v in adj[u]:
          if v not in seen:
              seen.add(v); q.append(v)
              dist[v] = dist[u] + 1`,
    steps: ['Enqueue the source; mark it seen.', 'Pop front, enqueue unseen neighbours.', 'Mark on enqueue (not on pop) to avoid dupes.', 'Distances grow by one per layer.'],
  },
  DFS: {
    icon: '🕳️', title: 'Depth-First Search', tagline: 'Go as deep as possible, then backtrack.',
    complexity: [['Time', 'O(V + E)'], ['Space', 'O(V)']],
    idea: 'Follow one path to its end before exploring alternatives, using recursion (implicit stack) or an explicit stack. Basis for cycle detection, topological sort, connected components.',
    diagram:
`A
├─ B ── D
└─ C
visit A -> B -> D (dead end, back) -> C
order: A B D C`,
    pseudo:
`dfs(u):
  seen.add(u); visit(u)
  for v in adj[u]:
      if v not in seen:
          dfs(v)

# iterative
dfs_iter(s):
  st = [s]
  while st:
      u = st.pop()
      if u in seen: continue
      seen.add(u)
      for v in adj[u]: st.append(v)`,
    steps: ['Mark the current node visited.', 'Recurse into each unvisited neighbour.', 'Backtrack when stuck.', 'Recursion depth can hit O(V) — watch stack limits.'],
  },
  Dijkstra: {
    icon: '🛣️', title: "Dijkstra's Shortest Path", tagline: 'Greedy shortest paths with a min-heap (non-negative weights).',
    complexity: [['Time', 'O((V+E) log V)'], ['Needs', 'weights ≥ 0']],
    idea: 'Always expand the closest unfinalized node (min-heap). Relax its edges to improve neighbour distances. Fails with negative edges (use Bellman-Ford there).',
    diagram:
`      2      3
  A ----> B ----> C
   \\5          ^
    \\        1/
      ------> D
dist: A0  B2  D5->? via B? A->B->? ; C = min(2+3, ...) = 5 via B?
pop nearest each round, relax edges`,
    pseudo:
`dijkstra(src):
  dist = {v: INF}; dist[src] = 0
  pq = [(0, src)]
  while pq:
      d, u = heappop(pq)
      if d > dist[u]: continue      # stale
      for (v, w) in adj[u]:
          if d + w < dist[v]:
              dist[v] = d + w
              heappush(pq, (dist[v], v))`,
    steps: ['Start all distances at ∞ except the source.', 'Pop the nearest node from the heap.', 'Relax each outgoing edge.', 'Skip stale heap entries.'],
  },
  'Union-Find (DSU)': {
    icon: '🔗', title: 'Union-Find (DSU)', tagline: 'Near-O(1) merge & "same set?" with path compression.',
    complexity: [['Op', 'α(n) ≈ O(1)'], ['Space', 'O(n)']],
    idea: 'Each set is a tree of parents pointing to a root. find() returns the root (compressing the path); union() links one root under the other (by rank/size). Great for connectivity & Kruskal MST.',
    diagram:
`parent: 0 1 2 3 4
union(0,1), union(2,3), union(1,2)
=>      3
      / | \\
     1  2  ...   (roots merged)
find(0) walks to root, then flattens`,
    pseudo:
`find(x):
  while parent[x] != x:
      parent[x] = parent[parent[x]]   # path halving
      x = parent[x]
  return x

union(a, b):
  ra, rb = find(a), find(b)
  if ra == rb: return
  if rank[ra] < rank[rb]: ra, rb = rb, ra
  parent[rb] = ra
  if rank[ra] == rank[rb]: rank[ra] += 1`,
    steps: ['parent[x] points toward the set root.', 'find flattens the path it walks.', 'union links by rank/size to stay shallow.', 'Two nodes are connected iff same root.'],
  },
  'Topological sort': {
    icon: '📑', title: 'Topological Sort', tagline: 'Linear order of a DAG respecting all dependencies.',
    complexity: [['Time', 'O(V + E)'], ['Needs', 'DAG (no cycle)']],
    idea: 'Order nodes so every edge u→v has u before v. Kahn: repeatedly emit a node with in-degree 0 and decrement its neighbours. If not all nodes emitted, there is a cycle.',
    diagram:
`deps:  A->C, B->C, C->D
indeg: A0 B0 C2 D1
emit A,B (indeg0) -> C becomes 0 -> emit C -> D0 -> emit D
order: A B C D`,
    pseudo:
`kahn(n):
  q = [v for v if indeg[v]==0]
  order = []
  while q:
      u = q.pop(); order.append(u)
      for v in adj[u]:
          indeg[v] -= 1
          if indeg[v] == 0: q.append(v)
  if len(order) < n: raise "cycle!"
  return order`,
    steps: ['Compute in-degree of every node.', 'Queue all zero-in-degree nodes.', 'Emit one, decrement its successors.', 'Fewer than n emitted ⇒ a cycle exists.'],
  },

  /* ─────────────────── Dynamic Programming ─────────────────── */
  '0/1 knapsack': {
    icon: '🎒', title: '0/1 Knapsack', tagline: 'Max value within a weight budget; take each item once.',
    complexity: [['Time', 'O(n·W)'], ['Space', 'O(W)']],
    idea: 'For each item choose take or skip. dp[w] = best value with capacity w. Iterate weight downward so each item is used at most once.',
    diagram:
`items (w,v): (1,1) (3,4) (4,5)  W=4
dp over capacity 0..4:
after item(1,1): [0 1 1 1 1]
after item(3,4): [0 1 1 4 5]
after item(4,5): [0 1 1 4 5]  -> best = 5`,
    pseudo:
`knapsack(items, W):
  dp = [0]*(W+1)
  for (w, v) in items:
      for c in range(W, w-1, -1):   # downward!
          dp[c] = max(dp[c], dp[c-w] + v)
  return dp[W]`,
    steps: ['dp[c] = best value for capacity c.', 'For each item, update capacities high→low.', 'Downward loop prevents reusing an item.', 'Answer is dp[W].'],
  },
  LIS: {
    icon: '📊', title: 'Longest Increasing Subsequence', tagline: 'Longest strictly increasing subsequence (not contiguous).',
    complexity: [['DP', 'O(n²)'], ['Patience', 'O(n log n)']],
    idea: 'O(n²): dp[i] = longest ending at i. O(n log n): keep "tails", the smallest possible tail for each length; binary-search where each value extends or replaces.',
    diagram:
`a = [10 9 2 5 3 7 101 18]
tails grows:
 10 -> 9 -> 2 -> 2 5 -> 2 3 -> 2 3 7 -> 2 3 7 101 -> 2 3 7 18
length = 4  (e.g. 2 3 7 18 / 101)`,
    pseudo:
`lis(a):                       # O(n log n)
  tails = []
  for x in a:
      i = bisect_left(tails, x)
      if i == len(tails): tails.append(x)
      else:               tails[i] = x
  return len(tails)`,
    steps: ['tails[k] = smallest tail of an LIS of length k+1.', 'Binary-search x in tails.', 'Append if larger than all; else replace.', 'Length of tails is the answer.'],
  },
  LCS: {
    icon: '🧬', title: 'Longest Common Subsequence', tagline: 'Longest subsequence shared by two strings.',
    complexity: [['Time', 'O(n·m)'], ['Space', 'O(n·m)']],
    idea: 'Fill a grid: if chars match, extend the diagonal +1; else take the best of dropping one char from either string. Backbone of diff tools and edit distance.',
    diagram:
`      ""  a  b  c  d  e
  ""   0  0  0  0  0  0
  a    0  1  1  1  1  1
  c    0  1  1  2  2  2
  e    0  1  1  2  2  3   -> LCS("ace","abcde")=3`,
    pseudo:
`lcs(X, Y):
  dp = [[0]*(m+1) for _ in range(n+1)]
  for i in 1..n:
      for j in 1..m:
          if X[i-1] == Y[j-1]:
              dp[i][j] = dp[i-1][j-1] + 1
          else:
              dp[i][j] = max(dp[i-1][j], dp[i][j-1])
  return dp[n][m]`,
    steps: ['dp[i][j] = LCS of prefixes X[:i], Y[:j].', 'On match: diagonal + 1.', 'On mismatch: max of left / up.', 'Bottom-right cell is the answer.'],
  },
  'Edit distance': {
    icon: '✏️', title: 'Edit (Levenshtein) Distance', tagline: 'Min insert/delete/replace to turn A into B.',
    complexity: [['Time', 'O(n·m)'], ['Space', 'O(n·m)']],
    idea: 'Grid DP. If characters match, carry the diagonal; else 1 + min(insert, delete, replace). Powers spell-check and fuzzy matching.',
    diagram:
`      ""  s  a  t
  ""   0  1  2  3
  c    1  1  2  3
  a    2  2  1  2
  t    3  3  2  1   -> edit("cat","sat")=1 (replace c->s)`,
    pseudo:
`edit(A, B):
  for i in 0..n: dp[i][0] = i
  for j in 0..m: dp[0][j] = j
  for i in 1..n:
      for j in 1..m:
          if A[i-1]==B[j-1]: dp[i][j]=dp[i-1][j-1]
          else: dp[i][j]=1+min(dp[i-1][j],     # delete
                               dp[i][j-1],     # insert
                               dp[i-1][j-1])   # replace
  return dp[n][m]`,
    steps: ['Base row/col = cost of pure inserts/deletes.', 'Match ⇒ copy the diagonal.', 'Mismatch ⇒ 1 + cheapest of 3 moves.', 'Bottom-right = total distance.'],
  },

  /* ─────────────────── Advanced patterns ─────────────────── */
  'Monotonic stack': {
    icon: '🧱', title: 'Monotonic Stack', tagline: 'Keep a sorted stack to find next greater/smaller in O(n).',
    complexity: [['Time', 'O(n)'], ['Space', 'O(n)']],
    idea: 'Maintain a stack whose values stay increasing (or decreasing). Before pushing x, pop everything it "beats" — those popped elements just found their next-greater element (x).',
    diagram:
`next greater of [2 1 2 4 3]:
stack(idx) pops when a[x] > top
result: [4 2 4 -1 -1]
   ^2's NGE=4, ^1->2, ^2->4, ^4->none, ^3->none`,
    pseudo:
`next_greater(a):
  res = [-1]*len(a)
  st = []                   # indices, decreasing values
  for i, x in enumerate(a):
      while st and a[st[-1]] < x:
          res[st.pop()] = x
      st.append(i)
  return res`,
    steps: ['Scan left to right pushing indices.', 'Pop while the new value beats the top.', 'Each popped element resolves its answer.', 'Every index pushed/popped once → O(n).'],
  },
  'Fast & slow pointers': {
    icon: '🐢🐇', title: "Fast & Slow Pointers (Floyd's)", tagline: 'Two speeds detect cycles & find midpoints in O(1) space.',
    complexity: [['Time', 'O(n)'], ['Space', 'O(1)']],
    idea: 'Advance one pointer by 1 and another by 2. In a cycle they must meet; on a list the fast one hitting the end leaves slow at the midpoint.',
    diagram:
`1 -> 2 -> 3 -> 4 -> 5
               ^---------+
slow: 1 2 3 4 5 3 ...
fast: 1 3 5 4 3 ...   they meet -> cycle exists`,
    pseudo:
`has_cycle(head):
  slow = fast = head
  while fast and fast.next:
      slow = slow.next
      fast = fast.next.next
      if slow is fast: return True
  return False`,
    steps: ['Move slow 1 step, fast 2 steps.', 'If they collide, a cycle exists.', 'If fast reaches null, no cycle.', 'Reset one to head to find the cycle start.'],
  },
  KMP: {
    icon: '🧵', title: 'KMP String Matching', tagline: 'Substring search in O(n+m) using a failure table.',
    complexity: [['Time', 'O(n + m)'], ['Space', 'O(m)']],
    idea: 'Precompute the longest proper prefix that is also a suffix (LPS) for the pattern. On a mismatch, jump the pattern pointer back by LPS instead of rescanning the text.',
    diagram:
`pattern "ABABC"
LPS:      0 0 1 2 0
text ...ABABABC...
mismatch at C -> fall back via LPS, no text rewind`,
    pseudo:
`build_lps(p):
  lps=[0]*len(p); k=0
  for i in 1..len(p)-1:
      while k>0 and p[i]!=p[k]: k=lps[k-1]
      if p[i]==p[k]: k+=1
      lps[i]=k
  return lps

kmp(text, p):
  lps=build_lps(p); k=0
  for i, ch in enumerate(text):
      while k>0 and ch!=p[k]: k=lps[k-1]
      if ch==p[k]: k+=1
      if k==len(p): report(i-k+1); k=lps[k-1]`,
    steps: ['Build the LPS (failure) array for the pattern.', 'Scan text without ever moving i backward.', 'On mismatch, shift pattern via LPS.', 'Full match ⇒ record, continue via LPS.'],
  },

  /* ─────────────────── Math ─────────────────── */
  'Sieve of Eratosthenes': {
    icon: '🧮', title: 'Sieve of Eratosthenes', tagline: 'All primes up to N by crossing out multiples.',
    complexity: [['Time', 'O(n log log n)'], ['Space', 'O(n)']],
    idea: 'Assume all numbers prime; starting from 2, cross out every multiple of each prime. Start crossing from p·p since smaller multiples are already marked.',
    diagram:
`N=10:  2 3 4 5 6 7 8 9 10
cross 2x: 4 6 8 10
cross 3x: 9
primes: 2 3 5 7`,
    pseudo:
`sieve(n):
  is_p = [True]*(n+1); is_p[0]=is_p[1]=False
  for p in 2..int(sqrt(n)):
      if is_p[p]:
          for m in range(p*p, n+1, p):
              is_p[m] = False
  return [i for i in 2..n if is_p[i]]`,
    steps: ['Mark everything prime initially.', 'For each prime p, cross out p·p, p·p+p, …', 'Stop the outer loop at √n.', 'Survivors are the primes.'],
  },
  'GCD (Euclid)': {
    icon: '➗', title: "Euclid's GCD", tagline: 'Greatest common divisor via repeated remainder.',
    complexity: [['Time', 'O(log min(a,b))'], ['Space', 'O(1)']],
    idea: 'gcd(a, b) = gcd(b, a mod b). The remainder shrinks fast, giving logarithmic time. LCM = a / gcd · b.',
    diagram:
`gcd(48, 18):
 48 mod 18 = 12
 18 mod 12 = 6
 12 mod 6  = 0  -> gcd = 6`,
    pseudo:
`gcd(a, b):
  while b != 0:
      a, b = b, a % b
  return a`,
    steps: ['Replace (a,b) with (b, a mod b).', 'Remainders strictly decrease.', 'Stop when b hits 0.', 'a holds the GCD.'],
  },

  'Expand around center': {
    icon: '🪞', title: 'Expand Around Center', tagline: 'Grow outward from each center to find palindromes.',
    complexity: [['Time', 'O(n²)'], ['Space', 'O(1)']],
    idea: 'Every palindrome has a center — a single char (odd length) or a gap between two chars (even length). Treat each of the 2n−1 centers, expand while both sides match.',
    diagram:
`s = "babad"
center at 'a'(1):  b[aba]d   -> "aba"
center at 'a'(3):  bab[ada]? -> "ada"
longest = 3`,
    steps: ['Loop over every index and every gap as a center.', 'Expand left/right while s[l]==s[r].', 'Track the longest span found.', 'Odd + even centers cover all palindromes.'],
  },
};

// Attach the real C++ solutions (and their GitHub links) to matching docs.
for (const [key, { code, file }] of Object.entries(CODE)) {
  if (DSA_DOCS[key]) {
    DSA_DOCS[key].code = code.replace(/\s+$/, '');
    DSA_DOCS[key].codeFile = file;
    DSA_DOCS[key].codeSrc = GH + file.split('/').map(encodeURIComponent).join('/');
  }
}
