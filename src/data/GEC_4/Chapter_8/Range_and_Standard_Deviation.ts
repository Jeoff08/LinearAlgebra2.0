// filename: range-and-standard-deviation.ts

const topic = {
  id: "range-and-standard-deviation",
  title: "Range and Standard Deviation",
  summary: "Measure data spread using range, variance, and standard deviation, and apply Chebyshev's Theorem and the Empirical Rule.",
  details: `
Two datasets can have the exact same mean yet look completely different. For example, {49, 50, 51} and {0, 50, 100} both have a mean of 50, but the second set is far more spread out. Measures of variation (dispersion) quantify how spread out the data is. They answer a different question than measures of center. The mean, median, and mode tell us what a typical value looks like; the range, variance, and standard deviation tell us how far apart the values are and how much the typical value can be trusted as a summary. A mean of 50 is a very different statement when the data run from 49 to 51 than when they run from 0 to 100, and a complete description of a dataset therefore requires both a measure of center and a measure of spread.

The need for measures of spread is easiest to see with a comparison. Consider three datasets: {49, 50, 51}, {40, 50, 60}, and {0, 50, 100}. All three have a mean of 50 and a median of 50, so all three measures of central tendency agree. But the datasets look nothing alike. The first is tightly clustered around 50, the second is moderately spread out, and the third has values at the extremes. Anyone choosing between the three datasetssay, deciding which of three suppliers has the most consistent delivery timeswould care about the spread as much as the center. The measures in this topic are the tools for making that comparison quantitative.

The range is the simplest measure of spread, and it is defined by the two extreme values. It is quick to compute and easy to interpret, but its reliance on the extremes makes it fragile: a single outlier can make the range enormous while the rest of the data is tightly bunched. The standard deviation is the more sophisticated measure, and it is built from the deviations of every value from the mean. It uses all the data, which makes it more informative than the range, but it is also sensitive to outliers, because a single extreme value contributes a large squared deviation to the total. The variance is the square of the standard deviation, and the standard deviation is the variance expressed back in the original units.

Understanding why the standard deviation is defined the way it is turns out to be more useful than memorizing the formula. The deviations from the mean sum to zero by construction, so the average deviation is always zero and is useless as a measure of spread. Squaring the deviations before averaging solves that problemsquares are never negative, so they do not cancelbut it changes the units to squared units. Taking the square root at the end returns the result to the original units, which is why the standard deviation is preferred over the variance for interpretation. The division by n − 1 rather than n is a correction that makes the sample variance an unbiased estimator of the population variance, and it is the reason sample and population formulas differ.

The standard deviation is the natural measure of spread when the data are roughly symmetric and bell-shaped, because of the Empirical Rule. In a bell-shaped distribution, about 68% of the data falls within one standard deviation of the mean, about 95% within two, and about 99.7% within three. This makes the standard deviation a direct summary of how the data are distributed, and it is the reason the standard deviation is the default measure of spread in most of statistics. When the distribution is not bell-shaped, Chebyshev's Theorem still provides a guaranteed minimum for the proportion of data within k standard deviations of the mean, which is weaker but always true.

This topic covers the computation and interpretation of the range, the computation of the variance and standard deviation for both samples and populations, the reason the formula divides by n − 1, the Empirical Rule for bell-shaped data, Chebyshev's Theorem for any dataset, the choice among range, IQR, and standard deviation, and a set of common errors that produce wrong or misleading measures of spread.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE RANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Range = Maximum Value - Minimum Value

The range is the difference between the largest and smallest values in the dataset. It is the total width of the data from end to end, and it is the simplest measure of spread to compute. If the largest value is 40 and the smallest is 12, the range is 40 − 12 = 28. The range is expressed in the same units as the data, so a range of 28 points on a test is 28 points of spread, and a range of 28 inches is 28 inches of spread.

The range has a physical interpretation that is worth remembering because it explains its behavior. The range is the length of the interval that contains all the data. Every value in the dataset lies within an interval of that length, and no shorter interval can contain all the data. This is why the range is described as the "total spread" of the data, in contrast to the standard deviation, which describes the "typical spread" of the data.

The range's defining weakness is that it depends on only two values. Because it uses only the minimum and the maximum, it ignores everything in between. Two datasets with the same range can have completely different distributions: {0, 1, 1, 1, 100} and {0, 25, 50, 75, 100} both have a range of 100, but the first has almost all its values bunched at one end and the second has them evenly spread. The range is also heavily affected by outliers, because a single extreme value at either end becomes the maximum or the minimum and therefore determines the whole range. This is why the range is used mainly as a quick descriptive statistic and is rarely the sole measure of spread in serious analysis.

Worked Example 1 (Computing the range): Find the range of {12, 18, 25, 31, 40}.
- Maximum = 40, Minimum = 12.
- Range = 40 − 12 = 28.
- The data span 28 units from end to end.

The example is the simplest possible computation of the range. The maximum and minimum are identified from the data, and the difference is taken. The example is worth studying because the range is often computed without sorting, and the maximum and minimum are the easiest quantities to identify. The check is that the range is always non-negative, and it is zero only when every value is identical.

Worked Example 2 (Range sensitivity to outliers): Find the range of {12, 18, 25, 31, 40} and of {12, 18, 25, 31, 400}, and compare them.
- Original range: 40 − 12 = 28.
- Modified range: 400 − 12 = 388.
- A single extreme value increases the range by a factor of about 14, even though the other four values did not change.

The example shows the range's outlier sensitivity in numbers. Replacing 40 with 400 does not change the bulk of the data at all, but it makes the range nearly fourteen times larger. The mean, by contrast, would change by only 72 points (from 25.2 to 97.2), and the median would not change at all. The range is therefore the most fragile of the common spread measures, and this is why it is usually paired with the IQR or the standard deviation when describing a dataset with possible outliers.

Worked Example 3 (Range with no spread): Find the range of {7, 7, 7, 7}.
- Maximum = 7, Minimum = 7.
- Range = 7 − 7 = 0.
- A range of 0 means the data are constant.

The example shows the zero-range case. When every value is identical, the minimum and maximum are the same, and the range is zero. The range is always non-negative, and it is zero only when all values are identical. This is a useful sanity check: a negative range is impossible, and a range of zero tells you the data have no variation at all.

Properties of the Range:
- Range ≥ 0 always; Range = 0 only when all values are identical.
- Range has the same units as the original data.
- Range is determined by only two values (the extremes), so it ignores the shape of the distribution.
- Range is heavily affected by outliers and is not resistant.
- Range is useful as a quick descriptive statistic and as a bound: every value in the dataset lies within the range.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. VARIANCE AND STANDARD DEVIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard deviation measures the typical distance of data values from the mean. Where the range uses only the two extremes, the standard deviation uses every value in the dataset. This makes it more informative than the range, at the cost of being more computationally involved and also more sensitive to outliers (because every value contributes).

Sample Variance (s²) and Sample Standard Deviation (s):
1. Find the sample mean x-bar.
2. Find each deviation from the mean: (x − x-bar).
3. Square each deviation: (x − x-bar)².
4. Sum the squared deviations and divide by (n − 1):
   s² = sum(x − x-bar)² / (n − 1)
5. Take the square root:
   s = sqrt( sum(x − x-bar)² / (n − 1) )

For an entire POPULATION of size N, the formulas are the same except that the division is by N and the notation is different:
   sigma² = sum(x − mu)² / N
   sigma = sqrt( sum(x − mu)² / N )

The distinction between sample and population is the same as in the previous topic, and it reflects the same substantive distinction. A sample is a subset of a larger population, and the sample standard deviation s is a statistic that estimates the population standard deviation σ. The formulas are nearly identicalsum of squared deviations over countbut the denominators differ, and the difference matters.

The division by n − 1 instead of n is worth understanding rather than memorizing. The deviations in the numerator are computed from the sample mean, and the sample mean is chosen to minimize the sum of squared deviations for that sample. This means that the deviations are slightly "too small" on averagethey underestimate the true variability around the population mean. Dividing by n − 1 rather than n corrects for this underestimation, and it makes the sample variance an unbiased estimator of the population variance. When n is large, the difference between n and n − 1 is negligible; when n is small, the difference is substantial, and dividing by n would systematically underestimate the population variance.

The reason the deviations are squared, rather than used directly, is that the deviations sum to zero by construction. The sum of (x − x-bar) over all values is exactly zero, so the average deviation is zero for every dataset, and a measure of spread based on the average deviation would be useless. Squaring makes all the deviations non-negative, so they no longer cancel, and the average squared deviation becomes a meaningful measure of spread. The price of squaring is that the result is in squared unitsa standard deviation of 5 points becomes a variance of 25 "points squared"and the square root at the end undoes this, returning the result to the original units.

Worked Example 4 (Computing the sample standard deviation): Find the sample standard deviation of {4, 6, 8, 10, 12}.
- Step 1: x-bar = (4 + 6 + 8 + 10 + 12)/5 = 40/5 = 8.
- Step 2 & 3 (deviations squared):
  (4 − 8)² = 16
  (6 − 8)² = 4
  (8 − 8)² = 0
  (10 − 8)² = 4
  (12 − 8)² = 16
- Step 4: Sum = 16 + 4 + 0 + 4 + 16 = 40.
  s² = 40/(5 − 1) = 40/4 = 10.
- Step 5: s = sqrt(10) ≈ 3.16.

The example is the standard illustration of the standard deviation computation. The mean is 8, the deviations are −4, −2, 0, 2, 4, and their squares are 16, 4, 0, 4, 16. The sum of squared deviations is 40, and dividing by 4 (n − 1) gives a sample variance of 10. The square root gives a standard deviation of about 3.16. The example is worth studying because it shows each step of the formula in a concrete case, and because the deviations are symmetric around the meanwhich makes the example easy to follow and easy to check. The result of 3.16 means that the typical value in this dataset is about 3.16 units away from the mean of 8.

Worked Example 5 (Computing the population standard deviation): Find the population standard deviation of the population {4, 6, 8, 10, 12}.
- Step 1: mu = (4 + 6 + 8 + 10 + 12)/5 = 8.
- Step 2 & 3: the squared deviations are 16, 4, 0, 4, 16, as before.
- Step 4: Sum = 40. sigma² = 40/5 = 8.
- Step 5: sigma = sqrt(8) ≈ 2.83.

The example shows the population computation with the same data as Worked Example 4. The only difference is the denominator: 5 (population) instead of 4 (sample). The population standard deviation of 2.83 is smaller than the sample standard deviation of 3.16, because the smaller denominator produces a larger variance. The example is worth studying because it shows that the distinction between sample and population matters, and because it shows that the "correct" formula depends on whether the data are a sample or the entire population. In practice, most datasets are samples, and the sample formula is the one usually used.

Worked Example 6 (Standard deviation of constant data): Find the sample standard deviation of {7, 7, 7, 7}.
- Mean = 7.
- Deviations: 0, 0, 0, 0.
- Squared deviations: 0, 0, 0, 0.
- Sum = 0, so s² = 0/3 = 0, and s = 0.
- A standard deviation of 0 means there is no variation in the data.

The example shows the zero-standard-deviation case. When every value is identical, every deviation from the mean is zero, so every squared deviation is zero, and the standard deviation is zero. The standard deviation is always non-negative, and it is zero only in the constant case. This is the counterpart of the range's zero case, and the two measures agree here: both are zero if and only if the data are constant.

Worked Example 7 (Standard deviation of a small sample): Find the sample standard deviation of {2, 4, 6}.
- Mean = 4.
- Deviations: −2, 0, 2. Squared: 4, 0, 4.
- Sum = 8. s² = 8/(3 − 1) = 8/2 = 4. s = 2.
- The typical value is about 2 units from the mean.

The example is a small case that is easy to verify by hand. The mean is 4, the deviations are −2, 0, 2, and the squared deviations are 4, 0, 4. The sum is 8, and dividing by 2 gives a variance of 4, so the standard deviation is 2. The example is worth studying because it shows the effect of the n − 1 correction clearly: dividing by 2 instead of 3 makes the variance larger, and this is what corrects the underestimation in small samples.

Properties of Standard Deviation:
- s ≥ 0 always; s = 0 only when all data values are identical.
- s has the same units as the original data, whereas variance has squared units.
- s uses all the data, so it is more informative than the range but more sensitive to outliers.
- s is affected by outliers because each squared deviation contributes to the total, and extreme values have large deviations.
- s is not resistant; when outliers are present, the IQR is often a better measure of spread.
- Adding a constant to every value does not change s (it shifts the data but not the spread).
- Multiplying every value by a constant c multiplies s by |c| (spread scales with the data).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. INTERPRETING STANDARD DEVIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A standard deviation by itself is just a number. Interpreting it requires knowing whether the data are bell-shaped or not, because two different rules apply.

1. Empirical Rule (for bell-shaped / normal distributions):
   - ~68% of data falls within 1 standard deviation of the mean (mu ± 1·sigma).
   - ~95% falls within 2 standard deviations (mu ± 2·sigma).
   - ~99.7% falls within 3 standard deviations (mu ± 3·sigma).

The Empirical Rule is the reason the standard deviation is the default measure of spread in statistics. For a bell-shaped distribution, the standard deviation directly tells you where the data lie. About two-thirds of the data are within one standard deviation of the mean, about 95% are within two, and almost all the data are within three. This means you can picture a bell-shaped distribution from just two numbers: the mean locates the center, and the standard deviation locates the shoulders.

2. Chebyshev's Theorem (works for ANY distribution shape, for k > 1):
   At least 1 − 1/k² of the data lies within k standard deviations of the mean:
   - k = 2: at least 1 − 1/4 = 75% within ±2s.
   - k = 3: at least 1 − 1/9 ≈ 88.9% within ±3s.
   - k = 4: at least 1 − 1/16 = 93.75% within ±4s.

Chebyshev's Theorem is the fallback when the distribution is not bell-shaped. It gives a guaranteed minimum proportion of data within k standard deviations of the mean, regardless of the shape of the distribution. The guarantee is weaker than the Empirical Rule75% instead of 95% for k = 2but it is always true. When the distribution is bell-shaped, the Empirical Rule gives the more precise proportions; when it is not, Chebyshev's Theorem gives the minimum that must hold.

The contrast between the two rules is worth keeping in mind. The Empirical Rule is an approximation that applies only to bell-shaped distributions and gives precise proportions. Chebyshev's Theorem is an inequality that applies to any distribution and gives guaranteed minimums. When the distribution is bell-shaped, use the Empirical Rule; when it is not, use Chebyshev's Theorembut remember that Chebyshev's guarantee is a lower bound, and the actual proportion may be much higher.

Worked Example 8 (Empirical Rule): Test scores are bell-shaped with mean 75 and standard deviation 8. About what proportion of scores lie between 59 and 91?
- 59 = 75 − 2(8), and 91 = 75 + 2(8), so the interval is mean ± 2 standard deviations.
- By the Empirical Rule, about 95% of scores lie in this interval.

The example is the standard application of the Empirical Rule. The interval from 59 to 91 is exactly two standard deviations on either side of the mean, so the 95% figure applies. The example is worth studying because it shows how to check whether an interval corresponds to k standard deviations: compute the endpoints as mean ± k·s, and match k to the Empirical Rule. The same method works for one standard deviation (68%) and three standard deviations (99.7%).

Worked Example 9 (Empirical Rule with one standard deviation): With the same test scores (mean 75, s = 8), about what proportion of scores lie between 67 and 83?
- 67 = 75 − 8, and 83 = 75 + 8, so the interval is mean ± 1 standard deviation.
- By the Empirical Rule, about 68% of scores lie in this interval.

The example shows the one-standard-deviation case. The interval from 67 to 83 is one standard deviation on either side of the mean, so the 68% figure applies. The example is worth studying because the one-standard-deviation case is the most common use of the Empirical Rule in practice: it describes the "typical" range of the data and is often reported as the mean ± one standard deviation.

Worked Example 10 (Chebyshev's Theorem): For a dataset with mean 50 and standard deviation 10, at least what proportion of values lie between 30 and 70?
- 30 = 50 − 2(10), and 70 = 50 + 2(10), so the interval is mean ± 2 standard deviations.
- By Chebyshev's Theorem with k = 2, at least 1 − 1/4 = 75% of values lie in this interval.

The example shows Chebyshev's Theorem in the k = 2 case. The interval is two standard deviations on either side of the mean, and the theorem guarantees at least 75% of the data are in that intervalregardless of the shape of the distribution. The guarantee is a lower bound: the actual proportion could be 80%, 90%, or even 100%, but it cannot be less than 75%. The example is worth studying because it shows the difference between an approximation (the Empirical Rule) and a guarantee (Chebyshev), and because it shows how the k = 2 case produces the familiar "at least 75%" figure.

Worked Example 11 (Chebyshev's Theorem with k = 3): For the same dataset (mean 50, s = 10), at least what proportion of values lie between 20 and 80?
- 20 = 50 − 3(10), and 80 = 50 + 3(10), so the interval is mean ± 3 standard deviations.
- By Chebyshev's Theorem with k = 3, at least 1 − 1/9 ≈ 88.9% of values lie in this interval.

The example shows the k = 3 case of Chebyshev's Theorem. The interval is three standard deviations on either side of the mean, and the theorem guarantees at least 88.9% of the data are in that interval. The example is worth studying because it shows that the guarantee strengthens as k increases75% at k = 2, 88.9% at k = 3, 93.75% at k = 4and because the 88.9% figure is the one most often used in textbook problems.

Worked Example 12 (Choosing between the two rules): Suppose a dataset is strongly right-skewed. Can you use the Empirical Rule to estimate the proportion of data within one standard deviation of the mean? What can you say instead?
- The Empirical Rule applies only to bell-shaped distributions, so it cannot be used directly for strongly skewed data.
- Chebyshev's Theorem applies to any distribution, so you can say at least 0% within ±1s (the theorem requires k > 1)  but for k = 2, at least 75% within ±2s is guaranteed.

The example shows the choice between the two rules. When the distribution is skewed, the Empirical Rule's 68–95–99.7 percentages do not apply, because those percentages are specific to the bell shape. Chebyshev's Theorem still applies and gives a guaranteed minimum, but the guarantee is weaker and the theorem says nothing at all for k = 1. The example is worth studying because the choice between the two rules depends on the shape of the distribution, and using the Empirical Rule on skewed data is a common error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CHOOSING THE RIGHT MEASURE OF SPREAD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The range, the IQR, and the standard deviation are not interchangeable, and the choice among them depends on the data and the purpose of the summary. The following guidelines cover the most common situations.

• Use the range when you need a quick description of the total spread, or when you are reporting the minimum and maximum alongside other measures. The range is the simplest measure and the easiest to interpret, but it is not resistant and should not be the only measure of spread for data with outliers.

• Use the standard deviation when the data are roughly symmetric and bell-shaped, and when every value should contribute to the summary. The standard deviation uses all the data and is the basis of the Empirical Rule and most of inferential statistics. It is the natural measure of spread when the data are bell-shaped.

• Use the IQR when the data are skewed or have outliers, and when a resistant measure of spread is needed. The IQR describes the spread of the middle half of the data and is unaffected by the extremes. It is the standard measure of spread in the five-number summary and box plots.

• Report more than one measure when the choice is not obvious, or when the data have outliers. Reporting the range and the IQR together, or the standard deviation and the IQR together, gives a fuller picture than either measure alone.

The comparison between the standard deviation and the IQR is particularly worth practicing, because the two measures disagree in an informative way. If the standard deviation is much larger than the IQR (roughly speaking, more than about twice the IQR divided by 1.35), the data likely have outliers or heavy tails, and the IQR is the more appropriate measure. If the two measures are roughly consistent, the data are well-behaved and either can be used.

Worked Example 13 (Choosing the measure): For each situation, state which measure of spread is most appropriate and explain why.
- The consistency of delivery times with one very late delivery: IQR, because the outlier would distort the standard deviation and the range.
- The spread of adult heights in a population: standard deviation, because heights are roughly symmetric and bell-shaped.
- The spread of incomes in a city: IQR, because income is right-skewed with extreme high earners.
- A quick description of the total spread of test scores with no outliers: range, for simplicity, alongside the standard deviation.
- The spread of a dataset with a bell shape and no outliers: standard deviation, because the Empirical Rule applies.

The example shows the choice of measure applied to five situations. In each case, the choice follows from the shape of the distribution (symmetric vs. skewed) and the presence of outliers. The example is worth studying because it shows that the choice is a decision, not a formula, and the decision should be made deliberately based on the data.

Worked Example 14 (Comparing range, IQR, and standard deviation): For {12, 15, 18, 20, 22, 25, 28, 30, 100}, compute the range, IQR, and standard deviation, and compare them.
- Range = 100 − 12 = 88.
- Sorted data: 12, 15, 18, 20, 22, 25, 28, 30, 100 (n = 9). Median = 22. Lower half = {12, 15, 18, 20}, so Q1 = 16.5. Upper half = {25, 28, 30, 100}, so Q3 = 29. IQR = 29 − 16.5 = 12.5.
- Standard deviation: mean = (12 + 15 + 18 + 20 + 22 + 25 + 28 + 30 + 100)/9 = 270/9 = 30. Sum of squared deviations ≈ 5904, so s² ≈ 5904/8 = 738, and s ≈ 27.2.
- The range (88) and the standard deviation (27.2) are both inflated by the outlier 100, while the IQR (12.5) describes the spread of the middle half and is unaffected.

The example shows the three measures side by side on a dataset with an outlier. The range and standard deviation are both large because the outlier of 100 is far from the rest of the data, and both are poor descriptions of the spread of the bulk of the data. The IQR of 12.5 is the resistant measure, and it describes the middle half without being distorted by the outlier. The example is worth studying because it shows the practical consequence of the difference between resistant and non-resistant measures: when outliers are present, the resistant measure is the honest one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the formula or from forgetting the distinction between resistant and non-resistant measures.

• Dividing by n instead of n − 1 when computing a sample variance. The sample formula divides by n − 1 to correct for the underestimation caused by using the sample mean. Dividing by n produces a biased estimate of the population variance.

• Using the population formula when the data are a sample. The choice between n and N depends on whether the data are a sample or the entire population. In practice, most datasets are samples, and the sample formula is the one usually used.

• Forgetting to square the deviations before summing. The deviations sum to zero by construction, so summing them directly gives zero for every dataset and is useless as a measure of spread. The deviations must be squared (or their absolute values taken) before averaging.

• Reporting the variance as the standard deviation, or vice versa. The variance is in squared units and the standard deviation is in the original units. Reporting the variance when the standard deviation is intended gives a number that is in the wrong units and usually too large.

• Forgetting to take the square root at the end. The standard deviation is the square root of the variance. Stopping at the variance gives the wrong measure and the wrong units.

• Using the Empirical Rule on a distribution that is not bell-shaped. The 68–95–99.7 percentages apply only to bell-shaped distributions. For skewed or irregular distributions, use Chebyshev's Theorem, which applies to any shape.

• Applying Chebyshev's Theorem with k = 1. The theorem requires k > 1, and it says nothing about the proportion within one standard deviation. For k = 1, the bound 1 − 1/1 = 0 is trivially true and useless.

• Treating the range as a resistant measure. The range is determined by the two extreme values and is heavily affected by outliers. It should not be the only measure of spread for data with outliers.

• Forgetting that the standard deviation is sensitive to outliers. A single extreme value contributes a large squared deviation to the sum, so the standard deviation can be inflated by outliers. The IQR is the resistant alternative.

• Confusing "larger standard deviation" with "larger mean." The standard deviation measures spread, not center. Two datasets can have the same mean and very different standard deviations, or the same standard deviation and very different means.

Every one of these errors disappears if the sample/population distinction is identified first, the formula is applied step by step with the squares and the square root, and the shape of the distribution is checked before applying the Empirical Rule or Chebyshev's Theorem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Range = Max − Min. It is simple and easy to interpret, but it uses only the two extreme values and is heavily affected by outliers.

• Standard deviation measures the typical distance of data values from the mean. It uses all the data and is the most informative measure of spread for symmetric data.

• Divide by n − 1 for a sample and by N for a population. The n − 1 correction makes the sample variance an unbiased estimator of the population variance.

• Variance is in squared units and standard deviation is in the original units. The standard deviation is the square root of the variance, which is why it is preferred for interpretation.

• s ≥ 0 always, and s = 0 only when all data values are identical. A larger s means greater spread or variability.

• Use the Empirical Rule (68–95–99.7) for bell-shaped data and Chebyshev's Theorem for any dataset. The Empirical Rule gives precise approximations; Chebyshev gives guaranteed minimums.

• Chebyshev's Theorem requires k > 1 and gives at least 1 − 1/k² of the data within k standard deviations of the mean. At k = 2, at least 75%; at k = 3, at least 88.9%.

• The range and standard deviation are not resistant to outliers; the IQR is. When outliers are present, the IQR is the more honest measure of spread.

• Choosing the right measure of spread depends on the shape of the distribution and the presence of outliers. Use the standard deviation for symmetric data, the IQR for skewed data or data with outliers, and the range for a quick total-spread description.

• Measures of spread are the natural complement to measures of center. A complete description of a dataset includes both: the center tells you what a typical value looks like, and the spread tells you how much the typical value can be trusted as a summary.
`,
  examples: [
    "Range of {12, 18, 25, 31, 40} is 40 - 12 = 28.",
    "Range of {7, 7, 7, 7} is 7 - 7 = 0, meaning the data are constant.",
    "Standard deviation of {7, 7, 7, 7} is 0 because every value equals the mean.",
    "For sample {2, 4, 6}, x-bar = 4, sum of squared deviations = 4 + 0 + 4 = 8, s^2 = 8/2 = 4, and s = 2.",
    "For sample {4, 6, 8, 10, 12}, x-bar = 8, sum of squared deviations = 40, s^2 = 40/4 = 10, and s = sqrt(10) ≈ 3.16.",
    "For the same data treated as a population, sigma^2 = 40/5 = 8, and sigma = sqrt(8) ≈ 2.83.",
    "If test scores are bell-shaped with mean 75 and s = 8, about 68% of scores lie between 67 and 83, about 95% between 59 and 91, and about 99.7% between 51 and 99.",
    "By Chebyshev's Theorem, for any dataset at least 1 - 1/2^2 = 75% of values lie within 2 standard deviations of the mean.",
    "By Chebyshev's Theorem, for any dataset at least 1 - 1/3^2 = 8/9 (88.9%) of values lie within 3 standard deviations of the mean.",
    "Replacing 40 with 400 in {12, 18, 25, 31, 40} changes the range from 28 to 388, even though four of the five values are unchanged.",
    "The range is not resistant to outliers; the IQR is, because it ignores the extreme values.",
    "The standard deviation is not resistant to outliers either, because each squared deviation contributes to the sum.",
    "For {12, 15, 18, 20, 22, 25, 28, 30, 100}, the range is 88 and the standard deviation is about 27.2, both inflated by the outlier, while the IQR is 12.5.",
    "Adding a constant to every value shifts the data but does not change the standard deviation; multiplying by a constant scales the standard deviation by the absolute value of the constant.",
    "The variance has squared units; the standard deviation has the original units and is therefore easier to interpret.",
    "Dividing by n instead of n - 1 produces a biased estimate of the population variance; the n - 1 correction makes the sample variance unbiased.",
    "The Empirical Rule requires a bell-shaped distribution; for skewed data, use Chebyshev's Theorem instead.",
    "Chebyshev's Theorem requires k > 1; for k = 1 the bound 1 - 1/1 = 0 is trivial and useless.",
    "A dataset with mean 50 and standard deviation 10 has at least 75% of its values between 30 and 70 by Chebyshev's Theorem, and about 95% between 30 and 70 by the Empirical Rule if it is bell-shaped.",
    "A larger standard deviation means greater spread, not a larger mean; center and spread are independent properties.",
    "The standard deviation is the square root of the variance, so failing to take the square root leaves the result in squared units.",
    "The range and standard deviation both use the extremes or all the data respectively, but neither is resistant; the IQR is the resistant measure of spread.",
  ],
};

export default topic;