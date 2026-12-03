// filename: the-normal-distribution.ts

const topic = {
  id: "the-normal-distribution",
  title: "The Normal Distribution",
  summary: "Explore the properties of the normal bell curve, compute z-scores, and find areas and probabilities under the standard normal curve.",
  details: `
The normal distribution is the most important continuous probability distribution in statistics. Many natural and social measurements—heights, blood pressure, standardized test scores, and manufacturing tolerances—follow a symmetric, bell-shaped normal curve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PROPERTIES OF THE NORMAL CURVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A normal distribution is completely determined by two parameters: its mean (mu) and its standard deviation (sigma).
- Bell-shaped and symmetric about the mean mu.
- Mean = Median = Mode (all sit at the exact center peak).
- Total area under the curve equals 1 (representing 100% probability).
- The curve approaches the horizontal axis asymptotically on both ends without ever touching it.
- Changing mu shifts the curve left or right; increasing sigma flattens and widens the curve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE EMPIRICAL RULE (68–95–99.7 RULE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For ANY normal distribution:
- ~68% of values fall within 1 standard deviation of the mean: (mu - sigma, mu + sigma)
- ~95% of values fall within 2 standard deviations: (mu - 2·sigma, mu + 2·sigma)
- ~99.7% of values fall within 3 standard deviations: (mu - 3·sigma, mu + 3·sigma)

Because of symmetry, we can also break the curve into smaller slices:
- Between mu and mu + 1·sigma: 34%
- Between mu + 1·sigma and mu + 2·sigma: 13.5%
- Between mu + 2·sigma and mu + 3·sigma: 2.35%
- Above mu + 3·sigma: 0.15%

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. Z-SCORES AND THE STANDARD NORMAL DISTRIBUTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The Standard Normal Distribution has mean mu = 0 and standard deviation sigma = 1.
We convert any normal value x into a standard score (z-score) using:

  z = (x - mu) / sigma

A z-score tells you how many standard deviations x is above (+) or below (-) the mean:
- z > 0: x is above the mean.
- z = 0: x equals the mean.
- z < 0: x is below the mean.

Worked Example:
Adult female heights are normally distributed with mu = 64 inches and sigma = 2.5 inches. Find the z-score for a woman who is 69 inches tall.
  z = (69 - 64) / 2.5 = 5 / 2.5 = +2.0.
She is 2 standard deviations above the mean! (By the Empirical Rule, she is taller than about 97.5% of women.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FINDING PROBABILITIES USING A Z-TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A standard normal table (z-table) gives the cumulative area to the LEFT of z, P(Z < z):
- Area to the LEFT of z: read P(Z < z) directly from the table.
- Area to the RIGHT of z: P(Z > z) = 1 - P(Z < z).
- Area BETWEEN z1 and z2: P(z1 < Z < z2) = P(Z < z2) - P(Z < z1).

Worked Example:
From a z-table, P(Z < 1.50) = 0.9332 and P(Z < -0.50) = 0.3085.
- P(Z > 1.50) = 1 - 0.9332 = 0.0668 (6.68%).
- P(-0.50 < Z < 1.50) = 0.9332 - 0.3085 = 0.6247 (62.47%).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- A normal curve is symmetric around mu with total area 1.
- Empirical Rule: 68% within ±1·sigma, 95% within ±2·sigma, 99.7% within ±3·sigma.
- Standardize any value with z = (x - mu) / sigma.
- Use z-tables (area to the left) along with 1 - area (for right tails) and subtraction (for between two values).
`,
  examples: [
    "If mu = 100 and sigma = 15 (IQ scores), 68% of scores lie between 85 and 115.",
    "For mu = 100 and sigma = 15, an IQ of 130 has z = (130 - 100) / 15 = +2.0.",
    "For mu = 100 and sigma = 15, an IQ of 77.5 has z = (77.5 - 100) / 15 = -1.5.",
    "Since P(Z < 0) = 0.5000, exactly 50% of values lie below the mean in any normal distribution.",
    "If P(Z < 1.96) = 0.9750, then P(Z > 1.96) = 1 - 0.9750 = 0.0250 (2.5%)."
  ],
};

export default topic;
