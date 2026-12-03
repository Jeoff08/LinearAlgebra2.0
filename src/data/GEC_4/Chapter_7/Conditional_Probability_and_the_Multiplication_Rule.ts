// filename: conditional-probability-and-the-multiplication-rule.ts

const topic = {
  id: "conditional-probability-and-the-multiplication-rule",
  title: "Conditional Probability and the Multiplication Rule",
  summary: "Compute conditional probabilities P(B|A), test for independence, and apply the Multiplication Rule for P(A and B) with and without replacement.",
  details: `
When events happen in sequence or when we receive new information, the probability of an event can change. Conditional probability and the Multiplication Rule allow us to compute probabilities of "A and B" occurring together.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CONDITIONAL PROBABILITY P(B | A)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The conditional probability P(B | A)—read "the probability of B given A"—is the probability that event B occurs given that event A has ALREADY occurred. Knowing A happened shrinks the sample space to just A:

  P(B | A) = P(A and B) / P(A)   (provided P(A) > 0)

Worked Example (Two-Way Table):
Out of 100 students, 60 are female (F) and 40 are male (M). Among females, 24 wear glasses (G).
- P(G | F) = 24 / 60 = 0.40 (40% of females wear glasses).
Notice the denominator is 60 (only females), not 100!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. INDEPENDENT VS. DEPENDENT EVENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Independent Events: Knowing A occurred does NOT change the probability of B:
  P(B | A) = P(B)
  Examples: Coin flips, die rolls, drawing cards WITH replacement.

- Dependent Events: Knowing A occurred DOES change the probability of B:
  P(B | A) != P(B)
  Examples: Drawing cards WITHOUT replacement.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE MULTIPLICATION RULE FOR P(A AND B)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For Independent Events:
  P(A and B) = P(A) × P(B)

For Dependent Events (General Multiplication Rule):
  P(A and B) = P(A) × P(B | A)

Worked Example 1 (With Replacement - Independent):
Draw 2 cards from a 52-card deck WITH replacement. Find P(both are Aces).
  P(Ace 1 and Ace 2) = (4/52) × (4/52) = (1/13) × (1/13) = 1/169.

Worked Example 2 (Without Replacement - Dependent):
Draw 2 cards from a 52-card deck WITHOUT replacement. Find P(both are Aces).
  P(Ace 1) = 4/52
  P(Ace 2 | Ace 1) = 3/51
  P(both Aces) = (4/52) × (3/51) = 12/2,652 = 1/221.

Worked Example 3 ("At Least One" with Multiplication):
A security system has 3 independent sensors, each with a 90% (0.90) chance of detecting an intruder. What is the probability AT LEAST ONE sensor detects an intruder?
- P(one fails) = 1 - 0.90 = 0.10
- P(all 3 fail) = 0.10 × 0.10 × 0.10 = 0.001
- P(at least one detects) = 1 - 0.001 = 0.999 (99.9%).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Conditional probability P(B | A) = P(A and B) / P(A) restricts the sample space to A.
- Events are independent if P(B | A) = P(B).
- "And" in probability means multiply: P(A and B) = P(A) × P(B | A).
- For independent events, simply multiply P(A) × P(B).
`,
  examples: [
    "Flipping 3 Heads in a row: (1/2) × (1/2) × (1/2) = 1/8 = 0.125.",
    "Drawing 2 Hearts without replacement: (13/52) × (12/51) = 156/2652 = 1/17.",
    "If P(A) = 0.5 and P(A and B) = 0.2, then P(B | A) = 0.2 / 0.5 = 0.4.",
    "Rolling a 6 on a die and flipping Tails on a coin: (1/6) × (1/2) = 1/12.",
    "A bag has 4 red and 6 blue marbles; drawing 2 red without replacement has probability (4/10) × (3/9) = 12/90 = 2/15."
  ],
};

export default topic;
