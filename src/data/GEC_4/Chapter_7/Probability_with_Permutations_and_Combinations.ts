// filename: probability-with-permutations-and-combinations.ts

const topic = {
  id: "probability-with-permutations-and-combinations",
  title: "Probability with Permutations and Combinations",
  summary: "Compute exact probabilities for large sample spaces—such as lotteries, card hands, and committee selections—using nPr and nCr.",
  details: `
When a sample space has thousands or millions of equally likely outcomes, listing them is impossible. Instead, we use permutations (nPr) or combinations (nCr) to count both the favorable outcomes n(E) and the total outcomes n(S), then divide:

  P(E) = n(E) / n(S)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PROBABILITY USING COMBINATIONS (ORDER DOES NOT MATTER)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Most selection problems (card hands, lotteries, committees, defective item sampling) use combinations.

Worked Example 1 (Committee Selection):
A club has 7 women and 5 men (12 total). A 3-person committee is chosen at random. What is the probability that all 3 are women?
- Total ways to choose 3 from 12: n(S) = 12C3 = 220.
- Ways to choose 3 women from 7: n(E) = 7C3 = 35.
- P(all 3 women) = 35 / 220 = 7 / 44 ≈ 0.159 (15.9%).

Worked Example 2 (Mixed Committee):
Using the same club (7 women, 5 men), what is the probability a random 3-person committee has 2 women and 1 man?
- n(E) = 7C2 × 5C1 = 21 × 5 = 105.
- n(S) = 12C3 = 220.
- P(2W, 1M) = 105 / 220 = 21 / 44 ≈ 0.477 (47.7%).

Worked Example 3 (Quality Control):
A box of 10 smartphones contains 2 defective phones. If you randomly pick 3 phones, what is the probability that at least 1 is defective?
Use the complement (0 defective):
- n(S) = 10C3 = 120
- Ways to pick 3 good phones (from the 8 good ones): 8C3 = 56
- P(0 defective) = 56 / 120 = 7 / 15
- P(at least 1 defective) = 1 - 7/15 = 8 / 15 ≈ 0.533.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROBABILITY USING PERMUTATIONS (ORDER MATTERS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Worked Example (PIN / Password Guessing):
A 4-digit PIN is formed from digits 0–9 with no repeated digits. What is the probability that a random guess gets it right on the first try?
- n(S) = 10P4 = 10 × 9 × 8 × 7 = 5,040.
- Only 1 PIN is correct: n(E) = 1.
- P(correct) = 1 / 5,040 ≈ 0.000198.

Worked Example (Seating Arrangement):
5 friends (including Alice and Bob) sit randomly in 5 seats in a row. What is the probability Alice sits in Seat 1 and Bob sits in Seat 2?
- n(S) = 5! = 120.
- Fix Alice in Seat 1 and Bob in Seat 2; the remaining 3 friends can sit in 3! = 6 ways.
- P(E) = 6 / 120 = 1 / 20 = 0.05.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Use nCr in both numerator and denominator when order doesn't matter; use nPr when order matters.
- Consistency is crucial: if the denominator counts unordered groups (nCr), the numerator must also count unordered groups!
- For "at least one" probabilities, compute 1 - P(none) using combinations.
`,
  examples: [
    "Probability of drawing 2 Aces from a 52-card deck (without replacement): 4C2 / 52C2 = 6 / 1,326 = 1 / 221.",
    "Probability of winning a 6/49 lottery with one ticket: 1 / 49C6 = 1 / 13,983,816.",
    "Choosing 2 red and 1 blue marble from 4 red and 3 blue: (4C2 × 3C1) / 7C3 = (6 × 3) / 35 = 18 / 35.",
    "Probability of a 5-card hand being all Hearts: 13C5 / 52C5 = 1,287 / 2,598,960 ≈ 0.000495.",
    "4 runners finish in random order; probability Alice is 1st and Bob is 2nd: 2! / 4! = 2 / 24 = 1 / 12."
  ],
};

export default topic;
