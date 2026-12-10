// Design & Analysis of Algorithms (B.Tech CSE, 6th semester, CSE022C602): answers built from the class notes
// ("DAA complete.pdf": basics, asymptotic analysis, recurrences, brute force, divide & conquer, DP, greedy,
// backtracking, branch & bound, graphs, complexity classes).
// Q1–18 are the previous-year questions, in paper order: End-sem June 2026 (page 1: Q1(a)–(h), Q2(a)–(b))
// then Mid-sem March 2026 (Q1–Q8). Q19–35 are 2-mark questions and Q36–56 5-mark questions from the notes.
// The paper's 6-mark parts are written in the 5-mark format. Every answer has a visual (components/viz/daa-viz*.tsx);
// every worked number is produced by components/viz/daa-algo.ts (run `node src/components/viz/daa-algo.ts`).
import type { Answer, Question, SubjectContent, Topic } from "../types";

const topics: Topic[] = [
  { id: "basics", title: "Algorithm Basics & Complexity", hue: "blue", blurb: "Algorithm, pseudo code, time and space complexity, cases, time-space tradeoff, design techniques" },
  { id: "asym", title: "Asymptotic Notations & Loops", hue: "purple", blurb: "O, Ω, Θ, o, ω, order of growth, loop analysis, amortized analysis" },
  { id: "recur", title: "Recurrence Relations", hue: "orange", blurb: "Substitution, iteration, recursion tree and master method" },
  { id: "brute", title: "Brute Force: Searching & Sorting", hue: "green", blurb: "Linear search, bubble, selection, insertion and radix sort" },
  { id: "dac", title: "Divide & Conquer", hue: "teal", blurb: "Binary search, merge sort, quick sort, bucket sort, Strassen's method" },
  { id: "dp", title: "Dynamic Programming", hue: "pink", blurb: "Fibonacci, matrix chain multiplication, LCS, 0/1 knapsack" },
  { id: "greedy", title: "Greedy Technique", hue: "yellow", blurb: "Fractional knapsack, Huffman coding, job sequencing, TSP" },
  { id: "graph", title: "Graph Algorithms", hue: "red", blurb: "BFS, DFS, Dijkstra, Bellman-Ford, Floyd-Warshall" },
  { id: "back", title: "Backtracking & Branch and Bound", hue: "purple", blurb: "N-queens, state-space tree, job assignment" },
  { id: "np", title: "Complexity Classes", hue: "blue", blurb: "P, NP, NP-hard, NP-complete" },
];

const S = (n: number, topic: string, q: string, a: Answer, pyq?: string): Question => ({ id: `q${n}`, topic, marks: 2, q, a, ...(pyq ? { pyq } : {}) });
const L = (n: number, topic: string, q: string, a: Answer, pyq?: string): Question => ({ id: `q${n}`, topic, marks: 5, q, a, ...(pyq ? { pyq } : {}) });

const END = "End-sem Jun 2026";
const MID = "Mid-sem Mar 2026";

const MASTER_DEF = "**Master theorem**: for T(n) = aT(n/b) + f(n) with a ≥ 1, b > 1, compare f(n) with **n^(log_b a)**. **Case 1**: f(n) = O(n^(log_b a − ε)) → T(n) = Θ(n^(log_b a)). **Case 2**: f(n) = Θ(n^(log_b a)) → T(n) = Θ(n^(log_b a) · log n). **Case 3**: f(n) = Ω(n^(log_b a + ε)) and a·f(n/b) ≤ c·f(n) for some c < 1 → T(n) = Θ(f(n)).";
const TRADEOFF_DEF = "A **time-space tradeoff** is a situation where an algorithm can be made **faster by using more memory**, or made to **use less memory by taking more time**; usually both cannot be minimised together.";

