// filename: the-addition-rule-for-probability.ts

const topic = {
  id: "the-addition-rule-for-probability",
  title: "The Addition Rule for Probability",
  summary: "Calculate the probability of 'A or B' using the Addition Rule for both mutually exclusive and overlapping events.",
  details: `
When we want the probability that AT LEAST ONE of two events happens—written P(A or B) or P(A U B)—we use the Addition Rule. The key question is whether events A and B can happen at the same time.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MUTUALLY EXCLUSIVE (DISJOINT) EVENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Two events A and B are mutually exclusive if they CANNOT occur at the same time; that is, P(A and B) = 0.

Example: Drawing a single card that is both a King and a Queen (impossible!).

Addition Rule for Mutually Exclusive Events:
  P(A or B) = P(A) + P(B)

Worked Example:
From a 52-card deck, what is the probability of drawing a King OR a Queen?
- P(King) = 4/52, P(Queen) = 4/52
- Since a card cannot be both, P(King or Queen) = 4/52 + 4/52 = 8/52 = 2/13.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE GENERAL ADDITION RULE (OVERLAPPING EVENTS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
If A and B CAN occur together, simply adding P(A) + P(B) counts the overlap P(A and B) twice! To fix this, we subtract the overlap once:

  P(A or B) = P(A) + P(B) - P(A and B)

Worked Example 1 (Playing Cards):
What is the probability of drawing a King OR a Heart from a 52-card deck?
- P(King) = 4/52
- P(Heart) = 13/52
- Overlap P(King and Heart) = P(King of Hearts) = 1/52
- P(King or Heart) = 4/52 + 13/52 - 1/52 = 16/52 = 4/13.

Worked Example 2 (Two-Way Table):
In a class of 40 students: 22 take Spanish, 15 take Art, and 7 take BOTH Spanish and Art.
What is the probability a random student takes Spanish OR Art?
- P(Spanish) = 22/40
- P(Art) = 15/40
- P(Spanish and Art) = 7/40
- P(Spanish or Art) = 22/40 + 15/40 - 7/40 = 30/40 = 3/4 = 0.75.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- "Or" in probability means union: A occurs, B occurs, or BOTH occur.
- Mutually exclusive events have zero overlap: P(A and B) = 0, so P(A or B) = P(A) + P(B).
- General Addition Rule: P(A or B) = P(A) + P(B) - P(A and B) prevents double-counting the intersection.
`,
  examples: [
    "Rolling a 2 or a 5 on one die (mutually exclusive): 1/6 + 1/6 = 2/6 = 1/3.",
    "Drawing an Ace or a Spade from a 52-card deck: 4/52 + 13/52 - 1/52 = 16/52 = 4/13.",
    "If P(A) = 0.4, P(B) = 0.5, and P(A and B) = 0.15, then P(A or B) = 0.4 + 0.5 - 0.15 = 0.75.",
    "Drawing a Red card or a Face card: 26/52 + 12/52 - 6/52 = 32/52 = 8/13.",
    "Rolling an even number or a number > 4 on a die: P({2,4,6}) + P({5,6}) - P({6}) = 3/6 + 2/6 - 1/6 = 4/6 = 2/3."
  ],
};

export default topic;
