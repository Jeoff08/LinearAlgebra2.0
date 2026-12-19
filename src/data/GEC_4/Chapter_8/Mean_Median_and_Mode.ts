// filename: mean-median-and-mode.ts

const topic = {
  id: "mean-median-and-mode",
  title: "Mean, Median, and Mode",
  summary:
    "Calculate and interpret measures of central tendency  mean, median, mode, and weighted mean  understand how outliers and skewness affect each measure, choose the appropriate measure for a given data set, and compute weighted averages for grades, GPAs, and other weighted contexts.",
  details: `
Measures of central tendency describe the "center" or typical value of a dataset. The three most common measures are the mean, median, and mode. This is the first topic in descriptive statistics, and it is where the question "what is a typical value?" is made precise. The question sounds simple, but it has several different answers, and the differences matter. The mean, median, and mode can all be computed from the same dataset and can all be different from one another, and the choice of which one to report can change the impression the data gives. A company reporting the "average salary" can make its employees look well-paid by reporting the mean or badly-paid by reporting the median, and both numbers can be honest descriptions of the same payroll. Understanding what each measure does, what it is sensitive to, and when it is the right choice is therefore not just a computational skill but a form of statistical literacy.

The mean is the most familiar of the three measures, and it is the one most people think of when they hear "average." It is the sum of the values divided by the number of values, and it has a natural physical interpretation: it is the balance point of the data, the value at which the data would balance if they were placed on a number line. This interpretation is the key to understanding why the mean is sensitive to outliers. A single extreme value acts like a heavy weight at one end of the number line, and it pulls the balance point toward itself. A dataset of incomes with one billionaire will have a mean much higher than the income of almost everyone in the dataset, because the billionaire pulls the balance point up.

The median is the middle value of the sorted data, and it is the measure that is resistant to outliers. Because it depends only on position and not on the magnitude of the values, an extreme value at either end of the data has no effect on the median (as long as the middle of the sorted list does not shift). This is why income and home prices are usually reported using the median: the median describes the typical household or home without being distorted by the small number of extremely high values. The median is the natural measure when the data are skewed, because the skew is caused by extreme values in one tail, and the median is not affected by them.

The mode is the most frequent value, and it is the only measure that works for categorical data. "The most common eye color is brown" is a mode statement, and it cannot be translated into a mean or median because eye color has no numerical values to average or order. The mode is also useful for detecting patterns in numerical data  a dataset with two modes (bimodal) suggests that two different groups have been mixed together  and it is the measure of choice when the goal is to identify the most common category rather than the center of a numerical distribution.

The weighted mean is a generalization of the mean in which each value is multiplied by a weight before summing. It is used whenever the values do not all contribute equally to the total  course grades with different weights, GPAs with different credit hours, or any average in which some observations represent more of the total than others. The weighted mean reduces to the ordinary mean when all weights are equal, and it is the correct way to compute an average when the values have different importance.

This topic covers the mean and its sensitivity to outliers, the median and its resistance to outliers, the mode and its applicability to categorical data, the weighted mean and its computation, the relationship between the mean and median in symmetric and skewed distributions, the choice of which measure to use in a given situation, and a set of common errors that produce wrong or misleading summaries.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MEAN (ARITHMETIC AVERAGE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The mean is the sum of all data values divided by the number of values:

  Sample Mean:  x-bar = (sum of x) / n
  Population Mean:  mu = (sum of x) / N

The distinction between the sample mean and the population mean is a notational one, but it reflects a substantive distinction from the previous topic. The sample mean x̄ is a statistic, computed from a sample, and it is used to estimate the population mean μ, which is a parameter. The formulas are identical  sum divided by count  but the interpretations are different: the sample mean is a known quantity computed from measured data, and the population mean is an unknown quantity that the sample mean estimates.

The mean has a physical interpretation that is worth remembering because it explains its behavior. Imagine the data values placed as weights on a number line, with each value at its position and each value weighing the same amount. The mean is the point at which the number line would balance. This balance-point interpretation explains why the mean is sensitive to outliers: a single extreme value acts as a heavy weight at one end, and it pulls the balance point toward itself. The farther the outlier is from the rest of the data, the larger its effect on the mean.

The mean also has the property that the deviations from the mean sum to zero: if you subtract the mean from each value and add the results, the sum is always zero. This property is the basis for the variance and standard deviation in the next topic, and it is a useful check on a computed mean. If the deviations do not sum to zero (up to rounding), the mean has been computed incorrectly.

Worked Example 1 (Mean of test scores): Find the mean of the test scores 72, 85, 90, 78, 95.
- Sum = 72 + 85 + 90 + 78 + 95 = 420.
- Mean = 420 / 5 = 84.

The example is the simplest possible computation of the mean. The sum is 420 and the count is 5, so the mean is 84. The check is to verify that the mean is between the smallest and largest values, which it is (72 ≤ 84 ≤ 95), and that the deviations sum to zero: (72−84) + (85−84) + (90−84) + (78−84) + (95−84) = −12 + 1 + 6 − 6 + 11 = 0. The example is worth studying because the deviation check is a useful habit, and it catches arithmetic errors before they propagate into later calculations.

Note: The mean is sensitive to extreme outliers! If one score were 10 instead of 72, the mean would drop sharply.

The outlier sensitivity is the mean's defining weakness, and it is worth seeing in numbers. If the 72 in the example above is replaced by 10, the sum becomes 10 + 85 + 90 + 78 + 95 = 358, and the mean becomes 358/5 = 71.6. The single change of one value dropped the mean by 12.4 points, even though the other four values did not change at all. The median of the modified dataset would be 85 (the sorted data are 10, 78, 85, 90, 95, and the middle value is 85), which is much closer to the typical value than the mean is. The comparison shows why the choice of measure matters: the mean is dragged toward the outlier, and the median is not.

Worked Example 2 (Outlier effect on the mean): Compute the mean of 10, 85, 90, 78, 95 and compare it with the mean of 72, 85, 90, 78, 95.
- Original mean: 420/5 = 84.
- Modified mean: 358/5 = 71.6.
- The single outlier of 10 reduces the mean by 12.4 points.

The example shows the outlier sensitivity in a concrete case. The outlier of 10 is far below the other values, and it pulls the mean down by more than 12 points. The other values are unaffected, but the mean is not, because the mean is a function of every value and the outlier has a disproportionate influence. The example is worth studying because it shows that the mean is not a robust measure  it can be strongly affected by a single extreme value  and the median is the appropriate alternative when robustness is important.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE MEDIAN (MIDDLE VALUE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The median is the middle value when the data is sorted in ascending (or descending) order:
- If n is ODD: the median is the single middle value at position (n + 1) / 2.
- If n is EVEN: the median is the average of the two middle values.

The median is defined by position rather than by magnitude, and this is the source of its robustness. The procedure is always the same: sort the data, find the middle, and report the value at the middle (or the average of the two middle values if n is even). The position formula (n + 1)/2 tells you which sorted value is the median when n is odd, and it tells you which two values to average when n is even (the values at positions n/2 and n/2 + 1).

The even-n case is worth emphasizing because it is the one that causes confusion. When n is even, there is no single middle value, and the convention is to average the two middle values. The convention is not arbitrary: it produces a median that is the same as the one you would get by slightly perturbing the data, and it preserves the property that the median is the value that splits the data into two equal halves. For example, in the dataset {10, 14, 18, 20, 25, 30}, the two middle values are 18 and 20, and the median is (18 + 20)/2 = 19. The value 19 is not in the dataset, but it is the median, because it is the value that separates the lower half from the upper half.

Because the median depends only on position, it is RESISTANT to outliers (which is why home prices and salaries are usually reported using the median).

The resistance to outliers is the median's defining strength. An extreme value at either end of the sorted data does not change the middle position, so it does not change the median (as long as it does not shift the middle of the list). If the 72 in the test score example is replaced by 10, the sorted data become 10, 78, 85, 90, 95, and the median is still 85, because the middle position is still the third value and that value is still 85. The mean changed dramatically, but the median did not change at all, which is exactly what "resistant" means.

The resistance is why the median is the standard measure for income, home prices, and any other quantity with a long tail of extreme values. A small number of extremely high incomes can pull the mean income far above the income of the typical household, but the median income remains a good description of the typical household. Reporting the median is therefore more honest in these contexts, and it is why news reports about "the median home price" and "the median household income" are more informative than reports about the mean.

Worked Example 3 (Median with odd n): Find the median of {12, 15, 19, 22, 40}.
- n = 5 (odd), so the median is the value at position (5 + 1)/2 = 3.
- The sorted data are 12, 15, 19, 22, 40, and the third value is 19.
- Median = 19.

The example is the simplest median computation. The data are already sorted, n is odd, and the middle value is the third one, which is 19. The check is that there are exactly two values below the median and two above it, which is the defining property of the median.

Worked Example 4 (Median with even n): Find the median of {10, 14, 18, 20, 25, 30}.
- n = 6 (even), so the median is the average of the values at positions 3 and 4.
- The sorted data are 10, 14, 18, 20, 25, 30, and the third and fourth values are 18 and 20.
- Median = (18 + 20)/2 = 19.

The example shows the even-n case. There is no single middle value, so the two middle values are averaged. The result of 19 is not in the dataset, but it is the median, because it separates the lower half (10, 14, 18) from the upper half (20, 25, 30). The example is worth studying because the even-n case is where students most often make errors, either by picking one of the middle values without averaging or by averaging the wrong two values.

Worked Example 5 (Median is resistant to outliers): Find the median of 10, 78, 85, 90, 95 and compare it with the median of 72, 78, 85, 90, 95.
- Original sorted data: 72, 78, 85, 90, 95. Median = 85.
- Modified sorted data: 10, 78, 85, 90, 95. Median = 85.
- The median is unchanged by the outlier, while the mean changed from 84 to 71.6.

The comparison is the clearest demonstration of the median's resistance. The outlier of 10 replaces the value of 72, but the median stays at 85 because the middle position is unchanged. The mean, by contrast, drops by more than 12 points. The example is worth studying because it shows the trade-off between the two measures: the median is robust but ignores the magnitude of the values, while the mean uses all the information but is sensitive to extremes. The choice between them depends on whether robustness or information is more important for the question at hand.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE MODE (MOST FREQUENT VALUE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The mode is the value that occurs most often in a dataset.
- No mode: all values appear the same number of times.
- Unimodal: one mode.
- Bimodal / Multimodal: two or more values tie for the highest frequency.
- Mode is the ONLY measure of central tendency that works for categorical data (e.g., "most common car color is white").

The mode is the simplest of the three measures conceptually  it is just the most frequent value  but it has several subtle features that the other two do not. The first is that it can be used for categorical data, which is the reason it exists as a separate measure. Eye color, blood type, and car color have no numerical values to average or order, so the mean and median are undefined for them, but the mode is well-defined: it is the most common category. This makes the mode the only measure of central tendency available for qualitative data, and it is the reason frequency tables and bar charts are the standard tools for categorical data.

The second subtle feature is that the mode can be absent or multiple. If every value in a dataset appears the same number of times, there is no mode, because no value is more frequent than the others. If two or more values tie for the highest frequency, there are two or more modes, and the dataset is called bimodal or multimodal. The bimodal case is particularly informative, because it often indicates that two different groups have been mixed together. A dataset of heights that is bimodal, for example, might be a mixture of men and women, and the two modes correspond to the typical heights of the two groups. Detecting bimodality is therefore a form of data exploration, and the mode is the measure that makes it visible.

The third subtle feature is that the mode is not necessarily near the center of the data. In a dataset of 1, 2, 2, 3, 100, the mode is 2, which is near the center, but in a dataset of 1, 1, 1, 50, 60, the mode is 1, which is at the low end. The mode describes the most common value, and the most common value can be anywhere in the distribution. This is why the mode is sometimes described as a measure of "most frequent" rather than "central," and why it is reported alongside the mean and median rather than instead of them in many contexts.

Worked Example 6 (Mode of a numerical dataset): Find the mode of {4, 8, 10, 14, 14}.
- The value 14 appears twice, and every other value appears once.
- The mode is 14.

The example is the simplest mode computation. The value 14 appears more often than any other, so it is the mode. The example is worth studying because the mode (14) is different from the mean (10) and the median (10) of the same dataset, which is a useful reminder that the three measures can disagree even when all three are well-defined.

Worked Example 7 (No mode): Find the mode of {3, 7, 9, 15}.
- Every value appears exactly once.
- There is no mode.

The example shows the no-mode case. When every value appears the same number of times (in this case, once each), there is no value that is more frequent than the others, so the dataset has no mode. The correct answer is "no mode," not "any value" or "all values"  the mode is a specific value, and if no value qualifies, the mode does not exist.

Worked Example 8 (Bimodal dataset): Find the mode of {2, 3, 3, 5, 5, 7, 9}.
- The values 3 and 5 both appear twice, and every other value appears once.
- There are two modes: 3 and 5. The dataset is bimodal.

The example shows the bimodal case. Two values tie for the highest frequency, so both are modes. The dataset is bimodal, and this is worth noting because it suggests that the data may be a mixture of two groups. In a dataset of test scores, a bimodal distribution might indicate that two classes with different average performance have been combined, and the two modes correspond to the two class averages.

Worked Example 9 (Mode for categorical data): A survey of 50 people records their favorite car color: 20 white, 15 black, 10 silver, 5 red. Find the mode.
- The most frequent color is white (20 responses).
- The mode is white.
- The mean and median are undefined for this dataset, because car color has no numerical values.

The categorical example is the reason the mode exists. The data are categories, not numbers, so the mean and median cannot be computed, but the mode is well-defined: it is the most common category. The example shows that the mode is the only measure of central tendency available for qualitative data, and it is the reason bar charts and frequency tables are the standard summaries for categorical data.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WEIGHTED MEAN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When values have different weights or frequencies w:
  Weighted Mean = (sum of x · w) / (sum of w)

The weighted mean is the generalization of the mean that applies when the values do not all count equally. Each value is multiplied by its weight, the products are summed, and the total is divided by the sum of the weights. The formula reduces to the ordinary mean when all weights are equal, which is why the weighted mean is described as a generalization rather than a separate concept.

The weighted mean is used whenever the values contribute unequally to the total. In a course grade, the final exam may be worth 60% of the grade and the homework 25%, and the correct average is the weighted mean with those weights. In a GPA, an A in a 4-credit course contributes twice as much as an A in a 2-credit course, and the correct GPA is the weighted mean with credit hours as the weights. In any average of averages  the average of several group means, each based on a different number of observations  the correct overall mean is the weighted mean with the group sizes as the weights. The weighted mean is therefore the standard tool for any average in which the observations have different importance, and computing an unweighted mean in these situations produces a wrong answer.

The weights in the weighted mean need not be percentages or fractions; they can be any numbers that reflect the relative importance of the values, and the formula divides by the sum of the weights to normalize them. If the weights are percentages that sum to 100%, the denominator is 1 (or 100), and the weighted mean is just the sum of the products. If the weights are credit hours, the denominator is the total number of credit hours, and the weighted mean is the sum of (grade × credits) divided by the total credits. The formula handles both cases correctly, which is why it is written in the general form.

Worked Example 10 (Course grade): A course grade is weighted as follows: exams 60%, homework 25%, participation 15%. A student scores 85 on exams, 92 on homework, and 100 on participation. Find the weighted mean.
- Weighted mean = (85 × 0.60 + 92 × 0.25 + 100 × 0.15) / (0.60 + 0.25 + 0.15).
- = (51 + 23 + 15) / 1.00 = 89.
- The student's course grade is 89.

The example is the standard illustration of the weighted mean. The three components have different weights, and the weighted mean accounts for those weights. The result of 89 is higher than the unweighted mean of (85 + 92 + 100)/3 = 92.33, because the highest score (participation, 100) has the smallest weight and the lowest score (exams, 85) has the largest weight. The example is worth studying because it shows that the weighted mean can be quite different from the unweighted mean, and the difference reflects the relative importance of the components.

Worked Example 11 (GPA): A student earns an A (4.0) in a 4-credit course and a B (3.0) in a 2-credit course. Find the GPA.
- Weighted mean = (4.0 × 4 + 3.0 × 2) / (4 + 2) = (16 + 6) / 6 = 22/6 ≈ 3.67.
- The GPA is 3.67.

The GPA example shows the weighted mean applied to grades. The A in the 4-credit course contributes twice as much as the B in the 2-credit course, so the GPA is closer to 4.0 than to 3.0. The unweighted mean of the two grades would be 3.5, which is lower than the weighted GPA of 3.67, because the unweighted mean treats the two courses as equally important even though the A was earned in the more substantial course. The example is worth studying because GPA is the most familiar weighted mean in everyday life, and understanding the weighting is essential for interpreting it.

Worked Example 12 (Weighted mean of group averages): A class has two sections. Section A has 30 students with an average of 80, and Section B has 20 students with an average of 90. Find the overall average.
- Weighted mean = (80 × 30 + 90 × 20) / (30 + 20) = (2400 + 1800) / 50 = 4200 / 50 = 84.
- The overall average is 84.

The group-average example shows the weighted mean applied to combining averages. The two section averages are 80 and 90, and the unweighted mean would be 85, but the weighted mean is 84, because Section A has more students and its lower average counts more heavily. The example is worth studying because it shows that the average of two averages is not the average of the original data unless the group sizes are equal, and the weighted mean with the group sizes as weights is the correct way to combine them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. MEAN VS. MEDIAN IN SKEWED DISTRIBUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Symmetric: Mean ≈ Median ≈ Mode.
- Right-skewed: Mean > Median (the right tail pulls the mean up).
- Left-skewed: Mean < Median (the left tail pulls the mean down).

The relationship between the mean and median is a diagnostic tool for detecting skewness. In a perfectly symmetric distribution, the mean and median are equal (and both equal the mode, if there is a single mode). In a right-skewed distribution, the mean is greater than the median, because the right tail contains a few very large values that pull the mean up, while the median is unaffected by their magnitude. In a left-skewed distribution, the mean is less than the median, because the left tail contains a few very small values that pull the mean down. The direction of the inequality tells you the direction of the skew, and this is one of the most useful facts in descriptive statistics.

The reason the mean is pulled by the tail is the balance-point interpretation. The tail is a group of values far from the center, and they act as a weight at the end of the number line, pulling the balance point toward themselves. The median, by contrast, depends only on the middle position, so the extreme values do not affect it. The result is that the mean and median separate as the distribution becomes more skewed, and the gap between them is a measure of how much the tail is affecting the mean.

The interpretation of the gap is important in practice. When the mean and median are very different, the mean is a misleading summary of the typical value, and the median is the better choice. Income, home prices, and wealth are the standard examples: the mean is pulled far above the median by the small number of extremely high values, so the median is the honest description of the typical household. When the mean and median are close, the distribution is roughly symmetric, and the mean is a good summary, because it uses all the information in the data.

Worked Example 13 (Right-skewed distribution): The incomes (in thousands of dollars) of five households are 20, 25, 30, 35, 200. Find the mean and median, and determine the direction of skew.
- Mean = (20 + 25 + 30 + 35 + 200)/5 = 310/5 = 62.
- Median = 30 (the middle value of the sorted data).
- Mean (62) > Median (30), so the distribution is right-skewed.
- The high income of 200 pulls the mean up, but not the median.

The example is the standard illustration of right-skewness. The single high income of 200 is far above the rest, and it pulls the mean up to 62, which is more than twice the median of 30. The median is the better description of the typical household, because it is unaffected by the outlier. The example is worth studying because it shows the practical consequence of skewness: the mean gives a misleading impression of the typical income, and the median is the honest summary.

Worked Example 14 (Left-skewed distribution): The incomes (in thousands of dollars) of five households are 5, 60, 65, 70, 75. Find the mean and median, and determine the direction of skew.
- Mean = (5 + 60 + 65 + 70 + 75)/5 = 275/5 = 55.
- Median = 65.
- Mean (55) < Median (65), so the distribution is left-skewed.
- The low income of 5 pulls the mean down, but not the median.

The example shows the left-skewed case. The single low income of 5 is far below the rest, and it pulls the mean down to 55, which is below the median of 65. The median is the better description of the typical household in this case too, because it is unaffected by the outlier. The example is worth studying because left-skewness is less common than right-skewness but equally important, and the mean-median comparison detects it in the same way.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. CHOOSING THE RIGHT MEASURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three measures of central tendency are not interchangeable, and the choice among them depends on the data and the purpose of the summary. The following guidelines cover the most common situations.

• Use the mean when the data are numerical and roughly symmetric, and when every value should contribute to the summary. The mean uses all the information in the data, and in a symmetric distribution it is a stable and efficient summary. It is the natural measure for heights, weights, test scores, and other roughly symmetric measurements.

• Use the median when the data are numerical and skewed, or when there are outliers that would distort the mean. The median is resistant to extremes, so it describes the typical value more honestly when the distribution has a long tail. It is the standard measure for income, home prices, and any quantity with a small number of extreme values.

• Use the mode when the data are categorical, or when the goal is to identify the most common value rather than the center of a numerical distribution. The mode is the only measure available for categories, and it is useful for detecting bimodality and other patterns in the data.

• Use the weighted mean when the values have different importance, as in course grades, GPAs, and any average of averages. The weighted mean is the correct way to compute an average when the values do not all count equally.

A useful practice is to report more than one measure when the choice is not obvious, or when the data are skewed. Reporting the mean and the median together gives a fuller picture of the data than either measure alone, and the comparison between them reveals the direction and extent of skewness. The mean and median are complements, not competitors, and a complete summary often includes both.

Worked Example 15 (Choosing the measure): For each situation, state which measure of central tendency is most appropriate and explain why.
- The typical household income in a city: median, because income is right-skewed and the mean is pulled up by high earners.
- The typical height of a group of adults: mean, because height is roughly symmetric and every value should contribute.
- The most common blood type in a population: mode, because blood type is categorical and the mean and median are undefined.
- A student's GPA: weighted mean, because courses have different credit hours and the grades should be weighted accordingly.
- The typical wait time at a restaurant with occasional very long waits: median, because the long waits are outliers that would distort the mean.

The example shows the choice of measure applied to five situations. In each case, the choice follows from the nature of the data (numerical vs. categorical), the shape of the distribution (symmetric vs. skewed), and the purpose of the summary (central value vs. most common value vs. weighted average). The example is worth studying because it shows that the choice of measure is a decision, not a formula, and the decision should be made deliberately.

Worked Example 16 (Reporting both measures): A real estate agent reports that the mean home price in a neighborhood is $850,000 and the median is $420,000. What does this tell you about the neighborhood?
- The mean is much higher than the median, so the distribution is strongly right-skewed.
- The high mean is driven by a small number of very expensive homes.
- The median of $420,000 is the better description of the typical home, and the mean overstates it.

The example shows why reporting both measures is valuable. The mean and median tell different stories, and the gap between them reveals the shape of the distribution. The median is the honest description of the typical home, while the mean reflects the influence of the high-end properties. A report that gives only the mean would be misleading, and a report that gives only the median would hide the presence of expensive homes. Reporting both gives the full picture, and the comparison is the point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from forgetting to sort the data or from misidentifying the measure that is appropriate for the situation.

• Computing the median without sorting the data. The median is defined by position in the sorted data, so the data must be sorted before the median is found. Computing the median of the unsorted data produces a value that is not the median.

• Picking one of the two middle values when n is even. The median for even n is the average of the two middle values, not either one of them. This is the most common median error.

• Confusing the mean and the median. The mean is the sum divided by the count; the median is the middle value. They can be equal (in symmetric distributions) but they are different concepts, and using one when the other is intended produces a wrong summary.

• Reporting the mean for skewed data without qualification. The mean of a skewed distribution is pulled toward the tail and can be a misleading description of the typical value. The median is usually the better choice for skewed data, and if the mean is reported, the skew should be noted.

• Forgetting that the mode can be absent or multiple. "No mode" and "bimodal" are valid answers, and forcing a single mode when the data do not have one produces a wrong summary.

• Computing the unweighted mean when weights are involved. The course grade, the GPA, and the average of averages all require the weighted mean, and the unweighted mean gives a wrong answer in each case.

• Forgetting to divide by the sum of the weights. The weighted mean formula divides by the sum of the weights, not by the number of values. If the weights sum to 100%, the denominator is 1, but if the weights are credit hours or group sizes, the denominator is the total of those weights.

• Using the mean or median for categorical data. The mean and median are undefined for categories, and the mode is the only measure that applies. Trying to compute the mean of eye colors or the median of blood types is a category error.

Every one of these errors disappears if the data are sorted before the median is computed, the nature of the data is identified before the measure is chosen, and the weights are accounted for when they are present.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Mean = sum / count; sensitive to outliers. The mean is the balance point of the data, and it uses all the information in the dataset, which is both its strength and its weakness.

• Median = middle value of sorted data; resistant to outliers and best for skewed data. The median depends only on position, so extreme values do not affect it, which is why it is the standard measure for income and home prices.

• Mode = most frequent value; works for both numerical and categorical data. The mode is the only measure available for categorical data, and it is useful for detecting bimodality and other patterns.

• Weighted mean multiplies each value by its weight before summing and dividing by total weight. It is the correct measure when the values have different importance, as in course grades, GPAs, and averages of averages.

• The relationship between the mean and median reveals the direction of skewness. In a symmetric distribution, mean ≈ median. In a right-skewed distribution, mean > median. In a left-skewed distribution, mean < median.

• The choice of measure depends on the data and the purpose. Use the mean for symmetric numerical data, the median for skewed numerical data, the mode for categorical data, and the weighted mean for data with unequal importance.

• Reporting more than one measure gives a fuller picture. The mean and median together reveal the shape of the distribution, and the comparison is often more informative than either measure alone.

• The measures of central tendency are not interchangeable, and the choice among them is a decision that should be made deliberately. The numbers are easy to compute; the interpretation is where the skill lies.

• Central tendency is the first step in describing a dataset. The next steps  measures of spread and the shape of the distribution  build on the measures in this topic, and a complete description of a dataset includes the center, the spread, and the shape.
`,
  examples: [
    "Mean of {4, 8, 10, 14, 14}: (4 + 8 + 10 + 14 + 14) / 5 = 50 / 5 = 10.",
    "Median of {4, 8, 10, 14, 14} is 10; Mode is 14.",
    "Median of {3, 7, 9, 15}: (7 + 9) / 2 = 8.",
    "GPA weighted mean: an A (4.0) in a 4-credit class and a B (3.0) in a 2-credit class give (4×4 + 3×2)/(4+2) = 22/6 ≈ 3.67.",
    "In a right-skewed income distribution, the mean income is greater than the median income.",
    "Mean of test scores 72, 85, 90, 78, 95: 420/5 = 84.",
    "Replacing 72 with 10 in the test scores drops the mean to 71.6, but the median stays at 85.",
    "Median of {12, 15, 19, 22, 40} is 19 (odd n = 5).",
    "Median of {10, 14, 18, 20, 25, 30} is (18 + 20)/2 = 19 (even n = 6).",
    "Mode of {4, 8, 10, 14, 14} is 14; mode of {3, 7, 9, 15} is none; mode of {2, 3, 3, 5, 5, 7, 9} is 3 and 5 (bimodal).",
    "Categorical data: 20 white, 15 black, 10 silver, 5 red cars → mode is white; mean and median are undefined.",
    "Course grade: 85 exams (60%), 92 homework (25%), 100 participation (15%) → weighted mean 89.",
    "GPA: A (4.0) in 4 credits and B (3.0) in 2 credits → (16 + 6)/6 ≈ 3.67.",
    "Weighted mean of group averages: 30 students at 80 and 20 students at 90 → (2400 + 1800)/50 = 84, not the unweighted 85.",
    "Right-skewed incomes 20, 25, 30, 35, 200: mean 62, median 30, so mean > median.",
    "Left-skewed incomes 5, 60, 65, 70, 75: mean 55, median 65, so mean < median.",
    "Symmetric data: mean ≈ median ≈ mode, and the mean-median comparison is a check for symmetry.",
    "Choosing the measure: median for income, mean for height, mode for blood type, weighted mean for GPA.",
    "Reporting both measures: mean home price $850,000 and median $420,000 reveals a strongly right-skewed neighborhood.",
    "Median error: computing the median of the unsorted data gives a value that is not the median; the data must be sorted first.",
    "Even-n error: for n = 6, the median is the average of the third and fourth values, not either one alone.",
    "Weighted-mean error: dividing by the number of values instead of the sum of the weights gives a wrong answer when the weights are unequal.",
  ],
};

export default topic;