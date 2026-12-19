// filename: the-normal-distribution.ts

const topic = {
  id: "the-normal-distribution",
  title: "The Normal Distribution",
  summary: "Explore the properties of the normal bell curve, compute z-scores, and find areas and probabilities under the standard normal curve.",
  details: `
The normal distribution is the most important continuous probability distribution in statistics. Many natural and social measurements heights, blood pressure, standardized test scores, measurement errors, and manufacturing tolerances follow a symmetric, bell-shaped normal curve. The curve is not just a convenient shape; it is a mathematical model that describes how values cluster around a center and become rarer as they move away, and it is the foundation for much of the inference that follows in later statistics.

The normal distribution's importance comes from three sources. The first is that many real phenomena are approximately normal, so the model describes them well. The second is the Central Limit Theorem, which states that sums and averages of many independent observations tend to be approximately normal regardless of the shape of the original data this is why the normal curve appears everywhere in inference. The third is that the normal distribution is mathematically tractable: its probabilities can be computed from a single table, its parameters have direct interpretations, and its symmetry makes many calculations simple. The result is that the normal curve is both a description of the world and a tool for reasoning about it.

The distinction between a continuous and a discrete random variable matters for this topic. A normal random variable is continuous, so the probability of any single exact value is zero, and probabilities are computed as areas under the curve between two values. This is why the normal distribution is described by areas rather than by points: the area between a and b is the probability that the variable falls between a and b, and the total area under the curve is 1 (representing a probability of 100%). The change from discrete to continuous means that the arithmetic of probabilities shifts from "counting" to "measuring areas," and this is the conceptual shift the topic asks the student to make.

The normal curve is completely determined by two parameters, the mean μ and the standard deviation σ. The mean locates the center, and the standard deviation controls the spread. Changing μ shifts the curve left or right without changing its shape, and changing σ widens or narrows the curve without changing its center. This is why two normal distributions can look very different and yet share the same shape: they are the same curve, rescaled and shifted. The standardization procedure (computing z-scores) turns every normal distribution into the same standard normal distribution, which is what makes a single table sufficient for all normal probability computations.

This topic covers the properties of the normal curve, the role of the mean and standard deviation as parameters, the Empirical Rule and its 68–95–99.7 percentages, the symmetry of the curve and the finer breakdown by standard deviation bands, the computation and interpretation of z-scores, the standard normal distribution, the use of the z-table for left-tail, right-tail, and between-two-values probabilities, and a set of common errors that produce wrong probabilities or misleading z-scores.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PROPERTIES OF THE NORMAL CURVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A normal distribution is completely determined by two parameters: its mean μ and its standard deviation σ. The mean locates the center of the curve, and the standard deviation controls how spread out the curve is. Every normal distribution is written as N(μ, σ), and every normal distribution shares the same basic shape a symmetric, bell-shaped curve.

- Bell-shaped and symmetric about the mean μ.
- Mean = Median = Mode, all sitting at the exact center peak.
- Total area under the curve equals 1 (representing 100% probability).
- The curve approaches the horizontal axis asymptotically on both ends without ever touching it.
- Changing μ shifts the curve left or right; increasing σ flattens and widens the curve.

The symmetry of the curve is what makes many probability computations simple, and it is worth stating precisely. For any value a, the area to the left of μ − a equals the area to the right of μ + a. This means that the probability of falling more than a units below the mean equals the probability of falling more than a units above the mean, so right-tail probabilities can be computed from left-tail probabilities by reflection. The symmetry also means that exactly 50% of the area lies below the mean and 50% lies above it, so P(X < μ) = P(X > μ) = 0.5 for any normal distribution.

The asymptotic behavior of the tails is a property that distinguishes the normal curve from a polynomial or a triangle. The curve approaches the horizontal axis but never touches it, so in principle any value no matter how extreme has positive probability (though astronomically small). In practice, values beyond 4 or 5 standard deviations from the mean are so rare that they are effectively impossible, but the mathematical model does not assign them probability zero. This is why the normal distribution is described as having "unbounded support," and why extrapolating normal probabilities far into the tails should be done with caution.

The effect of changing μ and σ is worth understanding because it is the basis for comparing different normal distributions. If μ increases, the entire curve shifts right without changing its shape. If σ increases, the curve spreads out and flattens the peak becomes lower and the tails become thicker without changing its center. The two parameters are independent, which is why two normal distributions can have the same center and different spreads, or the same spread and different centers. The standardization procedure exploits this by subtracting μ (removing the shift) and dividing by σ (removing the scale), which is why every normal distribution becomes the same standard normal curve.

Worked Example 1 (Identifying a normal distribution's parameters): A dataset of adult male heights is approximately normal with mean 70 inches and standard deviation 3 inches. Write the distribution in N(μ, σ) notation and describe the center and spread.
- N(70, 3).
- Center: μ = 70 inches.
- Spread: σ = 3 inches.
- Interpretation: about 68% of men are between 67 and 73 inches tall, and the curve is centered at 70 with a typical deviation of 3 inches.

The example shows the basic description of a normal distribution. The mean and standard deviation are identified from the context, and the notation N(μ, σ) summarizes both. The example is worth studying because every subsequent computation Empirical Rule proportions, z-scores, and table probabilities uses these two parameters, and identifying them correctly is the first step of any normal probability problem.

Worked Example 2 (Effect of changing the standard deviation): Compare N(70, 3) and N(70, 6). How do the two curves differ?
- Both are centered at 70, so the curves have the same peak location.
- N(70, 6) is wider and flatter than N(70, 3), with heavier tails.
- In N(70, 3), about 68% of values lie between 67 and 73; in N(70, 6), about 68% lie between 64 and 76.
- A value of 80 inches is 10/3 ≈ 3.3 standard deviations above the mean in N(70, 3), but only 10/6 ≈ 1.7 standard deviations above the mean in N(70, 6), so it is much rarer in the first distribution.

The example shows the effect of the standard deviation on the shape and on the interpretation of individual values. The two curves share a center but differ in spread, so the same value of 80 inches has a very different z-score in the two distributions. The example is worth studying because it shows that a value's rarity depends on both the mean and the standard deviation, and because it motivates the standardization procedure: the z-score puts values from different normal distributions on a common scale.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE EMPIRICAL RULE (68–95–99.7 RULE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For ANY normal distribution:
- ~68% of values fall within 1 standard deviation of the mean: (μ − σ, μ + σ)
- ~95% of values fall within 2 standard deviations: (μ − 2σ, μ + 2σ)
- ~99.7% of values fall within 3 standard deviations: (μ − 3σ, μ + 3σ)

The Empirical Rule is the quickest way to compute approximate normal probabilities, and it is worth memorizing because it converts the standard deviation into a description of where the data lie. The rule is an approximation the exact percentages are 68.27%, 95.45%, and 99.73% but the round numbers 68, 95, and 99.7 are accurate enough for most purposes.

The rule is also the source of the finer breakdown of the curve into slices, which is useful for estimating probabilities without a table. Because the curve is symmetric, the 68% within one standard deviation splits into 34% below the mean and 34% above. The 95% within two standard deviations splits into 47.5% on each side, and subtracting the inner 34% gives 13.5% in the band between one and two standard deviations. The 99.7% within three standard deviations splits into 49.85% on each side, and subtracting the inner 47.5% gives 2.35% in the band between two and three standard deviations. The remainder beyond three standard deviations is 0.15% on each side.

Because of symmetry, we can also break the curve into smaller slices:
- Between μ and μ + 1σ: 34%.
- Between μ + 1σ and μ + 2σ: 13.5%.
- Between μ + 2σ and μ + 3σ: 2.35%.
- Above μ + 3σ: 0.15%.

The slice breakdown is worth knowing because it makes approximate probability computations possible without a table. If a value is two standard deviations above the mean, the probability of a value more extreme is about 2.5% (the 2.35% band plus the 0.15% tail), which is a common benchmark in significance testing. If a value is between one and two standard deviations above the mean, the probability of that band is about 13.5%, and the probability of a value above one standard deviation is about 16% (13.5% plus 2.35% plus 0.15%). These benchmarks are useful for quick estimates and for sanity-checking table computations.

Worked Example 3 (Applying the Empirical Rule): IQ scores are normally distributed with mean 100 and standard deviation 15. Use the Empirical Rule to estimate the proportion of scores in each interval.
- Within 1 standard deviation (85 to 115): about 68%.
- Within 2 standard deviations (70 to 130): about 95%.
- Within 3 standard deviations (55 to 145): about 99.7%.
- Above 130: about 2.5% (half of the 5% that lies outside ±2 standard deviations).

The example is the standard application of the Empirical Rule. The mean and standard deviation define the intervals, and the rule gives the proportions. The example is worth studying because it shows how to convert the rule into specific statements about the data, and because the last bullet shows how to use symmetry to compute a tail probability from the rule alone. The estimate of 2.5% above 130 is a useful benchmark that the z-table will confirm.

Worked Example 4 (Using the slice breakdown): With μ = 100 and σ = 15, estimate the proportion of IQ scores between 115 and 130.
- 115 = μ + 1σ and 130 = μ + 2σ, so the interval is the band between one and two standard deviations above the mean.
- By the slice breakdown, that band contains about 13.5% of the scores.
- Interpretation: about 13.5% of IQ scores lie between 115 and 130.

The example shows the slice breakdown applied to a specific band. The interval from 115 to 130 is exactly the band between one and two standard deviations above the mean, so the 13.5% figure applies directly. The example is worth studying because it shows how the slice breakdown converts the coarse 68–95–99.7 rule into finer statements, and because the 13.5% is a useful intermediate value that appears often in practice.

Worked Example 5 (Tail probability from the Empirical Rule): With μ = 100 and σ = 15, estimate the proportion of IQ scores above 115.
- 115 = μ + 1σ.
- By symmetry, 50% of scores lie above the mean, and 34% lie between the mean and μ + 1σ.
- So the proportion above 115 is 50% − 34% = 16%.
- Interpretation: about 16% of IQ scores are above 115.

The example shows how to compute a tail probability from the Empirical Rule and symmetry. The area above the mean is 50%, and the area between the mean and one standard deviation above is 34%, so the remainder above one standard deviation is 16%. The example is worth studying because the 16% figure is a common benchmark (it is roughly the proportion above one standard deviation), and because it shows that the Empirical Rule plus symmetry is enough to compute many tail probabilities without a table.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. Z-SCORES AND THE STANDARD NORMAL DISTRIBUTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Standard Normal Distribution has mean μ = 0 and standard deviation σ = 1. We convert any normal value x into a standard score (z-score) using:

  z = (x − μ) / σ

The z-score is the number of standard deviations x is from the mean. It is the standardization procedure that turns any normal distribution into the standard normal distribution, and it is what makes a single table sufficient for all normal probability computations. The formula is simple but its interpretation is rich: subtracting μ centers the value (so that positive z means above the mean and negative z means below), and dividing by σ scales the value (so that z is measured in standard deviation units).

A z-score tells you how many standard deviations x is above (+) or below (−) the mean:
- z > 0: x is above the mean.
- z = 0: x equals the mean.
- z < 0: x is below the mean.

The z-score has a second interpretation that connects to the Empirical Rule. A z-score of +1 corresponds to a value one standard deviation above the mean, which is roughly the 84th percentile (50% below the mean plus 34% between the mean and one standard deviation above). A z-score of +2 corresponds to roughly the 97.5th percentile, and a z-score of −1 corresponds to roughly the 16th percentile. These benchmarks are useful for quick interpretation, and they are worth memorizing because they are the most common z-values in practice.

The z-score is also a common measure of relative standing, and it is useful for comparing values from different normal distributions. A score of 85 on one test and a score of 75 on another cannot be compared directly if the tests have different means and standard deviations, but their z-scores can be compared because both are on the same standardized scale. This is the reason standardized tests report scores on a common scale (like SAT scores with mean 500 and standard deviation 100, or IQ scores with mean 100 and standard deviation 15): the standardization makes scores from different distributions comparable.

Worked Example 6 (Computing a z-score): Adult female heights are normally distributed with μ = 64 inches and σ = 2.5 inches. Find the z-score for a woman who is 69 inches tall and interpret it.
- z = (69 − 64) / 2.5 = 5 / 2.5 = +2.0.
- She is 2 standard deviations above the mean.
- By the Empirical Rule, she is taller than about 97.5% of women, because the area below μ + 2σ is 50% + 34% + 13.5% = 97.5%.

The example is the standard z-score computation. The value is subtracted from the mean and divided by the standard deviation, and the result is interpreted both as a number of standard deviations and as a percentile. The example is worth studying because it shows both interpretations, and because it shows how the z-score connects to the Empirical Rule: a z-score of +2 corresponds to the 97.5th percentile, which is a useful benchmark to remember.

Worked Example 7 (Computing a z-score below the mean): With μ = 64 and σ = 2.5, find the z-score for a woman who is 60 inches tall.
- z = (60 − 64) / 2.5 = −4 / 2.5 = −1.6.
- She is 1.6 standard deviations below the mean.
- Interpretation: she is shorter than average, and by the Empirical Rule she is taller than roughly the bottom 5.5% of women (since z = −1.6 is between z = −2 and z = −1).

The example shows a negative z-score. The value is below the mean, so the z-score is negative, and its magnitude of 1.6 places the value between one and two standard deviations below the mean. The example is worth studying because negative z-scores are common and the interpretation is the same as for positive ones just in the opposite direction.

Worked Example 8 (Comparing values from different distributions): A student scores 85 on a test with μ = 75 and σ = 10, and 68 on a test with μ = 60 and σ = 8. On which test did the student perform better relative to the class?
- z₁ = (85 − 75) / 10 = +1.0.
- z₂ = (68 − 60) / 8 = +1.0.
- Both z-scores are +1.0, so the student performed equally well relative to both classes (one standard deviation above the mean in each).

The example shows why z-scores are useful for comparing values from different distributions. The raw scores of 85 and 68 cannot be compared directly, but their z-scores are both +1.0, which means the student was one standard deviation above the mean in both classes. The example is worth studying because it shows the practical value of standardization: it puts values from different distributions on a common scale, which is the basis for comparing them.

Worked Example 9 (Finding a raw score from a z-score): With μ = 64 and σ = 2.5, find the height of a woman whose z-score is −1.2.
- Solve z = (x − μ) / σ for x: x = μ + z·σ.
- x = 64 + (−1.2)(2.5) = 64 − 3 = 61.
- The woman is 61 inches tall, 1.2 standard deviations below the mean.

The example shows the reverse computation: given a z-score, find the original value. The formula is rearranged to solve for x, and the result is the value that has the given z-score. The example is worth studying because the reverse computation is used often in practice (for example, when finding the cutoff value for the top 10% of a distribution), and because it shows that the z-score transformation is invertible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FINDING PROBABILITIES USING A Z-TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A standard normal table (z-table) gives the cumulative area to the LEFT of z, P(Z < z):
- Area to the LEFT of z: read P(Z < z) directly from the table.
- Area to the RIGHT of z: P(Z > z) = 1 − P(Z < z).
- Area BETWEEN z₁ and z₂: P(z₁ < Z < z₂) = P(Z < z₂) − P(Z < z₁).

The z-table is a lookup tool, but understanding what it contains is essential to using it correctly. The table gives the area to the left of a z-value that is, the probability that a standard normal random variable is less than or equal to that z-value. Every other probability can be computed from this by using the complement rule (for right tails) and subtraction (for intervals between two values). The three cases above cover every possible probability computation.

The table's structure is worth understanding. A typical z-table lists z-values down the left column and across the top row, with the entries in the body giving the cumulative area to the left. The left column gives the z-value to one decimal place, and the top row gives the second decimal place, so the table covers z-values from about −3.4 to 3.4. The table for negative z-values is sometimes omitted because negative z-values can be handled by symmetry: P(Z < −z) = 1 − P(Z < z), and P(Z > −z) = P(Z < z). This symmetry identity is worth memorizing because it halves the amount of table you need to remember.

Worked Example 10 (Right-tail probability): From a z-table, P(Z < 1.50) = 0.9332. Find P(Z > 1.50).
- P(Z > 1.50) = 1 − P(Z < 1.50) = 1 − 0.9332 = 0.0668.
- Interpretation: about 6.68% of values fall more than 1.5 standard deviations above the mean.

The example shows the complement rule for a right-tail probability. The table gives the left-tail area, and the right-tail area is 1 minus the left-tail area. The example is worth studying because the complement rule is the most common operation on z-table values, and because the 6.68% figure is a useful benchmark (it is roughly the proportion above 1.5 standard deviations).

Worked Example 11 (Left-tail probability with a negative z): From a z-table, P(Z < −0.50) = 0.3085. Interpret this probability.
- About 30.85% of values fall more than 0.5 standard deviations below the mean.
- By symmetry, this is also the probability of falling more than 0.5 standard deviations above the mean: P(Z > 0.50) = 0.3085.
- So a value 0.5 standard deviations below the mean is at roughly the 31st percentile.

The example shows a left-tail probability with a negative z-score. The table value is the area to the left of −0.50, and the interpretation is stated as a percentage. The example is worth studying because it reinforces the symmetry of the normal curve: the probability of falling more than 0.5 standard deviations below the mean equals the probability of falling more than 0.5 standard deviations above it, and both equal 0.3085.

Worked Example 12 (Between-two-values probability): From a z-table, P(Z < 1.50) = 0.9332 and P(Z < −0.50) = 0.3085. Find P(−0.50 < Z < 1.50).
- P(−0.50 < Z < 1.50) = P(Z < 1.50) − P(Z < −0.50) = 0.9332 − 0.3085 = 0.6247.
- Interpretation: about 62.47% of values fall between −0.50 and 1.50 standard deviations from the mean.

The example shows the subtraction rule for an interval between two z-values. The area between the two values is the difference between their cumulative areas, because the left-tail area at the larger value includes the area at the smaller value. The example is worth studying because the subtraction rule is the standard method for interval probabilities, and because it is easy to get the order of subtraction wrong (the larger cumulative area minus the smaller one).

Worked Example 13 (Full probability computation): IQ scores are normally distributed with μ = 100 and σ = 15. Find the probability that a randomly selected person has an IQ between 85 and 130.
- Standardize: z₁ = (85 − 100) / 15 = −1.0, and z₂ = (130 − 100) / 15 = +2.0.
- Look up: P(Z < −1.0) = 0.1587, and P(Z < 2.0) = 0.9772.
- Subtract: P(−1.0 < Z < 2.0) = 0.9772 − 0.1587 = 0.8185.
- Interpretation: about 81.85% of people have an IQ between 85 and 130.

The example shows the full workflow: standardize, look up, subtract. The raw values are converted to z-scores, the z-table is used for each, and the two cumulative areas are subtracted to get the interval probability. The example is worth studying because it shows the complete method in one problem, and because it shows how the Empirical Rule (which gives about 68% + 13.5% = 81.5% for this interval) approximates the table result (81.85%).

Worked Example 14 (Right-tail with a real-world context): With μ = 100 and σ = 15, find the probability that a randomly selected person has an IQ above 120.
- Standardize: z = (120 − 100) / 15 = 1.333.
- Look up: P(Z < 1.33) ≈ 0.9082 (rounding to two decimal places for the table).
- Complement: P(Z > 1.33) = 1 − 0.9082 = 0.0918.
- Interpretation: about 9.18% of people have an IQ above 120.

The example shows a right-tail computation with a non-integer z-score. The value is standardized, the table is used (with rounding to two decimal places), and the complement rule is applied for the right tail. The example is worth studying because real problems often produce non-integer z-scores, and the table lookup requires rounding to the available precision.

Worked Example 15 (Finding a cutoff value): With μ = 100 and σ = 15, find the IQ score that separates the top 10% of the population.
- The top 10% corresponds to a right-tail area of 0.10, so the left-tail area is 0.90.
- Look up the z-value with a left-tail area of 0.90: z ≈ 1.28.
- Convert to a raw score: x = μ + z·σ = 100 + 1.28(15) = 100 + 19.2 = 119.2.
- Interpretation: about 10% of the population has an IQ above 119.2.

The example shows the reverse workflow: given a probability, find the value. The probability is used to look up a z-value, and the z-value is converted back to a raw score using the inverse formula x = μ + z·σ. The example is worth studying because the "find the cutoff" problem is common in practice for example, in determining the top 10% of applicants, or the bottom 5% of a distribution and because it shows that the z-table can be used in both directions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the z-table or from standardizing incorrectly.

• Computing z = (μ − x) / σ instead of (x − μ) / σ. The z-score must have the value minus the mean, not the mean minus the value. Reversing the subtraction flips the sign of z and produces the wrong probability.

• Forgetting to divide by σ. The formula has two steps subtract the mean and divide by the standard deviation and omitting the division leaves the result in the original units rather than in standard deviation units.

• Reading the wrong area from the table. The z-table gives the area to the LEFT of z. If the problem asks for the area to the right, the complement (1 − area) must be taken; if the problem asks for the area between two values, the smaller cumulative area must be subtracted from the larger one.

• Taking 1 − area when the area to the left is already the answer. The complement rule applies only to right-tail probabilities. Applying it to a left-tail probability gives the wrong answer, and the two cases are easy to confuse.

• Using the Empirical Rule on a distribution that is not normal. The 68–95–99.7 percentages apply only to normal distributions. For skewed or irregular distributions, the Empirical Rule does not apply, and a z-table cannot be used.

• Confusing a probability with a proportion. The area under the curve is a probability for a randomly selected observation, and it is also the proportion of the population in that range. The two interpretations are equivalent for a continuous distribution, so either is acceptable, but the probability interpretation is usually the one intended.

• Forgetting the symmetry of the curve. P(Z < −z) = 1 − P(Z < z) and P(Z > −z) = P(Z < z). These identities halve the amount of table you need to remember, and forgetting them leads to unnecessary table lookups or to wrong answers for negative z-values.

• Rounding z-scores too aggressively. A z-score of 1.33 and a z-score of 1.35 can produce table areas that differ by more than 0.007, which matters for some problems. Round to the precision of the table (usually two decimal places) rather than to a coarser precision.

• Confusing the cutoff value with the probability. The z-table gives a probability for a given z-value, and the inverse lookup gives a z-value for a given probability. The two directions are different, and mixing them up produces an answer in the wrong units.

Every one of these errors disappears if the standardization formula is applied carefully, the table is read for the correct direction of the tail, and the symmetry of the normal curve is used to handle negative z-values.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A normal curve is symmetric around μ with total area 1. It is completely determined by its mean μ and standard deviation σ, written N(μ, σ).

• The mean locates the center and the standard deviation controls the spread. Changing μ shifts the curve; changing σ widens or narrows it.

• The Empirical Rule says that about 68% of values lie within ±1σ of the mean, about 95% within ±2σ, and about 99.7% within ±3σ. These percentages apply only to normal distributions.

• The finer slice breakdown (34%, 13.5%, 2.35%, 0.15%) makes approximate probability computations possible without a table.

• Standardize any value with z = (x − μ) / σ. The z-score is the number of standard deviations x is from the mean, and it turns any normal distribution into the standard normal distribution N(0, 1).

• A positive z-score means the value is above the mean, a negative z-score means it is below, and a z-score of 0 means it equals the mean.

• Use z-tables (area to the left) along with 1 − area (for right tails) and subtraction (for between two values). These three cases cover every possible probability computation.

• Use symmetry to handle negative z-values: P(Z < −z) = 1 − P(Z < z) and P(Z > −z) = P(Z < z). The symmetry identities halve the amount of table you need to remember.

• The z-table can be used in both directions: given a value, find its probability; given a probability, find the cutoff value using the inverse formula x = μ + z·σ.

• The normal distribution is the model behind many natural and social measurements, and the z-score is the tool that makes different normal distributions comparable. The standardization procedure is the bridge between the specific distribution N(μ, σ) and the universal table for N(0, 1).
`,
  examples: [
    "If μ = 100 and σ = 15 (IQ scores), about 68% of scores lie between 85 and 115, about 95% between 70 and 130, and about 99.7% between 55 and 145.",
    "For μ = 100 and σ = 15, an IQ of 130 has z = (130 − 100) / 15 = +2.0, so it is 2 standard deviations above the mean and about the 97.5th percentile.",
    "For μ = 100 and σ = 15, an IQ of 77.5 has z = (77.5 − 100) / 15 = −1.5, so it is 1.5 standard deviations below the mean.",
    "For μ = 64 and σ = 2.5 (female heights in inches), a height of 69 inches has z = +2.0, and a height of 60 inches has z = −1.6.",
    "Since P(Z < 0) = 0.5000, exactly 50% of values lie below the mean in any normal distribution.",
    "If P(Z < 1.96) = 0.9750, then P(Z > 1.96) = 1 − 0.9750 = 0.0250 (2.5%), which is the two-tailed 5% cutoff used in many confidence intervals.",
    "If P(Z < 1.50) = 0.9332 and P(Z < −0.50) = 0.3085, then P(−0.50 < Z < 1.50) = 0.9332 − 0.3085 = 0.6247.",
    "Between μ and μ + 1σ: 34%; between μ + 1σ and μ + 2σ: 13.5%; between μ + 2σ and μ + 3σ: 2.35%; above μ + 3σ: 0.15%.",
    "With μ = 100 and σ = 15, about 16% of IQ scores are above 115 (50% − 34% = 16%).",
    "With μ = 100 and σ = 15, about 13.5% of IQ scores are between 115 and 130 (the band between 1σ and 2σ above the mean).",
    "With μ = 100 and σ = 15, the probability of an IQ between 85 and 130 is P(−1.0 < Z < 2.0) = 0.9772 − 0.1587 = 0.8185, or about 81.85%.",
    "With μ = 100 and σ = 15, the probability of an IQ above 120 is P(Z > 1.33) = 1 − 0.9082 = 0.0918, or about 9.18%.",
    "With μ = 100 and σ = 15, the top 10% cutoff is x = 100 + 1.28(15) = 119.2, because the z-value with a left-tail area of 0.90 is about 1.28.",
    "Comparing values from different distributions: an 85 on a test with μ = 75 and σ = 10 (z = +1.0) and a 68 on a test with μ = 60 and σ = 8 (z = +1.0) represent equally strong performances relative to their respective classes.",
    "The reverse computation: if z = −1.2, μ = 64, and σ = 2.5, then x = 64 + (−1.2)(2.5) = 61 inches.",
    "Changing μ shifts the curve left or right without changing its shape; changing σ widens or narrows the curve without changing its center.",
    "The curve approaches the horizontal axis asymptotically but never touches it, so in principle any value has positive probability, though values beyond 4 or 5 standard deviations are astronomically rare.",
    "The z-table gives the cumulative area to the left of z; for the area to the right, use 1 − area; for the area between two values, subtract the smaller cumulative area from the larger.",
    "Symmetry identity: P(Z < −z) = 1 − P(Z < z) and P(Z > −z) = P(Z < z), which halves the amount of table you need to remember.",
    "Standardization z = (x − μ)/σ is the bridge between any normal distribution N(μ, σ) and the standard normal distribution N(0, 1), which is why a single table suffices for all normal probability computations.",
  ],
};

export default topic;