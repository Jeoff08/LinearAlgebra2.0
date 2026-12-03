// filename: permutations.ts

const topic = {
  id: "permutations",
  title: "Permutations",
  summary: "Learn how to count ordered arrangements using factorials, the permutation formula nPr, and permutations with identical items.",
  details: `
A permutation is an arrangement of items in a specific ORDER. Whenever order matters—such as race rankings, officer elections (President, VP, Secretary), or letter arrangements—we use permutations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. FACTORIALS (n!)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For any positive integer n, n factorial (written n!) is the product of all positive integers from n down to 1:

  n! = n × (n - 1) × (n - 2) × ... × 2 × 1

Special definition: 0! = 1.

Examples:
- 4! = 4 × 3 × 2 × 1 = 24
- 5! = 5 × 4 × 3 × 2 × 1 = 120
- 6! = 720

The number of ways to arrange ALL n distinct items in a row is n!.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PERMUTATIONS OF r ITEMS FROM n DISTINCT ITEMS (nPr)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When choosing and arranging r items out of n distinct items (without repetition), the number of permutations is:

  P(n, r) = nPr = n! / (n - r)!

Worked Examples:
1. A club has 10 members. In how many ways can they elect a President, Vice President, and Treasurer?
   Order matters (different offices), so r = 3, n = 10:
   10P3 = 10! / (10 - 3)! = 10! / 7! = 10 × 9 × 8 = 720 ways.

2. In a 8-runner race, how many ways can gold, silver, and bronze medals be awarded?
   8P3 = 8 × 7 × 6 = 336 ways.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. PERMUTATIONS WITH REPEATED (IDENTICAL) ITEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
If a collection of n items contains identical (indistinguishable) items—say n1 of one kind, n2 of another, ..., nk of another—then the number of distinct arrangements is:

  n! / (n1! × n2! × ... × nk!)

Worked Example:
How many distinct ways can the letters in MISSISSIPPI be arranged?
- Total letters: n = 11
- M: 1, I: 4, S: 4, P: 2
- Distinct arrangements = 11! / (1! × 4! × 4! × 2!)
  = 39,916,800 / (1 × 24 × 24 × 2) = 39,916,800 / 1,152 = 34,650.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Use permutations when ORDER MATTERS (rankings, titles, codes, sequences).
- Arranging all n distinct items: n! ways.
- Arranging r of n distinct items: nPr = n! / (n - r)!.
- Arranging n items with duplicates: divide n! by the factorials of each duplicate group's count.
`,
  examples: [
    "6! = 6 × 5 × 4 × 3 × 2 × 1 = 720.",
    "Arranging 7 runners into 1st, 2nd, and 3rd place: 7P3 = 7 × 6 × 5 = 210 ways.",
    "5P5 = 5! / 0! = 120 / 1 = 120.",
    "Distinct rearrangements of the word APPLE (5 letters, two P's): 5! / 2! = 120 / 2 = 60.",
    "Distinct rearrangements of BANANA (6 letters, 3 A's, 2 N's): 6! / (3! × 2!) = 720 / 12 = 60."
  ],
};

export default topic;
