// filename: range-and-standard-deviation.ts

const topic = {
  id: "range-and-standard-deviation",
  title: "Range and Standard Deviation",
  summary: "Measure data spread using range, variance, and standard deviation, and apply Chebyshev's Theorem and the Empirical Rule.",
  details: `
Two datasets can have the exact same mean yet look completely different. For example, {49, 50, 51} and {0, 50, 100} both have a mean of 50, but the second set is far more spread out. Measures of variation (dispersion) quantify how spread out the data is.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE RANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Range = Maximum Value - Minimum Value

The range is quick to compute, but because it uses only the two extreme values, it is heavily affected by outliers and ignores how the rest of the data is distributed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. VARIANCE AND STANDARD DEVIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Standard deviation measures the typical distance of data values from the mean.

Sample Variance (s^2) and Sample Standard Deviation (s):
1. Find the sample mean x-bar.
2. Find each deviation from the mean: (x - x-bar).
3. Square each deviation: (x - x-bar)^2.
4. Sum the squared deviations and divide by (n - 1):
   s^2 = sum(x - x-bar)^2 / (n - 1)
5. Take the square root:
   s = sqrt( sum(x - x-bar)^2 / (n - 1) )

(Note: For an entire POPULATION of size N, divide by N instead of n - 1: sigma = sqrt( sum(x - mu)^2 / N ).)

Worked Example:
Find the sample standard deviation of {4, 6, 8, 10, 12}.
- Step 1: Mean x-bar = (4 + 6 + 8 + 10 + 12) / 5 = 40 / 5 = 8.
- Step 2 & 3 (Deviations squared):
  (4 - 8)^2 = 16
  (6 - 8)^2 = 4
  (8 - 8)^2 = 0
  (10 - 8)^2 = 4
  (12 - 8)^2 = 16
- Step 4: Sum = 16 + 4 + 0 + 4 + 16 = 40.
  Sample variance s^2 = 40 / (5 - 1) = 40 / 4 = 10.
- Step 5: Sample standard deviation s = sqrt(10) ≈ 3.16.

Properties of Standard Deviation:
- s >= 0 always; s = 0 only when all data values are identical.
- Same units as the original data (whereas variance has squared units).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. INTERPRETING STANDARD DEVIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Empirical Rule (for bell-shaped / normal distributions):
   - ~68% of data falls within 1 standard deviation of the mean (mu ± 1·sigma).
   - ~95% falls within 2 standard deviations (mu ± 2·sigma).
   - ~99.7% falls within 3 standard deviations (mu ± 3·sigma).

2. Chebyshev's Theorem (works for ANY distribution shape, for k > 1):
   At least 1 - 1/k^2 of the data lies within k standard deviations of the mean:
   - k = 2: at least 1 - 1/4 = 75% within ±2s.
   - k = 3: at least 1 - 1/9 ≈ 88.9% within ±3s.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Range = Max - Min (simple, but ignores middle data).
- Standard deviation measures typical distance from the mean; divide by n - 1 for a sample, N for a population.
- Larger standard deviation means greater spread/variability; s = 0 means no variation at all.
- Use the Empirical Rule (68–95–99.7) for bell-shaped data and Chebyshev's Theorem for any dataset.
`,
  examples: [
    "Range of {12, 18, 25, 31, 40} is 40 - 12 = 28.",
    "Standard deviation of {7, 7, 7, 7} is 0 because every value equals the mean.",
    "For sample {2, 4, 6}, x-bar = 4, sum of squared deviations = 4 + 0 + 4 = 8, s^2 = 8/2 = 4, and s = 2.",
    "If test scores are bell-shaped with mean 75 and s = 8, about 95% of scores lie between 59 and 91.",
    "By Chebyshev's Theorem, for any dataset at least 1 - 1/3^2 = 8/9 (88.9%) of values lie within 3 standard deviations of the mean."
  ],
};

export default topic;
