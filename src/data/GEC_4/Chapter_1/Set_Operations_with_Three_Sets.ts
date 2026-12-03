// filename: set-operations-with-three-sets.ts

const topic = {
  id: "set-operations-with-three-sets",
  title: "Set Operations with Three Sets",
  summary: "Evaluate compound expressions with three sets using order of operations, label all 8 regions of a three-circle Venn diagram, and solve three-set survey problems.",
  details: `
When three sets A, B, and C overlap inside a universal set U, their Venn diagram divides U into EIGHT distinct regions. Working systematically from the inside out makes even complex three-set problems easy to solve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. ORDER OF OPERATIONS FOR SET EXPRESSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Just like arithmetic, set expressions follow an order of operations:
1. Evaluate inside parentheses ( ) first.
2. Apply complements ' next.
3. Evaluate intersections ∩ and unions ∪ from left to right (use parentheses when mixing ∩ and ∪!).

Worked Example:
Let U = {1, 2, 3, 4, 5, 6, 7, 8}, A = {1, 2, 3, 4}, B = {2, 4, 6, 8}, C = {3, 4, 5, 6}.
Find (A ∪ B) ∩ C':
- Step 1: A ∪ B = {1, 2, 3, 4, 6, 8}
- Step 2: C' = {1, 2, 7, 8}
- Step 3: (A ∪ B) ∩ C' = {1, 2, 8}.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE 8 REGIONS OF A THREE-SET VENN DIAGRAM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Three overlapping circles A, B, C partition U into 8 regions:
1. A ∩ B ∩ C (center: in all three)
2. (A ∩ B) - C (in A and B, not C)
3. (A ∩ C) - B (in A and C, not B)
4. (B ∩ C) - A (in B and C, not A)
5. A only: A - (B ∪ C)
6. B only: B - (A ∪ C)
7. C only: C - (A ∪ B)
8. Outside all three: (A ∪ B ∪ C)'

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SOLVING THREE-SET SURVEY PROBLEMS (INSIDE-OUT METHOD)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Always fill the Venn diagram from the CENTER OUTWARD!

Worked Example:
100 commuters were surveyed about using Bus (B), Train (T), and Car (C):
- 5 use all three (B ∩ T ∩ C)
- 12 use Bus and Train
- 15 use Bus and Car
- 10 use Train and Car
- 45 total use Bus
- 38 total use Train
- 32 total use Car

Step 1 (Center): B ∩ T ∩ C = 5.
Step 2 (Two-way overlaps minus center):
- Bus & Train only: 12 - 5 = 7
- Bus & Car only: 15 - 5 = 10
- Train & Car only: 10 - 5 = 5
Step 3 (Single-circle "only" regions):
- Bus only: 45 - (5 + 7 + 10) = 23
- Train only: 38 - (5 + 7 + 5) = 21
- Car only: 32 - (5 + 10 + 5) = 12
Step 4 (Outside all three):
- Total inside circles = 5 + 7 + 10 + 5 + 23 + 21 + 12 = 83
- Neither Bus, Train, nor Car = 100 - 83 = 17.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. INCLUSION-EXCLUSION FOR THREE SETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  n(A ∪ B ∪ C) = n(A) + n(B) + n(C) - n(A ∩ B) - n(A ∩ C) - n(B ∩ C) + n(A ∩ B ∩ C)

Checking our example: 45 + 38 + 32 - 12 - 15 - 10 + 5 = 83!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Evaluate parentheses first, then complements, then ∩ / ∪.
- Three overlapping sets create 8 regions in a Venn diagram.
- Fill survey Venn diagrams from the innermost triple intersection outward, subtracting overlaps at each step.
- Verify totals with the three-set Inclusion-Exclusion formula.
`,
  examples: [
    "If A = {1,2,3}, B = {2,3,4}, C = {3,4,5}, then A ∩ B ∩ C = {3}.",
    "For those same sets, (A ∪ B) ∩ C = {1,2,3,4} ∩ {3,4,5} = {3, 4}.",
    "If 18 people like both coffee and tea, and 6 like coffee, tea, and juice, then 18 - 6 = 12 like coffee and tea ONLY.",
    "Using Inclusion-Exclusion with n(A)=30, n(B)=25, n(C)=20, pairwise overlaps 8, 7, 6, and triple overlap 3: 30+25+20-8-7-6+3 = 57.",
    "The region outside all three circles represents (A ∪ B ∪ C)' = A' ∩ B' ∩ C'."
  ],
};

export default topic;
