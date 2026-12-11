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

const MASTER_DEF = "**Master theorem**: for **T(n) = aT(n/b) + f(n)** (a ≥ 1, b > 1), compare f(n) with **n^(log_b a)**. **Case 1**: f(n) smaller → T(n) = Θ(n^(log_b a)). **Case 2**: f(n) equal → T(n) = Θ(n^(log_b a) · log n). **Case 3**: f(n) bigger → T(n) = Θ(f(n)).";
const TRADEOFF_DEF = "**Time-space tradeoff**: we can make an algorithm **faster by using more memory**, or make it **use less memory by taking more time**. Usually we cannot make both small together.";

const questions: Question[] = [
  /* ================================================================ END-SEM JUNE 2026 (PAGE 1) */
  S(1, "recur", "List all types of methods used to solve recurrence relation for simplifying asymptotic complexity computation.", {
    def: "A **recurrence relation** gives the time T(n) using the time of smaller inputs. Eg: T(n) = 2T(n/2) + n. There are **4 methods** to solve it:",
    visual: "daa-rec-methods",
    list: [
      "**Substitution method**: guess the answer, then prove it by induction.",
      "**Iterative method**: keep putting the formula into itself until T(1) comes, then add the terms.",
      "**Recursion tree method**: draw the calls as a tree, add the cost of each level, then add all levels.",
      "**Master method**: for T(n) = aT(n/b) + f(n), compare f(n) with n^(log_b a) and use one of 3 cases.",
    ],
  }, `${END} · Q1(a)`),
  S(2, "dp", "Choose the technique that will be suitable to solve the knapsack problem.", {
    def: "It depends on the type of knapsack: **0/1 knapsack → Dynamic Programming**, **fractional knapsack → Greedy method**.",
    visual: "daa-knap-choice",
    list: [
      "**0/1 knapsack**: an item is taken fully or not at all. Greedy can give a wrong answer, so we use **DP**. Time O(nW).",
      "**Fractional knapsack**: we can take part of an item. **Greedy** (highest profit/weight first) gives the best answer. Time O(n log n).",
    ],
  }, `${END} · Q1(b)`),
  S(3, "asym", "There are four algorithms A1, A2, A3 and A4 to solve a given problem with the complexities of log(n), n log(n), log(log(n)) and n/log(n) respectively. Choose the computationally efficient algorithm for solving the problem.", {
    def: "**A3 (log log n) is the most efficient**, because it grows the slowest.",
    visual: "daa-growth-q",
    list: [
      "Order: **log log n < log n < n/log n < n log n**, so A3 < A1 < A4 < A2.",
      "Check with n = 65536: log log n = 4, log n = 16, n/log n = 4096, n log n = 1,048,576.",
      "So choose **A3**. A2 is the slowest.",
    ],
  }, `${END} · Q1(c)`),
  S(4, "graph", "Compare Dijkstra's algorithm and Bellman Ford algorithm.", {
    def: "Both find the **shortest path from one source** to all vertices. Dijkstra is **greedy and faster**; Bellman-Ford is slower but **works with negative edges**.",
    visual: "daa-dij-vs-bf",
    table: {
      head: ["Dijkstra", "Bellman-Ford"],
      rows: [
        ["Greedy method", "Dynamic programming"],
        ["No negative edges", "Negative edges allowed"],
        ["Cannot find negative cycles", "Finds negative cycles"],
        ["Time O(V²)", "Time O(V·E)"],
      ],
    },
  }, `${END} · Q1(d)`),
  S(5, "dac", "Given two arrays of size m and n respectively, demonstrate the complexity of an algorithm used for merging two arrays into one.", {
    def: "Merging two sorted arrays of size m and n takes **O(m + n)** time.",
    visual: "daa-merge-two",
    list: [
      "Compare the front elements of both arrays, copy the smaller one into the new array, move ahead. Repeat.",
      "When one array finishes, copy the rest of the other array.",
      "Every element is copied once → m + n steps → **O(m + n)**. Extra space for the new array is also O(m + n).",
    ],
  }, `${END} · Q1(e)`),
  S(6, "dac", "Deduce the time complexity of binary search algorithm.", {
    def: "Binary search cuts the array **in half** at every step, so its time is **O(log n)**.",
    visual: "daa-bin-deduce",
    list: [
      "Recurrence: T(n) = T(n/2) + c.",
      "T(n) = T(n/4) + 2c = T(n/8) + 3c = … = T(n/2ᵏ) + kc.",
      "Stop when n/2ᵏ = 1 → k = log₂n. So T(n) = c + c log₂n = **O(log n)**. Best case O(1).",
    ],
  }, `${END} · Q1(f)`),
  S(7, "asym", "Inspect the complexity of the following function:  int fun(int n) { int count = 0; for (int i = n; i > 0; i /= 2) for (int j = 0; j < i; j++) count += 1; return count; }", {
    def: "The function takes **O(n)** time.",
    visual: "daa-loop-halving",
    code: [
      ["Given function", "int fun(int n)\n{\n    int count = 0;\n    for (int i = n; i > 0; i /= 2)\n        for (int j = 0; j < i; j++)\n            count += 1;\n    return count;\n}"],
    ],
    list: [
      "Outer loop: i = n, n/2, n/4, …, 1. Inner loop runs i times each time.",
      "Total = n + n/2 + n/4 + … + 1, which is less than **2n**. Eg: n = 16 → 16 + 8 + 4 + 2 + 1 = 31.",
      "So T(n) = **O(n)** (not O(n log n)). Space O(1).",
    ],
  }, `${END} · Q1(g)`),
  S(8, "dac", "The auxiliary space of merge sort is O(n). Justify the statement relating to the said algorithm.", {
    def: "Merge sort needs **O(n) extra space** because the **merge step copies elements into a temporary array**.",
    visual: "daa-merge-space",
    list: [
      "To merge two sorted halves, the elements are first written into a temporary array b[ ], then copied back.",
      "At the last merge this temporary array holds all **n** elements.",
      "The recursion stack is only O(log n). So total extra space = **O(n)**. (Bubble sort needs only O(1).)",
    ],
  }, `${END} · Q1(h)`),
  L(9, "basics", "Explain with a suitable example the tradeoff that exists between time and space complexity of an algorithm. Also describe the different asymptotic notations used to represent the complexity of an algorithm.", {
    def: TRADEOFF_DEF,
    intro: "**Time complexity** = number of steps. **Space complexity** = memory used. Usually we cannot make both small at the same time.",
    visual: "daa-tradeoff",
    points: [
      ["Example 1: sorting", "Merge sort is fast, O(n log n), but uses extra memory O(n). Bubble sort uses no extra memory, O(1), but is slow, O(n²)."],
      ["Example 2: Fibonacci", "Simple recursion uses little memory but takes O(2ⁿ) time. Storing answers in a table uses O(n) memory but takes only O(n) time."],
      ["Big-O (O)", "**Upper bound**: the algorithm never takes more than this. Used for the **worst case**. f(n) ≤ c·g(n). Eg: 3n + 2 = O(n)."],
      ["Big-Omega (Ω)", "**Lower bound**: the algorithm takes at least this. Used for the **best case**. f(n) ≥ c·g(n). Eg: 3n + 2 = Ω(n)."],
      ["Big-Theta (Θ)", "**Tight bound**: both upper and lower. Used for the **average / exact** case. c₁·g(n) ≤ f(n) ≤ c₂·g(n). Eg: 3n + 2 = Θ(n)."],
      ["Little-o and little-ω", "Strict bounds: 2n = o(n²) (grows strictly slower); n² = ω(n) (grows strictly faster)."],
    ],
    table: {
      head: ["Notation", "Meaning", "Case"],
      rows: [
        ["O", "Upper bound", "Worst"],
        ["Ω", "Lower bound", "Best"],
        ["Θ", "Tight bound", "Average"],
      ],
    },
    end: "We can save time by using more memory or save memory by taking more time, and we write the result using O, Ω and Θ.",
  }, `${END} · Q2(a) · 6 marks`),
  L(10, "recur", "Solve the following recurrences using Master's method: (i) T(n) = 64T(n/8) + n² log n   (ii) T(n) = 3T(2n/3) + Θ(n)", {
    def: MASTER_DEF,
    intro: "Steps: 1) find a, b, f(n); 2) find n^(log_b a); 3) compare with f(n); 4) pick the case.",
    visual: "daa-master-pyq",
    points: [
      ["(i) Find a, b, f(n)", "a = 64, b = 8, f(n) = n² log n."],
      ["(i) n^(log_b a)", "log₈64 = 2 (because 8² = 64), so n^(log_b a) = **n²**."],
      ["(i) Compare", "f(n) = n² log n = n² × log n. It is n² with one extra log. This is the **extended Case 2** (k = 1)."],
      ["(i) Answer", "T(n) = n² × log² n → **Θ(n² log² n)**."],
      ["(ii) Find a, b, f(n)", "T(n) = 3T(n/(3/2)) + n → a = 3, b = 3/2, f(n) = n."],
      ["(ii) n^(log_b a)", "log₁.₅3 = 2.71, so n^(log_b a) = **n^2.71**."],
      ["(ii) Compare and answer", "f(n) = n is smaller than n^2.71 → **Case 1** → T(n) = **Θ(n^2.71)**."],
    ],
    table: {
      head: ["Recurrence", "a, b", "n^(log_b a)", "Case", "Answer"],
      rows: [
        ["64T(n/8) + n² log n", "64, 8", "n²", "Extended 2", "Θ(n² log² n)"],
        ["3T(2n/3) + n", "3, 3/2", "n^2.71", "1", "Θ(n^2.71)"],
      ],
    },
    end: "(i) Θ(n² log² n), (ii) Θ(n^2.71).",
  }, `${END} · Q2(b) · 6 marks`),
  /* ================================================================ END-SEM JUNE 2026 (PAGE 2) */
  L(57, "recur", "Find out the complexity of the relation T(n) = 2T(n/2) + n² using the recurrence tree method.", {
    def: "In the **recursion tree method** we draw the calls as a tree, find the cost of each level, and add all the levels.",
    visual: "daa-rectree-n2",
    points: [
      ["Level 0", "1 node, cost **n²**."],
      ["Level 1", "2 nodes of size n/2 → 2 × (n/2)² = **n²/2**."],
      ["Level 2", "4 nodes of size n/4 → 4 × (n/4)² = **n²/4**."],
      ["Pattern", "Every level costs **half** of the level above: n², n²/2, n²/4, …"],
      ["Height", "Size becomes 1 when n/2ᵏ = 1 → k = log₂n levels."],
      ["Add the levels", "T(n) = n²(1 + ½ + ¼ + …) ≤ n² × 2 = **2n²**."],
      ["Answer", "**T(n) = Θ(n²)**. The root (n²) does most of the work."],
    ],
    table: {
      head: ["Level", "Nodes", "Cost of level"],
      rows: [
        ["0", "1", "n²"],
        ["1", "2", "n²/2"],
        ["2", "4", "n²/4"],
        ["i", "2ⁱ", "n²/2ⁱ"],
        ["Total", "", "≤ 2n² = Θ(n²)"],
      ],
    },
    end: "The level costs keep halving, so the total is about 2n² and T(n) = Θ(n²).",
  }, `${END} · Q2(c) · 6 marks`),
  L(45, "dp", "Find an optimal parenthesization of the following matrix chain product: A1: 5×4, A2: 4×6, A3: 6×2, A4: 2×7.", {
    def: "**Matrix chain multiplication** finds the **best order (brackets)** to multiply matrices so that the number of multiplications is **minimum**. It uses dynamic programming.",
    intro: "Formula: m[i, j] = min of { m[i, k] + m[k+1, j] + p(i−1) × p(k) × p(j) }, and m[i, i] = 0. Here **p = 5, 4, 6, 2, 7**.",
    visual: "daa-mcm",
    code: [
      ["Matrix chain algorithm", "MatrixChain(p, n)\n{\n    for (i = 1; i <= n; i++)\n        m[i][i] = 0;\n    for (L = 2; L <= n; L++)              // chain length\n        for (i = 1; i <= n - L + 1; i++)\n        {\n            j = i + L - 1;\n            m[i][j] = INFINITY;\n            for (k = i; k < j; k++)\n            {\n                q = m[i][k] + m[k+1][j] + p[i-1] * p[k] * p[j];\n                if (q < m[i][j])\n                {\n                    m[i][j] = q;\n                    s[i][j] = k;\n                }\n            }\n        }\n}"],
    ],
    points: [
      ["Step 1: single matrices", "m[1,1] = m[2,2] = m[3,3] = m[4,4] = 0."],
      ["Step 2: pairs", "m[1,2] = 5×4×6 = **120**. m[2,3] = 4×6×2 = **48**. m[3,4] = 6×2×7 = **84**."],
      ["Step 3: m[1,3]", "k=1: 0 + 48 + 5×4×2 = **88**. k=2: 120 + 0 + 5×6×2 = 180. Minimum = **88** (k = 1)."],
      ["Step 4: m[2,4]", "k=2: 0 + 84 + 4×6×7 = 252. k=3: 48 + 0 + 4×2×7 = **104**. Minimum = **104** (k = 3)."],
      ["Step 5: m[1,4]", "k=1: 0 + 104 + 5×4×7 = 244. k=2: 120 + 84 + 5×6×7 = 414. k=3: 88 + 0 + 5×2×7 = **158**. Minimum = **158** (k = 3)."],
      ["Step 6: brackets", "Split m[1,4] at k = 3 → (A1A2A3)A4. Split m[1,3] at k = 1 → A1(A2A3). Answer: **((A1(A2A3))A4)**."],
      ["Complexity", "Time O(n³), space O(n²)."],
    ],
    table: {
      head: ["m (best k)", "j = 1", "j = 2", "j = 3", "j = 4"],
      rows: [
        ["i = 1", "0", "120 (1)", "88 (1)", "**158 (3)**"],
        ["i = 2", "", "0", "48 (2)", "104 (3)"],
        ["i = 3", "", "", "0", "84 (3)"],
        ["i = 4", "", "", "", "0"],
      ],
    },
    end: "Best order ((A1(A2A3))A4) with minimum 158 multiplications.",
  }, `${END} · Q3(a) · 7 marks`),
  L(58, "recur", "Examine the space and time complexity of the following recursive function:  A(n) { if (n >= 1) { A(n − 1); printf(\"%d\", n); A(n − 1); } }", {
    def: "A(n) **calls itself 2 times** with n − 1 and does a constant amount of work (one printf). So **T(n) = 2T(n − 1) + c**.",
    visual: "daa-calltree",
    code: [
      ["Given function", "A(n)\n{\n    if (n >= 1)\n    {\n        A(n - 1);\n        printf(\"%d\", n);\n        A(n - 1);\n    }\n}"],
    ],
    points: [
      ["Recurrence", "T(n) = 2T(n − 1) + c, and T(0) = c."],
      ["Expand", "T(n) = 2T(n−1) + c = 4T(n−2) + 3c = 8T(n−3) + 7c = … = **2ᵏ T(n−k) + (2ᵏ − 1)c**."],
      ["Put k = n", "T(n) = 2ⁿ T(0) + (2ⁿ − 1)c ≈ 2ⁿ⁺¹ c."],
      ["Time", "**T(n) = O(2ⁿ)** (exponential). The number of calls doubles at each level."],
      ["Example n = 3", "Output: **1 2 1 3 1 2 1**. 7 prints and 15 calls."],
      ["Space", "Only one chain of calls is on the stack at a time: A(n), A(n−1), …, A(0) → n + 1 calls → **S(n) = O(n)**."],
    ],
    table: {
      head: ["n", "Calls", "Prints", "Stack depth"],
      rows: [
        ["1", "3", "1", "2"],
        ["2", "7", "3", "3"],
        ["3", "15", "7", "4"],
        ["n", "2ⁿ⁺¹ − 1", "2ⁿ − 1", "n + 1"],
      ],
    },
    end: "Time complexity O(2ⁿ) and space complexity O(n).",
  }, `${END} · Q3(b) · 7 marks | ${BCA} · Q2(c)`),
  L(46, "dp", "Differentiate between divide and conquer and dynamic programming approach. Find the LCS of the given two strings: X = ⟨phillipines⟩ and Y = ⟨phillips⟩.", {
    def: "**Divide & conquer** breaks a problem into **independent** parts. **Dynamic programming** is used when parts **repeat**: each part is solved once and **stored in a table**. **LCS** (longest common subsequence) is the longest sequence of letters found in both strings in the same order.",
    intro: "LCS rule: if the letters match, cell = diagonal + 1 (↖). If not, cell = bigger of top (↑) and left (←).",
    visual: "daa-lcs",
    code: [
      ["LCS algorithm", "LCS(X, Y, m, n)\n{\n    for (i = 0; i <= m; i++)  c[i][0] = 0;\n    for (j = 0; j <= n; j++)  c[0][j] = 0;\n    for (i = 1; i <= m; i++)\n        for (j = 1; j <= n; j++)\n        {\n            if (X[i] == Y[j])\n                c[i][j] = c[i-1][j-1] + 1;       // diagonal\n            else\n                c[i][j] = max(c[i-1][j], c[i][j-1]);\n        }\n    return c[m][n];\n}"],
    ],
    points: [
      ["D&C vs DP (1)", "D&C: parts are independent. DP: parts overlap (repeat)."],
      ["D&C vs DP (2)", "D&C: no table, may solve the same part again. DP: uses a table, solves each part once."],
      ["D&C vs DP (3)", "D&C eg: merge sort, binary search. DP eg: LCS, 0/1 knapsack, matrix chain."],
      ["LCS table", "X = PHILLIPINES (11 letters), Y = PHILLIPS (8 letters). Make a 12 × 9 table; first row and column are 0."],
      ["Fill", "P, H, I, L, L, I, P all match in order → diagonal grows to **7**. I, N, E give no new match → stays 7. Last S matches S → **8**."],
      ["Trace back", "Start at the last cell (8) and follow the ↖ arrows back. The matched letters are P H I L L I P S."],
      ["Answer", "**LCS = PHILLIPS, length 8**. Time O(m × n)."],
    ],
    table: {
      head: ["Divide & conquer", "Dynamic programming"],
      rows: [
        ["Independent parts", "Overlapping parts"],
        ["No table", "Uses a table"],
        ["Same part may be solved again", "Each part solved once"],
        ["Merge sort, binary search", "LCS, knapsack, MCM"],
      ],
    },
    end: "LCS of phillipines and phillips is PHILLIPS, length 8.",
  }, `${END} · Q3(c) · 7 marks`),
  L(49, "greedy", "Differentiate between greedy and dynamic programming methods of problem solving. Analyze the codes generated for the given set of characters using the Huffman coding technique: A 24, B 12, C 10, D 8, E 8.", {
    def: "**Greedy** picks the **best choice at each step** and never goes back. **DP** solves all small parts, **stores them**, and builds the best answer. **Huffman coding** is a greedy method that gives **short codes to frequent characters**.",
    visual: "daa-huffman",
    code: [
      ["Huffman algorithm", "Huffman(C)\n{\n    Q = all characters, as a min-heap by frequency;\n    for (i = 1; i <= n - 1; i++)\n    {\n        x = ExtractMin(Q);\n        y = ExtractMin(Q);\n        z = new node;\n        z.left = x;  z.right = y;\n        z.freq = x.freq + y.freq;\n        Insert(Q, z);\n    }\n    return ExtractMin(Q);      // root\n}"],
    ],
    points: [
      ["Greedy vs DP", "Greedy: fast, little memory, not always optimal. DP: slower, uses a table, always optimal. Greedy eg: Huffman, Dijkstra. DP eg: LCS, 0/1 knapsack."],
      ["Step 1: sort", "D 8, E 8, C 10, B 12, A 24."],
      ["Step 2: merge two smallest", "D8 + E8 = **16**."],
      ["Step 3", "C10 + B12 = **22**."],
      ["Step 4", "16 + 22 = **38**."],
      ["Step 5", "A24 + 38 = **62** (root). Mark left = 0, right = 1."],
      ["Codes", "**A = 0, D = 100, E = 101, C = 110, B = 111**."],
      ["Bits", "24×1 + 12×3 + 10×3 + 8×3 + 8×3 = **138 bits**. Fixed 3-bit code needs 62 × 3 = 186 bits. Huffman saves 48 bits."],
    ],
    table: {
      head: ["Char", "Freq", "Code", "Bits"],
      rows: [
        ["A", "24", "0", "24"],
        ["B", "12", "111", "36"],
        ["C", "10", "110", "30"],
        ["D", "8", "100", "24"],
        ["E", "8", "101", "24"],
        ["Total", "62", "", "**138**"],
      ],
    },
    end: "Huffman codes: A=0, D=100, E=101, C=110, B=111; total 138 bits instead of 186.",
  }, `${END} · Q4(a) · 7 marks`),
  L(51, "back", "Explain the utility of backtracking procedure citing the example of 4-queen problem along with its solution.", {
    def: "**Backtracking** builds the answer **step by step**. If a step breaks a rule, it **goes back** to the previous step and tries the next option.",
    intro: "**4-queens problem**: place 4 queens on a 4 × 4 board so that **no two queens attack** each other (no same row, column or diagonal).",
    visual: "daa-queens",
    code: [
      ["N-queens algorithm", "NQueens(k, n)                 // place queen in row k\n{\n    for (col = 1; col <= n; col++)\n    {\n        if (Place(k, col))\n        {\n            x[k] = col;\n            if (k == n)\n                print x[1..n];    // a solution\n            else\n                NQueens(k + 1, n);\n        }\n    }\n}\n\nPlace(k, col)                 // is (k, col) safe?\n{\n    for (j = 1; j < k; j++)\n        if (x[j] == col || abs(x[j] - col) == abs(j - k))\n            return false;     // same column or diagonal\n    return true;\n}"],
    ],
    points: [
      ["Utility", "It stops a wrong path early, so we do not check all boards. Used in N-queens, sum of subsets, graph colouring, Sudoku."],
      ["Method", "Put one queen in each row. Try columns 1 to 4. If safe, go to the next row. If no column is safe, go back and move the previous queen."],
      ["Safe rule", "Two queens attack if they are in the same column or the same diagonal."],
      ["Try Q1 in column 1", "Q2 → column 3, then row 3 has no safe place → go back. Q2 → column 4, Q3 → column 2, row 4 has no safe place → go back. Q1 must move."],
      ["Try Q1 in column 2", "Q2 → column 4, Q3 → column 1, Q4 → column 3. All safe → **solution**."],
      ["Solutions", "**(2, 4, 1, 3)** and its mirror **(3, 1, 4, 2)**."],
    ],
    table: {
      head: ["Row", "1", "2", "3", "4"],
      rows: [
        ["Solution 1 (column)", "2", "4", "1", "3"],
        ["Solution 2 (column)", "3", "1", "4", "2"],
      ],
    },
    end: "Backtracking solves 4-queens quickly; the answers are (2, 4, 1, 3) and (3, 1, 4, 2).",
  }, `${END} · Q4(b) · 7 marks`),
  L(54, "graph", "Apply the Bellman-Ford algorithm for finding shortest paths on the given graph considering s (vertex 1) as the source. Clearly show each step of computation including relaxation. Edges: 1→2 (6), 1→3 (5), 2→4 (−1), 3→2 (−2), 3→4 (4), 3→5 (3), 4→5 (3).", {
    def: "**Bellman-Ford** finds the shortest path from one source to all vertices, **even with negative edges**. It **relaxes every edge V − 1 times**.",
    intro: "Relax(u, v): **if d[v] > d[u] + w then d[v] = d[u] + w**. Start: d[1] = 0, all others ∞. V = 5, so at most 4 rounds.",
    visual: "daa-bellman",
    code: [
      ["Bellman-Ford algorithm", "BellmanFord(G, w, s)\n{\n    for each vertex v\n        d[v] = INFINITY;\n    d[s] = 0;\n    for (i = 1; i <= V - 1; i++)\n        for each edge (u, v)\n            if (d[v] > d[u] + w(u, v))       // relax\n                d[v] = d[u] + w(u, v);\n    for each edge (u, v)\n        if (d[v] > d[u] + w(u, v))\n            return \"negative cycle\";\n}"],
    ],
    points: [
      ["Round 1", "1→2: d2 = 0 + 6 = **6**. 1→3: d3 = 0 + 5 = **5**. 2→4: d4 = 6 − 1 = **5**. 3→2: d2 = 5 − 2 = **3**. 3→4: 5 + 4 = 9, no change. 3→5: d5 = 5 + 3 = **8**. 4→5: 5 + 3 = 8, no change."],
      ["After round 1", "d = 0, 3, 5, 5, 8."],
      ["Round 2", "2→4: d4 = 3 − 1 = **2**. 4→5: d5 = 2 + 3 = **5**. Others: no change."],
      ["After round 2", "d = 0, 3, 5, 2, 5."],
      ["Round 3", "No change → stop. No negative cycle."],
      ["Paths", "d2 = 3 (1→3→2), d3 = 5 (1→3), d4 = 2 (1→3→2→4), d5 = 5 (1→3→2→4→5)."],
      ["Complexity", "O(V × E)."],
    ],
    table: {
      head: ["Round", "d1", "d2", "d3", "d4", "d5"],
      rows: [
        ["Start", "0", "∞", "∞", "∞", "∞"],
        ["1", "0", "3", "5", "5", "8"],
        ["2", "0", "3", "5", "2", "5"],
        ["3", "0", "3", "5", "2", "5"],
      ],
    },
    end: "Shortest distances from vertex 1: 0, 3, 5, 2, 5.",
  }, `${END} · Q4(c) · 7 marks`),
  L(33, "np", "Illustrate P, NP, NP-hard and NP-complete problems. Travelling Salesman Problem is NP-hard. Justify.", {
    def: "Problems are grouped by **how hard they are to solve**. **Polynomial time** means time like n, n², n³ (fast). **Exponential time** means 2ⁿ or n! (very slow).",
    visual: "daa-pnp",
    points: [
      ["P", "Problems that can be **solved** in polynomial time. Eg: sorting, binary search, shortest path."],
      ["NP", "Problems whose answer can be **checked** in polynomial time (solving may be slow). Every P problem is also in NP. Eg: Sudoku, subset sum."],
      ["NP-hard", "Problems **at least as hard as every NP problem**. They may not even be in NP. Eg: TSP (finding the shortest tour)."],
      ["NP-complete", "Problems that are **both in NP and NP-hard**. Eg: SAT, Hamiltonian cycle. If one is solved fast, all NP problems are solved fast (P = NP)."],
      ["TSP is NP-hard (1)", "The Hamiltonian cycle problem (visit every vertex once) is NP-complete."],
      ["TSP is NP-hard (2)", "Change it into TSP: give cost 1 to edges of the graph and cost 2 to missing edges. A Hamiltonian cycle exists **only if** a tour of cost n exists."],
      ["Conclusion", "A known hard problem changes into TSP in polynomial time, so **TSP is NP-hard**. No fast algorithm is known; brute force tries (n − 1)! tours."],
    ],
    table: {
      head: ["Class", "Solve fast?", "Check fast?", "Example"],
      rows: [
        ["P", "Yes", "Yes", "Sorting"],
        ["NP", "Not known", "Yes", "Subset sum"],
        ["NP-complete", "Not known", "Yes", "SAT"],
        ["NP-hard", "Not known", "Not always", "TSP"],
      ],
    },
    end: "P ⊆ NP; NP-complete = in NP and NP-hard; TSP is NP-hard because Hamiltonian cycle reduces to it.",
  }, `${END} · Q5(a) · 7 marks | ${BCA} · Q5(a)`),
  L(59, "dac", "Distinguish between linear search and binary search algorithms. Examine the binary search procedure with an example and also by writing its algorithm.", {
    def: "**Linear search** checks elements **one by one**: O(n). **Binary search** works on a **sorted** array: it checks the **middle** and throws away half each time: O(log n).",
    visual: "daa-binary",
    code: [
      ["Binary search algorithm", "BinarySearch(a, n, x)\n{\n    low = 0;\n    high = n - 1;\n    while (low <= high)\n    {\n        mid = (low + high) / 2;\n        if (a[mid] == x)\n            return mid;            // found\n        else if (x > a[mid])\n            low = mid + 1;         // search right half\n        else\n            high = mid - 1;        // search left half\n    }\n    return -1;                     // not found\n}"],
    ],
    points: [
      ["Example", "a = 10, 20, 30, 40, 50, 60, 70, 80, 90. Search x = 30."],
      ["Step 1", "low = 0, high = 8, mid = 4 → a[4] = 50. 30 < 50 → high = 3."],
      ["Step 2", "low = 0, high = 3, mid = 1 → a[1] = 20. 30 > 20 → low = 2."],
      ["Step 3", "low = 2, high = 3, mid = 2 → a[2] = 30 → **found at index 2**."],
      ["Complexity", "Binary: O(log n) worst, O(1) best. Linear: O(n) worst, O(1) best."],
    ],
    table: {
      head: ["Point", "Linear search", "Binary search"],
      rows: [
        ["Array", "Sorted or unsorted", "Must be sorted"],
        ["Method", "One by one", "Check middle, halve"],
        ["Worst case", "O(n)", "O(log n)"],
        ["Best case", "O(1)", "O(1)"],
        ["10 lakh elements", "10 lakh checks", "About 20 checks"],
      ],
    },
    end: "Linear search is simple; binary search is much faster but needs a sorted array.",
  }, `${END} · Q5(b) · 7 marks`),
  L(60, "np", "Construct an approximation algorithm for the Travelling Salesman problem. Explain each step of it with a suitable example. Show its complexity.", {
    def: "An **approximation algorithm** gives a **near-best answer quickly**. For TSP (with triangle inequality), the **MST method** gives a tour that is **at most 2 times the best tour**.",
    visual: "daa-tsp-approx",
    code: [
      ["Approximation algorithm", "ApproxTSP(G, c)\n{\n    r = any start vertex;\n    T = MST of G from r (Prim's algorithm);\n    H = list of vertices in preorder walk of T;\n    return tour H followed by r;\n}"],
    ],
    points: [
      ["Step 1", "Choose a start city (root)."],
      ["Step 2", "Make a **minimum spanning tree (MST)** using Prim's algorithm."],
      ["Step 3", "Walk the tree in **preorder** (visit a city, then its children) and write the cities in order."],
      ["Step 4", "Visit the cities in that order and **return to the start**. That is the tour."],
      ["Example: MST", "Cities A–E. MST edges A–C 10, A–B 30, B–D 10, B–E 30 → MST cost **80**."],
      ["Example: tour", "Preorder A, B, D, E, C → tour **A→B→D→E→C→A** = 30 + 10 + 40 + 50 + 10 = **140**."],
      ["Check", "Best tour = 130. 140 ≤ 2 × 130 ✓."],
      ["Complexity", "Prim O(V²) + walk O(V) → **O(V²)**."],
    ],
    table: {
      head: ["Item", "Order", "Cost"],
      rows: [
        ["MST", "AC, AB, BD, BE", "80"],
        ["Approx tour", "A→B→D→E→C→A", "140"],
        ["Best tour", "A→C→E→B→D→A", "130"],
      ],
    },
    end: "The MST method runs in O(V²) and its tour is never more than 2 times the best tour.",
  }, `${END} · Q5(c) · 7 marks`),
  /* ================================================================ MID-SEM MARCH 2026 */
  S(11, "basics", "Illustrate the tradeoff between space and time complexity, citing suitable examples.", {
    def: TRADEOFF_DEF,
    visual: "daa-fib",
    list: [
      "**Fibonacci**: simple recursion takes O(2ⁿ) time. Storing answers in a table takes O(n) memory but only O(n) time.",
      "**Sorting**: merge sort is fast, O(n log n), but uses O(n) extra memory. Bubble sort uses O(1) memory but is slow, O(n²).",
    ],
  }, `${MID} · Q1`),
  S(12, "asym", "Differentiate between asymptotic analysis and amortized analysis.", {
    def: "**Asymptotic analysis** tells how the time **grows for large n** (O, Ω, Θ). **Amortized analysis** finds the **average time per operation over many operations**.",
    visual: "daa-amortized",
    table: {
      head: ["Asymptotic analysis", "Amortized analysis"],
      rows: [
        ["Time of one algorithm or operation", "Average time over a series of operations"],
        ["Uses O, Ω, Θ", "Uses aggregate, accounting, potential methods"],
        ["Eg: one insert in a full array = O(n)", "Eg: n inserts cost < 3n → O(1) each"],
      ],
    },
  }, `${MID} · Q2`),
  S(13, "brute", "Does a brute force strategy guarantee an optimal solution to a problem? Provide reasons for the same.", {
    def: "**Not always.** Brute force **tries every possibility**. It finds the best answer only if it checks all options, and even then it is **very slow**.",
    visual: "daa-tsp",
    list: [
      "Eg: TSP by brute force checks all (n − 1)! tours. It finds the best tour, but for 20 cities that is too many tours to check.",
      "Brute force is not efficient: linear search O(n) vs binary search O(log n); bubble sort O(n²) vs merge sort O(n log n).",
    ],
  }, `${MID} · Q3`),
  S(14, "dac", "State the worst-case time complexity of Quick sort algorithm. Justify the situation of occurrence of the worst case.", {
    def: "The worst-case time of quick sort is **O(n²)**.",
    visual: "daa-quick-worst",
    list: [
      "**When:** the array is **already sorted (or reverse sorted)** and the first element is the pivot. Then the pivot is always the smallest or largest.",
      "Each split gives parts of size n − 1 and 0, so T(n) = T(n − 1) + n = n + (n−1) + … + 1 = n(n+1)/2 = **O(n²)**.",
      "A random pivot avoids this.",
    ],
  }, `${MID} · Q4`),
  S(15, "brute", "Count the number of swaps and passes for sorting the numbers: 20, 10, 50, 40 using Bubble sort.", {
    def: "Answer: **3 passes and 2 swaps**.",
    visual: "daa-bubble-mid",
    list: [
      "**Pass 1:** 20,10 → swap → 10, 20, 50, 40. 20,50 → no swap. 50,40 → swap → **10, 20, 40, 50**. (2 swaps)",
      "**Pass 2 and Pass 3:** no swaps (already sorted).",
      "Total: **passes = 3 (n − 1), swaps = 2**, comparisons = 3 + 2 + 1 = 6.",
    ],
  }, `${MID} · Q5`),
  L(16, "asym", "Explain in detail the various asymptotic notations used for representing the complexity of any algorithm.", {
    def: "**Asymptotic notations** show **how fast the running time grows when n becomes very large**. We ignore constants and small terms. Eg: 3n² + 5n + 2 → n².",
    visual: "daa-notations",
    points: [
      ["Big-O (O)", "**Upper bound.** f(n) = O(g(n)) if f(n) ≤ c·g(n) for all n ≥ n₀. Gives the **worst case**. Eg: 3n + 2 ≤ 4n for n ≥ 2 → 3n + 2 = O(n)."],
      ["Big-Omega (Ω)", "**Lower bound.** f(n) = Ω(g(n)) if f(n) ≥ c·g(n) for all n ≥ n₀. Gives the **best case**. Eg: 3n + 2 ≥ 3n → Ω(n)."],
      ["Big-Theta (Θ)", "**Tight bound.** c₁·g(n) ≤ f(n) ≤ c₂·g(n). Both O and Ω. Gives the **average / exact** case. Eg: 3n ≤ 3n + 2 ≤ 4n → Θ(n)."],
      ["Little-o (o)", "Strictly smaller growth. Eg: 2n = o(n²)."],
      ["Little-omega (ω)", "Strictly bigger growth. Eg: n² = ω(n)."],
      ["Order of growth", "1 < log n < n < n log n < n² < n³ < 2ⁿ < n!"],
    ],
    table: {
      head: ["Notation", "Meaning", "Condition", "Case"],
      rows: [
        ["O", "Upper bound", "f(n) ≤ c·g(n)", "Worst"],
        ["Ω", "Lower bound", "f(n) ≥ c·g(n)", "Best"],
        ["Θ", "Tight bound", "c₁g(n) ≤ f(n) ≤ c₂g(n)", "Average"],
      ],
    },
    end: "O gives the maximum time, Ω the minimum time and Θ the exact growth of an algorithm.",
  }, `${MID} · Q6`),
  L(17, "recur", "Solve the recurrence relation: T(n) = 2T(n/2) + n² using (a) recurrence tree method (b) master method.", {
    def: "**Recursion tree**: draw the calls as a tree and add the cost of all levels. **Master method**: compare f(n) with n^(log_b a).",
    visual: "daa-rectree-n2",
    points: [
      ["(a) Level costs", "Level 0: n². Level 1: 2 × (n/2)² = n²/2. Level 2: 4 × (n/4)² = n²/4. Each level is half of the one above."],
      ["(a) Height", "n/2ᵏ = 1 → k = log₂n levels."],
      ["(a) Add", "T(n) = n²(1 + ½ + ¼ + …) ≤ 2n² → **Θ(n²)**."],
      ["(b) a, b, f(n)", "a = 2, b = 2, f(n) = n²."],
      ["(b) n^(log_b a)", "n^(log₂2) = **n**."],
      ["(b) Compare", "f(n) = n² is bigger than n → **Case 3**. Check: 2 × (n/2)² = n²/2 ≤ ½ n² ✓."],
      ["(b) Answer", "T(n) = Θ(f(n)) = **Θ(n²)**."],
    ],
    end: "Both methods give T(n) = Θ(n²).",
  }, `${MID} · Q7`),
  L(18, "dac", "State and explain the steps of Binary search algorithm. Analyze its complexity.", {
    def: "**Binary search** finds an element in a **sorted array** by checking the **middle element** and throwing away the half where the element cannot be.",
    visual: "daa-binary",
    code: [
      ["Binary search algorithm", "BinarySearch(a, n, x)\n{\n    low = 0;\n    high = n - 1;\n    while (low <= high)\n    {\n        mid = (low + high) / 2;\n        if (a[mid] == x)\n            return mid;            // found\n        else if (x > a[mid])\n            low = mid + 1;         // search right half\n        else\n            high = mid - 1;        // search left half\n    }\n    return -1;                     // not found\n}"],
    ],
    points: [
      ["Step 1", "Set low = 0 and high = n − 1."],
      ["Step 2", "While low ≤ high, find mid = (low + high) / 2."],
      ["Step 3", "If a[mid] = x → element found, stop."],
      ["Step 4", "If x > a[mid] → search the right half: low = mid + 1."],
      ["Step 5", "If x < a[mid] → search the left half: high = mid − 1."],
      ["Step 6", "If low > high → element not found."],
      ["Example", "a = 10, 20, 30, 40, 50, 60, 70, 80, 90; x = 30. mid = 50 → go left. mid = 20 → go right. mid = 30 → **found** in 3 steps."],
      ["Complexity", "T(n) = T(n/2) + c → **O(log n)** worst and average, **O(1)** best. Space O(1)."],
    ],
    table: {
      head: ["Case", "When", "Time"],
      rows: [
        ["Best", "x is at the first middle", "O(1)"],
        ["Average", "x anywhere", "O(log n)"],
        ["Worst", "x at the end or absent", "O(log n)"],
      ],
    },
    end: "Binary search needs only about log₂n checks, but the array must be sorted.",
  }, `${MID} · Q8`),
  /* ================================================================ BCA / B.Sc. (IT) END-SEM JUNE 2026 (CAP052M403) */
  // Q2(c) (A(n) twice on n − 1) is q58 and Q5(a) (P, NP, NP-hard, NP-complete) is q33 above: they carry both labels.
  S(20, "greedy", "Identify the advantages of greedy technique of problem solving.", {
    def: "The **greedy technique** picks the **best choice at each step** and never goes back. Advantages:",
    visual: "daa-frac",
    list: [
      "**Simple**: easy to understand and write.",
      "**Fast**: usually O(n log n), faster than DP or brute force.",
      "**Less memory**: no table is needed.",
      "**Gives the best answer for many problems**: fractional knapsack, Huffman coding, Prim, Kruskal, Dijkstra.",
    ],
  }, `${BCA} · Q1(a)`),
  S(22, "asym", "Arrange the following complexities in their increasing order: O(2ⁿ), O(n^(3/2)), O(n log n), O(log²n).", {
    def: "Increasing order: **O(log²n) < O(n log n) < O(n^(3/2)) < O(2ⁿ)**.",
    visual: "daa-growth-bca",
    list: [
      "Check with n = 1024 (log n = 10): log²n = 100, n log n = 10,240, n^(3/2) = 32,768, 2ⁿ = 2¹⁰²⁴ (huge).",
      "*If O(2n) means 2 × n = O(n), then: O(log²n) < O(n) < O(n log n) < O(n^(3/2)).*",
    ],
  }, `${BCA} · Q1(b)`),
  S(25, "asym", "Analyze the complexity of the following algorithm segment:  i = 1; while (i <= n) do { x = x + 1; i = i + 1; }", {
    def: "i goes 1, 2, 3, …, n, so the loop runs **n times** → **O(n)**.",
    visual: "daa-loop-while",
    code: [
      ["Given segment", "i = 1;\nwhile (i <= n)\n{\n    x = x + 1;      // runs n times\n    i = i + 1;      // runs n times\n}"],
    ],
    list: [
      "i = 1 runs 1 time; the check i ≤ n runs n + 1 times; x = x + 1 and i = i + 1 run n times each.",
      "Total = 1 + (n + 1) + n + n = **3n + 2** → **O(n)**. Space O(1).",
    ],
  }, `${BCA} · Q1(c)`),
  S(27, "recur", "Write the general form of expressing a recurrence formula explaining each term of it.", {
    def: "General form: **T(n) = aT(n/b) + f(n)** for n > 1, and **T(1) = c** (base case).",
    visual: "daa-rectree-n",
    list: [
      "**T(n)**: time for input size n. **a**: number of smaller problems. **n/b**: size of each smaller problem.",
      "**f(n)**: time to divide the problem and join the answers. **c**: time for the base case.",
      "Eg: merge sort T(n) = 2T(n/2) + n; binary search T(n) = T(n/2) + c.",
    ],
  }, `${BCA} · Q1(d)`),
  S(29, "dp", "State the principle of optimality.", {
    def: "**Principle of optimality**: *the best (optimal) solution of a problem contains the best solutions of its smaller sub-problems.*",
    visual: "daa-optimality",
    list: [
      "Eg: if the shortest path from S to T is S→A→B→T, then A→B→T is also the shortest path from A to T.",
      "Dynamic programming works because of this principle (MCM, LCS, 0/1 knapsack).",
    ],
  }, `${BCA} · Q1(e)`),
  L(23, "asym", "How do loops affect the complexity of any algorithm? Elaborate.", {
    def: "Loops repeat work, so the **time complexity depends on how many times the loop runs**. This depends on **how the loop variable changes** and **how loops are nested**.",
    visual: "daa-loops",
    code: [
      ["Loop examples", "for (i = 0; i < n; i++)          // linear: n times -> O(n)\n    x = x + 1;\n\nfor (i = 1; i < n; i = i * 2)    // logarithmic: log n times -> O(log n)\n    x = x + 1;\n\nfor (i = 0; i < n; i++)          // nested: n x n times -> O(n^2)\n    for (j = 0; j < n; j++)\n        x = x + 1;"],
    ],
    points: [
      ["Linear loop", "i = i + 1 or i = i − 1. Runs n times → **O(n)**. Eg: for (i = 0; i < n; i++)."],
      ["Logarithmic loop", "i = i × 2 or i = i / 2. Runs log n times → **O(log n)**. Eg: n = 32 → 5 times."],
      ["Nested loops", "A loop inside a loop: multiply the counts. n × n → **O(n²)**. Three loops → O(n³)."],
      ["Linear-log loop", "Outer n times, inner log n times → **O(n log n)**."],
      ["Dependent loop", "Inner loop runs i times: 1 + 2 + … + n = n(n+1)/2 → **O(n²)**."],
      ["Loops one after another", "Add them: O(n) + O(n²) = **O(n²)** (bigger one wins)."],
    ],
    table: {
      head: ["Loop", "Change", "Runs", "Time"],
      rows: [
        ["Linear", "i++", "n", "O(n)"],
        ["Logarithmic", "i × 2", "log n", "O(log n)"],
        ["Nested", "i++, j++", "n²", "O(n²)"],
        ["Linear-log", "i++, j × 2", "n log n", "O(n log n)"],
      ],
    },
    end: "The type of loop decides the time: linear O(n), logarithmic O(log n), nested O(n²).",
  }, `${BCA} · Q2(a)`),
  L(37, "recur", "Solve the recurrence relation T(n) = T(n/2) + c using the iterative method.", {
    def: "In the **iterative method** we keep putting the formula into itself, find the pattern, and stop at the base case T(1).",
    intro: "Given T(n) = T(n/2) + c and T(1) = 1.",
    visual: "daa-derive-half",
    points: [
      ["Step 1", "T(n) = T(n/2) + c."],
      ["Step 2", "T(n/2) = T(n/4) + c, so T(n) = T(n/4) + 2c."],
      ["Step 3", "T(n/4) = T(n/8) + c, so T(n) = T(n/8) + 3c."],
      ["Pattern", "After k steps: **T(n) = T(n/2ᵏ) + kc**."],
      ["Base case", "Stop when n/2ᵏ = 1 → n = 2ᵏ → **k = log₂n**."],
      ["Put k", "T(n) = T(1) + c log₂n = 1 + c log₂n."],
      ["Answer", "**T(n) = O(log n)**. This is the time of binary search."],
    ],
    table: {
      head: ["Step", "T(n)"],
      rows: [
        ["1", "T(n/2) + c"],
        ["2", "T(n/4) + 2c"],
        ["3", "T(n/8) + 3c"],
        ["k", "T(n/2ᵏ) + kc"],
        ["log₂n", "1 + c log₂n"],
      ],
    },
    end: "T(n) = T(n/2) + c = O(log n).",
  }, `${BCA} · Q2(b)`),
  L(26, "dp", "Find the LCS of the following sequences: ⟨Polynomial⟩, ⟨Nominal⟩. Also mention its time complexity.", {
    def: "**LCS (Longest Common Subsequence)** is the **longest set of letters found in both strings in the same order** (letters may be skipped). We find it using a DP table.",
    intro: "X = POLYNOMIAL (10 letters), Y = NOMINAL (7 letters). Rule: if letters **match**, cell = diagonal + 1. If **not**, cell = bigger of top and left. First row and column = 0.",
    visual: "daa-lcs-bca",
    code: [
      ["LCS algorithm", "LCS(X, Y, m, n)\n{\n    for (i = 0; i <= m; i++)  c[i][0] = 0;\n    for (j = 0; j <= n; j++)  c[0][j] = 0;\n    for (i = 1; i <= m; i++)\n        for (j = 1; j <= n; j++)\n        {\n            if (X[i] == Y[j])\n                c[i][j] = c[i-1][j-1] + 1;       // diagonal\n            else\n                c[i][j] = max(c[i-1][j], c[i][j-1]);\n        }\n    return c[m][n];\n}"],
    ],
    points: [
      ["Rows P, O, L, Y", "P: no match → 0s. O matches O → 1. L matches L → 2 at the end. Y: no match → copy."],
      ["Rows N, O, M", "N matches N → 1. O matches O → 2. M matches M → 3."],
      ["Rows I, A, L", "I matches I → 4. A matches A → 5. L matches L → **6**."],
      ["Trace back", "From the last cell (6), go back along the matches: L, A, I, M, O, N."],
      ["Answer", "Reading in order: **LCS = NOMIAL, length 6**."],
      ["Time complexity", "Table size m × n → **O(m × n)** = 10 × 7 = 70 cells."],
    ],
    table: {
      head: ["", "∅", "N", "O", "M", "I", "N", "A", "L"],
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
    end: "LCS of POLYNOMIAL and NOMINAL = NOMIAL (length 6); time O(mn).",
  }, `${BCA} · Q3(a)`),
  L(28, "dp", "Find an optimal parenthesization of a matrix chain product whose sequence of dimensions is ⟨4, 5, 3, 2⟩. Show all the intermediate steps.", {
    def: "**Matrix chain multiplication** finds the **best brackets** for multiplying matrices so that the **number of multiplications is minimum**.",
    intro: "Dimensions 4, 5, 3, 2 → 3 matrices: **A1 = 4×5, A2 = 5×3, A3 = 3×2**. Formula: m[i, j] = min { m[i, k] + m[k+1, j] + p(i−1) × p(k) × p(j) }.",
    visual: "daa-mcm-bca",
    code: [
      ["Matrix chain algorithm", "MatrixChain(p, n)\n{\n    for (i = 1; i <= n; i++)\n        m[i][i] = 0;\n    for (L = 2; L <= n; L++)              // chain length\n        for (i = 1; i <= n - L + 1; i++)\n        {\n            j = i + L - 1;\n            m[i][j] = INFINITY;\n            for (k = i; k < j; k++)\n            {\n                q = m[i][k] + m[k+1][j] + p[i-1] * p[k] * p[j];\n                if (q < m[i][j])\n                {\n                    m[i][j] = q;\n                    s[i][j] = k;\n                }\n            }\n        }\n}"],
    ],
    points: [
      ["Step 1", "m[1,1] = m[2,2] = m[3,3] = 0."],
      ["Step 2", "m[1,2] = 4 × 5 × 3 = **60**."],
      ["Step 3", "m[2,3] = 5 × 3 × 2 = **30**."],
      ["Step 4: k = 1", "m[1,3] = m[1,1] + m[2,3] + 4 × 5 × 2 = 0 + 30 + 40 = **70** → A1(A2A3)."],
      ["Step 5: k = 2", "m[1,3] = m[1,2] + m[3,3] + 4 × 3 × 2 = 60 + 0 + 24 = **84** → (A1A2)A3."],
      ["Step 6: minimum", "m[1,3] = min(70, 84) = **70**, best k = 1."],
      ["Answer", "Best brackets: **(A1(A2A3))** with **70 multiplications**."],
    ],
    table: {
      head: ["m (best k)", "j = 1", "j = 2", "j = 3"],
      rows: [
        ["i = 1", "0", "60 (1)", "**70 (1)**"],
        ["i = 2", "", "0", "30 (2)"],
        ["i = 3", "", "", "0"],
      ],
    },
    end: "Optimal parenthesization (A1(A2A3)) needs 70 multiplications (the other way needs 84).",
  }, `${BCA} · Q3(b)`),
  L(35, "recur", "Solve the recurrence relation using recursive tree method: T(n) = 4T(n/2) + n.", {
    def: "In the **recursion tree method** we draw the calls as a tree, find the cost of each level, and add all the levels.",
    intro: "Each call of size n does n work and makes **4 calls of size n/2**.",
    visual: "daa-rectree-4n",
    points: [
      ["Level 0", "1 node → cost **n**."],
      ["Level 1", "4 nodes of size n/2 → 4 × n/2 = **2n**."],
      ["Level 2", "16 nodes of size n/4 → 16 × n/4 = **4n**."],
      ["Pattern", "Cost **doubles** at every level: n, 2n, 4n, 8n, …"],
      ["Height", "n/2ᵏ = 1 → k = log₂n. The last level has **n²** leaves."],
      ["Add", "T(n) = n(1 + 2 + 4 + … + n) = n(2n − 1) = **2n² − n**."],
      ["Answer", "**T(n) = Θ(n²)**. (Master method check: n^(log₂4) = n² > n → Case 1 → Θ(n²) ✓.)"],
    ],
    table: {
      head: ["Level", "Nodes", "Size", "Cost"],
      rows: [
        ["0", "1", "n", "n"],
        ["1", "4", "n/2", "2n"],
        ["2", "16", "n/4", "4n"],
        ["i", "4ⁱ", "n/2ⁱ", "2ⁱn"],
        ["Last", "n²", "1", "n²"],
      ],
    },
    end: "T(n) = 4T(n/2) + n = Θ(n²).",
  }, `${BCA} · Q3(c)`),
  L(47, "dp", "Consider the following set of items with its weight and cost values. Find a feasible solution using 0/1 knapsack (dynamic programming approach) if its capacity is 10 units. Items A–G: value 10, 5, 15, 7, 6, 18, 3; weight 2, 3, 5, 7, 1, 4, 1.", {
    def: "**0/1 knapsack**: choose items to get the **maximum value** without crossing the capacity. Each item is **taken fully (1) or left (0)**.",
    intro: "Formula: **V[i, w] = max( V[i−1, w], value + V[i−1, w − weight] )**. If the item does not fit, copy the cell above. Capacity W = 10.",
    visual: "daa-ks01",
    code: [
      ["0/1 knapsack algorithm", "Knapsack(v, w, n, W)\n{\n    for (x = 0; x <= W; x++)\n        V[0][x] = 0;\n    for (i = 1; i <= n; i++)\n        for (x = 0; x <= W; x++)\n        {\n            if (w[i] > x)\n                V[i][x] = V[i-1][x];\n            else\n                V[i][x] = max(V[i-1][x], v[i] + V[i-1][x - w[i]]);\n        }\n    return V[n][W];\n}"],
    ],
    points: [
      ["Row A (10, 2)", "From w = 2 the value is 10."],
      ["Row B (5, 3)", "At w = 5: A + B = 10 + 5 = **15**."],
      ["Row C (15, 5)", "At w = 7: 15 + 10 = 25. At w = 10: 15 + 15 = **30**."],
      ["Row D (7, 7)", "Never better → same as row C."],
      ["Row E (6, 1)", "At w = 6: 6 + 15 = 21. At w = 8: 6 + 25 = **31**."],
      ["Row F (18, 4)", "At w = 10: 18 + V[E, 6] = 18 + 21 = **39**."],
      ["Row G (3, 1)", "At w = 10: max(39, 3 + 34) = 39. **Max value = 39**."],
      ["Find items", "Go back from 39: G not taken, **F** taken, **E** taken, D and C not taken, **B** taken, **A** taken."],
      ["Answer", "Items **{A, B, E, F}**: weight 2 + 3 + 1 + 4 = 10, value 10 + 5 + 6 + 18 = **39**. Time O(nW)."],
    ],
    table: {
      head: ["Item (v, w)", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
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
    end: "Maximum value = 39 with items A, B, E and F.",
  }, `${BCA} · Q4(a)`),
  L(52, "graph", "Explain the breadth first and depth first search algorithm in detail taking relevant examples.", {
    def: "**Graph traversal** means visiting **every vertex** of a graph once. **BFS** visits **level by level** using a **queue**. **DFS** goes **as deep as possible** first using a **stack**.",
    visual: "daa-traversal",
    code: [
      ["BFS algorithm", "BFS(G, s)\n{\n    mark s visited;\n    enqueue(Q, s);\n    while (Q is not empty)\n    {\n        v = dequeue(Q);\n        print v;\n        for each neighbour w of v\n            if (w is not visited)\n            {\n                mark w visited;\n                enqueue(Q, w);\n            }\n    }\n}"],
      ["DFS algorithm", "DFS(G, v)\n{\n    mark v visited;\n    print v;\n    for each neighbour w of v\n        if (w is not visited)\n            DFS(G, w);\n}"],
    ],
    points: [
      ["BFS steps", "1) Put the start vertex in the queue and mark it visited. 2) Take out the front vertex. 3) Add all its unvisited neighbours to the queue. 4) Repeat until the queue is empty."],
      ["BFS example", "Tree: A–B, A–C, B–D, B–E, C–F, C–G. From A: **A, B, C, D, E, F, G**."],
      ["DFS steps", "1) Visit the start vertex. 2) Go to an unvisited neighbour and keep going deeper. 3) If there is no new neighbour, go back. 4) Repeat until all are visited."],
      ["DFS example", "Same tree from A: **A, B, D, E, C, F, G**."],
      ["Uses", "BFS: shortest path in an unweighted graph. DFS: finding cycles, paths, backtracking."],
      ["Complexity", "Both **O(V + E)** time and O(V) space."],
    ],
    table: {
      head: ["Point", "BFS", "DFS"],
      rows: [
        ["Uses", "Queue", "Stack"],
        ["Order", "Level by level", "Deep first"],
        ["Example order", "A B C D E F G", "A B D E C F G"],
        ["Time", "O(V + E)", "O(V + E)"],
      ],
    },
    end: "BFS spreads level by level, DFS goes deep first; both visit every vertex in O(V + E).",
  }, `${BCA} · Q4(b)`),
  L(56, "back", "Consider the following table of workers A, B, C and D with the cost (time) each needs to finish Job 1, Job 2, Job 3 and Job 4: A: 9, 2, 7, 8; B: 6, 4, 3, 7; C: 5, 8, 1, 8; D: 7, 6, 9, 4. Solve the job assignment problem by branch and bound technique.", {
    def: "**Job assignment problem**: give **one job to each worker** so that the **total cost is minimum**. **Branch and bound** tries the options as a tree and **expands only the cheapest node**.",
    intro: "Cost of a node = cost already fixed + cheapest free job for each remaining worker.",
    visual: "daa-assign",
    points: [
      ["Cost table", "A: 9 2 7 8. B: 6 4 3 7. C: 5 8 1 8. D: 7 6 9 4 (Jobs 1–4)."],
      ["Level 1 (worker A)", "A→J1 = 24. **A→J2 = 2 + 3 + 5 + 4 = 14**. A→J3 = 20. A→J4 = 22. Cheapest is **A→J2 (14)**, so expand it."],
      ["Level 2 (worker B)", "**B→J1 = 2 + 6 + 1 + 4 = 13**. B→J3 = 14. B→J4 = 17. Cheapest is **B→J1 (13)**."],
      ["Level 3 (workers C, D)", "C→J3, D→J4 = 2 + 6 + 1 + 4 = **13**. C→J4, D→J3 = 25. Take 13."],
      ["Answer", "**A→J2, B→J1, C→J3, D→J4**, minimum cost = **13**."],
      ["Pruning", "All other nodes (14, 17, 20, 22, 24) cost more, so they are not expanded."],
    ],
    table: {
      head: ["Worker", "A", "B", "C", "D", "Total"],
      rows: [["Job", "J2", "J1", "J3", "J4", ""], ["Cost", "2", "6", "1", "4", "**13**"]],
    },
    end: "Best assignment A→J2, B→J1, C→J3, D→J4 with minimum cost 13.",
  }, `${BCA} · Q4(c)`),
  L(42, "dac", "Explain the quicksort procedure taking a suitable example. Also analyze its complexity.", {
    def: "**Quick sort** picks a **pivot**, puts **smaller elements on its left and bigger on its right** (partition), then sorts both sides the same way.",
    visual: "daa-quick",
    code: [
      ["Quick sort algorithm", "QuickSort(a, low, high)\n{\n    if (low < high)\n    {\n        p = Partition(a, low, high);\n        QuickSort(a, low, p - 1);\n        QuickSort(a, p + 1, high);\n    }\n}\n\nPartition(a, low, high)\n{\n    pivot = a[low];\n    up = low;\n    down = high;\n    while (up < down)\n    {\n        while (a[up] <= pivot && up < high)\n            up++;\n        while (a[down] > pivot)\n            down--;\n        if (up < down)\n            swap(a[up], a[down]);\n    }\n    swap(a[low], a[down]);\n    return down;\n}"],
    ],
    points: [
      ["Partition", "Pivot = first element. Move **up** right while a[up] ≤ pivot. Move **down** left while a[down] > pivot. If up < down, swap them. When they cross, swap the pivot with a[down]."],
      ["Example", "22, 67, 43, 58, 7, 19, 61, 10, 70. Pivot = 22."],
      ["Partition steps", "Swap 67↔10, 43↔19, 58↔7 → 22, 10, 19, 7, 58, 43, 61, 67, 70. Then swap 22 with 7 → **7, 10, 19, 22, 58, 43, 61, 67, 70**. Now 22 is in its correct place."],
      ["Sort both sides", "Left 7, 10, 19 and right 58, 43, 61, 67, 70 are sorted the same way → **7, 10, 19, 22, 43, 58, 61, 67, 70**."],
      ["Best / average case", "Pivot splits into two equal halves: T(n) = 2T(n/2) + n → **O(n log n)**."],
      ["Worst case", "Array already sorted, pivot is the smallest: T(n) = T(n−1) + n = n(n+1)/2 → **O(n²)**."],
    ],
    table: {
      head: ["Case", "When", "Time"],
      rows: [
        ["Best", "Pivot in the middle", "O(n log n)"],
        ["Average", "Random input", "O(n log n)"],
        ["Worst", "Already sorted", "O(n²)"],
      ],
    },
    end: "Quick sort is usually very fast, O(n log n), but becomes O(n²) when the array is already sorted.",
  }, `${BCA} · Q5(b)`),
  L(43, "greedy", "Explain any one technique of extracting a minimum spanning tree from a graph in detail taking suitable example.", {
    def: "A **spanning tree** connects **all vertices** with **V − 1 edges and no cycle**. A **minimum spanning tree (MST)** is the spanning tree with the **smallest total weight**. **Kruskal's algorithm** finds it.",
    intro: "Kruskal's idea: **take the smallest edge each time, but skip it if it makes a cycle.**",
    visual: "daa-mst",
    code: [
      ["Kruskal's algorithm", "Kruskal(G)\n{\n    A = { };                          // edges of the MST\n    for each vertex v\n        MakeSet(v);\n    sort the edges by weight (small to big);\n    for each edge (u, v) in that order\n    {\n        if (FindSet(u) != FindSet(v))  // no cycle\n        {\n            A = A + {(u, v)};\n            Union(u, v);\n        }\n    }\n    return A;\n}"],
    ],
    points: [
      ["Step 1", "Sort all edges by weight (small to big)."],
      ["Step 2", "Take the smallest edge. If it does **not** make a cycle, add it to the tree."],
      ["Step 3", "If it makes a cycle, **reject** it."],
      ["Step 4", "Stop when the tree has V − 1 edges."],
      ["Example", "Edges: AB 7, AC 8, BC 3, BD 6, CD 4, CE 3, DE 2, DF 5, EF 2. Sorted: DE 2, EF 2, BC 3, CE 3, CD 4, DF 5, BD 6, AB 7, AC 8."],
      ["Steps", "Take DE 2, EF 2, BC 3, CE 3. Reject CD 4, DF 5, BD 6 (cycles). Take AB 7. Now 5 edges → stop."],
      ["Answer", "MST = DE, EF, BC, CE, AB. **Total weight = 2 + 2 + 3 + 3 + 7 = 17**."],
      ["Complexity", "**O(E log E)** (for sorting the edges)."],
    ],
    table: {
      head: ["Edge", "Weight", "Action"],
      rows: [
        ["D–E", "2", "Take"],
        ["E–F", "2", "Take"],
        ["B–C", "3", "Take"],
        ["C–E", "3", "Take"],
        ["C–D, D–F, B–D", "4, 5, 6", "Reject (cycle)"],
        ["A–B", "7", "Take"],
      ],
    },
    end: "Kruskal's algorithm gives the MST DE, EF, BC, CE, AB with total weight 17.",
  }, `${BCA} · Q5(c)`),
  /* ================================================================ 2-MARK QUESTIONS FROM THE NOTES */
  S(19, "basics", "Define algorithm and pseudo code. What are the characteristics of a good algorithm/program?", {
    def: "An **algorithm** is a **finite set of clear steps to solve a problem**. **Pseudo code** writes these steps in simple English, like a program, but not in any real language.",
    visual: "daa-algo-flow",
    list: [
      "**Characteristics:** input, output, definiteness (each step is clear), finiteness (it ends), effectiveness (each step is simple).",
      "**Good program:** easy to read, reuse, debug and run on any system.",
      "A good algorithm uses **minimum time and memory**.",
    ],
  }),
  S(21, "basics", "Explain best case, worst case and average case with an example.", {
    def: "**Best, worst and average case** are the **minimum, maximum and expected time** of an algorithm for inputs of size n.",
    visual: "daa-linear",
    list: [
      "**Best case (Ω)**: least time. Linear search: the element is first → 1 check → O(1).",
      "**Worst case (O)**: most time. The element is last or not present → n checks → O(n).",
      "**Average case (Θ)**: usual time. The element is in the middle → about n/2 checks → O(n).",
    ],
  }),
  S(24, "recur", "Solve T(n) = T(n − 1) + c using the iterative method.", {
    def: "Keep putting the formula into itself until T(1) comes. Answer: **T(n) = O(n)**.",
    visual: "daa-derive-n1",
    list: [
      "T(n) = T(n − 1) + c = T(n − 2) + 2c = T(n − 3) + 3c = … = **T(n − k) + kc**.",
      "Stop when n − k = 1 → k = n − 1. So T(n) = T(1) + (n − 1)c.",
      "Therefore **T(n) = O(n)**.",
    ],
  }),
  S(30, "dp", "Differentiate between divide & conquer and dynamic programming.", {
    def: "Both break a problem into smaller parts. **Divide & conquer**: parts are **independent**. **Dynamic programming**: parts **repeat**, so answers are **stored in a table**.",
    visual: "daa-fib-table",
    table: {
      head: ["Divide & conquer", "Dynamic programming"],
      rows: [
        ["Independent parts", "Overlapping parts"],
        ["No table; may repeat work", "Uses a table; no repeated work"],
        ["Fibonacci: O(2ⁿ)", "Fibonacci: O(n)"],
        ["Merge sort, quick sort", "0/1 knapsack, LCS, MCM"],
      ],
    },
  }),
  S(31, "greedy", "What are the components of a greedy algorithm?", {
    def: "A **greedy algorithm** picks the **best choice at each step**. It has 5 parts:",
    visual: "daa-greedy-parts",
    list: [
      "**Candidate set**: the items to choose from.",
      "**Selection function**: picks the best item now (eg. highest profit/weight).",
      "**Feasibility function**: checks if the item can be added (eg. fits in the bag).",
      "**Objective function**: what to maximise or minimise. **Solution function**: says when the answer is complete.",
    ],
  }),
  S(32, "graph", "Differentiate between BFS and DFS.", {
    def: "**BFS** and **DFS** are two ways to **visit all vertices** of a graph.",
    visual: "daa-traversal",
    table: {
      head: ["BFS", "DFS"],
      rows: [
        ["Level by level", "Deep first, then back"],
        ["Uses a queue", "Uses a stack"],
        ["Shortest path (unweighted)", "Cycle detection, paths"],
        ["A B C D E F G", "A B D E C F G"],
        ["O(V + E)", "O(V + E)"],
      ],
    },
  }),
  S(34, "back", "Differentiate between backtracking and branch & bound.", {
    def: "Both search a **tree of possible solutions**. **Backtracking** goes deep and goes back on a wrong step. **Branch & bound** uses a **cost (bound)** to expand only the best nodes.",
    visual: "daa-bt-bb",
    table: {
      head: ["Backtracking", "Branch & bound"],
      rows: [
        ["DFS order", "BFS / least-cost order"],
        ["Cuts only wrong (invalid) paths", "Also cuts costly paths"],
        ["Finds any / all solutions", "Finds the best (min / max) solution"],
        ["N-queens, graph colouring", "Job assignment, knapsack, TSP"],
      ],
    },
  }),
  /* ================================================================ 5-MARK QUESTIONS FROM THE NOTES */
  L(36, "basics", "Explain the various algorithm design techniques with examples.", {
    def: "An **algorithm design technique** is a **general method** for making algorithms that works for many problems.",
    visual: "daa-techniques",
    points: [
      ["Brute force", "Try all options directly. Simple but slow. Eg: linear search, bubble sort."],
      ["Divide and conquer", "Divide the problem into parts, solve each part, combine the answers. Eg: binary search, merge sort, quick sort."],
      ["Dynamic programming", "Solve repeating parts once and store them in a table. Eg: Fibonacci, LCS, 0/1 knapsack, MCM."],
      ["Greedy", "Pick the best choice at each step. Eg: fractional knapsack, Huffman coding, Dijkstra."],
      ["Backtracking", "Build step by step and go back when a step fails. Eg: N-queens, graph colouring."],
      ["Branch and bound", "Use a cost (bound) to cut paths that cannot give a better answer. Eg: job assignment, TSP."],
      ["Randomized", "Use random choices. Eg: quick sort with a random pivot."],
    ],
    table: {
      head: ["Technique", "Example", "Time"],
      rows: [
        ["Brute force", "Bubble sort", "O(n²)"],
        ["Divide & conquer", "Merge sort", "O(n log n)"],
        ["Dynamic programming", "0/1 knapsack", "O(nW)"],
        ["Greedy", "Fractional knapsack", "O(n log n)"],
        ["Backtracking / B&B", "N-queens / TSP", "Exponential"],
      ],
    },
    end: "Choosing the right technique turns a slow solution into a fast one.",
  }),
  L(38, "recur", "State the Master theorem. Solve: T(n) = 2T(n/2) + n, T(n) = 4T(n/2) + n², T(n) = 2T(n/2) + √n and T(n) = 8T(n/2) + n².", {
    def: MASTER_DEF,
    intro: "Steps: find a, b, f(n) → find n^(log_b a) → compare with f(n) → pick the case.",
    visual: "daa-master",
    points: [
      ["Case 1", "f(n) is **smaller** than n^(log_b a) → T(n) = Θ(n^(log_b a))."],
      ["Case 2", "f(n) is **equal** to n^(log_b a) → T(n) = Θ(n^(log_b a) × log n)."],
      ["Case 3", "f(n) is **bigger** than n^(log_b a) → T(n) = Θ(f(n))."],
      ["2T(n/2) + n", "n^(log₂2) = n = f(n) → Case 2 → **Θ(n log n)**."],
      ["4T(n/2) + n²", "n^(log₂4) = n² = f(n) → Case 2 → **Θ(n² log n)**."],
      ["2T(n/2) + √n", "n^(log₂2) = n; √n is smaller → Case 1 → **Θ(n)**."],
      ["8T(n/2) + n²", "n^(log₂8) = n³; n² is smaller → Case 1 → **Θ(n³)**."],
    ],
    table: {
      head: ["Recurrence", "n^(log_b a)", "f(n)", "Case", "Answer"],
      rows: [
        ["2T(n/2) + n", "n", "n", "2", "Θ(n log n)"],
        ["4T(n/2) + n²", "n²", "n²", "2", "Θ(n² log n)"],
        ["2T(n/2) + √n", "n", "√n", "1", "Θ(n)"],
        ["8T(n/2) + n²", "n³", "n²", "1", "Θ(n³)"],
      ],
    },
    end: "Find n^(log_b a), compare it with f(n), and the case gives the answer.",
  }),
  L(39, "brute", "Explain bubble sort algorithm with an example and analyse its complexity.", {
    def: "**Bubble sort** compares **two neighbouring elements** and **swaps them if they are in the wrong order**. After each pass the **largest element moves to the end**.",
    visual: "daa-bubble",
    code: [
      ["Bubble sort algorithm", "BubbleSort(a, n)\n{\n    for (i = 0; i < n - 1; i++)\n        for (j = 0; j < n - 1 - i; j++)\n            if (a[j] > a[j + 1])\n                swap(a[j], a[j + 1]);\n}"],
    ],
    points: [
      ["How it works", "The outer loop counts passes. The inner loop compares a[j] and a[j+1] and swaps if a[j] is bigger."],
      ["Example", "46, 91, 23, 2, 69."],
      ["Pass 1", "91 moves to the end → 46, 23, 2, 69, **91**."],
      ["Pass 2", "→ 23, 2, 46, **69, 91**."],
      ["Pass 3", "→ 2, 23, **46, 69, 91**."],
      ["Pass 4", "→ **2, 23, 46, 69, 91** (sorted)."],
      ["Time", "Comparisons = (n−1) + (n−2) + … + 1 = n(n−1)/2 → **O(n²)**. Best case O(n) if already sorted."],
      ["Space", "Sorts in place → **O(1)**."],
    ],
    end: "Bubble sort is simple and uses no extra memory, but it is slow: O(n²).",
  }),
  L(40, "brute", "Explain selection sort and insertion sort with an example.", {
    def: "**Selection sort** finds the **smallest element** and puts it in front, pass by pass. **Insertion sort** takes the next element and **inserts it in the right place** in the sorted left part.",
    visual: "daa-selins",
    code: [
      ["Selection sort", "SelectionSort(a, n)\n{\n    for (i = 0; i < n - 1; i++)\n        for (j = i + 1; j < n; j++)\n            if (a[i] > a[j])\n                swap(a[i], a[j]);\n}"],
      ["Insertion sort", "InsertionSort(a, n)\n{\n    for (i = 1; i < n; i++)\n    {\n        j = i;\n        while (j > 0 && a[j] < a[j - 1])\n        {\n            swap(a[j], a[j - 1]);\n            j--;\n        }\n    }\n}"],
    ],
    points: [
      ["Selection sort: idea", "For each position i, find the smallest element in the rest of the array and swap it into position i."],
      ["Selection sort: example", "20, 16, 3, 40, 55, 1, 7 → 1 comes first → 3 comes second → … → **1, 3, 7, 16, 20, 40, 55**."],
      ["Selection sort: time", "Always n(n−1)/2 comparisons → **O(n²)**. Space O(1)."],
      ["Insertion sort: idea", "Take a[i] and keep swapping it left while it is smaller than the element before it."],
      ["Insertion sort: example", "20, 16, 3, 40, 55, 1, 7 → 16, 20 → 3, 16, 20 → 40, 55 stay → 1 goes to the front → 7 goes after 3 → **1, 3, 7, 16, 20, 40, 55**."],
      ["Insertion sort: time", "Worst **O(n²)**, best **O(n)** (already sorted). Space O(1)."],
    ],
    table: {
      head: ["Point", "Selection sort", "Insertion sort"],
      rows: [
        ["Idea", "Pick the smallest", "Insert in place"],
        ["Best case", "O(n²)", "O(n)"],
        ["Worst case", "O(n²)", "O(n²)"],
        ["Space", "O(1)", "O(1)"],
      ],
    },
    end: "Both are simple O(n²) sorts; insertion sort is faster on nearly sorted data.",
  }),
  L(41, "dac", "Explain merge sort algorithm with an example. Analyse its complexity.", {
    def: "**Merge sort** **divides** the array into two halves, **sorts each half**, and **merges** the two sorted halves into one sorted array.",
    visual: "daa-merge",
    code: [
      ["Merge sort algorithm", "MergeSort(a, low, high)\n{\n    if (low < high)\n    {\n        mid = (low + high) / 2;\n        MergeSort(a, low, mid);\n        MergeSort(a, mid + 1, high);\n        Merge(a, low, mid, high);\n    }\n}\n\nMerge(a, low, mid, high)\n{\n    i = low;  j = mid + 1;  k = low;\n    while (i <= mid && j <= high)\n    {\n        if (a[i] <= a[j])\n            b[k++] = a[i++];\n        else\n            b[k++] = a[j++];\n    }\n    while (i <= mid)   b[k++] = a[i++];\n    while (j <= high)  b[k++] = a[j++];\n    copy b[low..high] back into a[low..high];\n}"],
    ],
    points: [
      ["Divide", "Find the middle q = (low + high)/2 and split the array into two halves."],
      ["Conquer", "Sort each half by calling merge sort again (until one element is left)."],
      ["Merge", "Compare the front elements of both halves, copy the smaller one into a temporary array, and repeat."],
      ["Example: divide", "60, 25, 14, 3, 49, 79, 20, 38, 57 → [60 25 14 3 49] and [79 20 38 57] → … → single elements."],
      ["Example: merge", "Merge back pair by pair → [3 14 25 49 60] and [20 38 57 79] → **3, 14, 20, 25, 38, 49, 57, 60, 79**."],
      ["Time", "T(n) = 2T(n/2) + n → **O(n log n)** in every case."],
      ["Space", "Temporary array → **O(n)**."],
    ],
    end: "Merge sort always takes O(n log n) time but needs O(n) extra memory.",
  }),
  L(44, "dac", "Explain Strassen's matrix multiplication method. How is it better than the traditional method?", {
    def: "**Strassen's method** multiplies two n × n matrices using **7 multiplications of smaller (n/2) matrices instead of 8**. So it takes **O(n^2.81)** instead of O(n³).",
    visual: "daa-strassen",
    points: [
      ["Normal method", "Three nested loops: C[i][j] += A[i][k] × B[k][j] → **O(n³)**."],
      ["Divide", "Split A and B into four n/2 × n/2 blocks: A11, A12, A21, A22 and B11, B12, B21, B22."],
      ["7 products", "M1 = (A11 + A22)(B11 + B22), M2 = (A21 + A22)B11, M3 = A11(B12 − B22), M4 = A22(B21 − B11), M5 = (A11 + A12)B22, M6 = (A21 − A11)(B11 + B12), M7 = (A12 − A22)(B21 + B22)."],
      ["Combine", "C11 = M1 + M4 − M5 + M7, C12 = M3 + M5, C21 = M2 + M4, C22 = M1 − M2 + M3 + M6."],
      ["Time", "T(n) = 7T(n/2) + n² → **O(n^log₂7) = O(n^2.81)**."],
      ["Why better", "Only 7 multiplications instead of 8, so it is faster for large matrices (but uses more additions and memory)."],
    ],
    end: "Strassen's method reduces matrix multiplication from O(n³) to O(n^2.81).",
  }),
  L(48, "greedy", "Solve the fractional knapsack problem using the greedy method: W = 60, weights (5, 10, 20, 30, 40), profits (30, 20, 100, 90, 160).", {
    def: "In **fractional knapsack** we **can take part of an item**. The **greedy** method takes items in order of **highest profit per weight (p/w)**.",
    visual: "daa-frac",
    code: [
      ["Fractional knapsack algorithm", "FractionalKnapsack(v, w, n, W)\n{\n    for (i = 1; i <= n; i++)\n        p[i] = v[i] / w[i];\n    sort items by p (high to low);\n    profit = 0;\n    for (i = 1; i <= n && W > 0; i++)\n    {\n        amt = min(W, w[i]);\n        profit = profit + amt * p[i];\n        W = W - amt;\n    }\n    return profit;\n}"],
    ],
    points: [
      ["Step 1: find p/w", "I1 = 30/5 = 6, I2 = 20/10 = 2, I3 = 100/20 = 5, I4 = 90/30 = 3, I5 = 160/40 = 4."],
      ["Step 2: sort", "I1 (6), I3 (5), I5 (4), I4 (3), I2 (2)."],
      ["Step 3: take I1", "Profit = 30. Space left = 60 − 5 = 55."],
      ["Step 4: take I3", "Profit = 30 + 100 = 130. Space left = 55 − 20 = 35."],
      ["Step 5: part of I5", "Only 35 of 40 fits → take 35/40 × 160 = 140. Profit = 130 + 140 = **270**. Space left = 0."],
      ["Time", "Sorting → **O(n log n)**."],
    ],
    table: {
      head: ["Item", "Weight", "Profit", "p/w", "Taken", "Profit got"],
      rows: [
        ["I1", "5", "30", "6", "Full", "30"],
        ["I3", "20", "100", "5", "Full", "100"],
        ["I5", "40", "160", "4", "35/40", "140"],
        ["Total", "60", "", "", "", "**270**"],
      ],
    },
    end: "Maximum profit = 270.",
  }),
  L(50, "greedy", "Explain job sequencing with deadlines. Solve for J1–J6 with deadlines (5, 3, 3, 2, 4, 2) and profits (200, 180, 190, 300, 120, 100).", {
    def: "**Job sequencing with deadlines**: each job takes 1 unit of time and gives profit **only if finished before its deadline**. Find the order that gives **maximum profit**.",
    visual: "daa-jobseq",
    code: [
      ["Job sequencing algorithm", "JobSequencing(job, n)\n{\n    sort jobs by profit (high to low);\n    for (i = 1; i <= n; i++)\n    {\n        k = min(dmax, deadline[i]);\n        while (k >= 1)\n        {\n            if (slot[k] is empty)\n            {\n                slot[k] = job[i];\n                break;\n            }\n            k--;\n        }\n    }\n}"],
    ],
    points: [
      ["Greedy rule", "Sort jobs by profit (high to low). Put each job in the **latest free slot before its deadline**. If no slot is free, skip the job."],
      ["Sorted jobs", "J4 (300, d2), J1 (200, d5), J3 (190, d3), J2 (180, d3), J5 (120, d4), J6 (100, d2)."],
      ["Fill slots", "J4 → slot 2. J1 → slot 5. J3 → slot 3. J2 → slot 1 (3 and 2 are full). J5 → slot 4. J6 → no free slot → **skip**."],
      ["Answer", "Order **J2, J4, J3, J5, J1**. Profit = 180 + 300 + 190 + 120 + 200 = **990**."],
      ["Time", "**O(n²)**."],
    ],
    table: {
      head: ["Slot", "1", "2", "3", "4", "5"],
      rows: [["Job", "J2", "J4", "J3", "J5", "J1"], ["Profit", "180", "300", "190", "120", "200"]],
    },
    end: "Maximum profit = 990 with order J2, J4, J3, J5, J1.",
  }),
  L(53, "graph", "Explain Dijkstra's algorithm for the single-source shortest path problem with an example.", {
    def: "**Dijkstra's algorithm** finds the **shortest path from one source to all vertices** in a graph with **no negative edges**. It is a **greedy** method.",
    visual: "daa-dijkstra",
    code: [
      ["Dijkstra's algorithm", "Dijkstra(G, w, s)\n{\n    for each vertex v\n        d[v] = INFINITY;\n    d[s] = 0;\n    S = { };\n    Q = all vertices;\n    while (Q is not empty)\n    {\n        u = vertex in Q with smallest d[u];\n        remove u from Q;\n        S = S + {u};\n        for each neighbour v of u\n            if (d[v] > d[u] + w(u, v))       // relax\n                d[v] = d[u] + w(u, v);\n    }\n}"],
    ],
    points: [
      ["Idea", "Start with d[source] = 0, others ∞. Each time, pick the **unvisited vertex with the smallest distance**, mark it done, and update its neighbours."],
      ["Update (relax)", "If d[v] > d[u] + w(u, v), then d[v] = d[u] + w(u, v)."],
      ["Example", "Edges 1→2 (2), 1→3 (4), 2→3 (1), 2→4 (7), 3→5 (3), 5→4 (2), 4→6 (1), 5→6 (5). Source = 1."],
      ["Steps", "Pick 1: d2 = 2, d3 = 4. Pick 2: d3 = 3, d4 = 9. Pick 3: d5 = 6. Pick 5: d4 = 8, d6 = 11. Pick 4: d6 = 9. Pick 6."],
      ["Answer", "**d2 = 2, d3 = 3, d4 = 8, d5 = 6, d6 = 9**."],
      ["Time", "**O(V²)** (or O(E log V) with a heap)."],
      ["Limit", "Does not work with negative edges; use Bellman-Ford then."],
    ],
    table: {
      head: ["Picked", "d2", "d3", "d4", "d5", "d6"],
      rows: [
        ["1", "2", "4", "∞", "∞", "∞"],
        ["2", "2", "3", "9", "∞", "∞"],
        ["3", "2", "3", "9", "6", "∞"],
        ["5", "2", "3", "8", "6", "11"],
        ["4", "2", "3", "8", "6", "9"],
      ],
    },
    end: "Dijkstra gives the shortest distances 2, 3, 8, 6, 9 from vertex 1.",
  }),
  L(55, "graph", "Explain the Floyd-Warshall algorithm for the all-pairs shortest path problem with an example.", {
    def: "**Floyd-Warshall** finds the **shortest path between every pair of vertices**. It is a **dynamic programming** method.",
    visual: "daa-floyd",
    code: [
      ["Floyd-Warshall algorithm", "FloydWarshall(W, n)\n{\n    A = W;\n    for (k = 1; k <= n; k++)\n        for (i = 1; i <= n; i++)\n            for (j = 1; j <= n; j++)\n                A[i][j] = min(A[i][j], A[i][k] + A[k][j]);\n    return A;\n}"],
    ],
    points: [
      ["Idea", "Allow one more vertex k as a stop-over each time and check if going through k is shorter."],
      ["Formula", "**A[i][j] = min( A[i][j], A[i][k] + A[k][j] )** for k = 1 to n."],
      ["Start (A⁰)", "Edges 1→2 (8), 1→4 (1), 2→3 (1), 3→1 (4), 4→2 (2), 4→3 (9). No edge = ∞, diagonal = 0."],
      ["Through 1 and 2", "A[3][2] = 4 + 8 = 12, A[3][4] = 4 + 1 = 5. A[1][3] = 8 + 1 = 9, A[4][3] = 2 + 1 = 3."],
      ["Through 3 and 4", "A[2][1] = 1 + 4 = 5, A[2][4] = 6, A[4][1] = 7. A[1][2] = 1 + 2 = 3, A[1][3] = 4, A[3][2] = 7."],
      ["Time", "Three loops → **O(n³)**. Space O(n²)."],
    ],
    table: {
      head: ["Final", "1", "2", "3", "4"],
      rows: [
        ["1", "0", "3", "4", "1"],
        ["2", "5", "0", "1", "6"],
        ["3", "4", "7", "0", "5"],
        ["4", "7", "2", "3", "0"],
      ],
    },
    end: "Floyd-Warshall gives all shortest distances in O(n³).",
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