const questions: Question[] = [
  /* ================================================================ END-SEM JUNE 2026 (PAGE 1) */
  S(1, "recur", "List all types of methods used to solve recurrence relation for simplifying asymptotic complexity computation.", {
    def: "A **recurrence relation** expresses T(n) in terms of T on smaller inputs (eg. T(n) = 2T(n/2) + n). There are **four methods** to solve it into an asymptotic form:",
    visual: "daa-rec-methods",
    list: [
      "**Substitution method**: guess the answer, then prove it by **mathematical induction**.",
      "**Iterative (iteration) method**: expand the recurrence by repeated substitution down to T(1) and add the terms. *Eg: T(n) = T(n/2) + c → c log n.*",
      "**Recursion (recurrence) tree method**: draw the expansion as a tree, add the cost of each level, then add all levels.",
      "**Master method**: for T(n) = aT(n/b) + f(n), compare f(n) with n^(log_b a) and apply one of its 3 cases.",
    ],
  }, `${END} · Q1(a)`),
  S(2, "dp", "Choose the technique that will be suitable to solve the knapsack problem.", {
    def: "It depends on the version: **0/1 knapsack → Dynamic Programming**; **fractional knapsack → Greedy method**.",
    visual: "daa-knap-choice",
    list: [
      "**0/1 knapsack** (an item is taken whole or not at all): the greedy choice can fail, so use **DP**: V[i, w] = max(V[i−1, w], vᵢ + V[i−1, w − wᵢ]); O(nW).",
      "**Fractional knapsack** (items can be broken): **greedy** by decreasing profit/weight vᵢ/wᵢ is optimal; O(n log n).",
      "*Eg: W = 50, (v, w) = (60, 10), (100, 20), (120, 30): greedy gives only 160 for 0/1, DP gives 220; fractional greedy gives 240.*",
    ],
  }, `${END} · Q1(b)`),
  S(3, "asym", "There are four algorithms A1, A2, A3 and A4 to solve a given problem with the complexities of log(n), n log(n), log(log(n)) and n/log(n) respectively. Choose the computationally efficient algorithm for solving the problem.", {
    def: "**A3, with complexity log(log n), is the most efficient**, because it grows the slowest of the four.",
    visual: "daa-growth-q",
    list: [
      "Order of growth: **log log n < log n < n/log n < n log n**, so A3 < A1 < A4 < A2.",
      "Check at n = 2¹⁶ = 65536: log n = 16, **log log n = log 16 = 4**, n/log n = 65536/16 = 4096, n log n = 65536 × 16 = 1,048,576.",
      "Fewest steps → choose **A3**; A2 (n log n) is the least efficient.",
    ],
  }, `${END} · Q1(c)`),
  S(4, "graph", "Compare Dijkstra's algorithm and Bellman Ford algorithm.", {
    def: "Both solve the **single-source shortest path** problem; **Dijkstra** is **greedy** and faster, **Bellman-Ford** relaxes **every edge V − 1 times** (DP) and works with negative weights.",
    visual: "daa-dij-vs-bf",
    table: {
      head: ["Dijkstra", "Bellman-Ford"],
      rows: [
        ["Greedy approach", "Dynamic programming (repeated relaxation)"],
        ["Only non-negative edge weights", "Negative edge weights allowed"],
        ["Cannot detect negative cycles", "Detects negative-weight cycles"],
        ["O(V²); O(E log V) with a heap", "O(V·E): slower"],
      ],
    },
  }, `${END} · Q1(d)`),
  S(5, "dac", "Given two arrays of size m and n respectively, demonstrate the complexity of an algorithm used for merging two arrays into one.", {
    def: "Merging two **sorted** arrays of sizes m and n takes **Θ(m + n) time** (and Θ(m + n) extra space for the output array).",
    visual: "daa-merge-two",
    list: [
      "Keep pointer i in A and j in B; compare A[i] with B[j], copy the smaller into C and advance that pointer.",
      "Each comparison writes one element, and every one of the m + n elements is written exactly once → at most **m + n − 1 comparisons**.",
      "When one array runs out, copy the rest of the other. ∴ **T(m, n) = O(m + n)**; if m = n, O(n). *(Simply joining unsorted arrays also copies m + n elements: O(m + n).)*",
    ],
  }, `${END} · Q1(e)`),
  S(6, "dac", "Deduce the time complexity of binary search algorithm.", {
    def: "Binary search halves the search space at every comparison, so its time complexity is **O(log n)** (worst and average case) and **O(1)** in the best case.",
    visual: "daa-bin-deduce",
    list: [
      "Recurrence: **T(n) = T(n/2) + c**, T(1) = c.",
      "Expand: T(n) = T(n/2²) + 2c = T(n/2³) + 3c = … = T(n/2ᵏ) + kc.",
      "Stop when n/2ᵏ = 1 → n = 2ᵏ → **k = log₂n**.",
      "T(n) = T(1) + c log₂n = c + c log₂n → **T(n) = O(log n)**; space O(1).",
    ],
  }, `${END} · Q1(f)`),
  S(7, "asym", "Inspect the complexity of the following function:  int fun(int n) { int count = 0; for (int i = n; i > 0; i /= 2) for (int j = 0; j < i; j++) count += 1; return count; }", {
    def: "The function runs in **O(n)** time (not O(n log n)), because the inner loop's work halves on every pass of the outer loop.",
    visual: "daa-loop-halving",
    list: [
      "Outer loop: i = n, n/2, n/4, …, 1 → about log₂n passes.",
      "The inner loop runs i times for each i, so count = n + n/2 + n/4 + … + 1.",
      "Geometric series: n(1 + ½ + ¼ + …) < n × 1/(1 − ½) = **2n**. *Eg: n = 16 → 16 + 8 + 4 + 2 + 1 = 31 = 2n − 1.*",
      "∴ **T(n) = O(n)**; space O(1) (only i, j and count).",
    ],
  }, `${END} · Q1(g)`),
  S(8, "dac", "The auxiliary space of merge sort is O(n). Justify the statement relating to the said algorithm.", {
    def: "Merge sort needs **O(n) auxiliary space** because its **merge** step copies the elements into a **temporary array** before writing them back.",
    visual: "daa-merge-space",
    list: [
      "merge(a, lb, mid, ub) fills a temporary array b[lb..ub] (or left[ ] and right[ ]) with every element of the part being merged; at the top level that is all **n** elements.",
      "Each temporary array is released after its merge, so at most n extra cells are in use at once.",
      "Recursion stack depth is log₂n → O(log n). Total **S(n) = O(n) + O(log n) = O(n)**, unlike in-place sorts such as bubble sort (O(1)).",
    ],
  }, `${END} · Q1(h)`),
  L(9, "basics", "Explain with a suitable example the tradeoff that exists between time and space complexity of an algorithm. Also describe the different asymptotic notations used to represent the complexity of an algorithm.", {
    def: TRADEOFF_DEF,
    intro: "**Time complexity T(n)** = number of steps as a function of input size n; **space complexity S(n)** = extra memory needed. Which algorithm to choose depends on the environment: a fast machine short of memory prefers the low-space algorithm, a memory-rich one prefers the fast algorithm.",
    visual: "daa-tradeoff",
    points: [
      ["Example 1: merge sort vs bubble sort", "Merge sort: T(n) = O(n log n) but S(n) = O(n) (temporary array). Bubble sort: S(n) = O(1) (in place) but T(n) = O(n²). For n = 1000: about 10,000 steps vs 500,000 steps."],
      ["Example 2: Fibonacci with a DP table", "Plain recursion fib(n) = fib(n−1) + fib(n−2) takes O(2ⁿ) time. Storing answers in a table F[0..n] costs O(n) extra memory but cuts the time to O(n): fib(30) needs 30 additions instead of 2,692,537 calls."],
      ["Example 3: lookup table", "Precomputed values answer each query in O(1) time but keep O(n) values in memory; recomputing saves memory but costs O(n) per query."],
      ["Big-O (O): upper bound", "f(n) = O(g(n)) if there exist c > 0 and n₀ with **0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀**. Describes the **worst case**. *Eg: 3n + 2 ≤ 4n for n ≥ 2 → 3n + 2 = O(n).*"],
      ["Big-Omega (Ω): lower bound", "f(n) = Ω(g(n)) if **0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀**. Describes the **best case**. *Eg: 3n + 2 ≥ 3n → Ω(n).*"],
      ["Big-Theta (Θ): tight bound", "f(n) = Θ(g(n)) if **c₁·g(n) ≤ f(n) ≤ c₂·g(n) for all n ≥ n₀**: f lies between two multiples of g. Describes the **average / exact** order. *Eg: 3n ≤ 3n + 2 ≤ 4n → Θ(n).*"],
      ["Little-o and little-omega", "Strict bounds: f(n) = o(g(n)) if f grows strictly slower than g (2n = o(n²)); f(n) = ω(g(n)) if strictly faster (n² = ω(n))."],
    ],
    table: {
      head: ["Notation", "Bound", "Case", "Condition (n ≥ n₀)"],
      rows: [
        ["O (Big-O)", "Upper", "Worst", "f(n) ≤ c·g(n)"],
        ["Ω (Omega)", "Lower", "Best", "f(n) ≥ c·g(n)"],
        ["Θ (Theta)", "Tight", "Average", "c₁·g(n) ≤ f(n) ≤ c₂·g(n)"],
      ],
    },
    end: "We trade memory for speed (merge sort, DP, lookup tables) or speed for memory (bubble sort, recomputation), and we state the result with O, Ω and Θ, which ignore constants and describe growth for large n.",
  }, `${END} · Q2(a) · 6 marks`),
  L(10, "recur", "Solve the following recurrences using Master's method: (i) T(n) = 64T(n/8) + n² log n   (ii) T(n) = 3T(2n/3) + Θ(n)", {
    def: MASTER_DEF,
    intro: "**Extended Case 2**: if f(n) = Θ(n^(log_b a) · logᵏ n) with k ≥ 0, then T(n) = Θ(n^(log_b a) · logᵏ⁺¹ n).",
    visual: "daa-master-pyq",
    points: [
      ["(i) Identify", "T(n) = 64T(n/8) + n² log n → **a = 64, b = 8, f(n) = n² log n**."],
      ["(i) Compute n^(log_b a)", "log₈64 = 2 (since 8² = 64) → n^(log₈64) = **n²**."],
      ["(i) Compare", "f(n) = n² · log n is bigger than n² only by a log factor, **not polynomially** (n² log n ≠ Ω(n^(2 + ε)) for any ε > 0), so Case 3 does not apply. It matches **extended Case 2 with k = 1**."],
      ["(i) Answer", "T(n) = Θ(n² · log¹⁺¹ n) = **Θ(n² log² n)**."],
      ["(ii) Identify", "T(n) = 3T(2n/3) + Θ(n) = 3T(n/(3/2)) + n → **a = 3, b = 3/2, f(n) = n**."],
      ["(ii) Compute n^(log_b a)", "log₁.₅3 = ln 3 / ln 1.5 = 1.0986 / 0.4055 ≈ **2.71** → n^(log_b a) ≈ n^2.71."],
      ["(ii) Compare", "f(n) = n = O(n^(2.71 − ε)) with ε ≈ 1.71 > 0: f is polynomially smaller → **Case 1**."],
      ["(ii) Answer", "T(n) = Θ(n^(log₁.₅3)) ≈ **Θ(n^2.71)**."],
    ],
    table: {
      head: ["Recurrence", "a, b", "n^(log_b a)", "Case", "T(n)"],
      rows: [
        ["64T(n/8) + n² log n", "64, 8", "n²", "Extended 2 (k = 1)", "Θ(n² log² n)"],
        ["3T(2n/3) + Θ(n)", "3, 3/2", "n^2.71", "1", "Θ(n^2.71)"],
      ],
    },
    end: "(i) T(n) = Θ(n² log² n) by extended Case 2; (ii) T(n) = Θ(n^(log₁.₅3)) ≈ Θ(n^2.71) by Case 1.",
  }, `${END} · Q2(b) · 6 marks`),

  /* ================================================================ MID-SEM MARCH 2026 */
  S(11, "basics", "Illustrate the tradeoff between space and time complexity, citing suitable examples.", {
    def: TRADEOFF_DEF,
    visual: "daa-fib",
    list: [
      "**Fibonacci**: plain recursion takes O(2ⁿ) time; a DP table F[0..n] (O(n) extra space) brings it down to O(n) time.",
      "**Merge sort vs bubble sort**: merge sort is O(n log n) time but O(n) extra space; bubble sort is O(1) space but O(n²) time.",
      "**Lookup table**: storing precomputed results gives O(1) per query at the cost of O(n) memory.",
    ],
  }, `${MID} · Q1`),
  S(12, "asym", "Differentiate between asymptotic analysis and amortized analysis.", {
    def: "**Asymptotic analysis** describes how the running time of an algorithm (or one operation) grows as n → ∞, using O, Ω, Θ; **amortized analysis** finds the **average cost per operation over a whole sequence** of operations, even if a few are expensive.",
    visual: "daa-amortized",
    table: {
      head: ["Asymptotic analysis", "Amortized analysis"],
      rows: [
        ["Bounds the time of an algorithm or a single operation for large n", "Averages the total cost over a sequence of n operations"],
        ["Worst / best / average case: O, Ω, Θ", "Guaranteed average per operation, even for the worst sequence (no probability)"],
        ["*Eg:* one insert into a full dynamic array is O(n)", "*Eg:* n inserts cost < 3n in total → O(1) per insert"],
        ["Tools: step counting, recurrences", "Methods: aggregate, accounting, potential"],
      ],
    },
  }, `${MID} · Q2`),
  S(13, "brute", "Does a brute force strategy guarantee an optimal solution to a problem? Provide reasons for the same.", {
    def: "**Not in general.** Brute force simply **tries all possible options**; it reaches the optimal answer only when it exhaustively checks **every** candidate, and even then it is **not optimal in time**.",
    visual: "daa-tsp",
    list: [
      "**Exhaustive version → correct but impractical**: TSP by brute force checks all (n − 1)! tours, so it finds the best one, but 20 cities need 19! ≈ 1.2 × 10¹⁷ tours.",
      "**Straightforward version → not an optimal (efficient) solution**: linear search O(n) vs binary search O(log n); bubble sort O(n²) vs merge sort O(n log n).",
      "So brute force guarantees a solution, not an optimal one in practice; **divide & conquer, DP and greedy** give optimal solutions efficiently.",
    ],
  }, `${MID} · Q3`),
  S(14, "dac", "State the worst-case time complexity of Quick sort algorithm. Justify the situation of occurrence of the worst case.", {
    def: "The worst-case time complexity of quick sort is **O(n²)**.",
    visual: "daa-quick-worst",
    list: [
      "**When:** the pivot is always the **smallest or largest** element, eg. the array is already **sorted or reverse sorted** and the first element is taken as pivot.",
      "Each partition then splits n elements into **n − 1 and 0**, so the recursion depth is n instead of log n.",
      "T(n) = T(n − 1) + n = n + (n − 1) + … + 1 = n(n + 1)/2 → **O(n²)**. (Balanced splits: T(n) = 2T(n/2) + n = O(n log n).)",
      "Avoided with a **random** or median-of-three pivot (randomised quick sort).",
    ],
  }, `${MID} · Q4`),
  S(15, "brute", "Count the number of swaps and passes for sorting the numbers: 20, 10, 50, 40 using Bubble sort.", {
    def: "Answer: **2 swaps** and **3 passes** (n − 1 = 3); the array is already sorted after pass 1.",
    visual: "daa-bubble-mid",
    list: [
      "**Pass 1:** (20, 10) swap → 10, 20, 50, 40; (20, 50) no swap; (50, 40) swap → **10, 20, 40, 50**. Swaps = 2.",
      "**Pass 2:** (10, 20), (20, 40): no swap. **Pass 3:** (10, 20): no swap.",
      "Total: **passes = 3, swaps = 2**, comparisons = 3 + 2 + 1 = 6. *(Optimised bubble sort with a swap flag stops after pass 2, which makes no swap.)*",
    ],
  }, `${MID} · Q5`),
  L(16, "asym", "Explain in detail the various asymptotic notations used for representing the complexity of any algorithm.", {
    def: "**Asymptotic notations** are mathematical notations that describe the **growth rate of an algorithm's running time (or space) as the input size n becomes very large**, ignoring constants and lower-order terms.",
    intro: "Exact time depends on the machine, so for large n only the growth rate matters. *Eg: 3n² + 5n + 2 → Θ(n²).*",
    visual: "daa-notations",
    points: [
      ["Big-O notation (O): upper bound", "f(n) = O(g(n)) if there exist positive constants c and n₀ such that **0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀**. f grows no faster than g. Represents the **worst case**. *Eg: 3n + 2 = O(n): 3n + 2 ≤ 4n for n ≥ 2 (c = 4, n₀ = 2).*"],
      ["Big-Omega (Ω): lower bound", "f(n) = Ω(g(n)) if **0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀**. f grows at least as fast as g. Represents the **best case**. *Eg: 3n + 2 ≥ 3n for n ≥ 1 → Ω(n).*"],
      ["Big-Theta (Θ): tight bound", "f(n) = Θ(g(n)) if **c₁·g(n) ≤ f(n) ≤ c₂·g(n) for all n ≥ n₀**: f is both O(g) and Ω(g). Represents the **average / exact** case. *Eg: 3n ≤ 3n + 2 ≤ 4n (n ≥ 2) → Θ(n).*"],
      ["Little-o (o)", "f(n) = o(g(n)) if for **every** c > 0, f(n) < c·g(n) for large n (lim f/g = 0). A strict upper bound. *Eg: 2n = o(n²), but 2n² ≠ o(n²).*"],
      ["Little-omega (ω)", "f(n) = ω(g(n)) if for every c > 0, f(n) > c·g(n) for large n (lim f/g = ∞). A strict lower bound. *Eg: n²/2 = ω(n).*"],
      ["Common orders", "O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)."],
    ],
    table: {
      head: ["Notation", "Bound", "Condition", "Case"],
      rows: [
        ["O", "Upper", "f(n) ≤ c·g(n)", "Worst"],
        ["Ω", "Lower", "f(n) ≥ c·g(n)", "Best"],
        ["Θ", "Tight", "c₁·g(n) ≤ f(n) ≤ c₂·g(n)", "Average"],
        ["o", "Strict upper", "f(n) < c·g(n) for every c", "–"],
        ["ω", "Strict lower", "f(n) > c·g(n) for every c", "–"],
      ],
    },
    end: "O gives the guarantee (never worse than), Ω the floor (never better than) and Θ the exact order of growth; together they let us compare algorithms independent of the machine.",
  }, `${MID} · Q6`),
  L(17, "recur", "Solve the recurrence relation: T(n) = 2T(n/2) + n² using (a) recurrence tree method (b) master method.", {
    def: "The **recurrence tree method** draws the recurrence as a tree whose nodes are the costs of sub-problems, adds the cost of each level and then adds all levels. The **master method** compares f(n) with n^(log_b a).",
    visual: "daa-rectree-n2",
    points: [
      ["(a) Root", "T(n) costs **n²** at the root and splits into 2 sub-problems of size n/2."],
      ["(a) Level costs", "Level 0: n². Level 1: 2·(n/2)² = n²/2. Level 2: 4·(n/4)² = n²/4. Level i: 2ⁱ·(n/2ⁱ)² = **n²/2ⁱ**."],
      ["(a) Height", "Sub-problem size n/2ᵏ = 1 → **k = log₂n** levels."],
      ["(a) Sum (GP, r = ½)", "T(n) = n²[1 + ½ + ¼ + … + 1/2ᵏ⁻¹] = n²·[1 − (½)ᵏ]/(1 − ½) = 2n²(1 − 1/n) = 2n² − 2n (+ n leaves of cost c)."],
      ["(a) Result", "**T(n) = Θ(n²)**: the root dominates."],
      ["(b) Identify", "a = 2, b = 2, f(n) = n² → n^(log₂2) = n¹ = **n**."],
      ["(b) Compare", "f(n) = n² = n^(1 + 1) = Ω(n^(log₂2 + ε)) with **ε = 1** → Case 3."],
      ["(b) Regularity check", "a·f(n/b) = 2·(n/2)² = n²/2 ≤ c·n² with **c = ½ < 1** ✓."],
      ["(b) Result", "T(n) = Θ(f(n)) = **Θ(n²)**, the same as (a)."],
    ],
    end: "Both methods give T(n) = Θ(n²): the work at the root, n², outweighs everything below it.",
  }, `${MID} · Q7`),
  L(18, "dac", "State and explain the steps of Binary search algorithm. Analyze its complexity.", {
    def: "**Binary search** is a divide-and-conquer searching technique that finds an element x in a **sorted** array by repeatedly comparing x with the **middle element** and discarding the half that cannot contain it.",
    visual: "daa-binary",
    points: [
      ["Step 1: initialise", "lb ← 0, ub ← n − 1 (the array must be sorted)."],
      ["Step 2: find the middle", "While lb ≤ ub: **mid ← ⌊(lb + ub)/2⌋** (integer division)."],
      ["Step 3: compare", "If a[mid] = x → print “Element found” and exit."],
      ["Step 4: search right", "Else if x > a[mid] → **lb ← mid + 1** (x can only be in the right half)."],
      ["Step 5: search left", "Else (x < a[mid]) → **ub ← mid − 1**."],
      ["Step 6: not found", "If lb > ub the range is empty → print “Element not found”."],
      ["Example", "a = [10, 20, 30, 40, 50, 60, 70, 80, 90], x = 30: mid = 4 (50) → x < 50, ub = 3; mid = 1 (20) → x > 20, lb = 2; mid = 2 (30) → **found in 3 comparisons**."],
      ["Complexity", "T(n) = T(n/2) + c = T(n/2ᵏ) + kc; with n/2ᵏ = 1, k = log₂n → **T(n) = O(log n)** (worst/average), **O(1)** best case; space O(1) iterative (O(log n) recursive)."],
    ],
    table: {
      head: ["Case", "When", "Comparisons", "Time"],
      rows: [
        ["Best", "x is the first middle element", "1", "O(1)"],
        ["Average", "x somewhere in the array", "≈ log₂n", "O(log n)"],
        ["Worst", "x at a leaf or absent", "⌊log₂n⌋ + 1", "O(log n)"],
      ],
    },
    end: "By halving the search space each time, binary search needs only about log₂n comparisons (20 for a million elements) instead of n for linear search, but it requires sorted data.",
  }, `${MID} · Q8`),

  /* ================================================================ 2-MARK QUESTIONS FROM THE NOTES */
  S(19, "basics", "Define algorithm and pseudo code. What are the characteristics of a good algorithm/program?", {
    def: "An **algorithm** is a finite sequence of well-defined steps that solves a problem; **pseudo code** (“false code”) writes those steps in plain, programming-like English, independent of any language.",
    visual: "daa-algo-flow",
    list: [
      "**Characteristics of an algorithm:** input, output, definiteness (every step clear), finiteness (it terminates), effectiveness (every step is basic).",
      "**Good program:** readable, reusable, easy to debug, portable.",
      "An **efficient** algorithm uses the **minimum resources: time and space**.",
    ],
  }),
  S(20, "basics", "What are time complexity and space complexity?", {
    def: "**Time complexity T(n)** is the time (number of basic steps) an algorithm takes as a function of the input size n; **space complexity S(n)** is the extra memory it needs as a function of n.",
    visual: "daa-space",
    list: [
      "Both are studied for very large n (asymptotic analysis): a step of 0.01 s takes 0.1 s for n = 10 but 100 s for n = 10,000.",
      "Space counts variables, arrays and the **call stack** of recursive functions; fixed-size parts are ignored.",
      "*Eg:* summing an array: T(n) = O(n), S(n) = O(1); copying it into a new array b[n]: S(n) = O(n).",
    ],
  }),
  S(21, "basics", "Explain best case, worst case and average case with an example.", {
    def: "The **best, worst and average cases** give the minimum, maximum and expected running time of an algorithm over all inputs of the same size n.",
    visual: "daa-linear",
    list: [
      "**Best case** (lower bound, Ω): fewest steps. Linear search for 10 in [10, 20, 30, 40, 50, 60]: found first → 1 comparison, O(1).",
      "**Worst case** (upper bound, O): most steps. x is the last element or not present → n comparisons, O(n).",
      "**Average case** (Θ): expected steps. x somewhere in the middle → about n/2 comparisons, O(n).",
    ],
  }),
  S(22, "asym", "Arrange in increasing order: O(n), O(n²), O(1), O(log n), O(n log n), O(n³), O(2ⁿ).", {
    def: "Increasing order of growth: **O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ)**.",
    visual: "daa-growth",
    list: [
      "Check at n = 16: 1 < 4 < 16 < 64 < 256 < 4096 < 65536.",
      "Constant → logarithmic → linear → linearithmic → quadratic → cubic → exponential: every polynomial grows slower than an exponential for large n.",
    ],
  }),
  S(23, "asym", "How do loops affect the efficiency of an algorithm? Give the complexity of linear, logarithmic and nested loops.", {
    def: "The number of times a loop body runs decides the time complexity, and the **type of update** (± or × ÷) decides the type of loop.",
    visual: "daa-loops",
    list: [
      "**Linear loop** (i++ or i−−): runs n times → **O(n)**.",
      "**Logarithmic loop** (i = i × 2 or i = i / 2): i = 1, 2, 4, …, n → log₂n times → **O(log n)**. *Eg: n = 32 → 5 times.*",
      "**Nested loops**: n inside n → **O(n²)**; a log n loop inside an n loop → O(n log n); k nested loops → O(nᵏ).",
    ],
  }),
  S(24, "recur", "Solve T(n) = T(n − 1) + c using the iterative method.", {
    def: "Substitute the recurrence into itself until T(1) appears: here **T(n) = O(n)**.",
    visual: "daa-derive-n1",
    list: [
      "T(n) = T(n − 1) + c = T(n − 2) + 2c = T(n − 3) + 3c",
      "After k steps: **T(n) = T(n − k) + kc** …(1)",
      "Let n − k = 1 → k = n − 1 …(2). Put (2) in (1): T(n) = T(1) + (n − 1)c = d + c(n − 1)",
      "∴ **T(n) = O(n)**. (Recurrence of linear search and of head recursion A(n − 1).)",
    ],
  }),
  S(25, "recur", "Solve T(n) = 2T(n − 1) + c using the iterative method.", {
    def: "Every call makes two calls on n − 1, so the work doubles at each level: **T(n) = Θ(2ⁿ)**.",
    visual: "daa-derive-2n1",
    list: [
      "T(n) = 2T(n − 1) + c = 2[2T(n − 2) + c] + c = 2²T(n − 2) + 3c = 2³T(n − 3) + 7c",
      "After k steps: **T(n) = 2ᵏT(n − k) + (2ᵏ − 1)c** …(1)",
      "Let n − k = 1 → k = n − 1: T(n) = 2ⁿ⁻¹T(1) + (2ⁿ⁻¹ − 1)c = (d + c)·2ⁿ⁻¹ − c",
      "∴ **T(n) = Θ(2ⁿ)**. (Eg: A(n − 1); print n; A(n − 1), Tower of Hanoi.)",
    ],
  }),
  S(26, "basics", "What is the space complexity of a recursive function? Explain with head recursion.", {
    def: "A recursive function's space complexity is the **maximum depth of the call stack × memory per stack frame**, because every pending call keeps its own frame until it returns.",
    visual: "daa-callstack",
    list: [
      "Head recursion A(n): if (n > 0) { A(n − 1); print n; }: the recursive call comes first, the work after it.",
      "For n = 3 the stack holds A(3), A(2), A(1), A(0) = 4 = **n + 1 frames**; output 1 2 3 (calls finish in reverse order).",
      "With k bytes per frame: (n + 1)·k bytes → **S(n) = O(n)**; time T(n) = T(n − 1) + c = O(n).",
    ],
  }),
  S(27, "recur", "What is a recurrence relation? Give its general form for divide and conquer algorithms.", {
    def: "A **recurrence** is an equation or inequality that describes a function in terms of **its values on smaller inputs**, eg. T(n), the time for size n, in terms of T(n/2).",
    visual: "daa-rectree-n",
    list: [
      "General form: **T(n) = O(1) if n ≤ c; T(n) = aT(n/b) + D(n) + C(n) if n > c**, where a = number of sub-problems, n/b = size of each, D(n) = time to divide, C(n) = time to combine (f(n) = D(n) + C(n)).",
      "A **termination condition** (base case such as T(1) = c) is needed to solve it.",
      "*Eg:* merge sort T(n) = 2T(n/2) + n; binary search T(n) = T(n/2) + c.",
    ],
  }),
  S(28, "brute", "Explain radix sort with an example.", {
    def: "**Radix sort** is a non-comparison sort that orders integers **digit by digit**, from the units place to the highest place, using a stable pass for each digit. It runs in **linear time O(d·n)**.",
    visual: "daa-radix",
    list: [
      "Input 231, 69, 8, 740, 599, 801 (write as 3 digits). By units: 740, 231, 801, 008, 069, 599.",
      "By tens: 801, 008, 231, 740, 069, 599. By hundreds: **8, 69, 231, 599, 740, 801**.",
      "Only for digit keys of fixed length; d = number of digits (3 here).",
    ],
  }),
  S(29, "dp", "What are the characteristics (elements) of dynamic programming?", {
    def: "**Dynamic programming** is an extension of divide & conquer that solves each **overlapping** sub-problem **once**, stores the answer in a table and reuses it. A problem suits DP when it has two properties:",
    visual: "daa-fib",
    list: [
      "**Overlapping sub-problems**: a recursive algorithm visits the same sub-problem repeatedly, eg. fib(5) computes fib(3) twice and fib(2) three times.",
      "**Optimal substructure**: an optimal solution can be built from optimal solutions of its sub-problems, eg. a shortest path is made of shortest sub-paths.",
      "Steps: characterise the optimal solution → define its value recursively → compute it bottom-up → construct the solution.",
    ],
  }),
  S(30, "dp", "Differentiate between divide & conquer and dynamic programming.", {
    def: "Both split a problem into sub-problems; **divide & conquer** solves **independent** sub-problems recursively, while **dynamic programming** solves **overlapping** sub-problems once and stores the answers.",
    visual: "daa-fib-table",
    table: {
      head: ["Divide & conquer", "Dynamic programming"],
      rows: [
        ["Sub-problems are independent", "Sub-problems overlap"],
        ["Top-down recursion; repeated parts are recomputed", "Bottom-up with a lookup table; nothing recomputed"],
        ["Less memory, may waste time (fib: O(2ⁿ))", "More memory, saves time (fib: O(n))"],
        ["*Eg:* merge sort, quick sort, binary search", "*Eg:* 0/1 knapsack, LCS, matrix chain, Floyd-Warshall"],
      ],
    },
  }),
  S(31, "greedy", "What are the components of a greedy algorithm?", {
    def: "A **greedy algorithm** builds the solution step by step, always choosing the option that looks **best at that moment** (locally optimal) and never undoing a choice. It has five components:",
    visual: "daa-greedy-parts",
    list: [
      "**Candidate set**: the items to choose from (items, edges, jobs).",
      "**Selection function**: picks the best candidate now (eg. highest profit/weight).",
      "**Feasibility function**: checks the choice keeps the solution valid (fits the capacity, meets the deadline).",
      "**Objective function**: the value to maximise or minimise; **solution function**: tells when a complete solution is reached.",
    ],
  }),
  S(32, "graph", "Differentiate between BFS and DFS.", {
    def: "**BFS (breadth-first search)** and **DFS (depth-first search)** are the two ways to visit every vertex of a graph G(V, E) from a source vertex.",
    visual: "daa-traversal",
    table: {
      head: ["BFS", "DFS"],
      rows: [
        ["Visits level by level", "Goes as deep as possible, then backtracks"],
        ["Uses a queue (FIFO)", "Uses a stack / recursion (LIFO)"],
        ["Shortest path in an unweighted graph", "Path finding, cycle detection"],
        ["Tree A–G: A, B, C, D, E, F, G", "Tree A–G: A, B, D, E, C, F, G"],
        ["O(V + E) time, O(V) space", "O(V + E) time, O(V) space"],
      ],
    },
  }),
  S(33, "np", "What are P, NP, NP-hard and NP-complete problems? What is the relation between P and NP?", {
    def: "**Complexity classes** group **decision problems** (yes/no answers) by how hard they are to solve or to verify.",
    visual: "daa-pnp",
    list: [
      "**P**: solvable in polynomial time (eg. sorting, shortest path).",
      "**NP**: a given solution can be **verified** in polynomial time, though finding one may not be (eg. Sudoku, subset-sum).",
      "**NP-hard**: at least as hard as the hardest NP problem. **NP-complete**: both in NP and NP-hard (eg. SAT, TSP decision).",
      "Relation: **P ⊆ NP**, since anything solvable in polynomial time is verifiable in polynomial time; whether P = NP is unknown.",
    ],
  }),
  S(34, "back", "Differentiate between backtracking and branch & bound.", {
    def: "Both search a **state-space tree** of partial solutions; **backtracking** explores it depth-first and abandons infeasible branches, while **branch & bound** computes a **bound (cost)** for each node, expands the most promising one and prunes nodes that cannot beat the best answer.",
    visual: "daa-bt-bb",
    table: {
      head: ["Backtracking", "Branch & bound"],
      rows: [
        ["DFS order of the state-space tree", "BFS / least-cost (best-first) order"],
        ["Prunes only infeasible nodes", "Also prunes nodes whose bound cannot beat the best so far"],
        ["Decision problems: find one or all solutions", "Optimisation problems: minimum or maximum cost"],
        ["*Eg:* N-queens, graph colouring", "*Eg:* job assignment, 0/1 knapsack, TSP"],
      ],
    },
  }),
  S(35, "greedy", "What is the travelling salesman problem (TSP)?", {
    def: "Given cities x₁ … xₙ and the cost cᵢⱼ of travelling from xᵢ to xⱼ, the **TSP** is to find a route that **starts and ends at x₁ and visits every other city exactly once at minimum total cost**.",
    visual: "daa-tsp",
    list: [
      "The graph is given as an **adjacency (cost) matrix**.",
      "Brute force tries all (n − 1)! tours: *4 cities → 3! = 6 tours; minimum A → B → D → C → A = 10 + 25 + 30 + 15 = 80.*",
      "**Greedy (nearest neighbour)**: always go to the cheapest unvisited city; fast but not always optimal. TSP is NP-hard.",
    ],
  }),

  /* ================================================================ 5-MARK QUESTIONS FROM THE NOTES */
  L(36, "basics", "Explain the various algorithm design techniques with examples.", {
    def: "An **algorithm design technique** (strategy) is a general approach to designing algorithms that applies to many different problems.",
    visual: "daa-techniques",
    points: [
      ["Brute force", "Try all possible options directly. Simple but slow; does not guarantee an optimal (efficient) solution. *Eg: linear search, bubble, selection and insertion sort.*"],
      ["Divide and conquer", "**Divide** the problem into sub-problems, **conquer** (solve) them recursively, **combine** the answers: T(n) = aT(n/b) + f(n). *Eg: binary search, merge sort, quick sort, Strassen's method.*"],
      ["Dynamic programming", "An extension of D&C for **overlapping sub-problems**: solve each once and store it in a table. *Eg: Fibonacci, matrix chain multiplication, LCS, 0/1 knapsack, Floyd-Warshall.*"],
      ["Greedy technique", "Make the locally best choice at every step. *Eg: fractional knapsack, Huffman coding, job sequencing (activity selection), Dijkstra, TSP (nearest neighbour).*"],
      ["Backtracking", "Build the solution step by step and **back up** as soon as a partial solution cannot be completed. *Eg: N-queens, graph colouring, DFS.*"],
      ["Branch and bound", "Search a state-space tree using a **bound (cost)** to prune nodes that cannot give a better answer. *Eg: job assignment, 0/1 knapsack, TSP.*"],
      ["Randomized algorithms", "Use random choices while running, to avoid bad worst cases on average. *Eg: randomized quick sort (random pivot).*"],
    ],
    table: {
      head: ["Technique", "Guarantees optimum?", "Typical time"],
      rows: [
        ["Brute force", "Only if exhaustive", "Often O(n²), O(2ⁿ), O(n!)"],
        ["Divide & conquer", "Yes (for its problems)", "O(log n), O(n log n)"],
        ["Dynamic programming", "Yes", "Polynomial (O(n²), O(n³), O(nW))"],
        ["Greedy", "Only for some problems", "O(n log n)"],
        ["Backtracking / B&B", "Yes (search)", "Exponential worst case"],
      ],
    },
    end: "Choosing the right technique (divide & conquer, DP or greedy instead of brute force) is what turns an exponential solution into a polynomial one.",
  }),
  L(37, "recur", "Explain the iterative method of solving recurrences. Solve T(n) = T(n/2) + c and T(n) = 2T(n/2) + n.", {
    def: "The **iterative (iteration) method** expands the recurrence by **repeated substitution**, writes it as a **sum of terms plus the initial condition**, and simplifies that sum.",
    visual: "daa-derive-iter",
    points: [
      ["Method", "1) Substitute the recurrence into itself again and again; 2) find the pattern after k steps; 3) choose k so the argument reaches the base case (n/2ᵏ = 1 or n − k = 1); 4) substitute and simplify."],
      ["Ex 1: expand", "T(n) = T(n/2) + c = T(n/2²) + 2c = T(n/2³) + 3c = … = **T(n/2ᵏ) + kc** …(1)"],
      ["Ex 1: base case", "Let n/2ᵏ = 1 → n = 2ᵏ → log₂n = k log₂2 → **k = log₂n** …(2)"],
      ["Ex 1: result", "From (1) and (2): T(n) = T(1) + c log₂n = d + c log₂n → **T(n) = O(log n)**, S(n) = O(1). (Binary search.)"],
      ["Ex 2: expand", "T(n) = 2T(n/2) + n = 2[2T(n/4) + n/2] + n = 2²T(n/2²) + 2n = … = **2ᵏT(n/2ᵏ) + kn** …(1)"],
      ["Ex 2: base case", "n/2ᵏ = 1 → k = log₂n and 2ᵏ = n."],
      ["Ex 2: result", "T(n) = n·T(1) + n log₂n = cn + n log n → **T(n) = O(n log n)**. (Merge sort.)"],
    ],
    end: "The iterative method turns a recurrence into an ordinary sum; finding k from the base case (usually k = log₂n or n − 1) finishes the job.",
  }),
  L(38, "recur", "State the Master theorem. Solve: T(n) = 2T(n/2) + n, T(n) = 4T(n/2) + n², T(n) = 2T(n/2) + √n and T(n) = 8T(n/2) + n².", {
    def: MASTER_DEF,
    intro: "**Why n^(log_b a)?** Unrolling T(n) = aT(n/b) gives aᵏT(n/bᵏ); with n/bᵏ = 1, k = log_b n and a^(log_b n) = n^(log_b a) (log property): the total cost of the leaves. The theorem asks whether the leaves or f(n) dominate.",
    visual: "daa-master",
    points: [
      ["Case 1: leaves dominate", "If f(n) = O(n^(log_b a − ε)) for some ε > 0 → **T(n) = Θ(n^(log_b a))**."],
      ["Case 2: all levels equal", "If f(n) = Θ(n^(log_b a)) → **T(n) = Θ(n^(log_b a) log n)**."],
      ["Case 3: root dominates", "If f(n) = Ω(n^(log_b a + ε)) and **a·f(n/b) ≤ c·f(n)** for some c < 1 (regularity condition) → **T(n) = Θ(f(n))**."],
      ["T(n) = 2T(n/2) + n", "a = 2, b = 2: n^(log₂2) = n = f(n) → Case 2 → **Θ(n log n)**."],
      ["T(n) = 4T(n/2) + n²", "a = 4, b = 2: n^(log₂4) = n² = f(n) → Case 2 → **Θ(n² log n)**."],
      ["T(n) = 2T(n/2) + √n", "n^(log₂2) = n; f(n) = n^½ = n^(1 − ½), ε = ½ → Case 1 → **Θ(n)**."],
      ["T(n) = 8T(n/2) + n²", "n^(log₂8) = n³; f(n) = n² = n^(3 − 1), ε = 1 → Case 1 → **Θ(n³)**."],
    ],
    table: {
      head: ["Recurrence", "n^(log_b a)", "f(n)", "Case", "T(n)"],
      rows: [
        ["2T(n/2) + n", "n", "n", "2", "Θ(n log n)"],
        ["4T(n/2) + n²", "n²", "n²", "2", "Θ(n² log n)"],
        ["2T(n/2) + √n", "n", "n^½", "1", "Θ(n)"],
        ["8T(n/2) + n²", "n³", "n²", "1", "Θ(n³)"],
        ["2T(n/2) + n²", "n", "n²", "3 (c = ½)", "Θ(n²)"],
      ],
    },
    end: "Compute n^(log_b a), compare it with f(n), and the case gives the answer directly; check the regularity condition before using Case 3.",
  }),
  L(39, "brute", "Explain bubble sort algorithm with an example and analyse its complexity.", {
    def: "**Bubble sort** is a brute-force sorting algorithm that repeatedly compares **adjacent elements** and swaps them if they are in the wrong order; after each pass the **largest remaining element bubbles to its correct position** at the end.",
    visual: "daa-bubble",
    points: [
      ["Pseudo code", "bubble_sort(a, n): 1. for i ← 0 to n − 2 do 2. for j ← 0 to n − 2 − i do 3. if a[j] > a[j + 1] then 4. exchange(a[j], a[j + 1])."],
      ["Outer loop i", "Counts the passes; after pass i the last i elements are in place and are not compared again."],
      ["Inner loop j", "Compares neighbours a[j] and a[j + 1] and swaps them when out of order."],
      ["Example: pass 1", "46, 91, 23, 2, 69 → (46, 91) ok; (91, 23) swap; (91, 2) swap; (91, 69) swap → 46, 23, 2, 69, **91**."],
      ["Passes 2–4", "Pass 2 → 23, 2, 46, **69, 91**; pass 3 → 2, 23, **46, 69, 91**; pass 4 → **2, 23, 46, 69, 91** (no swap). Total 10 comparisons, 6 swaps."],
      ["Time complexity", "Comparisons = (n − 1) + (n − 2) + … + 1 = n(n − 1)/2 = ½(n² − n) → **T(n) = O(n²)**; best case O(n) with a swap flag on already sorted input."],
      ["Space complexity", "Sorts in place with one temporary variable → **S(n) = O(1)**; stable."],
    ],
    end: "Bubble sort is simple and needs no extra memory, but its O(n²) comparisons make it suitable only for small or nearly sorted lists.",
  }),
  L(40, "brute", "Explain selection sort and insertion sort with an example.", {
    def: "**Selection sort** places the **smallest** remaining element in its correct position on every pass; **insertion sort** takes the next element and **inserts it into its correct position** in the already sorted left part.",
    visual: "daa-selins",
    points: [
      ["Selection sort: pseudo code", "sel_sort(a, n): for i ← 0 to n − 2: for j ← i + 1 to n − 1: if a[i] > a[j] then exchange(a[i], a[j])."],
      ["Selection sort: example", "20, 16, 3, 40, 55, 1, 7 → pass 1 puts 1 at index 0 (1, 20, 16, 40, 55, 3, 7) → pass 2 puts 3 at index 1 → … → **1, 3, 7, 16, 20, 40, 55**."],
      ["Selection sort: complexity", "n(n − 1)/2 comparisons in every case → **T(n) = O(n²)**, S(n) = O(1)."],
      ["Insertion sort: pseudo code", "ins_sort(a, n): for i ← 1 to n − 1: j ← i; while j > 0 and a[j] < a[j − 1]: exchange(a[j], a[j − 1]); j ← j − 1."],
      ["Insertion sort: example", "20, 16, 3, 40, 55, 1, 7 → 16, 20 → 3, 16, 20 → 40, 55 stay → 1 moves to the front → 7 goes after 3 → **1, 3, 7, 16, 20, 40, 55**."],
      ["Insertion sort: complexity", "Worst case (reverse order) 1 + 2 + … + (n − 1) = **O(n²)**; best case (already sorted) **O(n)**; S(n) = O(1)."],
    ],
    table: {
      head: ["Basis", "Selection sort", "Insertion sort"],
      rows: [
        ["Idea", "Select the minimum, put it in front", "Insert the next element into the sorted part"],
        ["Best case", "O(n²)", "O(n)"],
        ["Worst case", "O(n²)", "O(n²)"],
        ["Extra space", "O(1)", "O(1)"],
        ["Good for", "Few writes needed", "Nearly sorted data"],
      ],
    },
    end: "Both are simple in-place O(n²) brute-force sorts; insertion sort adapts to already sorted input and finishes in O(n).",
  }),
  L(41, "dac", "Explain merge sort algorithm with an example. Analyse its complexity.", {
    def: "**Merge sort** is a divide-and-conquer sorting algorithm that **divides** the array into two halves at the middle, **sorts each half recursively** and **merges** the two sorted halves into one sorted array.",
    visual: "daa-merge",
    points: [
      ["Algorithm", "merge_sort(a, lb, ub): if lb < ub then q ← ⌊(lb + ub)/2⌋; merge_sort(a, lb, q); merge_sort(a, q + 1, ub); merge(a, lb, q, ub)."],
      ["Merge procedure", "i ← lb, j ← q + 1, k ← lb; while i ≤ q and j ≤ ub: copy the smaller of a[i], a[j] into b[k]; copy whatever is left of either half; copy b[lb..ub] back into a."],
      ["Example: divide", "60, 25, 14, 3, 49, 79, 20, 38, 57 → q = ⌊(0 + 8)/2⌋ = 4 → [60 25 14 3 49] and [79 20 38 57] → … → single elements."],
      ["Example: merge", "[25 60], [3 49], [20 79], [38 57] → [14 25 60] → [3 14 25 49 60] and [20 38 57 79] → **3, 14, 20, 25, 38, 49, 57, 60, 79**."],
      ["Recurrence", "T(n) = 2T(n/2) + Θ(n): two halves plus a linear merge."],
      ["Time complexity", "Master Case 2 (a = 2, b = 2, f(n) = n = n^(log₂2)) → **T(n) = Θ(n log n)** in the best, average and worst case."],
      ["Space complexity", "A temporary array of n elements → **S(n) = Θ(n)**; merge sort is stable."],
    ],
    end: "Merge sort guarantees O(n log n) for every input at the cost of O(n) extra memory: a time-space tradeoff against in-place sorts.",
  }),
  L(42, "dac", "Explain quick sort with its partition algorithm and an example. Discuss its best and worst case.", {
    def: "**Quick sort** is a divide-and-conquer sorting algorithm that picks a **pivot**, **partitions** the array so that smaller elements go to its left and larger ones to its right (the pivot reaches its final place), and then sorts the two parts recursively.",
    visual: "daa-quick",
    points: [
      ["Pivot choice", "First element (generally), last, middle or a random element (randomised quick sort)."],
      ["quicksort(a, lb, ub)", "if lb < ub: q ← partition(a, lb, ub); quicksort(a, lb, q − 1); quicksort(a, q + 1, ub)."],
      ["partition(a, lb, ub)", "pivot ← a[lb]; up ← lb; down ← ub; while up < down: move up right while a[up] ≤ pivot; move down left while a[down] > pivot; if up < down swap a[up] and a[down]. Finally swap a[lb] with a[down] and return down."],
      ["Example", "22, 67, 43, 58, 7, 19, 61, 10, 70 (pivot 22): swap 67↔10, 43↔19, 58↔7 → 22, 10, 19, 7, 58, 43, 61, 67, 70; up and down cross, swap 22 with 7 → 7, 10, 19, **22**, 58, 43, 61, 67, 70. Sorting both sides gives 7, 10, 19, 22, 43, 58, 61, 67, 70."],
      ["Best / average case", "The pivot splits the array into two near-equal halves: T(n) = 2T(n/2) + n = **O(n log n)**."],
      ["Worst case", "Already sorted or reverse sorted input, pivot always the min or max: T(n) = T(n − 1) + n = **O(n²)**."],
      ["Space", "Sorts in place; recursion stack O(log n) on average, O(n) in the worst case. Not stable."],
    ],
    table: {
      head: ["Case", "When", "Recurrence", "Time"],
      rows: [
        ["Best", "Pivot is the median", "2T(n/2) + n", "O(n log n)"],
        ["Average", "Random input", "≈ 2T(n/2) + n", "O(n log n)"],
        ["Worst", "Sorted / reverse sorted", "T(n − 1) + n", "O(n²)"],
      ],
    },
    end: "Quick sort is usually the fastest in-place sort in practice; a random pivot makes its O(n²) worst case very unlikely, while merge sort guarantees O(n log n).",
  }),
  L(43, "dac", "Explain bucket sort with an example.", {
    def: "**Bucket sort** distributes n input numbers (usually floating-point values in [0, 1)) into **n buckets**, sorts each bucket separately and then **concatenates** the buckets in order.",
    visual: "daa-bucket",
    points: [
      ["Step 1: create buckets", "Make n empty buckets B[0] … B[n − 1] (here 10)."],
      ["Step 2: scatter", "Put each x into bucket ⌊n·x⌋: 0.78 × 10 = 7.8 → B[7]; 0.17 → B[1]; 0.39 → B[3]; 0.26 → B[2]; 0.72 → B[7]; 0.94 → B[9]; 0.21 → B[2]; 0.12 → B[1]; 0.23 → B[2]; 0.68 → B[6]."],
      ["Step 3: sort each bucket", "B[1] = {0.12, 0.17}, B[2] = {0.21, 0.23, 0.26}, B[3] = {0.39}, B[6] = {0.68}, B[7] = {0.72, 0.78}, B[9] = {0.94} (insertion sort inside a bucket)."],
      ["Step 4: merge", "Concatenate B[0] … B[9]: **0.12, 0.17, 0.21, 0.23, 0.26, 0.39, 0.68, 0.72, 0.78, 0.94**."],
      ["Time complexity", "Average **O(n)** (linear) when the values are spread evenly; worst case O(n²) if all fall into one bucket."],
      ["Space complexity", "Higher than in-place sorts: **O(n)** for the buckets."],
    ],
    end: "Bucket sort beats the O(n log n) comparison sorts on uniformly distributed floating-point data by spending extra memory on buckets.",
  }),
  L(44, "dac", "Explain Strassen's matrix multiplication method. How is it better than the traditional method?", {
    def: "**Strassen's method** is a divide-and-conquer algorithm that multiplies two n × n matrices (n a power of 2) with **7 multiplications of n/2 × n/2 sub-matrices instead of 8**, giving **O(n^2.81)** time instead of O(n³).",
    visual: "daa-strassen",
    points: [
      ["Traditional method", "C[i][j] += A[i][k] × B[k][j] with three nested loops over i, j, k → **O(n³)**."],
      ["Plain divide & conquer", "Split A, B, C into four n/2 × n/2 blocks: C₁₁ = A₁₁B₁₁ + A₁₂B₂₁, etc. 8 multiplications + 4 additions: T(n) = 8T(n/2) + Θ(n²) = Θ(n^(log₂8)) = **Θ(n³)**, no gain."],
      ["Strassen's 7 products", "M₁ = (A₁₁ + A₂₂)(B₁₁ + B₂₂), M₂ = (A₂₁ + A₂₂)B₁₁, M₃ = A₁₁(B₁₂ − B₂₂), M₄ = A₂₂(B₂₁ − B₁₁), M₅ = (A₁₁ + A₁₂)B₂₂, M₆ = (A₂₁ − A₁₁)(B₁₁ + B₁₂), M₇ = (A₁₂ − A₂₂)(B₂₁ + B₂₂)."],
      ["Combine", "C₁₁ = M₁ + M₄ − M₅ + M₇, C₁₂ = M₃ + M₅, C₂₁ = M₂ + M₄, C₂₂ = M₁ − M₂ + M₃ + M₆ (18 additions/subtractions in all)."],
      ["Recurrence", "T(n) = 7T(n/2) + 18·Θ(n²) → Master Case 1: n^(log₂7) = n^2.807 dominates n² → **T(n) = Θ(n^2.81)**."],
      ["Trade-off", "One multiplication is replaced by extra additions and temporary matrices, so it is faster only for large n and needs more memory."],
    ],
    end: "By trading one block multiplication for extra additions, Strassen's method lowers matrix multiplication from Θ(n³) to Θ(n^2.81).",
  }),
  L(45, "dp", "Explain matrix chain multiplication using dynamic programming with an example.", {
    def: "**Matrix chain multiplication (MCM)**: given a chain A₁A₂…Aₙ where Aᵢ is pᵢ₋₁ × pᵢ, find the **parenthesization (order) that needs the minimum number of scalar multiplications**. Every order gives the same product, but not the same cost.",
    intro: "*Why order matters:* A₁ (10×20), A₂ (20×30), A₃ (30×5): (A₁A₂)A₃ = 10·20·30 + 10·30·5 = 6000 + 1500 = 7500, but A₁(A₂A₃) = 20·30·5 + 10·20·5 = 3000 + 1000 = 4000.",
    visual: "daa-mcm",
    points: [
      ["Recurrence", "m[i, i] = 0; **m[i, j] = min over i ≤ k < j of { m[i, k] + m[k + 1, j] + pᵢ₋₁·pₖ·pⱼ }**; s[i, j] = the k that gives the minimum."],
      ["Example", "A₁ 30×1, A₂ 1×40, A₃ 40×10, A₄ 10×25 → p = (30, 1, 40, 10, 25)."],
      ["Chain length 2", "m[1,2] = 30·1·40 = 1200; m[2,3] = 1·40·10 = 400; m[3,4] = 40·10·25 = 10000."],
      ["Chain length 3", "m[1,3] = min(k=1: 0 + 400 + 30·1·10 = **700**, k=2: 1200 + 0 + 30·40·10 = 13200) = 700, s = 1. m[2,4] = min(k=2: 0 + 10000 + 1·40·25 = 11000, k=3: 400 + 0 + 1·10·25 = **650**) = 650, s = 3."],
      ["Chain length 4", "m[1,4] = min(k=1: 0 + 650 + 30·1·25 = **1400**, k=2: 1200 + 10000 + 30·40·25 = 41200, k=3: 700 + 0 + 30·10·25 = 8200) = **1400**, s[1,4] = 1."],
      ["Parenthesization", "s[1,4] = 1 → A₁(A₂A₃A₄); s[2,4] = 3 → (A₂A₃)A₄; so **A₁((A₂A₃)A₄)** with **1400** multiplications."],
      ["Complexity", "Three nested loops (chain length, i, k) → **T(n) = O(n³)**; tables m and s → **S(n) = O(n²)**."],
    ],
    table: {
      head: ["m[i, j]", "j = 1", "j = 2", "j = 3", "j = 4"],
      rows: [
        ["i = 1", "0", "1200", "700", "1400"],
        ["i = 2", "", "0", "400", "650"],
        ["i = 3", "", "", "0", "10000"],
        ["i = 4", "", "", "", "0"],
      ],
    },
    end: "DP fills the m table diagonal by diagonal so each sub-chain is costed once; the s table then prints the optimal brackets.",
  }),
  L(46, "dp", "Explain the longest common subsequence (LCS) problem. Find the LCS of X = ⟨A, B, C, B, D, A, B⟩ and Y = ⟨B, D, C, A, B, A⟩.", {
    def: "A **subsequence** is obtained from a sequence by leaving out some elements without changing the order. Given X = ⟨x₁…xₘ⟩ and Y = ⟨y₁…yₙ⟩, the **LCS problem** is to find a **common subsequence of maximum length**.",
    visual: "daa-lcs",
    points: [
      ["Optimal substructure", "If xₘ = yₙ, then zₖ = xₘ = yₙ and Zₖ₋₁ is an LCS of Xₘ₋₁ and Yₙ₋₁. If xₘ ≠ yₙ, Z is an LCS of (Xₘ₋₁, Y) or of (X, Yₙ₋₁), whichever is longer."],
      ["Recursive formula", "c[i, j] = 0 if i = 0 or j = 0; **c[i−1, j−1] + 1** if xᵢ = yⱼ (↖); **max(c[i−1, j], c[i, j−1])** if xᵢ ≠ yⱼ (↑ or ←)."],
      ["LCS-length algorithm", "Fill row 0 and column 0 with 0; for i = 1..m, for j = 1..n apply the formula and store the arrow in b[i, j]; return c and b."],
      ["Example table", "X = ABCBDAB along the rows, Y = BDCABA along the columns; the last cell **c[7, 6] = 4**."],
      ["Trace back (Print-LCS)", "Start at c[7, 6] and follow the arrows: ↖ means the letter is in the LCS, ↑ go up, ← go left. The ↖ cells read **B, C, B, A**."],
      ["Answer", "Length of LCS = **4**, LCS = **BCBA**."],
      ["Complexity", "Filling the (m + 1) × (n + 1) table: **T = O(mn)**, space **O(mn)**; printing the LCS takes O(m + n)."],
    ],
    end: "LCS has overlapping sub-problems and optimal substructure, so DP solves it in O(mn) instead of checking all 2ᵐ subsequences of X.",
  }),
  L(47, "dp", "Solve the 0/1 knapsack problem using dynamic programming: W = 10, values (10, 40, 30, 50), weights (5, 4, 6, 3).", {
    def: "**0/1 knapsack**: given n items with values vᵢ and weights wᵢ and a bag of capacity W, choose a subset T ⊆ {1 … n} that **maximises Σvᵢ subject to Σwᵢ ≤ W**; each item is either taken whole (1) or left (0).",
    visual: "daa-ks01",
    points: [
      ["DP table", "V[i, w] = best value using items 1..i with capacity w, for 0 ≤ i ≤ n, 0 ≤ w ≤ W; V[0, w] = 0."],
      ["Recurrence", "V[i, w] = V[i−1, w] if wᵢ > w; otherwise **max(V[i−1, w], vᵢ + V[i−1, w − wᵢ])** (leave item i or take it)."],
      ["Rows 1–2", "Item 1 (10, 5): 10 from w = 5. Item 2 (40, 4): 40 from w = 4; at w = 9, 10: max(10, 40 + V[1, 5]) = 50."],
      ["Rows 3–4", "Item 3 (30, 6): V[3, 10] = max(50, 30 + V[2, 4]) = 70. Item 4 (50, 3): V[4, 7] = max(40, 50 + V[3, 4]) = 90; V[4, 10] = max(70, 50 + V[3, 7]) = **90**."],
      ["Find the items", "i = 4, k = 10: V[4,10] ≠ V[3,10] → take item 4, k = 7; V[3,7] = V[2,7] → skip 3; V[2,7] ≠ V[1,7] → take item 2, k = 3; V[1,3] = V[0,3] → skip 1."],
      ["Answer", "T = {item 2, item 4}: weight 4 + 3 = 7 ≤ 10, **maximum profit = 40 + 50 = 90**."],
      ["Complexity", "(n + 1)(W + 1) cells → **T(n) = O(nW)**, S(n) = O(nW)."],
    ],
    table: {
      head: ["i \\ w", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
      rows: [
        ["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"],
        ["1", "0", "0", "0", "0", "0", "10", "10", "10", "10", "10", "10"],
        ["2", "0", "0", "0", "0", "40", "40", "40", "40", "40", "50", "50"],
        ["3", "0", "0", "0", "0", "40", "40", "40", "40", "40", "50", "70"],
        ["4", "0", "0", "0", "50", "50", "50", "50", "90", "90", "90", "90"],
      ],
    },
    end: "DP checks both choices for every item and capacity, which the greedy method cannot do for 0/1 items; the best load is items 2 and 4 with profit 90.",
  }),
  L(48, "greedy", "Solve the fractional knapsack problem using the greedy method: W = 60, weights (5, 10, 20, 30, 40), profits (30, 20, 100, 90, 160).", {
    def: "In the **fractional knapsack** problem items may be broken, so a **fraction** of an item can be taken. The **greedy** method takes items in decreasing order of **profit per unit weight (vᵢ/wᵢ)** and gives the optimal answer.",
    visual: "daa-frac",
    points: [
      ["Algorithm", "Frac_KS(v, w, W): for each i, p[i] = v[i]/w[i]; sort items by p in descending order; while W > 0: amt = min(W, w[i]); take amt of item i; W = W − amt; i = i + 1."],
      ["Step 1: ratios", "p = 30/5 = 6, 20/10 = 2, 100/20 = 5, 90/30 = 3, 160/40 = 4."],
      ["Step 2: sort", "I₁ (6), I₃ (5), I₅ (4), I₄ (3), I₂ (2)."],
      ["Step 3: add I₁", "Profit = 0 + 30 = 30, capacity left = 60 − 5 = 55."],
      ["Step 4: add I₃", "Profit = 30 + 100 = 130, capacity left = 55 − 20 = 35."],
      ["Step 5: fraction of I₅", "I₅ (weight 40) does not fit in 35, so take 35/40 of it: (35/40) × 160 = 140. Profit = 130 + 140 = **270**, capacity = 0."],
      ["Complexity", "Sorting dominates: **T(n) = O(n log n)**, S(n) = O(n)."],
    ],
    table: {
      head: ["Item", "Weight", "Profit", "v/w", "Fraction", "Profit earned"],
      rows: [
        ["I₁", "5", "30", "6", "1", "30"],
        ["I₃", "20", "100", "5", "1", "100"],
        ["I₅", "40", "160", "4", "35/40", "140"],
        ["I₄", "30", "90", "3", "0", "0"],
        ["I₂", "10", "20", "2", "0", "0"],
        ["Total", "60", "", "", "", "**270**"],
      ],
    },
    end: "Taking the highest profit-per-kg first and filling the rest with a fraction gives the maximum profit 270; this greedy rule is optimal only because items can be broken.",
  }),
  L(49, "greedy", "Explain Huffman coding with an example: characters A, B, C, D, E, F with frequencies 25, 15, 10, 5, 20, 13.", {
    def: "**Huffman coding** is a greedy algorithm that builds an **optimal variable-length prefix code** for data compression: frequent characters get short codewords, rare ones long codewords, and **no codeword is a prefix of another**.",
    visual: "daa-huffman",
    points: [
      ["Why prefix codes", "With A = 00, B = 01, C = 0100, the bits 0100… could be B followed by A or the start of C: B is a prefix of C, so decoding is ambiguous. A prefix code decodes uniquely."],
      ["Method", "1) Make a leaf for every character with its frequency (min-priority queue). 2) Remove the two nodes of lowest frequency. 3) Join them under a new node whose frequency is their sum. 4) Repeat until one root is left (|C| − 1 merges). Label left edges 0 and right edges 1."],
      ["Merges", "D5 + C10 = 15; F13 + B15 = 28; DC15 + E20 = 35; A25 + FB28 = 53; DCE35 + AFB53 = 88 (root)."],
      ["Codes", "D = 000, C = 001, E = 01, A = 10, F = 110, B = 111."],
      ["Bits needed", "Σ f × length = 25·2 + 15·3 + 10·3 + 5·3 + 20·2 + 13·3 = **219 bits**, against 88 × 3 = 264 bits for a fixed 3-bit code."],
      ["Algorithm", "Huffman(C): n = |C|; Q = C; for i = 1 to n − 1: z = allocate_node(); x = left[z] = extract_min(Q); y = right[z] = extract_min(Q); f[z] = f[x] + f[y]; insert(Q, z); return extract_min(Q)."],
      ["Complexity", "n − 1 merges, each with O(log n) heap operations → **T(n) = O(n log n)**, S(n) = O(n)."],
    ],
    table: {
      head: ["Character", "Frequency", "Code", "Bits × frequency"],
      rows: [
        ["A", "25", "10", "50"],
        ["B", "15", "111", "45"],
        ["C", "10", "001", "30"],
        ["D", "5", "000", "15"],
        ["E", "20", "01", "40"],
        ["F", "13", "110", "39"],
        ["Total", "88", "", "**219**"],
      ],
    },
    end: "Always merging the two rarest nodes gives an optimal prefix code: 219 bits instead of 264 here, about 17% smaller.",
  }),
  L(50, "greedy", "Explain job sequencing with deadlines. Solve for J1–J6 with deadlines (5, 3, 3, 2, 4, 2) and profits (200, 180, 190, 300, 120, 100).", {
    def: "**Job sequencing with deadlines**: every job has a deadline and a profit that is earned only if the job is completed by its deadline. With **one processor** and **1 unit of time per job**, find the schedule that **maximises the total profit**.",
    visual: "daa-jobseq",
    points: [
      ["Constraints", "Only one processor; each job takes 1 unit of time; a job earns its profit only if it finishes within its deadline."],
      ["Greedy idea", "Sort jobs by profit in descending order; put each job in the **latest free slot on or before its deadline**; if no slot is free, reject it."],
      ["Algorithm", "JS(job, deadline): for i = 1 to n: k = min(dmax, deadline(i)); while k ≥ 1: if timeslot[k] is empty then timeslot[k] = job(i), break; k = k − 1."],
      ["Example: order", "dmax = 5. By profit: J4 (300, d2), J1 (200, d5), J3 (190, d3), J2 (180, d3), J5 (120, d4), J6 (100, d2)."],
      ["Example: slots", "J4 → slot 2; J1 → slot 5; J3 → slot 3; J2 → slot 3 and 2 taken → slot 1; J5 → slot 4; J6 → slots 2 and 1 taken → rejected."],
      ["Answer", "Sequence **J2, J4, J3, J5, J1**; profit = 300 + 200 + 190 + 180 + 120 = **990**."],
      ["Complexity", "For each job, search up to dmax slots → **T(n) = O(n²)**, S(n) = O(n)."],
    ],
    table: {
      head: ["Slot", "0–1", "1–2", "2–3", "3–4", "4–5"],
      rows: [["Job", "J2", "J4", "J3", "J5", "J1"], ["Profit", "180", "300", "190", "120", "200"]],
    },
    end: "Scheduling the most profitable jobs first, each as late as its deadline allows, keeps early slots free for others and gives the maximum profit 990.",
  }),
  L(51, "back", "Explain backtracking. Solve the 4-queens problem using backtracking.", {
    def: "**Backtracking** builds a solution one component at a time and **abandons (backtracks from) a partial solution as soon as it cannot lead to a valid complete solution**, returning to the previous step to try the next option.",
    intro: "**N-queens problem**: place N queens on an N × N chessboard so that no queen attacks another, ie. no two queens in the same row, column or diagonal.",
    visual: "daa-queens",
    points: [
      ["Small N", "N = 1: trivial. N = 2 and N = 3: no solution (the second queen is always attacked). Solutions exist from N = 4."],
      ["Algorithm", "1) Place queens one per row (or column), starting from the first. 2) If all queens are placed, print the solution. 3) Else try every column of the current row; if a square is safe, place the queen and solve the rest recursively. 4) If that leads to a solution return true; else remove the queen (backtrack, mark the cell 0) and try the next column. 5) If no column works, return false."],
      ["Trace: Q1 in column 1", "Q1 (1,1) → Q2 (2,3) → Q3 has no safe square → backtrack, Q2 → (2,4) → Q3 (3,2) → Q4 has no safe square → backtrack until Q1 must move."],
      ["Trace: Q1 in column 2", "Q1 (1,2) → Q2 (2,4) → Q3 (3,1) → Q4 (4,3): all safe."],
      ["Solution", "(Q1, Q2, Q3, Q4) = **(2, 4, 1, 3)**; its mirror image **(3, 1, 4, 2)** is the second solution."],
      ["Complexity", "N choices per level, pruned by the safety check → **T(n) = Θ(n!)**; board **S(n) = Θ(n²)**."],
    ],
    end: "Backtracking avoids building complete boards that are already invalid: as soon as a queen is attacked it undoes the last choice, so 4-queens is solved after only a few dead ends.",
  }),
  L(52, "graph", "Explain BFS and DFS graph traversal algorithms with examples.", {
    def: "**Graph traversal** visits every vertex of a graph G(V, E) exactly once from a source vertex. **BFS** visits level by level using a **queue**; **DFS** goes as deep as possible first using a **stack** (or recursion).",
    visual: "daa-traversal",
    points: [
      ["BFS algorithm", "BFS(G, s): create a queue Q; enqueue s; mark s visited; while Q is not empty: v = dequeue(Q); for each neighbour w of v: if w is not visited, enqueue w and mark it visited."],
      ["BFS example", "A–(B, C), B–(D, E), C–(F, G) from A: queue A → B C → C D E → D E F G → … → order **A, B, C, D, E, F, G**."],
      ["BFS uses", "Shortest path (fewest edges) in an unweighted graph, level-order traversal, connected components."],
      ["DFS algorithm", "DFS(G, s): create a stack S; push s; mark s visited; while S is not empty: v = pop(S); for each neighbour w of v: if w is not visited, push w and mark it visited. (Recursive form: visit v, then DFS each unvisited neighbour.)"],
      ["DFS example", "From A: A → B → D (no more neighbours, back up) → E → back to A → C → F → G → order **A, B, D, E, C, F, G**."],
      ["DFS uses", "Path finding, cycle detection, topological sort, backtracking on state-space trees."],
      ["Complexity", "Adjacency list: **T = O(V + E)**; adjacency matrix: **O(V²)**; space **O(V)** for the visited array and the queue/stack."],
    ],
    table: {
      head: ["Basis", "BFS", "DFS"],
      rows: [
        ["Data structure", "Queue (FIFO)", "Stack / recursion (LIFO)"],
        ["Order", "Level by level", "Deep first, then backtrack"],
        ["Shortest path (unweighted)", "Yes", "No"],
        ["Time (list / matrix)", "O(V + E) / O(V²)", "O(V + E) / O(V²)"],
      ],
    },
    end: "BFS spreads out in rings from the source while DFS dives down one path at a time; both touch every vertex and edge once.",
  }),
  L(53, "graph", "Explain Dijkstra's algorithm for the single-source shortest path problem with an example.", {
    def: "**Dijkstra's algorithm** solves the **single-source shortest path** problem for a weighted directed graph G(V, E) with **non-negative edge weights** (w(u, v) ≥ 0) using a **greedy** strategy.",
    visual: "daa-dijkstra",
    points: [
      ["Idea", "Keep a set S of vertices whose final shortest distance from the source s is known. Repeatedly pick the vertex u ∈ V − S with the minimum estimate d[u], insert u into S and **relax** every edge leaving u."],
      ["Relaxation", "relax(u, v, w): if d[v] > d[u] + w(u, v) then d[v] = d[u] + w(u, v)."],
      ["Algorithm DA(G, w, s)", "1. Initialize-single-source(G, s) (d[s] = 0, others ∞). 2. S ← ∅. 3. Q ← V[G]. 4. while Q ≠ ∅: 5. u ← extract_min(Q); 6. S ← S ∪ {u}; 7. for each vertex v ∈ Adj[u]: 8. relax(u, v, w)."],
      ["Example", "Edges 1→2 (2), 1→3 (4), 2→3 (1), 2→4 (7), 3→5 (3), 5→4 (2), 4→6 (1), 5→6 (5); source 1."],
      ["Iterations", "S = {1}: d2 = 2, d3 = 4. Add 2: d3 = min(4, 2 + 1) = 3, d4 = 9. Add 3: d5 = 3 + 3 = 6. Add 5: d4 = min(9, 6 + 2) = 8, d6 = 11. Add 4: d6 = min(11, 8 + 1) = 9. Add 6."],
      ["Result", "From 1: **d2 = 2, d3 = 3, d4 = 8, d5 = 6, d6 = 9**; path to 6 is 1 → 2 → 3 → 5 → 4 → 6."],
      ["Complexity", "Adjacency matrix: **O(V²)**; adjacency list with a binary heap: **O(E log V)**."],
      ["Drawback", "Does not work with negative weights, because a vertex in S is never revisited; Bellman-Ford is used then."],
    ],
    table: {
      head: ["Added to S", "d[2]", "d[3]", "d[4]", "d[5]", "d[6]"],
      rows: [
        ["1", "2", "4", "∞", "∞", "∞"],
        ["2", "**2**", "3", "9", "∞", "∞"],
        ["3", "2", "**3**", "9", "6", "∞"],
        ["5", "2", "3", "8", "**6**", "11"],
        ["4", "2", "3", "**8**", "6", "9"],
        ["6", "2", "3", "8", "6", "**9**"],
      ],
    },
    end: "By always finalising the closest unfinished vertex, Dijkstra finds all shortest distances from the source in O(V²) or O(E log V), provided no edge is negative.",
  }),
  L(54, "graph", "Explain the Bellman-Ford algorithm with an example. How does it handle negative edges?", {
    def: "**Bellman-Ford** solves the **single-source shortest path** problem even when some edge weights are **negative**, by relaxing **every edge |V| − 1 times**; it also **detects negative-weight cycles**.",
    visual: "daa-bellman",
    points: [
      ["Why needed", "Dijkstra fails with negative weights and never revisits a finalised vertex. Bellman-Ford keeps relaxing, changing a distance whenever a vertex is reached again by a cheaper path."],
      ["Algorithm", "Bellman-Ford(G, w, s): 1. Initialise-single-source(G, s). 2. for i ← 1 to |V| − 1: 3. for each edge (u, v) ∈ E: 4. relax(u, v, w). 5. for each edge (u, v) ∈ E: 6. if d[v] > d[u] + w(u, v) return FALSE (negative cycle). 7. return TRUE."],
      ["Example", "7 vertices, edges (1,2) 6, (1,3) 5, (1,4) 5, (2,5) −1, (3,2) −2, (3,5) 1, (4,3) −2, (4,6) −1, (5,7) 3, (6,7) 3; source 1."],
      ["Round 1", "d2 = 6, d3 = 5, d4 = 5, d5 = 5; then (3,2): 5 − 2 = 3; (4,3): 5 − 2 = 3; d6 = 4, d7 = 7 → **0, 3, 3, 5, 5, 4, 7**."],
      ["Round 2", "(2,5): 3 − 1 = 2; (3,2): 3 − 2 = 1; (5,7): 2 + 3 = 5 → **0, 1, 3, 5, 2, 4, 5**."],
      ["Rounds 3–4", "(2,5): 1 − 1 = 0; (5,7): 0 + 3 = 3 → **0, 1, 3, 5, 0, 4, 3**. Round 4 changes nothing → stop."],
      ["Result", "From 1: **d2 = 1, d3 = 3, d4 = 5, d5 = 0, d6 = 4, d7 = 3**."],
      ["Complexity", "(|V| − 1) rounds × |E| edges → **O(V·E)**; space O(V)."],
    ],
    end: "Relaxing all edges V − 1 times lets cheaper paths through negative edges propagate, and one extra round reveals any negative cycle, at the cost of O(VE) time instead of Dijkstra's O(V²).",
  }),
  L(55, "graph", "Explain the Floyd-Warshall algorithm for the all-pairs shortest path problem with an example.", {
    def: "**Floyd-Warshall** is a **dynamic-programming** algorithm that finds the **shortest paths between every pair of vertices** of a weighted graph (negative edges allowed, no negative cycles).",
    visual: "daa-floyd",
    points: [
      ["Idea", "Dᵏ[i, j] = length of the shortest path from i to j using only vertices 1 … k as intermediate stops. Each stage allows one more vertex k."],
      ["Recurrence", "**Dᵏ[i, j] = min(Dᵏ⁻¹[i, j], Dᵏ⁻¹[i, k] + Dᵏ⁻¹[k, j])**, with D⁰ = W (weight matrix: 0 on the diagonal, ∞ where there is no edge)."],
      ["Algorithm", "Floyd-Warshall(W): n ← rows[W]; D⁰ ← W; for k ← 1 to n: for i ← 1 to n: for j ← 1 to n: dᵢⱼ ← min(dᵢⱼ, dᵢₖ + dₖⱼ); return Dⁿ."],
      ["Example A⁰", "Edges 1→2 (8), 1→4 (1), 2→3 (1), 3→1 (4), 4→2 (2), 4→3 (9): rows [0 8 ∞ 1], [∞ 0 1 ∞], [4 ∞ 0 ∞], [∞ 2 9 0]."],
      ["A¹ and A²", "A¹ (via 1): A[3,2] = min(∞, 4 + 8) = 12, A[3,4] = 4 + 1 = 5. A² (via 2): A[1,3] = 8 + 1 = 9, A[4,3] = min(9, 2 + 1) = 3."],
      ["A³ and A⁴", "A³ (via 3): A[2,1] = 1 + 4 = 5, A[2,4] = 1 + 5 = 6, A[4,1] = 3 + 4 = 7. A⁴ (via 4): A[1,2] = min(8, 1 + 2) = 3, A[1,3] = min(9, 1 + 3) = 4, A[3,2] = min(12, 5 + 2) = 7."],
      ["Complexity", "Three nested loops → **T(n) = O(n³)**; one n × n matrix → **S(n) = O(n²)**."],
    ],
    table: {
      head: ["A⁴", "1", "2", "3", "4"],
      rows: [
        ["1", "0", "3", "4", "1"],
        ["2", "5", "0", "1", "6"],
        ["3", "4", "7", "0", "5"],
        ["4", "7", "2", "3", "0"],
      ],
    },
    end: "Trying every vertex as a stop-over, Floyd-Warshall gives all n² shortest distances in O(n³), simpler than running Dijkstra from every vertex and valid with negative edges.",
  }),
  L(56, "back", "Solve the job assignment problem using branch and bound.", {
    def: "**Job assignment problem**: there are n workers and n jobs, and assigning worker i to job j costs C[i][j]. **Assign exactly one job to each worker so that the total cost is minimum.** Least-cost **branch and bound** solves it by searching a state-space tree.",
    visual: "daa-assign",
    points: [
      ["Least-cost B&B", "Each node fixes the job of one more worker. Its cost = cost of the assignments so far + an estimate for the rest. Always **expand the live node with the least cost**, and prune nodes that cannot beat the best complete assignment."],
      ["Cost function", "Two approaches: for each remaining worker take the minimum-cost job (minimum of each row), or for each job take the cheapest unassigned worker (minimum of each column). Here every later worker takes its cheapest free job."],
      ["Cost matrix", "A: 9 2 7 8; B: 6 4 3 7; C: 5 8 1 8; D: 7 6 9 4 (columns J1–J4)."],
      ["Level 1 (worker A)", "A→J1: 9 + 3 + 8 + 4 = 24; **A→J2: 2 + 3 + 5 + 4 = 14**; A→J3: 7 + 4 + 5 + 4 = 20; A→J4: 8 + 3 + 5 + 6 = 22. Expand A→J2."],
      ["Level 2 (worker B)", "B→J1: 2 + 6 + 1 + 4 = **13**; B→J3: 2 + 3 + 5 + 4 = 14; B→J4: 2 + 7 + 1 + 7 = 17. Expand B→J1."],
      ["Level 3 (workers C, D)", "C→J3, D→J4: 2 + 6 + 1 + 4 = **13**; C→J4, D→J3: 2 + 6 + 8 + 9 = 25."],
      ["Answer", "**A→J2, B→J1, C→J3, D→J4**, minimum cost **13**; the other live nodes (14, 17, 20, 22, 24) cost more and are pruned."],
    ],
    end: "Branch and bound reaches the optimum by expanding only 3 of the possible 4! = 24 assignments in depth, because the cost bound tells it which branches are not worth exploring.",
  }),
];

const ids = (...x: number[]) => x.map((n) => `q${n}`);

export const daa: SubjectContent = {
  topics,
  questions,
  crash: {
    must: {
      basics: ids(9, 36),
      asym: ids(16),
      recur: ids(10, 17, 38),
      brute: ids(39, 40),
      dac: ids(18, 41, 42),
      dp: ids(45, 46, 47),
      greedy: ids(48, 49, 50),
      graph: ids(53, 54, 55),
      back: ids(51, 56),
    },
  },
  scheme: {
    total: 70,
    time: "3 hours",
    rows: [
      { label: "Section A · Compulsory", calc: "2 marks × 8", marks: 16, note: "Answer all, maximum 50 words each: definition + 2–3 points or a short worked calculation (June 2026 paper)" },
      { label: "Section B · Descriptive", calc: "6 marks × 9", marks: 54, note: "“Answer any two” parts of 6 marks (Q2 of the June 2026 paper). Page 2 of that paper wasn't photographed, so the rest of this split is assumed. Write the 5-mark format here: definition, steps, worked example, complexity" },
    ],
  },
  papers: [
    {
      id: "end26",
      title: "End-sem June 2026 (page 1, actual)",
      sections: [
        { label: "Section A", instruction: "Answer all (max 50 words)", marks: "2 × 8 = 16", ids: ids(1, 2, 3, 4, 5, 6, 7, 8) },
        { label: "Q2", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(9, 10) },
      ],
    },
    {
      id: "mid26",
      title: "Mid-sem March 2026 (actual)",
      sections: [
        { label: "Q1–5", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids(11, 12, 13, 14, 15) },
        { label: "Q6–8", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(16, 17, 18) },
      ],
    },
    {
      id: "a",
      title: "Model paper · Set A",
      sections: [
        { label: "Section A", instruction: "Answer all (max 50 words)", marks: "2 × 8 = 16", ids: ids(19, 20, 21, 22, 29, 30, 32, 33) },
        { label: "Q2", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(36, 37, 38) },
        { label: "Q3", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(39, 41, 42) },
        { label: "Q4", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(45, 46, 47) },
        { label: "Q5", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(48, 49, 50) },
        { label: "Q6", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(51, 53, 55) },
      ],
    },
    {
      id: "b",
      title: "Model paper · Set B",
      sections: [
        { label: "Section A", instruction: "Answer all (max 50 words)", marks: "2 × 8 = 16", ids: ids(23, 24, 25, 26, 27, 28, 31, 34) },
        { label: "Q2", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(9, 10, 17) },
        { label: "Q3", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(18, 40, 43) },
        { label: "Q4", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(44, 47, 46) },
        { label: "Q5", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(49, 50, 52) },
        { label: "Q6", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(54, 56, 16) },
      ],
    },
  ],
};
