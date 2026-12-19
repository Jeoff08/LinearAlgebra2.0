// filename: tree-diagrams-tables-and-outcomes.ts

const topic = {
  id: "tree-diagrams-tables-and-outcomes",
  title: "Tree Diagrams, Tables, and Outcomes",
  summary:
    "Organize and visualize all possible outcomes of multi-step experiments using sample spaces, systematic tables, and tree diagrams, read joint and marginal counts from two-way frequency tables, use outcome grids to count sums and patterns for two-dice experiments, and avoid the common errors that lead to missing or double-counted outcomes.",
  details: `
Before computing probabilities, we often need a clear picture of every possible outcome of an experiment. Tree diagrams and two-way tables are visual tools that ensure no outcome is missed or double-counted. This is the foundational topic of the probability sequence, because every probability calculation rests on a correct sample space. If the sample space is incomplete, the denominator of the probability is wrong, and the answer is wrong regardless of how carefully the rest of the calculation is done. If the sample space contains duplicates, the denominator is too large, and the answer is wrong in the other direction. Building the sample space correctly is therefore the first and most important step in any probability problem, and the visual tools in this topic are the most reliable way to do it.

The central concept is the sample space — the set of all possible outcomes of an experiment. The sample space is the foundation on which probability is built, because a probability is a fraction whose denominator is the size of the sample space and whose numerator is the number of outcomes in the event. The sample space must be complete (it must include every possible outcome) and non-redundant (it must not include any outcome twice). The two requirements are easy to state but easy to violate in practice, especially when the experiment has several stages or when the outcomes are described in more than one way.

The visual tools in this topic — tree diagrams, outcome grids, and two-way tables — are the answer to the completeness and non-redundancy problem. A tree diagram lays out the stages of a multi-stage experiment as levels of branches, and every path through the tree is one outcome. An outcome grid lays out the outcomes of a two-stage experiment as cells in a rectangle, and every cell is one outcome. A two-way table organizes real-world data into rows and columns with marginal totals, and every cell is a joint count. Each of these representations makes the sample space visible, and the visibility is what prevents outcomes from being missed or double-counted.

The topic also introduces the vocabulary that the rest of the probability sequence uses. An experiment is a repeatable procedure with an uncertain result. An outcome is a single possible result of the experiment. An event is a subset of the sample space — a collection of outcomes that share some property of interest. The probability of an event is the number of outcomes in the event divided by the number of outcomes in the sample space, provided the outcomes are equally likely. Every later topic — conditional probability, the addition rule, the multiplication rule, the binomial distribution — uses this vocabulary, so establishing it clearly at the start is essential.

This topic covers the definitions of experiment, outcome, sample space, and event; tree diagrams for sequential experiments and how to count outcomes from them; outcome grids for two-step experiments and how to read patterns such as sums; two-way frequency tables for survey data and how to read joint and marginal counts; the connection between these tools and probability calculations; and a set of common errors that produce incomplete or duplicated sample spaces.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. EXPERIMENTS, OUTCOMES, AND SAMPLE SPACES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Experiment: A repeatable procedure with an uncertain result (e.g., flipping two coins, rolling two dice).
- Outcome: A single possible result of an experiment (e.g., HT).
- Sample Space (S): The set of ALL possible outcomes.
  Example: Flipping two coins has sample space S = {HH, HT, TH, TT}, so n(S) = 4.
- Event (E): Any subset of the sample space (e.g., "getting at least one Head" = {HH, HT, TH}).

The four definitions form a coherent structure. The experiment is the process; the outcome is a single result of the process; the sample space is the collection of all possible outcomes; and the event is a collection of outcomes that share a property of interest. The probability of an event is then defined as the number of outcomes in the event divided by the number of outcomes in the sample space, provided the outcomes are equally likely. This is the theoretical probability formula from the basic concepts topic, and it is the formula that motivates the careful construction of the sample space.

The key property of the sample space is that it must be exhaustive and mutually exclusive. Exhaustive means that every possible outcome of the experiment is included; mutually exclusive means that no two outcomes describe the same result. The two properties are what make the sample space a valid basis for probability: if an outcome were missing, the denominator would be too small and the probabilities would be too large; if an outcome were duplicated, the denominator would be too large and the probabilities would be too small. The visual tools in this topic are designed to guarantee both properties.

The notation is worth mastering because it is used throughout probability. The sample space is denoted S, and its size is denoted n(S). An event is denoted E, and its size is denoted n(E). The probability of E is P(E) = n(E)/n(S), provided the outcomes are equally likely. The notation is compact and is used in every later topic, so becoming fluent with it early pays dividends.

Worked Example 1 (Sample space for two coins): List the sample space for flipping two fair coins, and count the outcomes in the event "at least one head."
- Sample space: S = {HH, HT, TH, TT}, so n(S) = 4.
- The event "at least one head" is E = {HH, HT, TH}, so n(E) = 3.
- P(E) = 3/4 = 0.75.

The example is the simplest possible illustration of the sample space. The two coins are distinguishable — the first coin and the second coin — so HT and TH are different outcomes, because the first coin is heads and second is tails in one, and the opposite in the other. Treating HT and TH as the same outcome would be an error, because the two coins are distinct physical objects, and the outcomes correspond to different results of the experiment. The sample space of 4 outcomes is the correct count, and the event "at least one head" contains 3 of them, so the probability is 3/4.

Worked Example 2 (Sample space for one die): List the sample space for rolling one fair six-sided die.
- S = {1, 2, 3, 4, 5, 6}, so n(S) = 6.
- The event "roll an even number" is E = {2, 4, 6}, so n(E) = 3.
- P(E) = 3/6 = 1/2.

The single-die example is the simplest possible sample space. The six outcomes are the six faces, and each has probability 1/6 if the die is fair. The event "roll an even number" contains 3 outcomes, so its probability is 3/6 = 1/2. The example shows that the sample space does not need to be large or complicated to be useful; even the simplest experiments benefit from an explicit list of the possible outcomes.

Worked Example 3 (Sample space for two dice): List the sample space for rolling two fair six-sided dice, and count the outcomes in the event "the sum is 7."
- The sample space is all 36 ordered pairs (d1, d2), where d1 and d2 are each in {1, 2, 3, 4, 5, 6}, so n(S) = 36.
- The event "sum is 7" is E = {(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)}, so n(E) = 6.
- P(sum is 7) = 6/36 = 1/6.

The two-dice example is the first case where the sample space is large enough that listing it is tedious but still feasible. The key insight is that the two dice are distinguishable — the first die and the second die — so the outcome (1,6) is different from (6,1), and both are included in the event "sum is 7." The sample space has 6 × 6 = 36 outcomes, and the event has 6 of them, giving a probability of 1/6. The example is worth studying because it shows why the two-dice sum is most likely to be 7: there are more ways to make 7 than any other sum, and the next section's outcome grid makes this pattern visible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. TREE DIAGRAMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A tree diagram branches out step by step. Each path from the root (start) to a leaf (end) represents one complete outcome in the sample space.

A tree diagram is the natural visual tool for a sequential experiment — an experiment that is carried out in stages. Each stage is a level of the tree, each possible result of that stage is a branch, and the branches from one level to the next represent the ways the experiment can unfold. The paths from the root to the leaves are the complete outcomes, and the number of paths is the size of the sample space. The tree is particularly valuable when later stages depend on earlier choices, because the branches at each level can reflect the current state of the experiment.

The tree is also valuable because it makes the multiplication rule for counting visible. If each stage has a fixed number of branches, the number of paths is the product of the branch counts, which is exactly the multiplication rule. If the number of branches changes from stage to stage — as it does without replacement — the tree shows the changing counts directly. In either case, the tree is a faithful picture of the experiment, and every outcome in the sample space appears exactly once as a path.

The structure of a tree diagram is worth reading carefully. The root is the start of the experiment, before any choices have been made. The first level of branches corresponds to the first stage of the experiment, with one branch per possible outcome at that stage. The second level of branches corresponds to the second stage, with one branch per possible outcome given the result of the first stage. The leaves at the far right are the complete outcomes, and the path to each leaf is the sequence of choices that produced that outcome. Counting the leaves gives n(S), and identifying the leaves that belong to the event gives n(E).

Worked Example 4 (Three coin flips): A coin is flipped 3 times. Construct the tree diagram and list the sample space.
- Level 1: 2 branches (H, T).
- Level 2: 2 branches from each first-level branch (H, T).
- Level 3: 2 branches from each second-level branch (H, T).
- Total paths: 2 × 2 × 2 = 8.
- Sample space: S = {HHH, HHT, HTH, HTT, THH, THT, TTH, TTT}.

The three-coin example is the standard illustration of a tree diagram. The tree has three levels, each with 2 branches, so there are 8 paths and 8 outcomes. The paths are listed in the sample space, and each is a distinct sequence of heads and tails. The tree makes it clear that all 8 outcomes are equally likely if the coin is fair, because each level has 2 equally likely branches, and the paths have probability 1/8 each. The example also shows how the tree supports counting: from the list, we can immediately identify the outcomes with exactly 2 heads ({HHT, HTH, THH}, 3 outcomes), the outcomes with all tails ({TTT}, 1 outcome), and any other pattern of interest.

Worked Example 5 (Coin and die): A coin is flipped and a die is rolled. Construct the tree diagram and count the outcomes.
- Level 1 (coin): 2 branches (H, T).
- Level 2 (die): 6 branches from each first-level branch (1, 2, 3, 4, 5, 6).
- Total paths: 2 × 6 = 12.
- Sample space: S = {H1, H2, H3, H4, H5, H6, T1, T2, T3, T4, T5, T6}.

The coin-and-die example shows the tree applied to an experiment with two different kinds of stages. The first stage has 2 branches, the second has 6, and the total number of outcomes is 2 × 6 = 12. The tree makes the structure of the experiment visible: the coin determines which half of the tree is taken, and the die determines which leaf within that half is reached. The sample space is the 12 combinations of a coin result and a die result, and each has probability 1/12 if both the coin and the die are fair.

Worked Example 6 (Two marbles without replacement): A bag contains 3 marbles, colored Red, Blue, and Green. Two marbles are drawn without replacement. Construct the tree diagram and count the outcomes.
- Level 1 (first draw): 3 branches (R, B, G).
- Level 2 (second draw): 2 branches from each first-level branch, because the drawn marble is not replaced.
- Total paths: 3 × 2 = 6.
- Sample space: S = {RB, RG, BR, BG, GR, GB}, where the first letter is the first draw and the second is the second draw.

The marble example shows the tree applied to an experiment without replacement, where the number of branches at the second level depends on the first draw. After drawing one marble, only 2 remain, so each first-level branch splits into 2 second-level branches. The total number of outcomes is 3 × 2 = 6. The sample space is the 6 ordered pairs of distinct marbles, and the example is worth studying because it shows the tree handling a changing number of choices at each level — something the multiplication rule handles as well, but the tree makes the reasoning visible.

Worked Example 7 (Counting from the tree): Using the three-coin tree from Worked Example 4, count the outcomes in the event "exactly 1 tail."
- The tree has 8 paths.
- The event "exactly 1 tail" corresponds to the paths with 2 heads and 1 tail: HHT, HTH, THH.
- n(E) = 3, so P(E) = 3/8.

The example shows the tree being used for counting, not just for listing. Once the 8 paths are laid out, the event is identified by scanning the list for the paths that satisfy the condition, and the count is 3. The probability follows immediately. The example is worth studying because it shows the tree as a counting device as well as a listing device: the paths are the outcomes, the event is a subset of paths, and the count is the size of that subset.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. OUTCOME TABLES (GRIDS) FOR TWO-STEP EXPERIMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When an experiment has exactly two steps, a rectangular table (grid) is even cleaner than a tree diagram.

An outcome grid is the two-dimensional version of the tree. It is used when the experiment has exactly two stages, each with a fixed number of outcomes. The rows of the grid represent the outcomes of the first stage, the columns represent the outcomes of the second stage, and each cell of the grid represents one complete outcome — the combination of a row result and a column result. The grid has (number of rows) × (number of columns) cells, which matches the multiplication rule, and every cell is one outcome of the sample space.

The advantage of the grid is that it makes the sample space visible at a glance, without drawing branches. The two-dice experiment is the standard application: the first die is the row, the second die is the column, and the 6 × 6 grid has 36 cells, one for each ordered pair of results. Reading the grid is easy, and the same grid can be used to answer many different probability questions, because the cells are the same outcomes regardless of the question. Writing the sum of the two dice in each cell produces a "sum grid" from which the probabilities of various sums can be read directly.

The grid is also useful for other two-stage experiments. Two coins can be represented by a 2 × 2 grid; a coin and a die by a 2 × 6 grid; a red die and a blue die by a 6 × 6 grid; a first draw and a second draw from a small set by a grid whose second-stage cells depend on the first-stage choice. The grid is the cleanest representation whenever the experiment has exactly two stages, and it is the standard way to present the two-dice sample space.

Worked Example 8 (Two-dice grid): Construct the 6 × 6 outcome grid for rolling two dice, and use it to count the outcomes for various sums.
- Rows: die 1 (1–6). Columns: die 2 (1–6).
- Total cells: 36.
- Sum grid (each cell shows d1 + d2):
  - 2: 1 way (1+1).
  - 3: 2 ways (1+2, 2+1).
  - 4: 3 ways (1+3, 2+2, 3+1).
  - 5: 4 ways (1+4, 2+3, 3+2, 4+1).
  - 6: 5 ways (1+5, 2+4, 3+3, 4+2, 5+1).
  - 7: 6 ways (1+6, 2+5, 3+4, 4+3, 5+2, 6+1).
  - 8: 5 ways (2+6, 3+5, 4+4, 5+3, 6+2).
  - 9: 4 ways (3+6, 4+5, 5+4, 6+3).
  - 10: 3 ways (4+6, 5+5, 6+4).
  - 11: 2 ways (5+6, 6+5).
  - 12: 1 way (6+6).
- The counts rise from 1 at sum 2 to 6 at sum 7 and then fall symmetrically to 1 at sum 12.

The two-dice grid is the most important illustration of the outcome-table technique. The counts of the sums form a symmetric pattern: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, which sums to 36. The peak at sum 7 is the reason 7 is the most likely sum: there are more ways to make 7 than any other total. The symmetry of the pattern reflects the symmetry of the dice: the sum s and the sum 14  s have the same number of ways, because reflecting both dice (d → 7  d) maps one sum to the other. The grid makes this pattern visible, and the pattern is the basis for all the classic two-dice probability problems.

Worked Example 9 (Two-dice event): Using the grid, find the probability that the sum of two dice is at least 10.
- Sum 10: 3 ways.
- Sum 11: 2 ways.
- Sum 12: 1 way.
- Total favorable: 3 + 2 + 1 = 6 ways.
- P(sum ≥ 10) = 6/36 = 1/6.

The example shows the grid being used to answer a range question. The event "sum at least 10" is the union of three specific sums (10, 11, 12), which are mutually exclusive, so their counts add. The total of 6 favorable outcomes out of 36 gives a probability of 1/6. The example is worth studying because it shows the grid as a tool for range questions, not just for single sums. The same approach applies to any range: count the favorable cells and divide by 36.

Worked Example 10 (Two-coin grid): Construct the 2 × 2 grid for flipping two coins.
- Rows: coin 1 (H, T). Columns: coin 2 (H, T).
- Cells: HH, HT, TH, TT.
- Each cell has probability 1/4 if both coins are fair.
- P(at least one head) = 3/4, because 3 of the 4 cells contain at least one head.

The two-coin grid is the simplest possible grid, and it is a useful reminder that the grid does not need to be large to be useful. The 2 × 2 grid makes the 4 outcomes visible, and the probabilities follow directly. The grid is also useful for showing the difference between the outcomes and the events: the 4 cells are the outcomes, and the event "at least one head" is the 3 cells that contain an H. The distinction between outcomes and events is a common source of confusion, and the grid makes it visible.

Worked Example 11 (Coin-and-die grid): Construct the 2 × 6 grid for flipping a coin and rolling a die, and find P(heads and an even number).
- Rows: coin (H, T). Columns: die (1–6).
- Total cells: 12.
- Favorable cells: (H, 2), (H, 4), (H, 6) — 3 cells.
- P(heads and even) = 3/12 = 1/4.

The coin-and-die grid shows the grid applied to two experiments with different numbers of outcomes. The 2 × 6 grid has 12 cells, and the event "heads and even" corresponds to 3 of them, so the probability is 3/12 = 1/4. The example is worth studying because it shows that the grid can handle experiments with different-sized stages, and it shows how the multiplication principle and the probability calculation work together: the coin and die are independent, so P(heads and even) = P(heads) × P(even) = (1/2) × (1/2) = 1/4, which matches the count from the grid.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. TWO-WAY FREQUENCY TABLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two-way (contingency) tables summarize real-world survey data across two categorical variables, with row totals, column totals, and a grand total.

A two-way table is the outcome grid applied to real-world data. The rows represent one categorical variable, the columns represent another, and each cell contains the count of individuals (or items) that fall into that combination of categories. The row totals and column totals are called marginal totals because they appear in the margins of the table, and the grand total is the sum of all cells. The table is the standard way to present survey data, because it makes the joint distribution and the marginal distributions visible at a glance.

The two-way table is the natural bridge between the sample-space topics and the conditional-probability topic. The joint counts in the cells are the sizes of intersections of events (for example, the count of students who prefer dogs), the marginal totals are the sizes of individual events, and the grand total is the size of the sample space. Conditional probabilities can be read directly from the table: the probability that a randomly chosen person prefers dogs given that they are an adult is the count of adults who prefer dogs divided by the total number of adults, which is the dog-preference cell divided by the adult row total. The table is therefore the most useful single tool for organizing conditional-probability problems, and building one from a problem statement is often the first step in solving the problem.

The structure of a two-way table is worth describing explicitly. The rows are the categories of the first variable, and the last row is the "total" row with the column totals. The columns are the categories of the second variable, and the last column is the "total" column with the row totals. The bottom-right cell is the grand total, which is the sum of all row totals and the sum of all column totals. Every cell in the body of the table is a joint count, and the marginal totals are the sums of the joint counts along each row or column.

Worked Example 12 (Pet preference survey): A survey of 100 people records whether they are students or adults and whether they prefer dogs or cats. The results are:
- Students: 30 dogs, 20 cats (row total 50).
- Adults: 40 dogs, 10 cats (row total 50).
- Column totals: 70 dogs, 30 cats. Grand total: 100.
Use the table to find P(student), P(dog), and P(student and dog).
- P(student) = 50/100 = 0.50.
- P(dog) = 70/100 = 0.70.
- P(student and dog) = 30/100 = 0.30.

The example shows the table being used to read marginal and joint probabilities. The marginal probability of being a student is the student row total divided by the grand total, which is 50/100 = 0.50. The marginal probability of preferring dogs is the dog column total divided by the grand total, which is 70/100 = 0.70. The joint probability of being a student who prefers dogs is the cell count divided by the grand total, which is 30/100 = 0.30. The three probabilities illustrate the two kinds of information the table contains: the margins describe each variable separately, and the cells describe the variables together.

Worked Example 13 (Conditional probability from a two-way table): Using the pet preference table, find P(dog | adult) and P(adult | dog).
- P(dog | adult) = (adults who prefer dogs) / (total adults) = 40/50 = 0.80.
- P(adult | dog) = (adults who prefer dogs) / (total dog-preferrers) = 40/70 ≈ 0.571.
- The two conditional probabilities are different, even though they use the same cell in the numerator.

The example shows how the two-way table is used for conditional probability. The conditional probability P(dog | adult) conditions on being an adult, so the denominator is the adult row total (50), and the numerator is the adults-who-prefer-dogs cell (40), giving 0.80. The conditional probability P(adult | dog) conditions on preferring dogs, so the denominator is the dog column total (70), and the numerator is the same cell (40), giving about 0.571. The two probabilities are different because they condition on different events, and the table makes the difference visible by showing which marginal total is the denominator in each case. This asymmetry is the same one discussed in the conditional-probability topic, and the two-way table is the standard tool for keeping it straight.

Worked Example 14 (Reconstructing a two-way table): A survey of 200 people finds that 120 own a car, 80 own a bike, and 40 own both. Construct the full two-way table.
- Car and bike: 40.
- Car only: 120 - 40 = 80.
- Bike only: 80 - 40 = 40.
- Neither: 200 - (80 + 40 + 40) = 40.
- Table:
  - Car and bike: 40; car only: 80; total car: 120.
  - Bike only: 40; neither: 40; total no car: 80.
  - Total bike: 80; total no bike: 120; grand total: 200.

The example shows how to reconstruct the full table from the marginal counts and the overlap. The key step is to compute the "only" cells by subtracting the overlap from each marginal, and then to compute the "neither" cell by subtracting the union from the grand total. The reconstructed table is then the basis for any probability calculation: each cell divided by the grand total gives a joint probability, each row or column total divided by the grand total gives a marginal probability, and any conditional probability is a cell divided by the appropriate marginal. The ability to reconstruct the table from partial information is a valuable skill, because real-world data is often reported in fragments.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CONNECTING THE TOOLS TO PROBABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three visual tools — trees, grids, and two-way tables — are not ends in themselves. They are the scaffolding on which probability calculations are built, and each one connects directly to the probability formula P(E) = n(E)/n(S).

The tree diagram gives both n(S) and n(E). The number of leaves is n(S), and the number of leaves that satisfy the event condition is n(E). The probability is the ratio. When the branches have unequal probabilities, the tree gives the probabilities directly: the probability of a path is the product of the branch probabilities along the path, and the probability of an event is the sum of the probabilities of the paths in the event. This is the tree-diagram form of the multiplication and addition rules, and it is the most natural way to handle sequential experiments with unequal probabilities.

The outcome grid gives n(S) as the number of cells and n(E) as the number of favorable cells. The probability is the ratio. The grid is the fastest tool for two-stage experiments with equally likely outcomes, because the cells can be counted directly without listing them. The two-dice sum grid is the classic example: the number of ways to make each sum is read from the grid, and the probabilities follow by dividing by 36.

The two-way table gives n(S) as the grand total, n(E) as the sum of the cells that satisfy the event, and the conditional probabilities as cell counts divided by row or column totals. The table is the most flexible of the three tools, because it can represent data with unequal category sizes and because it supports all of the conditional-probability calculations. It is also the tool that connects most directly to real-world applications, because survey data is almost always reported in tabular form.

Worked Example 15 (Tree with unequal probabilities): A bag has 3 red and 2 blue marbles. Two are drawn without replacement. Use a tree to find P(two reds).
- First draw: red with probability 3/5, blue with probability 2/5.
- If red first: second draw is red with probability 2/4, blue with probability 2/4.
- If blue first: second draw is red with probability 3/4, blue with probability 1/4.
- P(red, red) = (3/5) × (2/4) = 6/20 = 3/10 = 0.30.

The example shows the tree applied with unequal probabilities at each branch. The first draw is red with probability 3/5, and given that, the second draw is red with probability 2/4, because one red has been removed. The product of the branch probabilities along the red-red path is 3/10, which is the probability of drawing two reds. The example illustrates the tree's unique advantage: it handles unequal branch probabilities naturally, because each branch is labeled with its own probability, and the path probability is the product of the branch probabilities. This is the standard tool for dependent events, and it is the natural precursor to the general multiplication rule.

Worked Example 16 (Grid and probability): Using the two-dice grid, find P(sum is 5 or 9).
- Sum 5: 4 ways.
- Sum 9: 4 ways.
- Total favorable: 8 ways.
- P(sum is 5 or 9) = 8/36 = 2/9.

The example shows the grid used to answer a question about two specific sums. The event "sum is 5 or 9" is the union of two mutually exclusive sums, so the counts add. The result is 8/36 = 2/9. The example is worth studying because it shows the grid as a tool for combining multiple conditions, and it shows the connection to the addition rule: the two sums are mutually exclusive, so their probabilities add without any overlap adjustment.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and they come from incomplete sample spaces, duplicated outcomes, or confusion between the different representations.

• Treating distinguishable outcomes as identical. Flipping two coins produces HH, HT, TH, TT — four outcomes, not three — because the coins are distinct and HT is different from TH. Treating HT and TH as the same outcome produces a sample space of 3 and a wrong probability.

• Treating indistinguishable objects as distinguishable. In some problems, the objects are genuinely identical (for example, two identical coins, or two identical dice), and counting the distinguishable arrangements would overcount. The problem statement usually makes this clear, but the assumption should be checked.

• Forgetting one of the paths in a tree diagram. A tree diagram is only as good as its completeness. Every branch at every level must be drawn, and the number of paths must match the multiplication-rule count. A missing branch is a missing outcome, and the probability is wrong.

• Using the wrong level of the tree for the event. The event is a property of the complete paths, not of individual branches. Counting at the wrong level — for example, counting first-level branches instead of complete paths — produces a wrong count.

• Miscounting the cells of an outcome grid. The grid has (rows) × (columns) cells, and every cell is one outcome. A missing cell or a double-counted cell produces a wrong denominator.

• Confusing the sum grid with the outcome grid. The outcome grid has one cell per outcome; the sum grid has the sum written in each cell. The number of outcomes with a given sum is the number of cells containing that sum, not the sum itself. This confusion is common and produces nonsense probabilities.

• Reading the wrong marginal from a two-way table. The conditional probability P(A | B) uses the row or column total for B as the denominator, not the grand total and not the other marginal. Reading the wrong marginal produces a wrong probability.

• Misinterpreting the direction of a conditional probability. P(A | B) and P(B | A) are different probabilities, and they use different denominators from the table. The direction of the condition determines which marginal is the denominator, and the two probabilities can be very different.

Every one of these errors disappears if the sample space is built explicitly and completely before any probability is computed, and if the structure of the experiment (number of stages, distinguishability of objects, with or without replacement) is identified before choosing the representation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• The sample space S lists every possible outcome of an experiment. The sample space must be complete (no missing outcomes) and non-redundant (no duplicated outcomes), and its size n(S) is the denominator of the probability.

• Tree diagrams are ideal for 2, 3, or more sequential steps, especially when choices change at each step. Each path from root to leaf is one outcome, the number of paths is n(S), and the number of paths satisfying the event is n(E).

• Outcome grids neatly display all pairs for two-step experiments like rolling two dice. The grid has (rows) × (columns) cells, and each cell is one outcome. The sum grid shows the distribution of sums directly.

• Two-way tables organize real data into rows and columns with marginal and grand totals. The cells are joint counts, the margins are individual-variable totals, and conditional probabilities are cells divided by the appropriate margin.

• The three tools are different representations of the same information. The tree is best for sequential experiments with changing choices; the grid is best for exactly two stages; the two-way table is best for real-world data with categorical variables.

• The probability of an event is n(E)/n(S), where n(E) is the number of outcomes in the event and n(S) is the number of outcomes in the sample space. Every visual tool in this topic is a way of computing these two numbers.

• Distinguishability matters. Two coins are distinguishable, so HT and TH are different outcomes; two identical coins (if genuinely identical) would produce a 3-outcome sample space. The problem statement is the authority on which case applies.

• The tree diagram with unequal branch probabilities is the standard tool for dependent events. The probability of a path is the product of the branch probabilities, and the probability of an event is the sum of the probabilities of the paths in the event.

• The two-way table is the standard tool for conditional probability. The conditional probability P(A | B) is the count of A-and-B divided by the count of B, which is a cell divided by a row or column total.

• Building the sample space correctly is the first and most important step in any probability problem. The visual tools in this topic are the most reliable way to do it, and the discipline of building them explicitly is the best defense against the common errors.
`,
  examples: [
    "Sample space for rolling one 6-sided die: S = {1, 2, 3, 4, 5, 6}, with n(S) = 6.",
    "A tree diagram for tossing a coin and rolling a die has 2 × 6 = 12 branches.",
    "In a 6×6 two-dice table, there are 4 ways to roll a sum of 5: (1,4), (2,3), (3,2), (4,1).",
    "Flipping 3 coins produces 8 outcomes; 3 of them have exactly one Tail: {HHT, HTH, THH}.",
    "Drawing 2 marbles without replacement from {Red, Blue, Green} yields 3 × 2 = 6 ordered outcomes in a tree diagram.",
    "Two coins: S = {HH, HT, TH, TT}, and P(at least one head) = 3/4.",
    "Two dice: 36 ordered pairs, and P(sum is 7) = 6/36 = 1/6.",
    "Three coins: 8 paths in the tree, and P(exactly 2 heads) = 3/8.",
    "Coin and die: 12 outcomes, and P(heads and even) = 3/12 = 1/4.",
    "Two-dice sum distribution: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 (sum 36).",
    "Two-dice P(sum ≥ 10) = (3 + 2 + 1)/36 = 6/36 = 1/6.",
    "Two-dice P(sum is 5 or 9) = (4 + 4)/36 = 8/36 = 2/9.",
    "Pet preference table: 30 students and 40 adults prefer dogs out of 100 people → P(student and dog) = 0.30, P(dog) = 0.70.",
    "Conditional from the pet table: P(dog | adult) = 40/50 = 0.80, while P(adult | dog) = 40/70 ≈ 0.571.",
    "Reconstructed table: 120 car owners, 80 bike owners, 40 both, 200 total → car only 80, bike only 40, neither 40.",
    "Tree with unequal probabilities: 3 red and 2 blue, two draws without replacement → P(two reds) = (3/5)(2/4) = 3/10.",
    "A 2 × 3 grid for a coin and a 3-sided die has 6 cells, each with probability 1/6.",
    "Distinguishability error: treating HT and TH as one outcome gives n(S) = 3 for two coins, which is wrong; the correct n(S) is 4.",
    "Sum-grid error: the number of ways to make a sum is the number of cells containing that sum, not the sum itself.",
    "Conditional-direction error: P(dog | adult) = 40/50, not 40/70; the denominator is the conditioning event's total.",
  ],
};

export default topic;