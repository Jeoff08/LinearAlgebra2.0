const topic = {
  id: "traveling-salesperson-problem",
  title: "Traveling Salesperson Problem",
  summary:
    "The Traveling Salesperson Problem (TSP) seeks the minimum-weight Hamilton cycle in a weighted graph, solved exactly by brute force or approximated quickly via Nearest Neighbor and Sorted Edges.",
  details: `
The Traveling Salesperson Problem (TSP) is one of the most famous optimization problems in mathematics and computer science: given a list of cities and the travel cost (or distance) between every pair, find the shortest possible route that visits each city exactly once and returns to the starting city. In graph theory terms, TSP seeks the minimum-weight Hamilton cycle in a weighted complete graph.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. BRUTE FORCE ALGORITHM (EXACT SOLUTION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The Brute Force Algorithm guarantees the absolute optimal (minimum-weight) Hamilton cycle:
Step 1: List every possible Hamilton cycle in the graph. (For K_n, there are (n - 1)! / 2 distinct cycles.)
Step 2: Calculate the total weight of each cycle.
Step 3: Select the cycle with the smallest total weight.

Drawback (Combinatorial Explosion):
• For n = 4 cities: 3! / 2 = 3 cycles (easy by hand).
• For n = 5 cities: 4! / 2 = 12 cycles.
• For n = 10 cities: 9! / 2 = 181,440 cycles.
• For n = 20 cities: 19! / 2 ≈ 6 × 10^16 cycles (impractical even for fast computers!).

Because Brute Force becomes impossibly slow for large networks, we use fast heuristic (approximate) algorithms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. NEAREST NEIGHBOR ALGORITHM (GREEDY APPROXIMATION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Step 1: Start at the designated home vertex.
Step 2: From the current vertex, travel along the edge with the SMALLEST weight to an unvisited vertex.
Step 3: Repeat until all vertices have been visited, then return directly to the starting vertex.

Note: Repetitive Nearest Neighbor runs the Nearest Neighbor algorithm starting from EVERY vertex, picks the best cycle found, and then shifts the starting label back to the home city.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SORTED EDGES (CHEAPEST LINK) ALGORITHM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Step 1: List all edges in the graph in order from SMALLEST weight to LARGEST weight.
Step 2: Repeatedly pick the cheapest available edge to add to your tour, SKIPPING any edge that would:
  (a) create a vertex of degree 3 (more than 2 edges meeting at a vertex), OR
  (b) form a closed loop (sub-cycle) BEFORE all vertices are included.
Step 3: Stop once you have n edges forming a single Hamilton cycle.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WORKED EXAMPLE: COMPARING ALGORITHMS ON 4 CITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Suppose 4 cities (A, B, C, D) have edge weights:
  A-B = 10, A-C = 15, A-D = 20, B-C = 35, B-D = 25, C-D = 30.

1. Nearest Neighbor starting at A:
   • From A, cheapest is A-B (10) -> at B.
   • From B, unvisited are C (35) and D (25); cheapest is B-D (25) -> at D.
   • From D, only C is left: D-C (30) -> at C.
   • Return C-A (15).
   Total weight = 10 + 25 + 30 + 15 = 80. (Cycle: A-B-D-C-A)

2. Sorted Edges Algorithm:
   Sorted edges: A-B (10), A-C (15), A-D (20), B-D (25), C-D (30), B-C (35).
   • Pick A-B (10).
   • Pick A-C (15).
   • Skip A-D (20) — would give A degree 3!
   • Pick B-D (25).
   • Pick C-D (30) — completes the 4-vertex cycle A-B-D-C-A!
   Total weight = 10 + 15 + 25 + 30 = 80. (In this case, both give the optimal 80!)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• TSP seeks the lowest-weight Hamilton cycle in a weighted complete graph.
• Brute Force checks all (n - 1)!/2 cycles and guarantees the optimal answer, but is too slow for large n.
• Nearest Neighbor always picks the cheapest edge to an unvisited vertex; it is fast, though not guaranteed optimal.
• Sorted Edges builds a cycle globally from cheapest edges while avoiding degree-3 vertices and premature sub-cycles.
`,
  examples: [
    "In K_6, Brute Force must evaluate (6 - 1)! / 2 = 60 distinct Hamilton cycles.",
    "Nearest Neighbor is a 'greedy' algorithm because it makes the locally cheapest choice at each step without looking ahead.",
    "In Sorted Edges on 5 vertices, if picking an edge closes a 3-vertex triangle, that edge must be skipped.",
    "A heuristic algorithm runs quickly in practice and finds a good tour, though it may not always find the absolute shortest tour.",
    "Applications of TSP include package delivery routing, microchip drilling, and DNA sequencing.",
  ],
};

export default topic;
