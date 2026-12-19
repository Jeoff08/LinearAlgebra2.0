// filename: percentiles.ts

const topic = {
  id: "percentiles",
  title: "Percentiles",
  summary: "Find percentiles, quartiles, and the five-number summary, compute interquartile range (IQR), detect outliers, and interpret box plots.",
  details: `
Measures of relative standing like percentiles and quartiles tell us where a single value sits compared to the rest of a dataset. They answer a different question than measures of center or spread. The mean, median, and mode tell us what a typical value looks like; the range and standard deviation tell us how spread out the data is. Percentiles and quartiles tell us where a particular observation falls within the ordered data. This is the language of standardized tests, growth charts, and salary reports, and it is the foundation for the five-number summary, the interquartile range, outlier detection, and box plots.

The distinction between a percentile and a percent is the source of most confusion in this topic. A percentile is a position in the ordered data, expressed as a percent. Being at the 85th percentile means that 85% of the values fall at or below your value it does not mean you scored 85%. A student who answers 60% of questions correctly on a hard exam can still be at the 85th percentile if most classmates scored lower. The percentile describes the student's position relative to the group, not the student's raw performance. This is why percentiles are so useful in standardized testing: they make scores from different exams directly comparable, because they rank each score against the group that took that exam.

Percentiles are also resistant to outliers in a way that the mean and standard deviation are not. Because a percentile is defined by position rather than by magnitude, a single extreme value can move the percentile only if it crosses the cut point. This is why income, home prices, and growth measurements are typically reported as percentiles or medians rather than means: the mean income is pulled up by a small number of billionaires, but the 90th percentile income is not. When the data have a long tail, percentiles give a more honest picture of the typical observation than the mean does, and the five-number summary built from them is one of the most robust summaries available.

This topic covers the computation and interpretation of percentiles, the special case of quartiles, the five-number summary, the interquartile range and why it is preferred over the range for skewed data, the 1.5 × IQR rule for flagging outliers, the construction and interpretation of box plots, the relationship between box plots and skewness, and the common errors that produce wrong percentile, quartile, or outlier results.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PERCENTILES AND PERCENTILE RANK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a sorted dataset of n values, the k-th percentile (Pk) is a value such that roughly k% of the data is less than or equal to it. Percentiles split the ordered data into 100 equal parts, from P0 (the minimum) to P100 (the maximum). Between them lie P1 through P99, and the k-th percentile is the value that separates the bottom k% of the data from the top (100 − k)%.

The two computations in this topic are inverses of each other, and it is important to keep them straight. The first computation takes a data value and finds its percentile rank that is, the percentage of data at or below it. The second takes a percentile k and finds the data value that sits at that percentile. One starts with a value and produces a percent; the other starts with a percent and produces a value. Students who mix them up end up answering a different question from the one asked.

Finding the Percentile Rank of a Value x:
  Percentile rank of x ≈ (Number of values below x / Total number of values n) × 100

This gives the percentage of observations strictly below x. Some textbooks count values equal to x as well, so the result can differ by a small amount depending on convention. In this course, use the number of values strictly below x and round to the nearest whole percent for interpretation. The percentile rank is a position, not a proportion: a value at the 90th percentile is not "90% correct" or "in the top 90%," it is in the top 10%.

Finding the Value at the k-th Percentile (Pk):
1. Sort the data from smallest to largest.
2. Compute the locator index: L = (k / 100) × n.
   - If L is NOT a whole number, round UP to the next whole number and take that position.
   - If L IS a whole number, take the average of the values at positions L and L + 1.

The locator L is the key to the whole procedure, and its two cases are worth understanding rather than memorizing. When L is a whole number, the k-th percentile falls exactly between two data positions, and the convention is to average the two values at L and L + 1. When L is not a whole number, the percentile falls between two positions, and the convention is to round up to the next position and report that value. The averaging convention when L is a whole number is the one that surprises students: it means that many percentiles are not actual data values. P30 in the worked example below is 66.5, which is not one of the original scores. That is fine the percentile is a cut point, not necessarily an observation.

Worked Example 1 (Finding percentile values): Find P30 and P75 for the sorted scores 52, 58, 63, 70, 74, 78, 81, 85, 90, 96 (n = 10).
- P30: L = (30/100) × 10 = 3, a whole number. Average the 3rd and 4th values: (63 + 70)/2 = 66.5.
- P75: L = (75/100) × 10 = 7.5, not a whole number. Round up to position 8, which is 85.
- Interpretation: about 30% of the scores are at or below 66.5, and about 75% are at or below 85.

The example shows both cases of the locator rule in a single dataset. For P30 the locator is a whole number, so the percentile is the average of the two adjacent values; for P75 the locator is not a whole number, so the percentile is the value at the rounded-up position. The example is worth studying because it shows that the rule is not arbitrary it produces a cut point that has the right proportion of data below it and because it shows that the percentile does not need to be an actual observation. The check is that about 30% of the ten values fall at or below 66.5, which is true (52, 58, and 63 are below, and 66.5 sits between 63 and 70).

Worked Example 2 (Finding percentile rank): In a class of 25 students, Maya's test score is higher than 18 of her classmates. Find and interpret her percentile rank.
- Percentile rank = (18/25) × 100 = 72.
- Maya is at the 72nd percentile.
- Interpretation: about 72% of the class scored at or below Maya, and about 28% scored higher.

The example is the reverse computation from Worked Example 1. It starts with a value (Maya's score) and produces a percent, rather than starting with a percent and producing a value. The interpretation is the point: the 72nd percentile means her score is above roughly 72% of the class, not that she got 72% correct. This is the single most common misinterpretation of percentiles, and it is worth repeating that a percentile is a position in the group, not a percentage of the material.

Worked Example 3 (Percentile with a small dataset): Find P90 of the dataset {4, 6, 8, 10, 12}.
- L = (90/100) × 5 = 4.5, not a whole number. Round up to position 5.
- P90 = 12.

The example shows the locator rule on a very small dataset. With n = 5, each value represents 20% of the data, so percentiles are coarse P90 lands on the largest value. This is worth noting because percentiles are less meaningful on small datasets than on large ones: with five values, P90 and P100 are the same value, and the distinction between them is lost. The example is worth studying because it shows that the percentile method is a defined convention, not a physical measurement, and its output is only as precise as the data allow.

Properties of Percentiles:
- Percentiles are resistant to outliers because they depend on position, not on the magnitude of extreme values.
- P0 is the minimum and P100 is the maximum.
- P50 is the median the value that splits the data into two halves.
- Pk is not necessarily an actual data value; it is a cut point.
- Percentiles do not tell us how far apart values are, only where a value sits.
- Different software packages may use slightly different percentile conventions for small datasets, so state the method being used.
- "Percentile" and "percentage" are different concepts: percentile is a position, percentage is a proportion out of 100.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. QUARTILES AND THE FIVE-NUMBER SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Quartiles are the special percentiles that split the ordered data into four equal quarters, each holding roughly 25% of the data. They are the percentiles most used in practice, and they are the building blocks of the five-number summary and the box plot.

- Q1 (First Quartile) = P25, the median of the lower half of the data.
- Q2 (Second Quartile) = P50 = Median, the overall middle value.
- Q3 (Third Quartile) = P75, the median of the upper half of the data.

The correspondence between quartiles and percentiles is worth memorizing, because it unifies the two concepts. Q1 is the same as P25, Q2 is the same as P50, and Q3 is the same as P75. The quartiles are not a new idea they are percentiles at 25, 50, and 75 but they are used so often that they have their own names.

Five-Number Summary:
  Minimum, Q1, Median (Q2), Q3, Maximum

The five-number summary is a compact description of a dataset that captures its center, its spread, and its shape in five numbers. The minimum and maximum bound the data; Q1 and Q3 bound the middle 50% of the data; and the median describes the center. Two datasets with the same median can have very different five-number summaries if their spreads or their skews differ, and comparing five-number summaries side by side is often the quickest way to see those differences.

Finding Q1 and Q3 using the median-split method:
1. Sort the data and find the median, Q2.
2. If n is odd, exclude the median value from both halves.
3. Q1 is the median of the lower half.
4. Q3 is the median of the upper half.

The median-split method is one of several conventions for quartiles, and the differences among them are small but real. The rule to remember is that Q1 is the median of the lower half of the data and Q3 is the median of the upper half, and the median itself is excluded from both halves when n is odd. This is the convention used in this course, and it produces the same Q2 as the overall median by construction.

Worked Example 4 (Five-number summary, odd n): Find the five-number summary of {10, 12, 15, 18, 20, 24, 30} (n = 7).
- Median = 18, the 4th value.
- Lower half = {10, 12, 15}, so Q1 = 12.
- Upper half = {20, 24, 30}, so Q3 = 24.
- Five-number summary: 10, 12, 18, 24, 30.

The example shows the median-split method with an odd number of values. The median is a single value, so it is excluded from both halves, and Q1 and Q3 are computed from the remaining three values on each side. The five-number summary is complete in a single line, and it says that the data run from 10 to 30, that the middle half falls between 12 and 24, and that the center is at 18. The example is worth studying because the odd-n case is where the median-exclusion rule matters, and because the five-number summary is the input to both the IQR and the box plot.

Worked Example 5 (Five-number summary, even n): Find the five-number summary of {4, 6, 8, 10, 12, 14} (n = 6).
- Median = average of the 3rd and 4th values = (8 + 10)/2 = 9.
- Lower half = {4, 6, 8}, so Q1 = 6.
- Upper half = {10, 12, 14}, so Q3 = 12.
- Five-number summary: 4, 6, 9, 12, 14.

The even-n case has no single middle value, so the median is the average of the two middle values, and the halves are the three values on each side. The median of 9 is not in the dataset, but it is the correct median. The example is worth studying because even-n cases are where students most often pick one of the middle values instead of averaging them, and the five-number summary makes the error easy to catch because the median must be between Q1 and Q3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE INTERQUARTILE RANGE (IQR)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Interquartile Range (IQR):
  IQR = Q3 - Q1

The IQR measures the spread of the middle 50% of the data. It is the width of the interval from the first quartile to the third quartile, and it says how far apart the data are in the central half of the distribution. A small IQR means the middle 50% of the data is tightly clustered; a large IQR means the middle 50% is more spread out.

The IQR is preferred over the range for skewed data, and the reason is its resistance to outliers. The range uses only the two extreme values, so a single outlier at either end can make the range enormous while the rest of the data is tightly bunched. The IQR ignores the extremes entirely: it is computed from the 25th and 75th percentiles, so the data values beyond those percentiles do not affect it. This is why the IQR is described as a "resistant" measure of spread, alongside the median as a resistant measure of center.

The interpretation of the IQR is worth stating explicitly. In any dataset, roughly 50% of the values lie between Q1 and Q3. This is by construction: Q1 is the 25th percentile and Q3 is the 75th percentile, so the 50% of the data between them is the central half. If a dataset has Q1 = 12 and Q3 = 24, then the middle half of the data lies between 12 and 24, and the IQR of 12 describes how wide that interval is. The IQR has the same units as the original data, which makes it easier to interpret than the variance.

Worked Example 6 (Computing the IQR): Find the IQR of {10, 12, 15, 18, 20, 24, 30}.
- From Worked Example 4, Q1 = 12 and Q3 = 24.
- IQR = 24 - 12 = 12.
- Interpretation: the middle 50% of the data lies within a span of 12 units.

The example shows the IQR computed from the five-number summary of Worked Example 4. The IQR of 12 means the central half of the data spans 12 units, from 12 to 24. The full range is 20 (from 10 to 30), so the central half is noticeably narrower than the full data. The example is worth studying because the IQR is the input to the outlier rule in the next section, and because the comparison between the IQR and the range is a quick check on whether the data have outliers: if the IQR is small relative to the range, the extremes are unusually far from the center.

Worked Example 7 (IQR with an even-sized dataset): Find the IQR of {4, 6, 8, 10, 12, 14}.
- From Worked Example 5, Q1 = 6 and Q3 = 12.
- IQR = 12 - 6 = 6.
- Interpretation: the middle 50% of the data lies within a span of 6 units.

The example shows the IQR on the even-n dataset. The computation is the same subtraction, but the quartiles come from the even-n five-number summary. The example is worth studying because the IQR does not depend on n being odd or even: it is always Q3 − Q1, and the only thing that changes with n is how Q1 and Q3 are computed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DETECTING OUTLIERS WITH THE 1.5 × IQR RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A data value is a suspected outlier if it falls outside the fences:
- Lower Fence = Q1 - 1.5 × IQR
- Upper Fence = Q3 + 1.5 × IQR

The fences are the boundaries of "ordinary" data, and any value beyond them is flagged for further investigation. Values between a fence and 3 × IQR beyond the fence are sometimes called mild outliers, and values more than 3 × IQR beyond a fence are sometimes called extreme outliers. These labels are conventions, not strict laws, and the 1.5 and 3 multipliers are chosen because they work well in practice for bell-shaped data and for moderately skewed data.

The reason 1.5 works is worth understanding rather than memorizing. For a bell-shaped distribution, the fences typically fall about 2.7 standard deviations from the mean, which is far enough that only rare values trigger them. In a standard normal distribution, only about 0.7% of values fall beyond 2.7 standard deviations, so the rule flags roughly that proportion in well-behaved data. If the data are heavily skewed or heavy-tailed, the rule flags more values, and that is a signal that the data are not bell-shaped rather than a problem with the rule.

Worked Example 8 (Applying the outlier rule): Suppose Q1 = 40, Median = 52, and Q3 = 60. Find the fences and identify any suspected outliers in {5, 45, 52, 60, 95}.
- IQR = 60 − 40 = 20.
- Lower Fence = 40 − 1.5(20) = 40 − 30 = 10.
- Upper Fence = 60 + 1.5(20) = 60 + 30 = 90.
- 5 is below 10, and 95 is above 90, so both are suspected outliers.

The example shows the outlier rule in action. The fences of 10 and 90 bound the ordinary data, and the values 5 and 95 fall outside them. Both are flagged as suspected outliers. The example is worth studying because it shows that outliers can occur on both sides of the data at once, and because it shows that the fences are computed from the quartiles and the IQR, not from the extremes themselves.

Worked Example 9 (Fences with a small IQR): Suppose Q1 = 12, Q3 = 24, and IQR = 12. Find the fences.
- Lower Fence = 12 − 1.5(12) = 12 − 18 = −6.
- Upper Fence = 24 + 1.5(12) = 24 + 18 = 42.
- Any value below −6 or above 42 is a suspected outlier.

The example shows a case where the lower fence is negative. If the data are scores, times, or other non-negative quantities, a negative lower fence means that no values on the low side can be outliers the lower tail simply ends at zero. This is a common situation and a useful sanity check: if the lower fence is negative for non-negative data, only the upper tail needs to be checked. The example is worth studying because it shows that the rule produces sensible results even when the arithmetic produces fences outside the natural range of the data.

Important cautions about outliers:
- An outlier is not necessarily a mistake. It may be a data-entry error, a genuine extreme observation, or a value from a different population.
- Removing an outlier changes the mean, the standard deviation, and the conclusions, so it should never be done automatically.
- The 1.5 × IQR rule is a descriptive convention for flagging values, not a proof that a value is invalid.
- A flagged value should be investigated, and the investigation should be reported along with the data.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. BOX PLOTS (BOX-AND-WHISKER PLOTS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A box plot visually displays the five-number summary:
- A box spans from Q1 to Q3, so the width of the box is the IQR.
- A line inside the box marks the median.
- Whiskers extend from the box to the smallest and largest non-outlier values.
- Outliers are plotted individually as dots or asterisks beyond the whiskers.

The box plot is the graphical partner of the five-number summary. Every feature of the plot corresponds to a number in the summary: the ends of the box are Q1 and Q3, the line inside the box is the median, and the ends of the whiskers are the smallest and largest values that are not outliers. The outliers are drawn individually so that the extreme values are visible without distorting the box and the whiskers. This is why the whiskers do not necessarily reach the minimum and maximum they reach the most extreme non-outlier values, and the outliers are shown separately.

Interpreting a box plot:
- Symmetric: the median is near the center of the box, and the whiskers are roughly equal in length.
- Right-skewed: the median is closer to Q1, and the right whisker is longer.
- Left-skewed: the median is closer to Q3, and the left whisker is longer.
- Outliers appear as separate points beyond the whiskers.
- A long box means a large IQR, so the middle 50% of the data is spread out.
- A short box means a small IQR, so the middle 50% is tightly clustered.

The relationship between the box plot and skewness is worth practicing, because box plots are the fastest way to see the shape of a distribution. In a right-skewed distribution, the right tail is longer, so the right whisker is longer than the left and the median is pushed toward Q1. In a left-skewed distribution, the reverse is true: the left whisker is longer and the median is closer to Q3. In a symmetric distribution, the median sits near the middle of the box and the two whiskers are about the same length. Comparing two or more box plots side by side is therefore a quick way to compare their centers, their spreads, and their shapes all at once.

Worked Example 10 (Reading a box plot): A box plot has Q1 = 20, Median = 30, Q3 = 45, lower whisker at 10, upper whisker at 70, and one outlier at 95. Describe the distribution.
- The median (30) is closer to Q1 (20) than to Q3 (45), and the right whisker (45 to 70) is longer than the left whisker (10 to 20), so the distribution is right-skewed.
- The outlier at 95 is beyond the upper fence, which is 45 + 1.5(25) = 82.5.
- The IQR is 25, so the middle 50% of the data lies between 20 and 45.

The example shows how to read a box plot feature by feature. The median's position within the box tells you the direction of skew, the whisker lengths confirm it, and the outlier's position relative to the upper fence is checked by computing the fence. The example is worth studying because a single box plot carries a lot of information, and reading it systematically center, spread, shape, outliers prevents the kind of impressionistic misreading that comes from looking at the whole picture at once.

Worked Example 11 (Comparing two box plots): Box plot A has Q1 = 10, Median = 15, Q3 = 20 with whiskers from 5 to 25. Box plot B has Q1 = 30, Median = 40, Q3 = 55 with whiskers from 20 to 70. Compare the two distributions.
- Box plot B has a higher center (median 40 vs. 15) and a larger spread (IQR 25 vs. 10).
- Box plot B is right-skewed (median closer to Q1, longer right whisker); box plot A is roughly symmetric.
- Box plot A has no outliers; box plot B may have some beyond its whiskers.

The example shows how box plots are used to compare groups. The comparison is done on four dimensions at once: center, spread, shape, and outliers. In this case, group B is systematically higher than group A, more spread out, and more right-skewed, and the two groups have different outlier patterns. The example is worth studying because the comparison is the main use of box plots in practice they are drawn side by side on a common axis, and the visual comparison is the point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are predictable, and most of them come from skipping the sort, misapplying the locator rule, or misreading a box plot.

• Computing percentiles or quartiles without sorting the data. Both are defined on the ordered data, so the data must be sorted first. Unsorted input produces values that are not percentiles at all.

• Misapplying the locator rule when L is a whole number. When L is a whole number, the k-th percentile is the average of the values at positions L and L + 1, not the value at position L alone. This is the most common percentile error.

• Picking one of the two middle values for the median when n is even. The median for even n is the average of the two middle values, not either one of them.

• Confusing percentile rank with percentage. The 85th percentile does not mean 85% correct or 85% of the material. It means 85% of the group scored at or below that value.

• Using the range instead of the IQR to describe spread in skewed data. The range is controlled by the two extreme values and can be dominated by a single outlier. The IQR describes the spread of the middle half and is resistant to extremes.

• Forgetting that the median is excluded from both halves when n is odd. In the median-split method, the median value is not included in the lower or upper half, and including it changes Q1 and Q3.

• Flagging outliers without investigating them. The 1.5 × IQR rule is a descriptive convention; a flagged value is suspected, not confirmed. Every outlier should be checked against the original data and reported.

• Reading a box plot as if the box were the whole data. The box shows only the middle 50% of the data. The whiskers and the outliers describe the tails, and ignoring them gives a misleading picture of the spread.

• Comparing box plots of different sample sizes without noting the sample size. Box plots do not show n, so two plots with very different sample sizes can look equally authoritative.

Every one of these errors disappears if the data are sorted first, the locator rule and the median-split method are applied carefully, and the box plot is read feature by feature instead of as a single impression.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• The k-th percentile divides the bottom k% of sorted data from the top (100 − k)%. It is a position in the ordered data, not a percentage of correct answers or of the material.

• Percentile rank goes from a value to a percent; the k-th percentile goes from a percent to a value. Keep the two computations straight.

• The locator rule is L = (k/100) × n. If L is a whole number, average the values at L and L + 1. If L is not a whole number, round up and take that position.

• Quartiles Q1, Q2, and Q3 correspond to P25, P50 (median), and P75. They split the data into four equal quarters.

• The five-number summary is Min, Q1, Median, Q3, Max. It captures center, spread, and shape in five numbers and is the basis of the IQR and the box plot.

• The IQR = Q3 − Q1 measures the spread of the middle 50% of the data. It is resistant to outliers and is preferred over the range for skewed data.

• Values below Q1 − 1.5·IQR or above Q3 + 1.5·IQR are suspected outliers. The rule flags values for investigation; it does not prove they are errors.

• Box plots display the five-number summary and make outliers and skewness easy to spot. A longer whisker on one side, with the median pushed toward the other side, indicates skew in that direction.

• Percentiles, quartiles, and the IQR are resistant measures of position and spread. They describe where values sit and how the middle of the data is distributed, without being distorted by extreme values.

• The five-number summary and the box plot are the natural summary of a dataset that may be skewed or have outliers. When the mean and standard deviation are inappropriate because of skew or outliers, the five-number summary and the box plot are the appropriate alternative.
`,
  examples: [
    "If 18 out of 25 students scored below Maya, Maya's percentile rank is (18 / 25) × 100 = 72nd percentile about 72% of the class scored at or below her.",
    "For the sorted set {52, 58, 63, 70, 74, 78, 81, 85, 90, 96}, P30 = (63 + 70) / 2 = 66.5 because L = 0.30 × 10 = 3 is a whole number.",
    "For the same set, P75 = 85 because L = 0.75 × 10 = 7.5 rounds up to the 8th value.",
    "For the same set, P90 = 90 because L = 0.90 × 10 = 9 is a whole number, so P90 = (90 + 96) / 2 = 93.",
    "P50 is the median, so the 50th percentile of any dataset is its median.",
    "Being at the 90th percentile does not mean scoring 90%; it means about 90% of the group scored at or below that value.",
    "For {10, 12, 15, 18, 20, 24, 30}, Median = 18, Q1 = 12, Q3 = 24, and IQR = 24 - 12 = 12.",
    "For {4, 6, 8, 10, 12, 14}, Median = 9, Q1 = 6, Q3 = 12, and IQR = 12 - 6 = 6.",
    "The five-number summary of {10, 12, 15, 18, 20, 24, 30} is 10, 12, 18, 24, 30.",
    "The five-number summary of {4, 6, 8, 10, 12, 14} is 4, 6, 9, 12, 14.",
    "With Q1 = 12 and IQR = 12, the lower outlier fence is 12 - 1.5(12) = -6 and the upper fence is 24 + 18 = 42.",
    "With Q1 = 40, Median = 52, Q3 = 60, the fences are 10 and 90; the value 95 is a suspected outlier.",
    "A negative lower fence (such as -6) means no value on the low side can be an outlier when the data are non-negative.",
    "In any dataset, 50% of the data lies between Q1 and Q3 this is the definition of the IQR.",
    "A box plot with a much longer right whisker than left whisker indicates a right-skewed distribution.",
    "A box plot with a median near Q1 and a long right whisker suggests right skew; a median near Q3 and a long left whisker suggests left skew.",
    "The median is always the 50th percentile, so Q2 = P50 = Median these are three names for the same value.",
    "Percentiles are resistant to outliers because they depend on position, not magnitude; a single extreme value does not change the middle of the ordered data.",
    "Comparing box plots: group B with median 40, IQR 25, and a long right whisker has a higher center, more spread, and more right skew than group A with median 15, IQR 10, and symmetric whiskers.",
    "Outlier caution: a value flagged by the 1.5 × IQR rule is a suspected outlier, not a confirmed error it should be investigated, not automatically deleted.",
    "The median-split method excludes the median from both halves when n is odd; including it would change Q1 and Q3.",
    "Different software may use slightly different percentile conventions for small datasets; always state the method when reporting Pk.",
  ],
};

export default topic;