// filename: combinations.ts

const topic = {
  id: "combinations",
  title: "Combinations",
  summary: "Count unordered selections using the combination formula nCr, distinguish combinations from permutations, and solve multi-group selection problems.",
  details: `
A combination is a selection of items where ORDER DOES NOT MATTER. Whether you pick Alice then Bob, or Bob then Alice, for a 2-person committee, it is the exact same committee.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE COMBINATION FORMULA (nCr)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The number of ways to choose r items from n distinct items without replacement and without regard to order is:

  C(n, r) = nCr = n! / [ r! × (n - r)! ]

Notice the relationship to permutations:
  nCr = nPr / r!
We divide by r! to remove the r! duplicate orderings of the same chosen group.

Useful Properties:
- nC0 = 1 and nCn = 1
- nC1 = n
- Symmetry: nCr = nC(n - r)  (choosing r items to include is the same as choosing n - r items to leave out!)

Worked Example:
How many 3-person committees can be formed from 10 people?
  10C3 = 10! / (3! × 7!) = (10 × 9 × 8) / (3 × 2 × 1) = 720 / 6 = 120 committees.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PERMUTATIONS VS. COMBINATIONS: HOW TO TELL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Ask yourself: "Does changing the order of the chosen items create a different outcome?"
- YES -> Permutation (nPr): rankings, President/VP, passwords, batting orders.
- NO  -> Combination (nCr): committees, lottery numbers, card hands, pizza toppings.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. COMBINING COMBINATIONS WITH THE MULTIPLICATION RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When selecting from multiple categories (e.g., men and women, or juniors and seniors), use nCr for each category and multiply the results.

Worked Example (Committee with Constraints):
From 6 women and 5 men, how many 4-person committees have exactly 2 women and 2 men?
- Choose 2 women from 6: 6C2 = (6 × 5) / 2 = 15
- Choose 2 men from 5: 5C2 = (5 × 4) / 2 = 10
- Total committees = 15 × 10 = 150.

Worked Example ("At Least" Problems):
From 6 women and 5 men, how many 4-person committees have AT LEAST 1 woman?
Use the complement (Total - All Men):
- Total 4-person committees from 11 people: 11C4 = 330
- Committees with 0 women (4 men): 5C4 = 5
- At least 1 woman = 330 - 5 = 325.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Use combinations when ORDER DOES NOT MATTER: nCr = n! / [r!(n - r)!].
- nCr is always smaller than or equal to nPr because it divides out the r! arrangements.
- For multi-group selections, multiply the combinations from each group.
- For "at least" problems, often it is fastest to subtract the unwanted cases from the total.
`,
  examples: [
    "Choosing 2 toppings from 8 available: 8C2 = (8 × 7) / 2 = 28.",
    "Number of 5-card poker hands from a 52-card deck: 52C5 = 2,598,960.",
    "By symmetry, 12C10 = 12C2 = (12 × 11) / 2 = 66.",
    "Choosing 3 seniors from 7 and 2 juniors from 5: 7C3 × 5C2 = 35 × 10 = 350 ways.",
    "Number of ways to pick 6 lottery numbers from 49: 49C6 = 13,983,816."
  ],
};

export default topic;
