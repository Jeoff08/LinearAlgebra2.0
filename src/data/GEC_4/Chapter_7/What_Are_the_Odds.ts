// filename: what-are-the-odds.ts

const topic = {
  id: "what-are-the-odds",
  title: "What Are the Odds?",
  summary: "Distinguish between probability and odds, convert between odds in favor, odds against, and probabilities, and compute fair payouts.",
  details: `
In everyday speech, people often use "odds" and "probability" interchangeably, but mathematically they are defined differently. Probability compares favorable outcomes to ALL outcomes, whereas odds compare favorable outcomes to UNFAVORABLE outcomes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. ODDS IN FAVOR AND ODDS AGAINST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Let an event E have probability P(E) and complement probability P(E') = 1 - P(E).

- Odds in Favor of E:
  Odds in favor = P(E) : P(E')  =  (Favorable outcomes) : (Unfavorable outcomes)

- Odds Against E:
  Odds against = P(E') : P(E)  =  (Unfavorable outcomes) : (Favorable outcomes)

Always simplify ratios to lowest whole numbers!

Worked Example (Rolling a Die):
Find the odds in favor of and against rolling a 5 on a 6-sided die.
- Favorable outcomes: {5} -> 1
- Unfavorable outcomes: {1, 2, 3, 4, 6} -> 5
- Odds in favor of rolling a 5 = 1 : 5 (read "1 to 5").
- Odds against rolling a 5 = 5 : 1 (read "5 to 1").

Worked Example (Drawing a Face Card):
There are 12 face cards (J, Q, K of 4 suits) in a 52-card deck, and 40 non-face cards.
- Odds in favor of a face card = 12 : 40 = 3 : 10.
- Odds against a face card = 40 : 12 = 10 : 3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONVERTING BETWEEN ODDS AND PROBABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
If the odds in favor of E are a : b:
  P(E) = a / (a + b)
  P(E') = b / (a + b)

If the odds against E are b : a:
  P(E) = a / (a + b)

Worked Example 1:
If the odds in favor of a team winning are 3 : 2, what is the probability they win?
  P(win) = 3 / (3 + 2) = 3/5 = 0.60 (60%).

Worked Example 2:
If the odds against a horse winning are 7 : 2, what is the probability the horse wins?
  "Odds against 7 : 2" means 7 unfavorable to 2 favorable.
  P(win) = 2 / (7 + 2) = 2/9 ≈ 22.2%.

Worked Example 3 (Probability to Odds):
If the probability of rain is 30% (0.30), find the odds in favor of rain.
  P(rain) = 3/10, P(no rain) = 7/10.
  Odds in favor = 3 : 7.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ODDS AND FAIR PAYOUTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In fair betting, payout odds match the odds against winning.
If odds against winning are b : a, a fair bet of $a wins a profit of $b (plus your $a stake back).
For example, at 5 : 1 odds against, a $10 bet wins $50 in profit (receiving $60 total).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Odds in favor = Favorable : Unfavorable; Odds against = Unfavorable : Favorable.
- If odds in favor are a : b, then P(E) = a / (a + b).
- Always check whether a problem gives "odds in favor" or "odds against" before converting to probability.
`,
  examples: [
    "Drawing a Spade (13 Spades, 39 non-Spades): odds in favor are 13 : 39 = 1 : 3.",
    "Odds against drawing a Spade are 39 : 13 = 3 : 1.",
    "If odds in favor of an event are 4 : 5, its probability is 4 / (4 + 5) = 4/9.",
    "If odds against an event are 9 : 1, its probability is 1 / (9 + 1) = 1/10 = 10%.",
    "If P(E) = 0.75 = 3/4, then odds in favor of E are 3 : 1."
  ],
};

export default topic;
