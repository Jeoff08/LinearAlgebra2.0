// filename: tree-diagrams-tables-and-outcomes.ts

const topic = {
  id: "tree-diagrams-tables-and-outcomes",
  title: "Tree Diagrams, Tables, and Outcomes",
  summary: "Organize and visualize all possible outcomes of multi-step experiments using sample spaces, systematic tables, and tree diagrams.",
  details: `
Before computing probabilities, we often need a clear picture of every possible outcome of an experiment. Tree diagrams and two-way tables are visual tools that ensure no outcome is missed or double-counted.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. EXPERIMENTS, OUTCOMES, AND SAMPLE SPACES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Experiment: A repeatable procedure with an uncertain result (e.g., flipping two coins, rolling two dice).
- Outcome: A single possible result of an experiment (e.g., HT).
- Sample Space (S): The set of ALL possible outcomes.
  Example: Flipping two coins has sample space S = {HH, HT, TH, TT}, so n(S) = 4.
- Event (E): Any subset of the sample space (e.g., "getting at least one Head" = {HH, HT, TH}).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. TREE DIAGRAMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A tree diagram branches out step by step. Each path from the root (start) to a leaf (end) represents one complete outcome in the sample space.

Example: Flipping a coin 3 times.
- Start -> H or T (2 branches)
- From each -> H or T (4 branches)
- From each -> H or T (8 branches)
Listing the 8 paths gives S = {HHH, HHT, HTH, HTT, THH, THT, TTH, TTT}.
From this tree, we can immediately count:
- Outcomes with exactly 2 Heads: {HHT, HTH, THH} -> 3 outcomes.
- Outcomes with all Tails: {TTT} -> 1 outcome.

Tree diagrams also work when later branches depend on earlier choices (without replacement) or have unequal probabilities!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. OUTCOME TABLES (GRIDS) FOR TWO-STEP EXPERIMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When an experiment has exactly two steps, a rectangular table (grid) is even cleaner than a tree diagram.

Example: Rolling two 6-sided dice (Die 1 as rows 1–6, Die 2 as columns 1–6).
- The table has 6 × 6 = 36 cells, each representing a pair (Die 1, Die 2).
- Looking along diagonals of the sum table:
  - Sum = 2: (1,1) -> 1 way
  - Sum = 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) -> 6 ways (most likely sum!)
  - Sum = 12: (6,6) -> 1 way.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. TWO-WAY FREQUENCY TABLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Two-way (contingency) tables summarize real-world survey data across two categorical variables, with row totals, column totals, and a grand total.

Example (Pet Preference by Grade):
- Students: 30 Dogs, 20 Cats (Total = 50)
- Adults: 40 Dogs, 10 Cats (Total = 50)
- Column Totals: 70 Dogs, 30 Cats; Grand Total = 100.
From this table, you can easily read joint counts (e.g., 40 Adults prefer Dogs) and marginal totals (e.g., 70 total prefer Dogs).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- The sample space S lists every possible outcome of an experiment.
- Tree diagrams are ideal for 2, 3, or more sequential steps, especially when choices change at each step.
- Outcome grids neatly display all pairs for two-step experiments like rolling two dice.
- Two-way tables organize real data into rows and columns with marginal and grand totals.
`,
  examples: [
    "Sample space for rolling one 6-sided die: S = {1, 2, 3, 4, 5, 6}, with n(S) = 6.",
    "A tree diagram for tossing a coin and rolling a die has 2 × 6 = 12 branches.",
    "In a 6×6 two-dice table, there are 4 ways to roll a sum of 5: (1,4), (2,3), (3,2), (4,1).",
    "Flipping 3 coins produces 8 outcomes; 3 of them have exactly one Tail: {HHT, HTH, THH}.",
    "Drawing 2 marbles without replacement from {Red, Blue, Green} yields 3 × 2 = 6 ordered outcomes in a tree diagram."
  ],
};

export default topic;
