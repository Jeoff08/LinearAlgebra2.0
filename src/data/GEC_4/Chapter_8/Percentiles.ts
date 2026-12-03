// filename: percentiles.ts

const topic = {
  id: "percentiles",
  title: "Percentiles",
  summary: "Find percentiles, quartiles, and the five-number summary, compute interquartile range (IQR), detect outliers, and interpret box plots.",
  details: `
Measures of relative standing—like percentiles and quartiles—tell us where a single value sits compared to the rest of a dataset. If you score at the 85th percentile on an exam, 85% of test-takers scored at or below your score.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PERCENTILES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For a sorted dataset of n values, the k-th percentile (Pk) is a value such that roughly k% of the data is less than or equal to it.

Finding the Percentile Rank of a Value x:
  Percentile of x ≈ (Number of values below x / Total number of values n) × 100

Finding the Value at the k-th Percentile (Pk):
1. Sort the data from smallest to largest.
2. Compute the locator index: L = (k / 100) × n.
   - If L is NOT a whole number, round UP to the next whole number and take that position.
   - If L IS a whole number, take the average of the values at positions L and L + 1.

Worked Example:
Sorted scores (n = 10): 52, 58, 63, 70, 74, 78, 81, 85, 90, 96.
Find P30 (30th percentile):
- L = (30 / 100) × 10 = 3 (a whole number).
- Average the 3rd and 4th values: (63 + 70) / 2 = 66.5.
Find P75:
- L = (75 / 100) × 10 = 7.5 -> round up to 8th value -> 85.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. QUARTILES, FIVE-NUMBER SUMMARY, AND IQR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Quartiles divide sorted data into four equal quarters:
- Q1 (First Quartile) = P25 (median of the lower half)
- Q2 (Second Quartile) = P50 = Median
- Q3 (Third Quartile) = P75 (median of the upper half)

Five-Number Summary:
  Minimum, Q1, Median (Q2), Q3, Maximum

Interquartile Range (IQR):
  IQR = Q3 - Q1
The IQR measures the spread of the middle 50% of the data and is resistant to outliers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DETECTING OUTLIERS (1.5 × IQR RULE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A data value is a suspected outlier if it falls outside the fences:
- Lower Fence = Q1 - 1.5 × IQR
- Upper Fence = Q3 + 1.5 × IQR

Worked Example:
Suppose Q1 = 40, Median = 52, Q3 = 60.
- IQR = 60 - 40 = 20
- Lower Fence = 40 - 1.5(20) = 10
- Upper Fence = 60 + 1.5(20) = 90
Any value below 10 or above 90 (such as 95) is an outlier!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. BOX PLOTS (BOX-AND-WHISKER PLOTS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A box plot visually displays the five-number summary:
- A box spans from Q1 to Q3 (width = IQR), with a line inside at the Median.
- Whiskers extend from the box to the smallest and largest non-outlier values.
- Outliers are plotted individually as dots or asterisks.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- The k-th percentile divides the bottom k% of sorted data from the top (100 - k)%.
- Quartiles Q1, Q2, Q3 correspond to P25, P50 (median), and P75.
- Five-number summary (Min, Q1, Med, Q3, Max) and IQR = Q3 - Q1 are resistant to outliers.
- Values below Q1 - 1.5·IQR or above Q3 + 1.5·IQR are flagged as outliers.
`,
  examples: [
    "If 18 out of 25 students scored below Maya, Maya's percentile rank is (18 / 25) × 100 = 72nd percentile.",
    "For {10, 12, 15, 18, 20, 24, 30}, Median = 18, Q1 = 12, Q3 = 24, and IQR = 24 - 12 = 12.",
    "With Q1 = 12 and IQR = 12, the lower outlier fence is 12 - 1.5(12) = -6 and upper fence is 24 + 18 = 42.",
    "In any dataset, 50% of the data lies between Q1 and Q3.",
    "A box plot with a much longer right whisker than left whisker indicates a right-skewed distribution."
  ],
};

export default topic;
