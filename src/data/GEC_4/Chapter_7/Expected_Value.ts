// filename: expected-value.ts

const topic = {
  id: "expected-value",
  title: "Expected Value",
  summary: "Calculate the expected value of a discrete random variable to evaluate games of chance, insurance policies, and financial decisions.",
  details: `
Expected value (E(X) or mu) is the long-run average outcome of a random experiment if it were repeated many times. It is a weighted average where each possible value is weighted by its probability.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE EXPECTED VALUE FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
If a random variable X can take values x1, x2, ..., xk with probabilities P(x1), P(x2), ..., P(xk):

  E(X) = x1·P(x1) + x2·P(x2) + ... + xk·P(xk) = sum of [ x · P(x) ]

Note: The expected value does NOT have to be one of the possible outcomes (for example, the expected value of a single die roll is 3.5, even though you can never roll 3.5!).

Worked Example (Rolling a Die):
  E(X) = 1(1/6) + 2(1/6) + 3(1/6) + 4(1/6) + 5(1/6) + 6(1/6) = 21/6 = 3.5.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EXPECTED VALUE IN GAMES AND LOTTERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When evaluating a game or raffle, always use NET GAIN (Winnings minus Cost of Ticket) or subtract the ticket cost at the end.
A game is called a FAIR GAME if E(Net Gain) = $0.

Worked Example (Charity Raffle):
A raffle sells 1,000 tickets at $5 each. There is one $2,000 grand prize and two $500 second prizes. Find the expected net value of buying one ticket.
- Grand prize net gain: $2,000 - $5 = +$1,995  (probability 1/1000)
- Second prize net gain: $500 - $5 = +$495    (probability 2/1000)
- Losing ticket net gain: -$5                 (probability 997/1000)

E(Net Gain) = 1995(1/1000) + 495(2/1000) + (-5)(997/1000)
            = (1995 + 990 - 4985) / 1000
            = -2000 / 1000 = -$2.00.
On average, each ticket loses $2.00 (which goes to the charity!).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. EXPECTED VALUE IN INSURANCE AND BUSINESS DECISIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Insurance companies set premiums above expected payouts to cover expenses and earn a profit.

Worked Example (Extended Warranty):
A $200 extended warranty on a laptop covers a $1,200 repair. If there is a 10% (0.10) chance the laptop needs that repair during the warranty period, what is the expected net value to the buyer?
- Repair needed (prob 0.10): net value = $1,200 - $200 = +$1,000
- No repair needed (prob 0.90): net value = -$200
- E(Buyer) = 1000(0.10) + (-200)(0.90) = 100 - 180 = -$80.
On average, the buyer loses $80 (and the warranty seller expects to profit $80 per policy).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Expected value is a probability-weighted average: E(X) = sum of x · P(x).
- It represents the long-run average over many repetitions, not the result of a single trial.
- Always account for the cost to play (ticket price, bet, premium) when computing expected net gain.
- A game is fair if and only if E(Net Gain) = 0.
`,
  examples: [
    "Expected value of rolling a fair 6-sided die: (1+2+3+4+5+6)/6 = 3.5.",
    "Flipping a coin where Heads pays $10 and Tails pays $0: E(X) = 10(0.5) + 0(0.5) = $5.00.",
    "If that coin game costs $6 to play, expected net gain is $5 - $6 = -$1.00 per game.",
    "A $100 investment has a 60% chance of gaining $50 and a 40% chance of losing $30: E(Gain) = 50(0.6) - 30(0.4) = $18.",
    "A raffle with 500 $2 tickets and one $400 prize has E(Net) = 400(1/500) - 2 = $0.80 - $2 = -$1.20."
  ],
};

export default topic;
