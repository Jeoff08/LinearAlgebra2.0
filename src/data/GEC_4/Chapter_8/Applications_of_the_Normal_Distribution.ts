// filename: applications-of-the-normal-distribution.ts

const topic = {
  id: "applications-of-the-normal-distribution",
  title: "Applications of the Normal Distribution",
  summary: "Solve real-world probability problems, find cutoff values from percentiles, and compare scores across different normal distributions using z-scores.",
  details: `
Once you know how to convert between raw data values x and standard z-scores, you can answer practical questions in education, manufacturing, healthcare, and finance.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. FINDING REAL-WORLD PROBABILITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To find the probability or percentage of a population falling in a given range:
1. Identify mu and sigma.
2. Convert the boundary x-value(s) to z-score(s): z = (x - mu) / sigma.
3. Sketch the curve and shade the desired region.
4. Use the z-table (or calculator) to find the area.

Worked Example (Battery Lifespan):
Smartphone battery lifespans are normally distributed with mu = 40 months and sigma = 5 months. What percentage of batteries last LESS than 33 months?
- z = (33 - 40) / 5 = -7 / 5 = -1.40.
- From the z-table, P(Z < -1.40) = 0.0808.
- About 8.08% of batteries last less than 33 months.

What percentage last between 35 and 48 months?
- z1 = (35 - 40) / 5 = -1.00  -> P(Z < -1.00) = 0.1587
- z2 = (48 - 40) / 5 = +1.60  -> P(Z < 1.60) = 0.9452
- Area between = 0.9452 - 0.1587 = 0.7865 (78.65%).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FINDING A DATA VALUE FROM A PERCENTILE (REVERSE NORMAL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Sometimes you are given a percentage or percentile and asked to find the corresponding x-value (for example, "What score is needed to be in the top 5%?").

Steps:
1. Convert the given area/percentile to a left-tail area.
2. Look up the closest z-score in the z-table.
3. Un-standardize using:
   x = mu + z · sigma

Worked Example (Scholarship Cutoff):
SAT scores in a group are normally distributed with mu = 1050 and sigma = 120. What minimum score is needed to be in the TOP 10%?
- Top 10% means 90% (0.9000) of scores are BELOW this cutoff.
- From the z-table, the z-score for left area 0.9000 is z ≈ +1.28.
- x = 1050 + 1.28(120) = 1050 + 153.6 = 1203.6 (about 1204).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. COMPARING SCORES FROM DIFFERENT DISTRIBUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Z-scores let us compare apples to oranges by measuring relative standing.

Worked Example:
Maria scored 84 on a History exam (mu = 76, sigma = 8) and 78 on a Chemistry exam (mu = 68, sigma = 5). On which exam did she perform better relative to her class?
- History: z = (84 - 76) / 8 = +1.00
- Chemistry: z = (78 - 68) / 5 = +2.00
Even though 84 > 78, Maria performed much better relative to her class in Chemistry (2 standard deviations above the mean vs. 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Forward problem (x -> probability): compute z = (x - mu)/sigma, then find area.
- Reverse problem (percentile -> x): find z for the left-tail area, then compute x = mu + z·sigma.
- Z-scores allow fair comparisons across datasets with different means and standard deviations.
`,
  examples: [
    "With mu = 500 and sigma = 100, the proportion of scores above 650 (z = 1.50) is 1 - 0.9332 = 0.0668 (6.68%).",
    "To find the 95th percentile when mu = 70 and sigma = 6: z ≈ 1.645, so x = 70 + 1.645(6) = 79.87.",
    "A z-score of -2.50 means the value is 2.5 standard deviations below the mean (unusually low).",
    "Comparing ACT 28 (mu=21, sigma=5 -> z=1.40) vs SAT 1310 (mu=1060, sigma=200 -> z=1.25): ACT 28 is relatively higher.",
    "If 1,000 parts are produced with mu = 50 mm and sigma = 0.2 mm, about 950 parts fall within 50 ± 0.4 mm."
  ],
};

export default topic;
