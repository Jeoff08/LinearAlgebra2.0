// filename: mean-median-and-mode.ts

const topic = {
  id: "mean-median-and-mode",
  title: "Mean, Median, and Mode",
  summary: "Calculate and interpret measures of central tendency—mean, median, mode, and weighted mean—and know when each is most appropriate.",
  details: `
Measures of central tendency describe the "center" or typical value of a dataset. The three most common measures are the mean, median, and mode.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MEAN (ARITHMETIC AVERAGE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The mean is the sum of all data values divided by the number of values:

  Sample Mean:  x-bar = (sum of x) / n
  Population Mean:  mu = (sum of x) / N

Worked Example:
Find the mean of the test scores: 72, 85, 90, 78, 95.
  Sum = 72 + 85 + 90 + 78 + 95 = 420
  Mean = 420 / 5 = 84.

Note: The mean is sensitive to extreme outliers! If one score were 10 instead of 72, the mean would drop sharply.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE MEDIAN (MIDDLE VALUE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The median is the middle value when the data is sorted in ascending (or descending) order:
- If n is ODD: the median is the single middle value at position (n + 1) / 2.
- If n is EVEN: the median is the average of the two middle values.

Worked Examples:
1. Odd n: {12, 15, 19, 22, 40} -> n = 5 -> middle value is 19.
2. Even n: {10, 14, 18, 20, 25, 30} -> n = 6 -> middle two are 18 and 20 -> Median = (18 + 20) / 2 = 19.

Because the median depends only on position, it is RESISTANT to outliers (which is why home prices and salaries are usually reported using the median).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE MODE (MOST FREQUENT VALUE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The mode is the value that occurs most often in a dataset.
- No mode: all values appear the same number of times.
- Unimodal: one mode.
- Bimodal / Multimodal: two or more values tie for the highest frequency.
- Mode is the ONLY measure of central tendency that works for categorical data (e.g., "most common car color is white").

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WEIGHTED MEAN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When values have different weights or frequencies w:
  Weighted Mean = (sum of x · w) / (sum of w)

Worked Example (Course Grade):
Exams (60%): 85, Homework (25%): 92, Participation (15%): 100.
  Weighted Mean = (85×0.60 + 92×0.25 + 100×0.15) / (0.60 + 0.25 + 0.15)
                = (51 + 23 + 15) / 1.00 = 89.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. MEAN VS. MEDIAN IN SKEWED DISTRIBUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Symmetric: Mean ≈ Median ≈ Mode.
- Right-skewed: Mean > Median (the right tail pulls the mean up).
- Left-skewed: Mean < Median (the left tail pulls the mean down).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Mean = sum / count; sensitive to outliers.
- Median = middle value of sorted data; resistant to outliers and best for skewed data.
- Mode = most frequent value; works for both numerical and categorical data.
- Weighted mean multiplies each value by its weight before summing and dividing by total weight.
`,
  examples: [
    "Mean of {4, 8, 10, 14, 14}: (4 + 8 + 10 + 14 + 14) / 5 = 50 / 5 = 10.",
    "Median of {4, 8, 10, 14, 14} is 10; Mode is 14.",
    "Median of {3, 7, 9, 15}: (7 + 9) / 2 = 8.",
    "GPA weighted mean: an A (4.0) in a 4-credit class and a B (3.0) in a 2-credit class give (4×4 + 3×2)/(4+2) = 22/6 ≈ 3.67.",
    "In a right-skewed income distribution, the mean income is greater than the median income."
  ],
};

export default topic;
