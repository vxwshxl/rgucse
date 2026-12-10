// Design & Analysis of Algorithms (B.Tech CSE, 6th semester, CSE022C602): answers built from the class notes
// ("DAA complete.pdf": basics, asymptotic analysis, recurrences, brute force, divide & conquer, DP, greedy,
// backtracking, branch & bound, graphs, complexity classes).
// The first 43 questions are the previous-year questions, in paper order: the whole End-sem June 2026 paper
// (Q1(a)–(h), Q2(a)–(c), Q3–Q5 (a)–(c)), Mid-sem March 2026 (Q1–Q8), then the BCA / B.Sc. (IT) 4th-sem End-sem
// June 2026 paper (CAP052M403; its Q2(c) and Q5(a) are q58 and q33, which carry both labels). Then 7 two-mark and
// 10 five-mark questions from the notes (60 in all). Ids are stable (q1…q60) but not in display order; the page numbers by
// position. The paper's 6- and 7-mark parts are written in the 5-mark format. Every answer has a visual (components/viz/daa-viz*.tsx);
// every worked number is produced by components/viz/daa-algo.ts (run `node src/components/viz/daa-algo.ts`).
import type { Answer, Question, SubjectContent, Topic } from "../types";

const topics: Topic[] = [
  { id: "basics", title: "Algorithm Basics & Complexity", hue: "blue", blurb: "Algorithm, pseudo code, time and space complexity, cases, time-space tradeoff, design techniques" },
  { id: "asym", title: "Asymptotic Notations & Loops", hue: "purple", blurb: "O, Ω, Θ, o, ω, order of growth, loop analysis, amortized analysis" },
  { id: "recur", title: "Recurrence Relations", hue: "orange", blurb: "Substitution, iteration, recursion tree and master method" },
  { id: "brute", title: "Brute Force: Searching & Sorting", hue: "green", blurb: "Linear search, bubble, selection and insertion sort" },
  { id: "dac", title: "Divide & Conquer", hue: "teal", blurb: "Binary search, merge sort, quick sort, Strassen's method" },
  { id: "dp", title: "Dynamic Programming", hue: "pink", blurb: "Principle of optimality, Fibonacci, matrix chain multiplication, LCS, 0/1 knapsack" },
  { id: "greedy", title: "Greedy Technique", hue: "yellow", blurb: "Advantages, fractional knapsack, Huffman coding, job sequencing, minimum spanning tree (Kruskal, Prim)" },
  { id: "graph", title: "Graph Algorithms", hue: "red", blurb: "BFS, DFS, Dijkstra, Bellman-Ford, Floyd-Warshall" },
  { id: "back", title: "Backtracking & Branch and Bound", hue: "purple", blurb: "N-queens, state-space tree, job assignment" },
  { id: "np", title: "Complexity Classes", hue: "blue", blurb: "P, NP, NP-hard, NP-complete" },
];

const S = (n: number, topic: string, q: string, a: Answer, pyq?: string): Question => ({ id: `q${n}`, topic, marks: 2, q, a, ...(pyq ? { pyq } : {}) });
const L = (n: number, topic: string, q: string, a: Answer, pyq?: string): Question => ({ id: `q${n}`, topic, marks: 5, q, a, ...(pyq ? { pyq } : {}) });

