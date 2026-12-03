// filename: basic-concepts-of-probability.ts

const topic = {
  id: "basic-concepts-of-probability",
  title: "Basic Concepts of Probability",
  summary: "Understand theoretical, empirical, and subjective probability, the range of probability values (0 to 1), and the complement rule.",
  details: `
Probability measures how likely an event is to occur, expressed as a number between 0 (impossible) and 1 (certain), or equivalently between 0% and 100%.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THREE TYPES OF PROBABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Theoretical (Classical) Probability:
   Used when all outcomes in the sample space S are equally likely:
   P(E) = n(E) / n(S) = (Number of favorable outcomes) / (Total number of outcomes)

   Example: Drawing a Heart from a standard 52-card deck:
   P(Heart) = 13 / 52 = 1/4 = 0.25 = 25%.

2. Empirical (Experimental) Probability:
   Based on observed data from trials or experiments:
   P(E) = (Number of times E occurred) / (Total number of trials)

   Example: A basketball player makes 38 out of 50 free throws.
   Empirical P(make) = 38 / 50 = 0.76 = 76%.

3. Subjective Probability:
   An educated estimate based on intuition or expert judgment (e.g., "a 70% chance the project finishes on time").

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FUNDAMENTAL RULES OF PROBABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Rule 1 (Range): For any event E, 0 <= P(E) <= 1.
  - P(E) = 0 means E is impossible (e.g., rolling a 7 on a standard die).
  - P(E) = 1 means E is certain (e.g., rolling a number from 1 to 6).
- Rule 2 (Sum of all outcomes): The probabilities of all outcomes in S sum to 1.
- Law of Large Numbers: As the number of trials increases, empirical probability tends to get closer and closer to theoretical probability.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE COMPLEMENT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The complement of event E (written E' or not E) is the event that E does NOT happen. Since either E happens or it doesn't:

  P(E) + P(E') = 1
  P(E') = 1 - P(E)

Worked Example:
If the probability of rain tomorrow is 0.35, the probability of NO rain is:
  P(no rain) = 1 - 0.35 = 0.65 (or 65%).

Worked Example (Dice):
What is the probability of rolling two dice and NOT getting a sum of 7?
- P(sum = 7) = 6/36 = 1/6
- P(sum != 7) = 1 - 1/6 = 5/6.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Every probability satisfies 0 <= P(E) <= 1 (never negative, never greater than 1).
- Theoretical probability assumes equally likely outcomes: P(E) = n(E) / n(S).
- Empirical probability uses observed frequencies from past data.
- The complement rule P(not E) = 1 - P(E) simplifies many "not" and "at least one" problems.
`,
  examples: [
    "Rolling an even number on a 6-sided die: P({2, 4, 6}) = 3/6 = 1/2 = 0.5.",
    "Drawing a Queen from a 52-card deck: P(Queen) = 4/52 = 1/13 ≈ 0.077.",
    "If a factory finds 3 defective bulbs out of 200 tested, empirical P(defective) = 3/200 = 0.015 (1.5%).",
    "If P(winning) = 0.18, then P(not winning) = 1 - 0.18 = 0.82.",
    "Probability of drawing a card that is NOT an Ace: 1 - 4/52 = 48/52 = 12/13."
  ],
};

export default topic;
