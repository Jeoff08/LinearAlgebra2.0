const topic = {
  id: "traveling-salesperson-problem",
  title: "Traveling Salesperson Problem",
  summary:
    "The Traveling Salesperson Problem (TSP) seeks the minimum-weight Hamilton cycle in a weighted graph, solved exactly by brute force or approximated quickly via Nearest Neighbor and Sorted Edges.",
  details: `
The Traveling Salesperson Problem (TSP) is one of the most famous optimization problems in mathematics and computer science: given a list of cities and the travel cost (or distance) between every pair, find the shortest possible route that visits each city exactly once and returns to the starting city. In graph theory terms, TSP seeks the minimum-weight Hamilton cycle in a weighted complete graph.

The problem is simple to state but notoriously hard to solve optimally. It belongs to the class of NP-hard problems, which means no polynomial-time algorithm is known (and is widely believed not to exist). For small numbers of cities, brute force works; for large numbers, we rely on heuristics that find good (but not necessarily optimal) tours quickly. The study of TSP is therefore a study of the trade-off between optimality and efficiency, and it is the canonical example of that trade-off in discrete optimization.

The problem models a huge range of real-world logistics: package delivery routing, school bus routing, microchip drilling, DNA sequencing, and even the order in which a museum visitor should view exhibits. The same mathematics applies in each case, and the same algorithms (exact and heuristic) are used.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. FORMAL DEFINITION AND THE WEIGHTED COMPLETE GRAPH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The TSP is defined on a weighted complete graph. A weighted graph is a graph G = (V, E) together with a weight function w: E → ℝ that assigns a numerical cost to each edge. A complete graph K_n has an edge between every pair of vertices, so every pair of cities is directly connected.

Formally, the TSP asks for a Hamilton cycle (a cycle that visits every vertex exactly once and returns to the start) that minimizes the sum of the edge weights along the cycle. If the graph has n vertices, the tour is a sequence of n edges forming a single cycle through all n vertices.

The weights can represent distance, time, cost, fuel consumption, or any other additive quantity. The TSP assumes the weights are non-negative and symmetric (the cost from A to B equals the cost from B to A). If the weights are asymmetric (e.g., one-way streets), the problem is called the asymmetric TSP, which is a separate variant.

The number of distinct Hamilton cycles in K_n is (n − 1)!/2. The division by 2 accounts for the fact that a cycle can be traversed in two directions (clockwise and counterclockwise), and the (n − 1)! accounts for the choice of starting vertex (fix one vertex as the start; the remaining n − 1 vertices can be ordered in (n − 1)! ways). This count is the size of the search space for brute force.

The TSP is a minimization problem: among all (n − 1)!/2 Hamilton cycles, find the one with the smallest total weight. The optimal tour is called the optimal Hamilton cycle, and its weight is the optimal tour length.

Worked Example 1 (Counting tours):
How many distinct Hamilton cycles does K₅ have?
- Use the formula (n − 1)!/2 with n = 5: (5 − 1)!/2 = 4!/2 = 24/2 = 12.
- Conclusion: K₅ has 12 distinct Hamilton cycles, so brute force must evaluate 12 tours.

The example is the standard tour-count computation. The formula gives the size of the search space, which is the first thing to check before choosing an algorithm. The example is worth studying because it shows the factorial growth that makes TSP hard.

Worked Example 2 (Tour count for larger n):
How many distinct Hamilton cycles does K₁₀ have?
- (10 − 1)!/2 = 9!/2 = 362,880/2 = 181,440.
- Conclusion: K₁₀ has 181,440 distinct Hamilton cycles.

The example shows the combinatorial explosion. For 10 cities, brute force requires 181,440 evaluations feasible on a computer but slow by hand. For 20 cities, the count is about 6 × 10¹⁶, which is impractical even for fast computers. The example is worth studying because it quantifies the explosion and motivates the heuristics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. BRUTE FORCE ALGORITHM (EXACT SOLUTION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Brute Force Algorithm guarantees the absolute optimal (minimum-weight) Hamilton cycle:

Step 1: List every possible Hamilton cycle in the graph. (For K_n, there are (n − 1)!/2 distinct cycles.)
Step 2: Calculate the total weight of each cycle.
Step 3: Select the cycle with the smallest total weight.

The brute force algorithm is worth understanding as the "gold standard" of TSP solving. It always finds the optimal tour, so any heuristic's answer can be compared against it (for small n) to measure the heuristic's quality. The algorithm is simple to state and implement, and it is the baseline against which all other algorithms are judged.

Drawback (Combinatorial Explosion):
• For n = 4 cities: 3!/2 = 3 cycles (easy by hand).
• For n = 5 cities: 4!/2 = 12 cycles.
• For n = 10 cities: 9!/2 = 181,440 cycles.
• For n = 20 cities: 19!/2 ≈ 6 × 10¹⁶ cycles (impractical even for fast computers!).

The explosion is the reason TSP is hard. The number of tours grows factorially, which outpaces any polynomial-time algorithm. Even at a billion tours per second, 20 cities would take about 2 years, and 25 cities would take longer than the age of the universe. This is why heuristics are necessary for large instances.

Because Brute Force becomes impossibly slow for large networks, we use fast heuristic (approximate) algorithms. A heuristic does not guarantee optimality, but it runs quickly and usually finds a tour that is close to optimal. The two standard heuristics in this topic are Nearest Neighbor and Sorted Edges.

Worked Example 3 (Brute force on 4 cities):
Consider 4 cities A, B, C, D with weights:
  A-B = 10, A-C = 15, A-D = 20, B-C = 35, B-D = 25, C-D = 30.
Find the optimal tour by brute force.
- The 3 distinct Hamilton cycles (fixing A as start, ignoring direction):
  1. A → B → C → D → A: 10 + 35 + 30 + 20 = 95.
  2. A → B → D → C → A: 10 + 25 + 30 + 15 = 80.
  3. A → C → B → D → A: 15 + 35 + 25 + 20 = 95.
- Minimum weight: 80 (tour A → B → D → C → A).
- Conclusion: the optimal tour has weight 80.

The example shows the brute force enumeration. All three tours are evaluated, and the minimum is selected. The example is worth studying because it is the smallest non-trivial TSP instance, and because the enumeration is feasible by hand.

Worked Example 4 (Brute force on 5 cities):
Consider 5 cities with weights chosen so that the optimal tour is not obvious. (The specific weights are omitted for brevity; the point is the enumeration size.) Brute force would evaluate (5 − 1)!/2 = 12 tours and select the minimum. For 5 cities, the enumeration is still feasible by hand with careful bookkeeping, but it is already tedious.

The example emphasizes the growth of the search space. At 5 cities, brute force is still doable, but the tedium signals the need for heuristics. The example is worth studying because it shows the practical limit of hand enumeration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. NEAREST NEIGHBOR ALGORITHM (GREEDY APPROXIMATION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Step 1: Start at the designated home vertex.
Step 2: From the current vertex, travel along the edge with the SMALLEST weight to an unvisited vertex.
Step 3: Repeat until all vertices have been visited, then return directly to the starting vertex.

The Nearest Neighbor algorithm is worth understanding as a "greedy" heuristic. At each step, it makes the locally cheapest choice without looking ahead. The greedy choice is fast (it only requires comparing the edges incident to the current vertex), but it can be myopic: a cheap edge now may force an expensive edge later. The algorithm does not guarantee optimality, and in fact it can produce tours that are far from optimal on carefully constructed instances.

The algorithm is deterministic once the starting vertex is fixed. Different starting vertices can produce different tours, which motivates the Repetitive Nearest Neighbor variant (below). The algorithm always produces a valid Hamilton cycle, because it visits every vertex exactly once and returns to the start.

Note: Repetitive Nearest Neighbor runs the Nearest Neighbor algorithm starting from EVERY vertex, picks the best cycle found, and then shifts the starting label back to the home city. This is a simple way to improve the basic heuristic: by trying all n starting points, it explores n different tours and selects the best. The cost is a factor of n in running time, which is still fast (polynomial).

Worked Example 5 (Nearest Neighbor starting at A):
Using the 4-city weights from Worked Example 3:
  A-B = 10, A-C = 15, A-D = 20, B-C = 35, B-D = 25, C-D = 30.
Run Nearest Neighbor starting at A.
- From A, cheapest edge is A-B (10). Go to B.
- From B, unvisited are C (35) and D (25). Cheapest is B-D (25). Go to D.
- From D, only C is left: D-C (30). Go to C.
- Return to A: C-A (15).
- Tour: A → B → D → C → A, total weight = 10 + 25 + 30 + 15 = 80.
- This happens to be the optimal tour (from Worked Example 3).

The example shows Nearest Neighbor finding the optimal tour on this instance. The greedy choices happened to align with the optimal tour. The example is worth studying because it shows the algorithm in action, and because it shows that greedy can sometimes be optimal (but not always).

Worked Example 6 (Nearest Neighbor starting at C):
Using the same weights, run Nearest Neighbor starting at C.
- From C, cheapest edge is C-A (15). Go to A.
- From A, unvisited are B (10) and D (20). Cheapest is A-B (10). Go to B.
- From B, only D is left: B-D (25). Go to D.
- Return to C: D-C (30).
- Tour: C → A → B → D → C, total weight = 15 + 10 + 25 + 30 = 80.
- Again, the optimal tour (same cycle, different starting point).

The example shows that different starting points can produce the same tour (when the tour is optimal and the greedy choices align). The example is worth studying because it shows the starting-point dependence, and because it motivates Repetitive Nearest Neighbor.

Worked Example 7 (Nearest Neighbor on a case where greedy fails):
Consider a 4-city instance where the greedy choice is bad:
  A-B = 1, A-C = 2, A-D = 100, B-C = 3, B-D = 4, C-D = 5.
Run Nearest Neighbor starting at A.
- From A, cheapest is A-B (1). Go to B.
- From B, unvisited are C (3) and D (4). Cheapest is B-C (3). Go to C.
- From C, only D is left: C-D (5). Go to D.
- Return to A: D-A (100).
- Tour: A → B → C → D → A, total = 1 + 3 + 5 + 100 = 109.
- But the optimal tour is A → B → D → C → A: 1 + 4 + 5 + 2 = 12.
- Conclusion: Nearest Neighbor produced a tour 109, far from the optimal 12.

The example shows the failure mode of greedy. The cheap edge A-B forced a later expensive edge D-A, while the optimal tour avoided D-A entirely. The example is worth studying because it is the standard counterexample to Nearest Neighbor's optimality, and because it shows the myopia of greedy choices.

Worked Example 8 (Repetitive Nearest Neighbor):
Using the weights from Worked Example 7, run Repetitive Nearest Neighbor.
- Start at A: tour A → B → C → D → A, weight 109.
- Start at B: from B, cheapest is B-A (1). Go to A. From A, unvisited C (2) and D (100); cheapest is A-C (2). Go to C. From C, only D: C-D (5). Return to B: D-B (4). Tour B → A → C → D → B, weight 1 + 2 + 5 + 4 = 12.
- Start at C: from C, cheapest is C-A (2). Go to A. From A, unvisited B (1) and D (100); cheapest is A-B (1). Go to B. From B, only D: B-D (4). Return to C: D-C (5). Tour C → A → B → D → C, weight 2 + 1 + 4 + 5 = 12.
- Start at D: from D, cheapest is D-B (4). Go to B. From B, unvisited A (1) and C (3); cheapest is B-A (1). Go to A. From A, only C: A-C (2). Return to D: C-D (5). Tour D → B → A → C → D, weight 4 + 1 + 2 + 5 = 12.
- Best tour found: weight 12 (optimal).
- Conclusion: Repetitive Nearest Neighbor recovered the optimal tour by trying all starting points.

The example shows the power of Repetitive Nearest Neighbor. By trying all n starting points, it found the optimal tour even though the single-start version failed. The example is worth studying because it shows a simple improvement that costs only a factor of n in running time.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. SORTED EDGES (CHEAPEST LINK) ALGORITHM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Step 1: List all edges in the graph in order from SMALLEST weight to LARGEST weight.
Step 2: Repeatedly pick the cheapest available edge to add to your tour, SKIPPING any edge that would:
  (a) create a vertex of degree 3 (more than 2 edges meeting at a vertex), OR
  (b) form a closed loop (sub-cycle) BEFORE all vertices are included.
Step 3: Stop once you have n edges forming a single Hamilton cycle.

The Sorted Edges algorithm (also called the Cheapest Link algorithm) is worth understanding as a "global greedy" heuristic. Unlike Nearest Neighbor, which builds the tour vertex by vertex, Sorted Edges builds it edge by edge, always taking the globally cheapest available edge that does not violate the two rules. The rules prevent the two failure modes of naive edge selection: a vertex of degree 3 (which would make a Hamilton cycle impossible) and a premature sub-cycle (which would close a loop before all vertices are included).

The two rules are worth understanding as necessary conditions for a Hamilton cycle. In a Hamilton cycle, every vertex has degree exactly 2, so any edge that would give a vertex degree 3 must be skipped. And a Hamilton cycle is a single cycle through all vertices, so any edge that would close a smaller cycle (a sub-cycle on a subset of vertices) must be skipped. The algorithm enforces both conditions at every step.

The algorithm is not guaranteed to find the optimal tour, but it often performs well. It is deterministic (no starting point choice), and it runs in O(n² log n) time (dominated by sorting the edges). Like Nearest Neighbor, it is a heuristic, and its quality can be compared against brute force for small instances.

Worked Example 9 (Sorted Edges on 4 cities):
Using the 4-city weights from Worked Example 3:
  A-B = 10, A-C = 15, A-D = 20, B-C = 35, B-D = 25, C-D = 30.
Sorted edges: A-B (10), A-C (15), A-D (20), B-D (25), C-D (30), B-C (35).
- Pick A-B (10). Degrees: A=1, B=1.
- Pick A-C (15). Degrees: A=2, B=1, C=1.
- Skip A-D (20)   would give A degree 3.
- Pick B-D (25). Degrees: A=2, B=2, C=1, D=1.
- Pick C-D (30)   completes the 4-vertex cycle A-B-D-C-A. Degrees: all 2.
- Total weight = 10 + 15 + 25 + 30 = 80.
- This happens to be the optimal tour.

The example shows Sorted Edges finding the optimal tour on this instance. The algorithm picked the cheap edges and skipped the degree-3 violation, producing a valid Hamilton cycle. The example is worth studying because it shows the algorithm's mechanics, and because it shows that the degree rule is essential (without it, A-D would have been picked and the tour would be invalid).

Worked Example 10 (Sorted Edges where a sub-cycle must be skipped):
Consider a 5-city instance with weights:
  A-B = 1, B-C = 2, C-A = 3, A-D = 4, B-E = 5, D-E = 6, C-D = 7, C-E = 8, A-E = 9, B-D = 10.
Sorted edges: A-B (1), B-C (2), C-A (3), A-D (4), B-E (5), D-E (6), C-D (7), C-E (8), A-E (9), B-D (10).
- Pick A-B (1). Degrees: A=1, B=1.
- Pick B-C (2). Degrees: A=1, B=2, C=1.
- Skip C-A (3)   would close the triangle A-B-C-A, a sub-cycle before all vertices are included.
- Pick A-D (4). Degrees: A=2, B=2, C=1, D=1.
- Pick B-E (5). Degrees: A=2, B=3? Wait, B already has degree 2 (from A-B and B-C). Adding B-E would give B degree 3. Skip B-E (5).
- Pick D-E (6). Degrees: A=2, B=2, C=1, D=2, E=1.
- Pick C-D (7). Degrees: A=2, B=2, C=2, D=3? D already has degree 2 (from A-D and D-E). Adding C-D would give D degree 3. Skip C-D (7).
- Pick C-E (8). Degrees: A=2, B=2, C=2, D=2, E=2. This completes the cycle A-B-C-E-D-A.
- Total weight = 1 + 2 + 4 + 6 + 8 = 21.
- (The optimal tour might be different; the point is the algorithm's behavior.)

The example shows Sorted Edges skipping a sub-cycle (C-A) and a degree-3 violation (B-E, C-D). The algorithm produces a valid tour, but it may not be optimal. The example is worth studying because it shows both skip rules in action, and because it shows the algorithm's limitations.

Worked Example 11 (Sorted Edges vs. Nearest Neighbor):
On the 4-city instance, both algorithms found the optimal tour (weight 80). This is not always the case on some instances, one algorithm outperforms the other. The comparison is worth doing because it shows that there is no single "best" heuristic; the choice depends on the instance and on the running-time budget.

The example emphasizes that heuristics are not guaranteed optimal and can differ in quality. The example is worth studying because it motivates the study of multiple heuristics and the use of the best one for a given problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMPARING THE ALGORITHMS AND UNDERSTANDING THE TRADE-OFFS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three algorithms illustrate the central trade-off of TSP solving:

• Brute Force: optimal but exponential time. Feasible only for small n (roughly n ≤ 12 by hand, n ≤ 20 by computer with heavy optimization).

• Nearest Neighbor: fast (O(n²) time with an adjacency matrix) but no optimality guarantee. The tour can be arbitrarily far from optimal in the worst case, though it is often reasonably good in practice.

• Sorted Edges: fast (O(n² log n) time, dominated by sorting) but no optimality guarantee. It tends to produce better tours than Nearest Neighbor on some instances and worse on others.

The trade-off is worth understanding as a general principle in optimization: exact algorithms are slow but correct; heuristics are fast but approximate. The choice depends on the application's requirements. If the tour must be optimal (e.g., in a legal or safety-critical setting), brute force (or a more sophisticated exact algorithm like branch-and-bound or dynamic programming) is required. If a good-enough tour is acceptable (e.g., in logistics where a 5% suboptimality is tolerable), heuristics are the practical choice.

For large instances, more sophisticated heuristics are used: 2-opt (repeatedly reverse segments to improve the tour), 3-opt, Lin-Kernighan, and metaheuristics like simulated annealing and genetic algorithms. These are beyond the scope of this topic, but they follow the same principle: sacrifice the optimality guarantee for speed and scalability.

Worked Example 12 (Brute force vs. heuristic quality):
On the 4-city instance, brute force, Nearest Neighbor, and Sorted Edges all found the optimal tour (weight 80). On the 4-city instance of Worked Example 7, Nearest Neighbor starting at A found weight 109 while the optimal was 12 a huge gap. This shows that heuristic quality is instance-dependent.

The example emphasizes the variability of heuristic performance. The example is worth studying because it shows that heuristics can be excellent on some instances and terrible on others, which is why multiple heuristics are often run and the best result is kept.

Worked Example 13 (Repetitive Nearest Neighbor as a compromise):
Repetitive Nearest Neighbor runs the basic heuristic n times (once per starting vertex) and keeps the best result. On the Worked Example 7 instance, this recovered the optimal tour (weight 12) even though the single-start version failed. The cost is a factor of n in running time, which is still fast.

The example shows a simple improvement that balances quality and speed. The example is worth studying because it shows that heuristics can be improved by exploring more of the search space, and because it is a practical technique used in real TSP solvers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. APPLICATIONS AND REAL-WORLD CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The TSP models a wide range of real-world logistics and optimization problems.

• Package delivery routing: A delivery company must visit every customer once and return to the depot. The customers are vertices, the roads are edges, and the travel costs are weights. The route is a TSP tour.

• School bus routing: A school bus must pick up every student and return to the school. The stops are vertices, and the route is a TSP tour (with additional constraints like capacity and time windows).

• Microchip drilling: A drill must bore holes at every specified location on a circuit board. The drill's path is a TSP tour, and minimizing the path reduces manufacturing time.

• DNA sequencing: In some sequencing methods, the order in which fragments are assembled is a TSP-like problem. (The de Bruijn/Euler path approach is more common, but the TSP formulation exists.)

• Museum touring: A visitor wants to see every exhibit once and return to the entrance. The exhibits are vertices, the walking paths are edges, and the TSP tour minimizes walking distance.

• Vehicle routing: The TSP is the simplest case of the vehicle routing problem (VRP), which adds constraints like multiple vehicles, capacity limits, and time windows. The VRP is a major topic in operations research.

The variety of applications is worth emphasizing because it explains why TSP is so important. The same mathematics applies to delivery, drilling, routing, and touring, and the same algorithms (exact and heuristic) are used. The problem is a canonical example of combinatorial optimization, and understanding it provides a foundation for many other optimization problems.

Worked Example 14 (Delivery routing):
A delivery van must visit 5 customers and return to the depot. The travel times between all pairs are known, and the van wants to minimize total time. This is a TSP on 5 vertices. Brute force would check 12 tours; Nearest Neighbor and Sorted Edges would find tours quickly. The optimal tour minimizes total delivery time.

The example shows the delivery-routing application. The TSP is the natural model, and the algorithms are the natural solution methods. The example is worth studying because it is the most common real-world TSP application, and because the problem size (5 customers) is small enough to illustrate the trade-offs.

Worked Example 15 (Microchip drilling):
A drill must bore 20 holes on a circuit board. The drill head moves at a constant speed, so the total drilling time is proportional to the total travel distance. The problem is to find the order of holes that minimizes the travel distance. This is a TSP on 20 vertices too large for brute force (about 6 × 10¹⁶ tours), so heuristics are used.

The example shows a real-world case where brute force is impractical. The 20-vertex instance is the standard threshold where brute force becomes infeasible, and the heuristics are the practical solution. The example is worth studying because it shows the scale at which the algorithmic choice matters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the algorithms or misunderstanding the optimality guarantees.

• Assuming a heuristic always finds the optimal tour. Neither Nearest Neighbor nor Sorted Edges guarantees optimality. On some instances they find the optimal tour; on others they do not. The only guaranteed-optimal algorithm in this topic is brute force.

• Forgetting the return edge. A TSP tour must return to the starting city. The total weight includes the edge from the last city back to the first. Omitting this edge underestimates the tour length.

• Confusing the number of tours with the number of permutations. The number of distinct Hamilton cycles in K_n is (n − 1)!/2, not n!. The division by n accounts for starting-point symmetry, and the division by 2 accounts for direction symmetry.

• Applying Sorted Edges without the skip rules. The two skip rules (no degree-3 vertices, no premature sub-cycles) are essential. Without them, the algorithm can produce a set of edges that is not a Hamilton cycle.

• Applying Nearest Neighbor without a designated start. The algorithm requires a starting vertex. Different starts can produce different tours, which is why Repetitive Nearest Neighbor tries all starts.

• Assuming Sorted Edges is always better than Nearest Neighbor. The two heuristics are incomparable: each can outperform the other on different instances. There is no universal "best" heuristic.

• Forgetting that the graph must be complete. The TSP is defined on a complete graph (every pair of cities has a direct edge). If the graph is not complete, the problem becomes the "TSP with missing edges," which is a different (and often harder) problem.

• Confusing TSP with the Hamilton cycle decision problem. The Hamilton cycle problem asks whether any Hamilton cycle exists; the TSP asks for the minimum-weight one. The TSP is an optimization problem, and it is at least as hard as the decision problem.

• Assuming the weights are symmetric. The basic TSP assumes symmetric weights (the cost from A to B equals the cost from B to A). If the weights are asymmetric, the problem is the asymmetric TSP, which requires different algorithms.

• Using brute force for large n. Brute force is exponential and becomes impractical beyond about n = 20. For larger instances, heuristics (or more sophisticated exact algorithms) are required.

Every one of these errors disappears if the algorithms are applied with their full rules (including the return edge and the skip rules), and if the optimality guarantees are stated correctly (brute force is exact, heuristics are approximate).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• TSP seeks the lowest-weight Hamilton cycle in a weighted complete graph. The tour visits every city exactly once and returns to the start.

• The number of distinct Hamilton cycles in K_n is (n − 1)!/2. This count grows factorially, which is why brute force is impractical for large n.

• Brute Force checks all (n − 1)!/2 cycles and guarantees the optimal answer, but is too slow for large n (impractical beyond about n = 20).

• Nearest Neighbor always picks the cheapest edge to an unvisited vertex. It is fast (O(n²) time) but not guaranteed optimal. Different starting points can produce different tours.

• Repetitive Nearest Neighbor runs Nearest Neighbor from every starting vertex and keeps the best tour. It costs a factor of n in running time and often improves quality.

• Sorted Edges builds a cycle globally from cheapest edges, skipping edges that would create a degree-3 vertex or a premature sub-cycle. It is fast (O(n² log n) time) but not guaranteed optimal.

• The TSP is NP-hard: no polynomial-time algorithm is known for the exact solution. Heuristics are the practical choice for large instances.

• The trade-off between optimality and efficiency is the central theme: brute force is exact but slow; heuristics are fast but approximate.

• The TSP models package delivery, school bus routing, microchip drilling, DNA sequencing, museum touring, and vehicle routing.

• Do not confuse TSP (minimum-weight Hamilton cycle) with the Hamilton cycle decision problem (does any Hamilton cycle exist). The TSP is an optimization problem.

• The skip rules in Sorted Edges are essential: without them, the algorithm can produce a non-Hamiltonian set of edges.

• The return edge is part of the tour: the total weight includes the edge from the last city back to the first.

• For large instances, more sophisticated heuristics (2-opt, Lin-Kernighan, simulated annealing) are used, but they follow the same principle of sacrificing optimality for speed.
`,
  examples: [
    "In K_6, Brute Force must evaluate (6 - 1)! / 2 = 60 distinct Hamilton cycles.",
    "Nearest Neighbor is a 'greedy' algorithm because it makes the locally cheapest choice at each step without looking ahead.",
    "In Sorted Edges on 5 vertices, if picking an edge closes a 3-vertex triangle, that edge must be skipped.",
    "A heuristic algorithm runs quickly in practice and finds a good tour, though it may not always find the absolute shortest tour.",
    "Applications of TSP include package delivery routing, microchip drilling, and DNA sequencing.",
    "K_5 has (5 - 1)! / 2 = 12 distinct Hamilton cycles, so Brute Force evaluates 12 tours.",
    "K_10 has (10 - 1)! / 2 = 181,440 distinct Hamilton cycles, making Brute Force slow but still feasible on a computer.",
    "K_20 has about 6 × 10^16 distinct Hamilton cycles, making Brute Force impractical even for fast computers.",
    "On a 4-city instance with weights A-B=10, A-C=15, A-D=20, B-C=35, B-D=25, C-D=30, the optimal tour is A-B-D-C-A with weight 80.",
    "Nearest Neighbor starting at A on that instance finds the optimal tour A-B-D-C-A (weight 80).",
    "Sorted Edges on that instance picks A-B (10), A-C (15), skips A-D (20), picks B-D (25), picks C-D (30), producing the optimal tour A-B-D-C-A (weight 80).",
    "In a 4-city instance with weights A-B=1, A-C=2, A-D=100, B-C=3, B-D=4, C-D=5, Nearest Neighbor starting at A produces A-B-C-D-A (weight 109) while the optimal is A-B-D-C-A (weight 12).",
    "Repetitive Nearest Neighbor on that instance tries all four starting points and finds the optimal tour (weight 12).",
    "In Sorted Edges, an edge that would close a 3-vertex triangle before all vertices are included must be skipped (premature sub-cycle rule).",
    "In Sorted Edges, an edge that would give a vertex degree 3 must be skipped (degree-3 rule).",
    "TSP is NP-hard: no polynomial-time algorithm is known for the exact solution.",
    "Brute Force guarantees the optimal tour but is too slow for n > 20; heuristics are fast but approximate.",
    "The number of distinct Hamilton cycles in K_n is (n - 1)!/2, which grows factorially.",
    "A delivery van visiting 5 customers and returning to the depot is a TSP on 5 vertices, with 12 distinct tours to check.",
    "A drill boring 20 holes on a circuit board is a TSP on 20 vertices, too large for brute force and requiring heuristics.",
    "The TSP tour must include the return edge from the last city back to the first; omitting it underestimates the total weight.",
    "Nearest Neighbor runs in O(n²) time, and Sorted Edges runs in O(n² log n) time (dominated by sorting the edges).",
    "Different starting points in Nearest Neighbor can produce different tours; Repetitive Nearest Neighbor tries all n starts and keeps the best.",
    "Assuming a heuristic always finds the optimal tour is a common error; only brute force guarantees optimality in this topic.",
    "The TSP is defined on a complete graph; if some edges are missing, the problem is the TSP with missing edges, which is different and often harder.",
  ],
};

export default topic;