const END = "End-sem Jun 2026";
const MID = "Mid-sem Mar 2026";
const BCA = "BCA End-sem Jun 2026";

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
  /* ================================================================ END-SEM JUNE 2026 (PAGE 2) */
  L(57, "recur", "Find out the complexity of the relation T(n) = 2T(n/2) + n² using the recurrence tree method.", {
    def: "The **recurrence tree method** draws the recurrence as a tree: each node is the cost of one sub-problem, the cost of every **level** is added, and the level costs are summed over the **height** of the tree.",
    visual: "daa-rectree-n2",
    points: [
      ["Root (level 0)", "T(n) does **n²** work itself and makes 2 calls on n/2."],
      ["Level 1", "2 nodes of cost (n/2)² → 2 · n²/4 = **n²/2**."],
      ["Level 2", "4 nodes of cost (n/4)² → 4 · n²/16 = **n²/4**."],
      ["Level i", "2ⁱ nodes of cost (n/2ⁱ)² → **n²/2ⁱ**: each level costs half of the one above."],
      ["Height", "Size n/2ᵏ = 1 → **k = log₂n**; the last level has 2^(log₂n) = n leaves of cost c → cn."],
      ["Sum (geometric series, r = ½)", "T(n) = n²(1 + ½ + ¼ + … + 1/2ᵏ⁻¹) + cn = n² · (1 − (½)ᵏ)/(1 − ½) + cn = 2n²(1 − 1/n) + cn = **2n² − 2n + cn**."],
      ["Result", "The highest term is 2n², so **T(n) = Θ(n²)**. (Check by master method: a = 2, b = 2, n^(log₂2) = n, f(n) = n² is bigger → Case 3 → Θ(n²).)"],
    ],
    table: {
      head: ["Level", "Nodes", "Cost per node", "Level cost"],
      rows: [
        ["0", "1", "n²", "n²"],
        ["1", "2", "(n/2)²", "n²/2"],
        ["2", "4", "(n/4)²", "n²/4"],
        ["i", "2ⁱ", "(n/2ⁱ)²", "n²/2ⁱ"],
        ["log₂n (leaves)", "n", "c", "cn"],
        ["Total", "", "", "≤ 2n² → **Θ(n²)**"],
      ],
    },
    end: "The level costs shrink geometrically, so the root's n² dominates and T(n) = Θ(n²).",
  }, `${END} · Q2(c) · 6 marks`),
  L(45, "dp", "Find an optimal parenthesization of the following matrix chain product: A1: 5×4, A2: 4×6, A3: 6×2, A4: 2×7.", {
    def: "**Matrix chain multiplication (MCM)** finds the **order of multiplying** A₁A₂…Aₙ (Aᵢ is pᵢ₋₁ × pᵢ) that needs the **fewest scalar multiplications**, using dynamic programming: m[i, j] = min over i ≤ k < j of { m[i, k] + m[k + 1, j] + pᵢ₋₁·pₖ·pⱼ }, m[i, i] = 0; s[i, j] stores the best k.",
    intro: "Dimensions: A1 5×4, A2 4×6, A3 6×2, A4 2×7 → **p = (p₀, p₁, p₂, p₃, p₄) = (5, 4, 6, 2, 7)**.",
    visual: "daa-mcm",
    points: [
      ["Chain length 1", "m[1,1] = m[2,2] = m[3,3] = m[4,4] = 0."],
      ["Chain length 2", "m[1,2] = p₀p₁p₂ = 5·4·6 = **120**; m[2,3] = 4·6·2 = **48**; m[3,4] = 6·2·7 = **84**."],
      ["m[1,3]", "k = 1: m[1,1] + m[2,3] + 5·4·2 = 0 + 48 + 40 = **88**; k = 2: m[1,2] + m[3,3] + 5·6·2 = 120 + 60 = 180 → **88**, s[1,3] = 1."],
      ["m[2,4]", "k = 2: 0 + 84 + 4·6·7 = 252; k = 3: m[2,3] + 0 + 4·2·7 = 48 + 56 = **104** → **104**, s[2,4] = 3."],
      ["m[1,4]", "k = 1: 0 + 104 + 5·4·7 = 244; k = 2: 120 + 84 + 5·6·7 = 414; k = 3: m[1,3] + 0 + 5·2·7 = 88 + 70 = **158** → **158**, s[1,4] = 3."],
      ["Parenthesization", "s[1,4] = 3 → (A1A2A3)A4; s[1,3] = 1 → A1(A2A3). Optimal order **((A1(A2A3))A4)** with **158** multiplications."],
      ["Compare", "Left to right ((A1A2)A3)A4 costs 120 + 5·6·2 + 5·2·7 = 120 + 60 + 70 = 250, so the DP order saves 92 multiplications."],
      ["Complexity", "Three nested loops → **O(n³)** time; tables m and s → **O(n²)** space."],
    ],
    table: {
      head: ["m (s)", "j = 1", "j = 2", "j = 3", "j = 4"],
      rows: [
        ["i = 1", "0", "120 (1)", "88 (1)", "**158 (3)**"],
        ["i = 2", "", "0", "48 (2)", "104 (3)"],
        ["i = 3", "", "", "0", "84 (3)"],
        ["i = 4", "", "", "", "0"],
      ],
    },
    end: "Minimum cost = 158 scalar multiplications with the parenthesization ((A1(A2A3))A4).",
  }, `${END} · Q3(a) · 7 marks`),
  L(58, "recur", "Examine the space and time complexity of the following recursive function:  A(n) { if (n >= 1) { A(n − 1); printf(\"%d\", n); A(n − 1); } }", {
    def: "A(n) calls **itself twice on n − 1** and does constant work (one comparison and one printf), so its running time follows the recurrence **T(n) = 2T(n − 1) + c**, T(0) = c; its space is the **depth of the recursion stack**.",
    visual: "daa-calltree",
    points: [
      ["Recurrence", "T(n) = 2T(n − 1) + c for n ≥ 1, and T(0) = c (the if-test fails and A returns)."],
      ["Iterate", "T(n) = 2T(n − 1) + c = 2[2T(n − 2) + c] + c = 4T(n − 2) + 2c + c = 8T(n − 3) + 4c + 2c + c = … = **2ᵏT(n − k) + c(2ᵏ − 1)**."],
      ["Base case", "Put k = n: T(n) = 2ⁿT(0) + c(2ⁿ − 1) = c·2ⁿ + c·2ⁿ − c = c(2ⁿ⁺¹ − 1)."],
      ["Time", "**T(n) = O(2ⁿ)**: there are 2ⁿ⁺¹ − 1 calls in the binary call tree and 2ⁿ − 1 printf statements."],
      ["Trace n = 3", "A(3) → A(2), print 3, A(2); output **1 2 1 3 1 2 1** (7 = 2³ − 1 prints) from 15 calls."],
      ["Space", "Only one root-to-leaf path of the call tree is on the stack at a time: A(n), A(n − 1), …, A(0) → **n + 1 frames** of k bytes → **S(n) = O(n)**."],
    ],
    table: {
      head: ["n", "Calls (2ⁿ⁺¹ − 1)", "Prints (2ⁿ − 1)", "Max stack depth (n + 1)"],
      rows: [
        ["1", "3", "1", "2"],
        ["2", "7", "3", "3"],
        ["3", "15", "7", "4"],
        ["n", "2ⁿ⁺¹ − 1", "2ⁿ − 1", "n + 1"],
      ],
    },
    end: "Time complexity O(2ⁿ) (exponential, the tree doubles at every level); space complexity O(n) (the recursion depth).",
  }, `${END} · Q3(b) · 7 marks | ${BCA} · Q2(c)`),
  L(46, "dp", "Differentiate between divide and conquer and dynamic programming approach. Find the LCS of the given two strings: X = ⟨phillipines⟩ and Y = ⟨phillips⟩.", {
    def: "**Divide & conquer** splits a problem into **independent** sub-problems and solves each recursively; **dynamic programming** is used when the sub-problems **overlap**: each is solved once and stored in a table. LCS is solved by DP with c[i, j] = 0 if i = 0 or j = 0; **c[i−1, j−1] + 1** if xᵢ = yⱼ (↖); else **max(c[i−1, j], c[i, j−1])** (↑ / ←).",
    visual: "daa-lcs",
    points: [
      ["D&C vs DP: sub-problems", "D&C: independent, so repeated parts are recomputed (eg. fib by D&C is O(2ⁿ)). DP: overlapping, each solved once (fib by DP is O(n))."],
      ["D&C vs DP: method", "D&C works top-down by recursion with no table. DP works bottom-up (or memoised) with a lookup table and needs optimal substructure."],
      ["D&C vs DP: examples", "D&C: merge sort, quick sort, binary search. DP: LCS, 0/1 knapsack, matrix chain, Floyd-Warshall."],
      ["LCS setup", "X = P H I L L I P I N E S (m = 11), Y = P H I L L I P S (n = 8): a 12 × 9 table c, with row 0 and column 0 all 0."],
      ["Filling rows 1–7", "x₁…x₇ = PHILLIP equals y₁…y₇, so every matching cell takes ↖ +1 and the diagonal runs c[1,1] = 1, c[2,2] = 2, …, **c[7,7] = 7**."],
      ["Rows 8–10 (I, N, E)", "No new match with the last column S: c[8..10, 8] copy 7 from above (↑)."],
      ["Row 11 (S)", "x₁₁ = S = y₈ → c[11, 8] = c[10, 7] + 1 = **8** (↖)."],
      ["Trace back", "From c[11, 8]: ↖ S, then ↑ through E, N, I to c[7, 7], then ↖ P, I, L, L, I, H, P. Reading forwards: **LCS = PHILLIPS, length 8**."],
    ],
    table: {
      head: ["Divide & conquer", "Dynamic programming"],
      rows: [
        ["Independent sub-problems", "Overlapping sub-problems"],
        ["Top-down recursion, no table", "Bottom-up table (or memoisation)"],
        ["May recompute the same sub-problem", "Each sub-problem solved once"],
        ["*Eg:* merge sort, binary search", "*Eg:* LCS, 0/1 knapsack, MCM"],
      ],
    },
    end: "LCS(phillipines, phillips) = **PHILLIPS** of length 8, found in O(mn) = O(11 × 8) steps by DP.",
  }, `${END} · Q3(c) · 7 marks`),
  L(49, "greedy", "Differentiate between greedy and dynamic programming methods of problem solving. Analyze the codes generated for the given set of characters using the Huffman coding technique: A 24, B 12, C 10, D 8, E 8.", {
    def: "A **greedy** method makes the **locally best choice** at each step and never reconsiders it; **dynamic programming** examines the sub-problems, **stores their answers** and builds the optimum from them. **Huffman coding** is greedy: it repeatedly merges the two least-frequent nodes to build an optimal **prefix code**.",
    visual: "daa-huffman",
    points: [
      ["Greedy vs DP: choice", "Greedy: one choice per step, made before solving sub-problems, no backtracking. DP: tries all choices of a sub-problem and keeps the best."],
      ["Greedy vs DP: guarantee", "Greedy is optimal only with the greedy-choice property (fractional knapsack, Huffman, Dijkstra). DP is always optimal when optimal substructure holds (0/1 knapsack, LCS)."],
      ["Greedy vs DP: cost", "Greedy is faster and uses little memory; DP uses a table, so more memory and usually more time."],
      ["Huffman: sort", "Queue by frequency: D 8, E 8, C 10, B 12, A 24 (total 62)."],
      ["Merges", "D8 + E8 = **16**; C10 + B12 = **22**; 16 + 22 = **38**; A24 + 38 = **62** (root). Left edge 0, right edge 1."],
      ["Codes", "**A = 0, D = 100, E = 101, C = 110, B = 111**: the most frequent character A gets a 1-bit code, and no code is a prefix of another."],
      ["Analysis", "Bits = 24·1 + 12·3 + 10·3 + 8·3 + 8·3 = 24 + 36 + 30 + 24 + 24 = **138 bits**, average 138/62 ≈ **2.23 bits/char**. A fixed-length code needs ⌈log₂5⌉ = 3 bits → 62 × 3 = **186 bits**, so Huffman saves 48 bits (≈ 26%)."],
      ["Complexity", "n − 1 merges with a min-heap → **O(n log n)**."],
    ],
    table: {
      head: ["Char", "Freq", "Code", "Length", "Freq × length"],
      rows: [
        ["A", "24", "0", "1", "24"],
        ["B", "12", "111", "3", "36"],
        ["C", "10", "110", "3", "30"],
        ["D", "8", "100", "3", "24"],
        ["E", "8", "101", "3", "24"],
        ["Total", "62", "", "", "**138**"],
      ],
    },
    end: "Huffman's greedy merging gives 138 bits against 186 for a fixed 3-bit code; DP is not needed because the greedy choice (merge the two rarest) is always safe here.",
  }, `${END} · Q4(a) · 7 marks`),
  L(51, "back", "Explain the utility of backtracking procedure citing the example of 4-queen problem along with its solution.", {
    def: "**Backtracking** builds a solution one component at a time and **abandons a partial solution as soon as it breaks a constraint**, returning (backtracking) to the previous step to try the next option. It searches a **state-space tree** depth-first and prunes dead branches.",
    intro: "**4-queens problem**: place 4 queens on a 4 × 4 board so that no two share a **row, column or diagonal**.",
    visual: "daa-queens",
    points: [
      ["Utility", "It avoids generating all 4⁴ = 256 (or 4! = 24) complete boards: an invalid partial board is dropped at once. It finds one or all solutions of constraint problems: N-queens, sum of subsets, graph colouring, Hamiltonian cycle, Sudoku."],
      ["Algorithm", "1) Place queens one per row, from row 1. 2) In the current row try columns 1…4; if a square is safe (no queen in the same column or diagonal), place the queen and go to the next row. 3) If no column is safe, remove the previous queen (backtrack) and move it to its next column. 4) When all 4 rows are filled, report the solution."],
      ["Safety test", "Queens (i, j) and (k, l) clash if j = l (same column) or |i − k| = |j − l| (same diagonal)."],
      ["Trace: Q1 at (1,1)", "Q2 → (2,3); row 3 has no safe square → backtrack, Q2 → (2,4); Q3 → (3,2); row 4 has no safe square → backtrack; Q3, Q2 exhausted → Q1 must move."],
      ["Trace: Q1 at (1,2)", "Q2 → (2,4); Q3 → (3,1); Q4 → (4,3): all safe → **solution**."],
      ["Solutions", "(x₁, x₂, x₃, x₄) = **(2, 4, 1, 3)**, and its mirror image **(3, 1, 4, 2)**."],
      ["Complexity", "Worst case O(n!) placements, but pruning explores only a small part of the tree; board space O(n²) (or O(n) for the column vector)."],
    ],
    table: {
      head: ["Row", "Q1", "Q2", "Q3", "Q4"],
      rows: [
        ["Solution 1 (columns)", "2", "4", "1", "3"],
        ["Solution 2 (columns)", "3", "1", "4", "2"],
      ],
    },
    end: "Backtracking solves 4-queens after only a few dead ends, giving the placements (2, 4, 1, 3) and (3, 1, 4, 2).",
  }, `${END} · Q4(b) · 7 marks`),
  L(54, "graph", "Apply the Bellman-Ford algorithm for finding shortest paths on the given graph considering s (vertex 1) as the source. Clearly show each step of computation including relaxation. Edges: 1→2 (6), 1→3 (5), 2→4 (−1), 3→2 (−2), 3→4 (4), 3→5 (3), 4→5 (3).", {
    def: "**Bellman-Ford** finds single-source shortest paths even with **negative edge weights** by **relaxing every edge |V| − 1 times**: relax(u, v): **if d[v] > d[u] + w(u, v) then d[v] = d[u] + w(u, v)**. A further improvement after |V| − 1 rounds means a negative cycle.",
    intro: "|V| = 5, so at most 4 rounds. Edge order: (1,2), (1,3), (2,4), (3,2), (3,4), (3,5), (4,5). Initialise **d[1] = 0**, d[2] = d[3] = d[4] = d[5] = ∞.",
    visual: "daa-bellman",
    points: [
      ["Round 1", "(1,2): d2 = min(∞, 0 + 6) = **6**; (1,3): d3 = min(∞, 0 + 5) = **5**; (2,4): d4 = min(∞, 6 − 1) = **5**; (3,2): d2 = min(6, 5 − 2) = **3**; (3,4): min(5, 5 + 4 = 9) = 5; (3,5): d5 = min(∞, 5 + 3) = **8**; (4,5): min(8, 5 + 3 = 8) = 8."],
      ["After round 1", "d = (0, 3, 5, 5, 8)."],
      ["Round 2", "(1,2): min(3, 6) = 3; (1,3): 5; (2,4): d4 = min(5, 3 − 1) = **2**; (3,2): min(3, 3) = 3; (3,4): min(2, 9) = 2; (3,5): min(8, 8) = 8; (4,5): d5 = min(8, 2 + 3) = **5**."],
      ["After round 2", "d = (0, 3, 5, 2, 5)."],
      ["Round 3", "No edge relaxes → stop early (round 4 is not needed)."],
      ["Negative-cycle check", "One more pass over all edges changes nothing → **no negative cycle**."],
      ["Shortest paths", "d2 = 3 (1→3→2), d3 = 5 (1→3), **d4 = 2 (1→3→2→4)**, d5 = 5 (1→3→2→4→5)."],
      ["Complexity", "(|V| − 1) rounds × |E| edges → **O(V·E)** = O(5 × 7) here; space O(V)."],
    ],
    table: {
      head: ["Round", "d[1]", "d[2]", "d[3]", "d[4]", "d[5]"],
      rows: [
        ["Init", "0", "∞", "∞", "∞", "∞"],
        ["1", "0", "3", "5", "5", "8"],
        ["2", "0", "3", "5", "2", "5"],
        ["3", "0", "3", "5", "2", "5 (no change)"],
      ],
    },
    end: "Final shortest distances from s = 1: 0, 3, 5, 2, 5 for vertices 1–5; the negative edges 3→2 and 2→4 make the paths through 2 cheaper, which Bellman-Ford finds and Dijkstra could miss.",
  }, `${END} · Q4(c) · 7 marks`),
  L(33, "np", "Illustrate P, NP, NP-hard and NP-complete problems. Travelling Salesman Problem is NP-hard. Justify.", {
    def: "**Complexity classes** group **decision problems** by how hard they are to solve or verify. A problem is **polynomial** if it can be solved in O(nᵏ) time for some constant k.",
    visual: "daa-pnp",
    points: [
      ["P", "Problems **solvable** in polynomial time by a deterministic algorithm. *Eg:* sorting, binary search, shortest path (Dijkstra), MST."],
      ["NP", "Problems whose proposed solution (certificate) can be **verified** in polynomial time; finding it may take longer. **P ⊆ NP**. *Eg:* Sudoku, subset sum, Hamiltonian cycle."],
      ["NP-hard", "A problem L is NP-hard if **every NP problem reduces to L in polynomial time**: it is at least as hard as the hardest NP problems and need not be in NP. *Eg:* TSP optimisation, halting problem."],
      ["NP-complete", "Problems that are **in NP and NP-hard**. If any one is solved in polynomial time then P = NP. *Eg:* SAT, Hamiltonian cycle, 0/1 knapsack (decision)."],
      ["TSP is in NP (decision form)", "“Is there a tour of cost ≤ k?” Given a tour, check that it visits every city once and that its cost is ≤ k in **O(n)** → verifiable in polynomial time."],
      ["Reduction from Hamiltonian cycle", "Given a graph G with n vertices, build a complete graph with cost **1 for edges of G** and **2 for non-edges** (O(n²) time). G has a Hamiltonian cycle **⇔** there is a tour of cost **≤ n**."],
      ["Conclusion", "Hamiltonian cycle is NP-complete and reduces to TSP in polynomial time, so **TSP is NP-hard** (its decision version is NP-complete). No polynomial algorithm is known; brute force tries (n − 1)! tours."],
    ],
    table: {
      head: ["Class", "Solvable in poly time?", "Verifiable in poly time?", "Example"],
      rows: [
        ["P", "Yes", "Yes", "Sorting, MST"],
        ["NP", "Not known", "Yes", "Subset sum"],
        ["NP-complete", "Not known", "Yes", "SAT, Hamiltonian cycle"],
        ["NP-hard", "Not known", "Not necessarily", "TSP (optimisation)"],
      ],
    },
    end: "P ⊆ NP, NP-complete = NP ∩ NP-hard, and TSP is NP-hard because the NP-complete Hamiltonian-cycle problem reduces to it in polynomial time.",
  }, `${END} · Q5(a) · 7 marks | ${BCA} · Q5(a)`),
  L(59, "dac", "Distinguish between linear search and binary search algorithms. Examine the binary search procedure with an example and also by writing its algorithm.", {
    def: "**Linear search** checks the elements **one by one** from the start until x is found: O(n), works on any array. **Binary search** works on a **sorted** array: it compares x with the **middle** element and discards half of the array each time: O(log n).",
    visual: "daa-binary",
    points: [
      ["Algorithm", "BinarySearch(a, n, x): lb ← 0; ub ← n − 1; while lb ≤ ub: mid ← ⌊(lb + ub)/2⌋; if a[mid] = x return mid; else if x > a[mid] lb ← mid + 1; else ub ← mid − 1; end while; return −1 (not found)."],
      ["Example", "a = [10, 20, 30, 40, 50, 60, 70, 80, 90] (n = 9), x = 30."],
      ["Pass 1", "lb = 0, ub = 8, mid = 4: a[4] = 50; 30 < 50 → **ub = 3**."],
      ["Pass 2", "lb = 0, ub = 3, mid = 1: a[1] = 20; 30 > 20 → **lb = 2**."],
      ["Pass 3", "lb = 2, ub = 3, mid = 2: a[2] = 30 = x → **found at index 2** after 3 comparisons (linear search also needs 3 here, but 9 for x = 90 against binary search's 4)."],
      ["Unsuccessful search", "x = 35: mid = 4 (50) → ub = 3; mid = 1 (20) → lb = 2; mid = 2 (30) → lb = 3; mid = 3 (40) → ub = 2; lb > ub → **not found** in 4 comparisons."],
      ["Complexity", "T(n) = T(n/2) + c → **O(log n)** worst/average, O(1) best; space O(1) iterative, O(log n) recursive."],
    ],
    table: {
      head: ["Point", "Linear search", "Binary search"],
      rows: [
        ["Input", "Sorted or unsorted", "Must be sorted"],
        ["Method", "Sequential, one by one", "Divide and conquer: halve the range"],
        ["Best case", "O(1) (first element)", "O(1) (middle element)"],
        ["Worst case", "O(n)", "O(log n)"],
        ["Data structure", "Array or linked list", "Array (random access)"],
        ["n = 10⁶ worst case", "10⁶ comparisons", "≈ 20 comparisons"],
      ],
    },
    end: "Linear search is simple and needs no sorting but is O(n); binary search needs sorted, random-access data but finds x in O(log n).",
  }, `${END} · Q5(b) · 7 marks`),
  L(60, "np", "Construct an approximation algorithm for the Travelling Salesman problem. Explain each step of it with a suitable example. Show its complexity.", {
    def: "An **approximation algorithm** returns a near-optimal answer in polynomial time with a proven bound. For TSP whose costs obey the **triangle inequality** c(u, w) ≤ c(u, v) + c(v, w), the **MST-based algorithm (APPROX-TSP-TOUR)** gives a tour **at most twice the optimal cost** (ratio bound 2).",
    visual: "daa-tsp-approx",
    points: [
      ["Algorithm", "APPROX-TSP-TOUR(G, c): 1) select a vertex r as the root; 2) compute a minimum spanning tree T of G from r with **Prim's algorithm**; 3) let H be the list of vertices in **preorder** (DFS) walk of T; 4) return the Hamiltonian cycle that visits H in order and returns to r."],
      ["Example", "Cities A–E with costs AB 30, AC 10, AD 30, AE 60, BC 30, BD 10, BE 30, CD 30, CE 50, DE 40 (metric); root A."],
      ["Step 1: MST (Prim)", "A–C 10, A–B 30, B–D 10, B–E 30 → **c(T) = 80**."],
      ["Step 2: preorder walk", "A's children B, C; B's children D, E → preorder **A, B, D, E, C**. The full walk A B D B E B A C A costs 2 × 80 = 160."],
      ["Step 3: shortcut", "Skip cities already visited (triangle inequality: a shortcut never costs more) → tour **A → B → D → E → C → A** = 30 + 10 + 40 + 50 + 10 = **140**."],
      ["Check", "Optimal tour A → C → E → B → D → A = 10 + 50 + 30 + 10 + 30 = **130**; 140 ≤ 2 × 130 (ratio 1.08)."],
      ["Why ≤ 2 × OPT", "Removing one edge of the optimal tour H* gives a spanning tree, so c(T) ≤ c(H*). The full walk costs 2c(T), and shortcuts do not increase it: c(H) ≤ 2c(T) ≤ **2c(H*)**."],
      ["Complexity", "Prim with an adjacency matrix O(V²) + preorder walk O(V) → **O(V²)** (O(E log V) with a heap), against O(n!) for brute force."],
    ],
    table: {
      head: ["", "Edges / order", "Cost"],
      rows: [
        ["MST (Prim from A)", "AC, AB, BD, BE", "80"],
        ["Full walk", "A B D B E B A C A", "160"],
        ["Approx tour", "A → B → D → E → C → A", "140"],
        ["Optimal tour", "A → C → E → B → D → A", "130"],
      ],
    },
    end: "The MST + preorder heuristic runs in O(V²) and always returns a tour within 2 × the optimal cost when the triangle inequality holds (here 140 against 130).",
  }, `${END} · Q5(c) · 7 marks`),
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
  /* ================================================================ BCA / B.Sc. (IT) END-SEM JUNE 2026 (CAP052M403) */
  // Q2(c) (A(n) twice on n − 1) is q58 and Q5(a) (P, NP, NP-hard, NP-complete) is q33 above: they carry both labels.
  S(20, "greedy", "Identify the advantages of greedy technique of problem solving.", {
    def: "The **greedy technique** builds a solution step by step, always taking the choice that looks **best at that moment** (locally optimal) and never going back on it. Its advantages:",
    visual: "daa-frac",
    list: [
      "**Simple**: one selection rule (eg. highest profit/weight), so it is easy to design, code and understand.",
      "**Fast**: usually one sort and one pass → **O(n log n)** (fractional knapsack, Kruskal, job sequencing), much less than DP or brute force.",
      "**Little memory**: no table of sub-problems is stored, unlike dynamic programming.",
      "**Optimal for many problems** with the greedy-choice property (fractional knapsack, Huffman coding, Prim/Kruskal MST, Dijkstra); elsewhere it gives a quick near-optimal answer.",
    ],
  }, `${BCA} · Q1(a)`),
  S(22, "asym", "Arrange the following complexities in their increasing order: O(2ⁿ), O(n^(3/2)), O(n log n), O(log²n).", {
    def: "Increasing order of growth (for large n): **O(log²n) < O(n log n) < O(n^(3/2)) < O(2ⁿ)**.",
    visual: "daa-growth-bca",
    list: [
      "**log²n < n log n**: divide both by log n → log n < n. **n log n < n^(3/2)**: divide by n → log n < √n. **n^(3/2) < 2ⁿ**: every polynomial grows slower than an exponential.",
      "Check at n = 1024 (log₂n = 10): log²n = 100 < n log n = 10,240 < n^(3/2) = 32,768 < 2ⁿ = 2¹⁰²⁴.",
      "*If O(2n) on the paper means 2·n = O(n), it goes second: O(log²n) < O(n) < O(n log n) < O(n^(3/2)).*",
    ],
  }, `${BCA} · Q1(b)`),
  S(25, "asym", "Analyze the complexity of the following algorithm segment:  i = 1; while (i <= n) do { x = x + 1; i = i + 1; }", {
    def: "The loop variable i goes **1, 2, 3, …, n** (increased by 1 each time), so the loop body runs **n times** → **T(n) = O(n)**.",
    visual: "daa-loop-while",
    list: [
      "i = 1 runs once; the test i ≤ n runs **n + 1** times (it fails when i = n + 1); x = x + 1 and i = i + 1 run **n** times each.",
      "T(n) = 1 + (n + 1) + n + n = **3n + 2** → drop the constants → **O(n)** (linear loop). Space: only x, i and n → **O(1)**.",
    ],
  }, `${BCA} · Q1(c)`),
  S(27, "recur", "Write the general form of expressing a recurrence formula explaining each term of it.", {
    def: "A **recurrence** expresses the running time T(n) of a recursive (divide-and-conquer) algorithm in terms of its time on **smaller inputs**. General form: **T(n) = c if n ≤ 1 (base case); T(n) = aT(n/b) + f(n) if n > 1**.",
    visual: "daa-rectree-n",
    list: [
      "**T(n)**: time for an input of size n. **a** (≥ 1): number of sub-problems made in each call. **n/b** (b > 1): size of each sub-problem.",
      "**f(n) = D(n) + C(n)**: time to **divide** the problem and to **combine** the sub-answers. **c**: constant time of the base case (the termination condition).",
      "*Eg: merge sort T(n) = 2T(n/2) + n (a = 2, b = 2, f(n) = n); binary search T(n) = T(n/2) + c.*",
    ],
  }, `${BCA} · Q1(d)`),
  S(29, "dp", "State the principle of optimality.", {
    def: "**Principle of optimality** (Bellman): *an optimal solution to a problem contains optimal solutions to its sub-problems*; whatever the first decision is, the remaining decisions must be optimal for the state that decision leads to.",
    visual: "daa-optimality",
    list: [
      "*Eg:* if the shortest path S → T is S–A–B–T, then A–B–T must be the shortest path A → T; a shorter A → T path would make S → T shorter too.",
      "It is the condition for using **dynamic programming** (optimal substructure): MCM, LCS, 0/1 knapsack, Floyd-Warshall and Bellman-Ford all build the answer from optimal sub-answers.",
    ],
  }, `${BCA} · Q1(e)`),
  L(23, "asym", "How do loops affect the complexity of any algorithm? Elaborate.", {
    def: "Loops do the **repeated work** in an algorithm, so its time complexity is decided by **how many times the loop body runs**. That count depends on how the loop variable is **updated** (added/subtracted or multiplied/divided) and on how the loops are **nested**.",
    intro: "Count the iterations as a function of n and drop the constants; a simple statement outside any loop costs O(1).",
    visual: "daa-loops",
    points: [
      ["Linear loop", "for (i = 0; i < n; i++) or i = i − 1: the variable changes by a constant, so the body runs **n** times → **O(n)**. *Eg: i = 1; while (i <= n) { x++; i++; } → 3n + 2 steps → O(n).*"],
      ["Logarithmic loop", "for (i = 1; i < n; i = i × 2) or i = i / 2: i = 1, 2, 4, …, 2ᵏ < n → k = log₂n iterations → **O(log n)**. *Eg: n = 32 → 5 iterations.*"],
      ["Nested loops", "Total = outer iterations × inner iterations. n inside n → **O(n²)**; three levels → O(n³); k levels → O(nᵏ)."],
      ["Linear-logarithmic", "for (i = 0; i < n; i++) for (j = 1; j < n; j = j × 2): n × log n → **O(n log n)**."],
      ["Dependent quadratic", "for (i = 1; i <= n; i++) for (j = 1; j <= i; j++): 1 + 2 + … + n = n(n + 1)/2 → **O(n²)**."],
      ["Shrinking inner loop", "for (i = n; i > 0; i /= 2) for (j = 0; j < i; j++): n + n/2 + n/4 + … < 2n → **O(n)**, not O(n log n)."],
      ["Consecutive loops", "Loops written one after another **add**: O(n) + O(n²) = O(n²) (the larger term wins)."],
    ],
    table: {
      head: ["Loop type", "Update", "Iterations", "Complexity"],
      rows: [
        ["Linear", "i++ / i−−", "n", "O(n)"],
        ["Logarithmic", "i × 2 / i ÷ 2", "log₂n", "O(log n)"],
        ["Nested (n × n)", "both i++", "n²", "O(n²)"],
        ["Linear-log", "i++ outside, j × 2 inside", "n log n", "O(n log n)"],
        ["Dependent", "j ≤ i", "n(n + 1)/2", "O(n²)"],
      ],
    },
    end: "Loops are the main cost of an algorithm: the update rule fixes the type of loop, nesting multiplies the counts and consecutive loops add them.",
  }, `${BCA} · Q2(a)`),
  L(37, "recur", "Solve the recurrence relation T(n) = T(n/2) + c using the iterative method.", {
    def: "The **iterative method** solves a recurrence by **substituting it into itself again and again**, spotting the pattern after k steps, choosing k so that the argument reaches the **base case**, and adding up the terms.",
    intro: "Take T(1) = 1 as the base case; c is the constant work done in each call.",
    visual: "daa-derive-half",
    points: [
      ["Step 1: first expansion", "T(n) = T(n/2) + c. Put n/2 in place of n: T(n/2) = T(n/4) + c, so **T(n) = T(n/2²) + 2c**."],
      ["Step 2: second expansion", "T(n/4) = T(n/8) + c, so **T(n) = T(n/2³) + 3c**."],
      ["Step 3: general pattern", "After k substitutions: **T(n) = T(n/2ᵏ) + kc** …(1)"],
      ["Step 4: base case", "The recursion stops at T(1): n/2ᵏ = 1 → n = 2ᵏ → log₂n = k log₂2 → **k = log₂n** …(2)"],
      ["Step 5: substitute", "Put (2) in (1): T(n) = T(1) + c·log₂n = **1 + c log₂n**."],
      ["Result", "Drop the constants: **T(n) = O(log n)** (also Θ(log n)). Check n = 16: T(16) = T(1) + 4c and log₂16 = 4 ✓."],
      ["Where it occurs", "**Binary search**: each call does constant work (one comparison) and continues on one half of the array."],
    ],
    table: {
      head: ["After k steps", "Expression", "Sub-problem size"],
      rows: [
        ["1", "T(n/2) + c", "n/2"],
        ["2", "T(n/4) + 2c", "n/4"],
        ["3", "T(n/8) + 3c", "n/8"],
        ["k", "T(n/2ᵏ) + kc", "n/2ᵏ"],
        ["log₂n", "T(1) + c log₂n", "1"],
      ],
    },
    end: "T(n) = T(n/2) + c solves to T(n) = 1 + c log₂n = O(log n), the running time of binary search.",
  }, `${BCA} · Q2(b)`),
  L(26, "dp", "Find the LCS of the following sequences: ⟨Polynomial⟩, ⟨Nominal⟩. Also mention its time complexity.", {
    def: "A **subsequence** keeps the order of the characters but may skip some; the **longest common subsequence (LCS)** of X and Y is the longest sequence that is a subsequence of both. Dynamic programming fills a table **c[i, j] = length of the LCS of x₁…xᵢ and y₁…yⱼ**.",
    intro: "X = P O L Y N O M I A L (m = 10), Y = N O M I N A L (n = 7).",
    visual: "daa-lcs-bca",
    points: [
      ["Recurrence", "c[i, j] = 0 if i = 0 or j = 0; **c[i−1, j−1] + 1** (↖) if xᵢ = yⱼ; else **max(c[i−1, j] (↑), c[i, j−1] (←))**."],
      ["Rows P, O, L, Y", "P matches nothing → all 0. O = y₂ → 1 from j = 2. L = y₇ → c[3, 7] = 2. Y matches nothing → copies the row above."],
      ["Rows N, O, M", "N = y₁ and y₅ → c[5, 1] = 1, c[5, 5] = 2. O = y₂ → c[6, 2] = c[5, 1] + 1 = 2. M = y₃ → c[7, 3] = 3."],
      ["Rows I, A, L", "I = y₄ → c[8, 4] = 4. A = y₆ → c[9, 6] = 5. L = y₇ → **c[10, 7] = 6**."],
      ["Trace back", "From c[10, 7] take ↖ on every match: L(10, 7) → A(9, 6) → ← to I(8, 4) → M(7, 3) → O(6, 2) → N(5, 1). Read the matched letters forwards."],
      ["Answer", "**LCS = N O M I A L, length 6**."],
      ["Time complexity", "The table has (m + 1)(n + 1) cells, each filled in O(1) → **T = O(mn)** (here 10 × 7 = 70 cells); space O(mn); printing the LCS takes O(m + n)."],
    ],
    table: {
      head: ["c[i, j]", "∅", "N", "O", "M", "I", "N", "A", "L"],
      rows: [
        ["P", "0", "0", "0", "0", "0", "0", "0", "0"],
        ["O", "0", "0", "1", "1", "1", "1", "1", "1"],
        ["L", "0", "0", "1", "1", "1", "1", "1", "2"],
        ["Y", "0", "0", "1", "1", "1", "1", "1", "2"],
        ["N", "0", "1", "1", "1", "1", "2", "2", "2"],
        ["O", "0", "1", "2", "2", "2", "2", "2", "2"],
        ["M", "0", "1", "2", "3", "3", "3", "3", "3"],
        ["I", "0", "1", "2", "3", "4", "4", "4", "4"],
        ["A", "0", "1", "2", "3", "4", "4", "5", "5"],
        ["L", "0", "1", "2", "3", "4", "4", "5", "6"],
      ],
    },
    end: "The LCS of POLYNOMIAL and NOMINAL is NOMIAL (length 6), found in O(mn) time with the DP table.",
  }, `${BCA} · Q3(a)`),
  L(28, "dp", "Find an optimal parenthesization of a matrix chain product whose sequence of dimensions is ⟨4, 5, 3, 2⟩. Show all the intermediate steps.", {
    def: "**Matrix chain multiplication**: given matrices A₁ … Aₙ where Aᵢ is pᵢ₋₁ × pᵢ, find the bracketing that needs the **fewest scalar multiplications**. DP: **m[i, j] = min over i ≤ k < j of { m[i, k] + m[k+1, j] + pᵢ₋₁·pₖ·pⱼ }**, m[i, i] = 0, and s[i, j] stores the best k.",
    intro: "p₀ = 4, p₁ = 5, p₂ = 3, p₃ = 2, so there are 3 matrices: A₁ = 4 × 5, A₂ = 5 × 3, A₃ = 3 × 2.",
    visual: "daa-mcm-bca",
    points: [
      ["Chain length 1", "m[1, 1] = m[2, 2] = m[3, 3] = 0 (a single matrix needs no multiplication)."],
      ["m[1, 2]", "A₁A₂: k = 1 → 0 + 0 + p₀p₁p₂ = 4·5·3 = **60**; s[1, 2] = 1."],
      ["m[2, 3]", "A₂A₃: k = 2 → 0 + 0 + p₁p₂p₃ = 5·3·2 = **30**; s[2, 3] = 2."],
      ["m[1, 3], k = 1", "m[1, 1] + m[2, 3] + p₀p₁p₃ = 0 + 30 + 4·5·2 = 30 + 40 = **70** → A₁(A₂A₃)."],
      ["m[1, 3], k = 2", "m[1, 2] + m[3, 3] + p₀p₂p₃ = 60 + 0 + 4·3·2 = 60 + 24 = **84** → (A₁A₂)A₃."],
      ["Minimum", "m[1, 3] = min(70, 84) = **70**, s[1, 3] = 1: split after A₁."],
      ["Answer", "s[1, 3] = 1 → A₁ · (A₂ … A₃); s[2, 3] = 2 → (A₂A₃). **Optimal parenthesization (A₁(A₂A₃)) with 70 scalar multiplications** (the other order needs 84). Time O(n³), space O(n²)."],
    ],
    table: {
      head: ["m / s", "j = 1", "j = 2", "j = 3"],
      rows: [
        ["i = 1", "0 / –", "60 / 1", "70 / 1"],
        ["i = 2", "", "0 / –", "30 / 2"],
        ["i = 3", "", "", "0 / –"],
      ],
    },
    end: "Multiplying A₂A₃ first (a 5 × 2 result) and then A₁ by it costs 70 multiplications, the minimum for ⟨4, 5, 3, 2⟩.",
  }, `${BCA} · Q3(b)`),
  L(35, "recur", "Solve the recurrence relation using recursive tree method: T(n) = 4T(n/2) + n.", {
    def: "The **recursion tree method** draws the recurrence as a tree: each node is the cost of one call (the non-recursive part f(n)) and its children are its sub-problems. **Add the costs level by level, then add all the levels.**",
    intro: "Here every call of size m does m work and makes **4 calls of size m/2** (a = 4, b = 2, f(n) = n).",
    visual: "daa-rectree-4n",
    points: [
      ["Level 0", "1 node of size n → cost **n**."],
      ["Level 1", "4 nodes of size n/2 → 4 · n/2 = **2n**."],
      ["Level 2", "16 nodes of size n/4 → 16 · n/4 = **4n**."],
      ["Level i", "4ⁱ nodes of size n/2ⁱ → 4ⁱ · n/2ⁱ = **2ⁱ·n**: the cost doubles at every level."],
      ["Depth", "The size reaches 1 when n/2ᵏ = 1 → **k = log₂n**. The last level has 4^(log₂n) = n^(log₂4) = **n² leaves**, each T(1) = c."],
      ["Sum", "T(n) = n(1 + 2 + 4 + … + 2^(log₂n)) = n(2^(log₂n + 1) − 1) = n(2n − 1) = **2n² − n**."],
      ["Result", "**T(n) = Θ(n²)**: the bottom level (n² leaves) dominates. Check by the master theorem: n^(log₂4) = n² is bigger than f(n) = n → case 1 → Θ(n²) ✓."],
    ],
    table: {
      head: ["Level", "Nodes", "Size of each", "Level cost"],
      rows: [
        ["0", "1", "n", "n"],
        ["1", "4", "n/2", "2n"],
        ["2", "16", "n/4", "4n"],
        ["i", "4ⁱ", "n/2ⁱ", "2ⁱn"],
        ["log₂n", "n²", "1", "n²·c"],
      ],
    },
    end: "The level costs form an increasing geometric series n, 2n, 4n, …, n² whose sum is 2n² − n, so T(n) = 4T(n/2) + n = Θ(n²).",
  }, `${BCA} · Q3(c)`),
  L(47, "dp", "Consider the following set of items with its weight and cost values. Find a feasible solution using 0/1 knapsack (dynamic programming approach) if its capacity is 10 units. Items A–G: value 10, 5, 15, 7, 6, 18, 3; weight 2, 3, 5, 7, 1, 4, 1.", {
    def: "**0/1 knapsack**: given n items with values vᵢ and weights wᵢ and a bag of capacity W, choose a subset that **maximises Σvᵢ subject to Σwᵢ ≤ W**; each item is taken whole (1) or left (0). DP: **V[i, w] = max(V[i−1, w], vᵢ + V[i−1, w − wᵢ])** if wᵢ ≤ w, else V[i−1, w].",
    intro: "n = 7 items (A … G) and W = 10, so the table has 8 rows (i = 0 … 7) and 11 columns (w = 0 … 10); row 0 is all 0.",
    visual: "daa-ks01",
    points: [
      ["Rows A, B", "A (10, 2): 10 from w = 2. B (5, 3): at w = 5: max(10, 5 + V[1, 2]) = **15**."],
      ["Rows C, D", "C (15, 5): at w = 7: 15 + V[2, 2] = 25; at w = 10: 15 + V[2, 5] = **30**. D (7, 7) never helps, so row D = row C."],
      ["Row E (6, 1)", "w = 1: 6; w = 3: 6 + 10 = 16; w = 6: 6 + 15 = 21; w = 8: 6 + 25 = **31**."],
      ["Row F (18, 4)", "w = 4: 18; w = 5: 18 + 6 = 24; w = 6: 18 + 10 = 28; w = 7: 18 + 16 = 34; w = 10: 18 + V[5, 6] = 18 + 21 = **39**."],
      ["Row G (3, 1)", "w = 4: max(18, 3 + 16) = 19; w = 8: max(34, 3 + 34) = 37; w = 10: max(39, 3 + 34) = 39. Maximum value **V[7, 10] = 39**."],
      ["Trace back", "V[7,10] = V[6,10] → skip G; V[6,10] ≠ V[5,10] → **take F**, w = 6; V[5,6] ≠ V[4,6] → **take E**, w = 5; V[4,5] = V[3,5] = V[2,5] → skip D and C; V[2,5] ≠ V[1,5] → **take B**, w = 2; V[1,2] ≠ V[0,2] → **take A**, w = 0."],
      ["Answer", "**Items {A, B, E, F}**: weight 2 + 3 + 1 + 4 = 10, **value 10 + 5 + 6 + 18 = 39**; x = (1, 1, 0, 0, 1, 1, 0). {C, E, F} (weight 10, value 39) is an equally good choice. Time and space **O(nW)**."],
    ],
    table: {
      head: ["i (v, w)", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
      rows: [
        ["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"],
        ["A (10, 2)", "0", "0", "10", "10", "10", "10", "10", "10", "10", "10", "10"],
        ["B (5, 3)", "0", "0", "10", "10", "10", "15", "15", "15", "15", "15", "15"],
        ["C (15, 5)", "0", "0", "10", "10", "10", "15", "15", "25", "25", "25", "30"],
        ["D (7, 7)", "0", "0", "10", "10", "10", "15", "15", "25", "25", "25", "30"],
        ["E (6, 1)", "0", "6", "10", "16", "16", "16", "21", "25", "31", "31", "31"],
        ["F (18, 4)", "0", "6", "10", "16", "18", "24", "28", "34", "34", "34", "39"],
        ["G (3, 1)", "0", "6", "10", "16", "19", "24", "28", "34", "37", "37", "39"],
      ],
    },
    end: "The DP table gives the best load for every capacity; for W = 10 the maximum value is 39 with items A, B, E and F.",
  }, `${BCA} · Q4(a)`),
  L(52, "graph", "Explain the breadth first and depth first search algorithm in detail taking relevant examples.", {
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
  }, `${BCA} · Q4(b)`),
  L(56, "back", "Consider the following table of workers A, B, C and D with the cost (time) each needs to finish Job 1, Job 2, Job 3 and Job 4: A: 9, 2, 7, 8; B: 6, 4, 3, 7; C: 5, 8, 1, 8; D: 7, 6, 9, 4. Solve the job assignment problem by branch and bound technique.", {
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
  }, `${BCA} · Q4(c)`),
  L(42, "dac", "Explain the quicksort procedure taking a suitable example. Also analyze its complexity.", {
    def: "**Quick sort** is a divide-and-conquer sorting algorithm that picks a **pivot**, **partitions** the array so that smaller elements go to its left and larger ones to its right (the pivot reaches its final place), and then sorts the two parts recursively.",
    visual: "daa-quick",
    points: [
      ["Pivot choice", "First element (generally), last, middle or a random element (randomised quick sort)."],
      ["quicksort(a, lb, ub)", "if lb < ub: q ← partition(a, lb, ub); quicksort(a, lb, q − 1); quicksort(a, q + 1, ub)."],
      ["partition(a, lb, ub)", "pivot ← a[lb]; up ← lb; down ← ub; while up < down: move up right while a[up] ≤ pivot; move down left while a[down] > pivot; if up < down swap a[up] and a[down]. Finally swap a[lb] with a[down] and return down."],
      ["Example", "22, 67, 43, 58, 7, 19, 61, 10, 70 (pivot 22): swap 67↔10, 43↔19, 58↔7 → 22, 10, 19, 7, 58, 43, 61, 67, 70; up and down cross, swap 22 with 7 → 7, 10, 19, **22**, 58, 43, 61, 67, 70. Sorting both sides gives 7, 10, 19, 22, 43, 58, 61, 67, 70."],
      ["Best / average case", "The pivot splits the array into two near-equal halves: T(n) = 2T(n/2) + n; by the master theorem (a = 2, b = 2, f(n) = n = n^(log₂2), case 2) **T(n) = O(n log n)**."],
      ["Worst case", "Already sorted or reverse sorted input, pivot always the min or max, so one part is empty: T(n) = T(n − 1) + n = n + (n − 1) + … + 1 = n(n + 1)/2 = **O(n²)**."],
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
  }, `${BCA} · Q5(b)`),
  L(43, "greedy", "Explain any one technique of extracting a minimum spanning tree from a graph in detail taking suitable example.", {
    def: "A **spanning tree** of a connected, undirected, weighted graph G(V, E) is a subgraph that connects **all V vertices with exactly V − 1 edges and no cycle**. A **minimum spanning tree (MST)** is the spanning tree with the **least total edge weight**. **Kruskal's algorithm** finds it greedily.",
    intro: "Kruskal's idea: keep adding the cheapest remaining edge, as long as it does not make a cycle.",
    visual: "daa-mst",
    points: [
      ["Algorithm", "Kruskal(G): 1) A ← ∅; make each vertex its own set (MAKE-SET). 2) Sort the edges by increasing weight. 3) For each edge (u, v) in that order: if FIND-SET(u) ≠ FIND-SET(v), add (u, v) to A and UNION(u, v); otherwise skip it (it would form a cycle). 4) Stop when A has V − 1 edges; return A."],
      ["Example graph", "Vertices A–F; edges AB 7, AC 8, BC 3, BD 6, CD 4, CE 3, DE 2, DF 5, EF 2. Sorted: DE 2, EF 2, BC 3, CE 3, CD 4, DF 5, BD 6, AB 7, AC 8."],
      ["Steps 1–4", "DE (2) take → {D, E}; EF (2) take → {D, E, F}; BC (3) take → {B, C}; CE (3) joins {B, C} and {D, E, F} → take."],
      ["Steps 5–7", "CD (4): C and D are already in the same tree → **reject (cycle)**; DF (5) and BD (6) are rejected the same way."],
      ["Step 8", "AB (7) joins A to the rest → take. Now there are 5 = V − 1 edges, so stop (AC 8 is not needed)."],
      ["Result", "MST = {DE, EF, BC, CE, AB}, **total weight 2 + 2 + 3 + 3 + 7 = 17**. Prim's algorithm from A (AB, BC, CE, ED, EF) gives the same 17."],
      ["Complexity", "Sorting E edges O(E log E) + union-find O(E·α(V)) → **O(E log E) = O(E log V)**. (Prim: O(V²) with a matrix, O(E log V) with a binary heap.)"],
    ],
    table: {
      head: ["Step", "Edge", "Weight", "Action", "Trees after the step"],
      rows: [
        ["1", "D–E", "2", "Take", "{A} {B} {C} {D, E} {F}"],
        ["2", "E–F", "2", "Take", "{A} {B} {C} {D, E, F}"],
        ["3", "B–C", "3", "Take", "{A} {B, C} {D, E, F}"],
        ["4", "C–E", "3", "Take", "{A} {B, C, D, E, F}"],
        ["5–7", "C–D, D–F, B–D", "4, 5, 6", "Reject (cycle)", "no change"],
        ["8", "A–B", "7", "Take", "{A, B, C, D, E, F}: done"],
      ],
    },
    end: "Kruskal's greedy choice of the cheapest safe edge always gives a minimum spanning tree; here it joins all six vertices with five edges of total weight 17.",
  }, `${BCA} · Q5(c)`),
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
  S(21, "basics", "Explain best case, worst case and average case with an example.", {
    def: "The **best, worst and average cases** give the minimum, maximum and expected running time of an algorithm over all inputs of the same size n.",
    visual: "daa-linear",
    list: [
      "**Best case** (lower bound, Ω): fewest steps. Linear search for 10 in [10, 20, 30, 40, 50, 60]: found first → 1 comparison, O(1).",
      "**Worst case** (upper bound, O): most steps. x is the last element or not present → n comparisons, O(n).",
      "**Average case** (Θ): expected steps. x somewhere in the middle → about n/2 comparisons, O(n).",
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
];

const ids = (...x: number[]) => x.map((n) => `q${n}`);

export const daa: SubjectContent = {
  topics,
  questions,
  crash: {
    must: {
      basics: ids(9, 36),
      asym: ids(16, 23),
      recur: ids(10, 57, 58, 35, 37),
      brute: ids(39, 40),
      dac: ids(59, 42, 41),
      dp: ids(45, 28, 46, 26, 47),
      greedy: ids(49, 43, 48),
      graph: ids(54, 52, 53),
      back: ids(51, 56),
      np: ids(33, 60),
    },
  },
  scheme: {
    total: 70,
    time: "3 hours",
    rows: [
      { label: "Section A · Compulsory", calc: "2 marks × 8", marks: 16, note: "Answer all, maximum 50 words each: definition + 2–3 points or a short worked calculation" },
      { label: "Section B · Q2", calc: "6 marks × 2 (any 2 of 3)", marks: 12, note: "Complexity, notations and recurrences: write the 5-mark format (definition, steps, worked example, result)" },
      { label: "Section B · Q3–Q5", calc: "7 marks × 2 × 3 (any 2 of 3 in each)", marks: 42, note: "DP, greedy, backtracking, graphs, searching, NP and TSP: show every step of the calculation (tables, relaxations, trees) and the complexity" },
    ],
  },
  papers: [
    {
      id: "end26",
      title: "End-sem June 2026 (actual)",
      header: "End semester examination · 6th semester · June 2026",
      sections: [
        { label: "Section A", instruction: "Answer all (max 50 words)", marks: "2 × 8 = 16", ids: ids(1, 2, 3, 4, 5, 6, 7, 8) },
        { label: "Q2", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(9, 10, 57) },
        { label: "Q3", instruction: "Answer any two", marks: "7 × 2 = 14", ids: ids(45, 58, 46) },
        { label: "Q4", instruction: "Answer any two", marks: "7 × 2 = 14", ids: ids(49, 51, 54) },
        { label: "Q5", instruction: "Answer any two", marks: "7 × 2 = 14", ids: ids(33, 59, 60) },
      ],
    },
    {
      id: "mid26",
      title: "Mid-sem March 2026 (actual)",
      header: "Mid semester examination · 6th semester · March 2026",
      total: 20,
      sections: [
        { label: "Q1–5", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids(11, 12, 13, 14, 15) },
        { label: "Q6–8", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(16, 17, 18) },
      ],
    },
    {
      id: "bca26",
      title: "BCA / B.Sc. (IT) End-sem June 2026 (actual)",
      header: "BCA / B.Sc. (IT) · 4th semester · CAP052M403 · 2½ hours",
      total: 50,
      sections: [
        { label: "Section A", instruction: "Answer all (max 50 words)", marks: "2 × 5 = 10", ids: ids(20, 22, 25, 27, 29) },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(23, 37, 58) },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(26, 28, 35) },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(47, 52, 56) },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(33, 42, 43) },
      ],
    },
    {
      id: "a",
      title: "Model paper · Set A",
      header: "End semester examination · 6th semester · model paper",
      sections: [
        { label: "Section A", instruction: "Answer all (max 50 words)", marks: "2 × 8 = 16", ids: ids(19, 21, 24, 30, 31, 32, 34, 13) },
        { label: "Q2", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(36, 38, 16) },
        { label: "Q3", instruction: "Answer any two", marks: "7 × 2 = 14", ids: ids(47, 41, 44) },
        { label: "Q4", instruction: "Answer any two", marks: "7 × 2 = 14", ids: ids(48, 50, 53) },
        { label: "Q5", instruction: "Answer any two", marks: "7 × 2 = 14", ids: ids(55, 43, 40) },
      ],
    },
    {
      id: "b",
      title: "Model paper · Set B",
      header: "End semester examination · 6th semester · model paper",
      sections: [
        { label: "Section A", instruction: "Answer all (max 50 words)", marks: "2 × 8 = 16", ids: ids(20, 22, 25, 27, 29, 3, 6, 14) },
        { label: "Q2", instruction: "Answer any two", marks: "6 × 2 = 12", ids: ids(23, 37, 39) },
        { label: "Q3", instruction: "Answer any two", marks: "7 × 2 = 14", ids: ids(26, 28, 35) },
        { label: "Q4", instruction: "Answer any two", marks: "7 × 2 = 14", ids: ids(52, 49, 42) },
        { label: "Q5", instruction: "Answer any two", marks: "7 × 2 = 14", ids: ids(33, 60, 17) },
      ],
    },
  ],
};
