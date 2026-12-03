// filename: the-binomial-distribution.ts

const topic = {
  id: "the-binomial-distribution",
  title: "The Binomial Distribution",
  summary: "Identify binomial experiments and compute exact probabilities, mean, and standard deviation using the binomial probability formula.",
  details: `
Many real-world experiments consist of repeating the same yes/no trial multiple times—like flipping a coin 10 times, testing 20 light bulbs for defects, or guessing on 5 multiple-choice questions. The binomial distribution models the number of "successes" in such trials.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CONDITIONS FOR A BINOMIAL EXPERIMENT (BINS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
An experiment is binomial if it satisfies all four BINS criteria:
- B (Binary): Each trial has only two outcomes: "success" or "failure."
- I (Independent): Trials do not affect each other.
- N (Number of trials fixed): There is a fixed number of trials, n.
- S (Same probability): The probability of success, p, stays constant on every trial (and failure probability is q = 1 - p).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE BINOMIAL PROBABILITY FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The probability of getting exactly x successes in n independent trials is:

  P(X = x) = nCx × p^x × (1 - p)^(n - x)

Where:
- n = number of trials
- x = number of successes (0, 1, 2, ..., n)
- p = probability of success on one trial
- 1 - p = q = probability of failure on one trial
- nCx = number of ways to choose which x trials are successes

Worked Example 1 (Coin Flips):
A fair coin is flipped 5 times. Find the probability of getting exactly 3 Heads.
- n = 5, x = 3, p = 0.5, 1 - p = 0.5
- 5C3 = 10
- P(X = 3) = 10 × (0.5)^3 × (0.5)^2 = 10 × 0.125 × 0.25 = 0.3125 (31.25%).

Worked Example 2 (Multiple-Choice Guessing):
A quiz has 4 multiple-choice questions, each with 5 options (1 correct). If you guess randomly on all 4, what is the probability of getting at least 3 correct?
- n = 4, p = 1/5 = 0.20, 1 - p = 0.80
- P(X = 3) = 4C3 × (0.2)^3 × (0.8)^1 = 4 × 0.008 × 0.8 = 0.0256
- P(X = 4) = 4C4 × (0.2)^4 × (0.8)^0 = 1 × 0.0016 × 1 = 0.0016
- P(X >= 3) = 0.0256 + 0.0016 = 0.0272 (2.72%).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. MEAN AND STANDARD DEVIATION OF A BINOMIAL DISTRIBUTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For a binomial random variable X with parameters n and p:
- Mean (Expected number of successes):  mu = n × p
- Variance:  sigma^2 = n × p × (1 - p)
- Standard Deviation:  sigma = sqrt(n × p × (1 - p))

Worked Example:
A free-throw shooter makes 80% of her shots (p = 0.80) and shoots n = 50 times.
- Mean: mu = 50 × 0.80 = 40 makes
- Standard Deviation: sigma = sqrt(50 × 0.80 × 0.20) = sqrt(8) ≈ 2.83 makes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Check BINS: Binary outcomes, Independent trials, fixed N, Same probability p.
- Binomial formula: P(X = x) = nCx · p^x · (1 - p)^(n - x).
- Mean is mu = np, and standard deviation is sigma = sqrt(np(1 - p)).
- For "at least" or "at most" questions, sum the individual probabilities or use the complement 1 - P(X = 0).
`,
  examples: [
    "Flipping 4 fair coins, P(exactly 2 Heads) = 4C2 × (0.5)^2 × (0.5)^2 = 6 × 0.0625 = 0.375.",
    "With p = 0.10 defect rate in n = 5 items, P(0 defective) = 5C0 × (0.1)^0 × (0.9)^5 = 0.59049.",
    "Mean number of sixes when rolling a die 60 times: mu = 60 × (1/6) = 10.",
    "Standard deviation for n = 100 coin flips (p = 0.5): sqrt(100 × 0.5 × 0.5) = sqrt(25) = 5.",
    "If 70% of seeds germinate, in 3 seeds P(all 3 germinate) = 3C3 × (0.7)^3 × (0.3)^0 = 0.343."
  ],
};

export default topic;
