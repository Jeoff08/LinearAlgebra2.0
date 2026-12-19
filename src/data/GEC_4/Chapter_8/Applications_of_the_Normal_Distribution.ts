// filename: applications-of-the-normal-distribution.ts

const topic = {
  id: "applications-of-the-normal-distribution",
  title: "Applications of the Normal Distribution",
  summary:
    "Solve real-world probability problems by converting raw values to z-scores and reading areas from the standard normal table, find cutoff values and percentiles with the reverse normal calculation, compare scores across distributions with different means and standard deviations using z-scores, and apply the normal model to education, manufacturing, healthcare, and finance.",
  details: `
Once you know how to convert between raw data values x and standard z-scores, you can answer practical questions in education, manufacturing, healthcare, and finance. The normal distribution is the most widely used probability model in all of statistics, and the z-score is the bridge between the raw data and the standard tables that answer the questions. The forward problem (given a value, find a probability) and the reverse problem (given a probability or percentile, find a value) are the two directions of that bridge, and nearly every application reduces to one of them. Mastering both directions, and understanding when the normal model is appropriate, is the entire practical content of the topic.

The normal distribution's dominance is not an accident. The central limit theorem says that the distribution of the sum (or average) of many independent random quantities tends toward the normal distribution regardless of the shape of the individual quantities, which is why so many real-world measurements  heights, test scores, measurement errors, the sum of many small random effects  are approximately normal. The normal model is therefore a natural default for continuous data, and the z-score is the natural tool for using it, because the z-score converts any normal distribution into the standard normal distribution, which has been tabulated once and for all.

The z-score is a measure of relative standing: it says how many standard deviations a value lies above or below the mean. A z-score of +1 means the value is one standard deviation above the mean; a z-score of −2.5 means it is two and a half standard deviations below. Because the z-score is unitless, it can be used to compare values from different distributions, which is the third major application in the topic. Comparing a History score to a Chemistry score, an ACT score to an SAT score, or a patient's measurement to a reference range all require converting to z-scores first, because the raw numbers alone do not reflect relative standing.

The reverse problem  finding the value that corresponds to a given percentile  is the second major application. "What score is needed to be in the top 5%?" is a question about a cutoff, and answering it requires looking up the z-score that leaves 95% of the area to its left, then un-standardizing with x = μ + zσ. The same technique answers questions like "what is the 95th percentile of the distribution?", "what is the minimum score for a scholarship?", and "what is the warranty period such that only 2% of batteries fail under it?" These are questions about the tail of the distribution, and the reverse normal calculation is the standard way to answer them.

This topic covers the forward normal calculation and the z-table, the reverse normal calculation for percentiles and cutoffs, the use of z-scores to compare values across different distributions, a set of common errors that produce wrong probabilities, and a large collection of applied examples from education, manufacturing, healthcare, and finance.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. FINDING REAL-WORLD PROBABILITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To find the probability or percentage of a population falling in a given range:
1. Identify mu and sigma.
2. Convert the boundary x-value(s) to z-score(s): z = (x - mu) / sigma.
3. Sketch the curve and shade the desired region.
4. Use the z-table (or calculator) to find the area.

The four steps are mechanical, but each one is worth understanding. Step 1 identifies the parameters of the distribution. Step 2 standardizes the value, converting it from the original units to standard deviations from the mean. Step 3 is the visual check: the sketch makes it clear which tail or region the question is about, and it catches the most common error, which is reading the table for the wrong region. Step 4 is the lookup, and the z-table gives the area to the left of the z-score by convention. All the other regions are computed from the left-tail area by subtraction, addition, or complementation.

The convention that the z-table gives the area to the left is worth emphasizing, because it is the source of most errors. If the question asks for the area to the right, the answer is 1 minus the left-tail area. If the question asks for the area between two values, the answer is the difference between the two left-tail areas. If the question asks for the area outside a range, the answer is the complement of the area between. The sketch is the safeguard: if the shaded region in the sketch is a tail on the right but the computed answer uses the left-tail area directly, the answer is wrong, and the sketch catches it.

The z-table itself is worth reading carefully. A standard normal table lists z-scores to two decimal places and gives the cumulative area to the left of each. For z = −1.40, the table gives 0.0808, which means that 8.08% of the standard normal distribution lies below −1.40. For z = +1.60, the table gives 0.9452, which means that 94.52% lies below +1.60. The values are always between 0 and 1, and they increase as z increases, which is a useful check: if a table lookup goes the wrong direction, the value will be wrong.

Worked Example 1 (Battery Lifespan  less than): Smartphone battery lifespans are normally distributed with mu = 40 months and sigma = 5 months. What percentage of batteries last LESS than 33 months?
- z = (33 - 40) / 5 = -7 / 5 = -1.40.
- From the z-table, P(Z < -1.40) = 0.0808.
- About 8.08% of batteries last less than 33 months.

The example is the simplest forward calculation. The raw value of 33 months is one and a half standard deviations below the mean, and the z-table gives the left-tail area of 0.0808. The result of 8.08% is the proportion of batteries that fail before 33 months, and it is a useful warranty calculation: a manufacturer offering a 33-month warranty would expect to replace about 8% of the batteries under it.

Worked Example 2 (Battery Lifespan  between): What percentage of the same batteries last between 35 and 48 months?
- z1 = (35 - 40) / 5 = -1.00  → P(Z < -1.00) = 0.1587.
- z2 = (48 - 40) / 5 = +1.60  → P(Z < 1.60) = 0.9452.
- Area between = 0.9452 - 0.1587 = 0.7865 (78.65%).

The between calculation is the most common forward calculation in practice, because most questions are about a range rather than a single tail. The method is to convert both boundaries to z-scores, look up both left-tail areas, and subtract the smaller from the larger. The result of 78.65% is the proportion of batteries that last between 35 and 48 months, which is the central part of the distribution. The example also shows the value of the sketch: it makes clear that the area between is the difference of two left-tail areas, which is the calculation performed.

Worked Example 3 (Test scores  greater than): Test scores are normally distributed with mu = 500 and sigma = 100. What proportion of scores is above 650?
- z = (650 - 500) / 100 = 1.50.
- P(Z < 1.50) = 0.9332.
- P(Z > 1.50) = 1 - 0.9332 = 0.0668, or 6.68%.

The greater-than example shows the complement calculation. The z-table gives the left-tail area of 0.9332, which is the proportion of scores below 650. The proportion above 650 is the complement, 1 − 0.9332 = 0.0668, or 6.68%. The example is worth studying because the most common error is to report 0.9332 as the answer to a "greater than" question, which is the complement of the correct answer. The sketch makes the error visible: the shaded region is the right tail, not the left.

Worked Example 4 (Manufacturing  tolerance): A machine produces parts with diameters normally distributed with mu = 50 mm and sigma = 0.2 mm. A part is considered defective if its diameter is outside the range 49.6 mm to 50.4 mm. What proportion of parts is defective?
- z1 = (49.6 - 50) / 0.2 = -2.00  → P(Z < -2.00) = 0.0228.
- z2 = (50.4 - 50) / 0.2 = +2.00  → P(Z < 2.00) = 0.9772.
- P(inside) = 0.9772 - 0.0228 = 0.9544.
- P(defective) = 1 - 0.9544 = 0.0456, or 4.56%.

The manufacturing example shows the tolerance calculation, which is one of the most important applications in quality control. The tolerance is the range of acceptable diameters, and the proportion of defective parts is the area outside the tolerance band. The example also shows the empirical rule in action: the tolerance is ±2 standard deviations, and about 95% of the parts fall within that band, so about 5% are defective. The empirical rule (68% within 1σ, 95% within 2σ, 99.7% within 3σ) is a useful approximation when the exact table is not available.

Worked Example 5 (Healthcare  blood pressure): Systolic blood pressure in a population is normally distributed with mu = 120 mmHg and sigma = 12 mmHg. What proportion of the population has blood pressure above 140 mmHg?
- z = (140 - 120) / 12 = 20 / 12 ≈ 1.67.
- P(Z < 1.67) ≈ 0.9525.
- P(Z > 1.67) = 1 - 0.9525 = 0.0475, or 4.75%.

The healthcare example shows the same calculation applied to a medical measurement. A blood pressure of 140 mmHg is about 1.67 standard deviations above the mean, and about 4.75% of the population has a value that high or higher. The example is worth studying because it shows how the normal model is used in clinical guidelines: thresholds for "high blood pressure" are often set at the 90th or 95th percentile of the population distribution, which is exactly what the reverse normal calculation computes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FINDING A DATA VALUE FROM A PERCENTILE (REVERSE NORMAL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sometimes you are given a percentage or percentile and asked to find the corresponding x-value (for example, "What score is needed to be in the top 5%?").

Steps:
1. Convert the given area/percentile to a left-tail area.
2. Look up the closest z-score in the z-table.
3. Un-standardize using:
   x = mu + z · sigma

The reverse calculation is the forward calculation run backwards. In the forward direction, the z-score is computed from the value and looked up in the table. In the reverse direction, the area is given and the z-score is looked up in the body of the table, and then the value is computed from the z-score. The formula x = μ + zσ is just the definition of the z-score solved for x, and it converts a z-score in standard units back to a value in the original units.

The critical step is step 1, converting the given area to a left-tail area. The z-table gives left-tail areas by convention, so any area that is not a left-tail area must be converted before the table can be used. "Top 10%" is a right-tail area of 0.10, so the left-tail area is 0.90. "Bottom 25%" is a left-tail area of 0.25 directly. "Middle 90%" means 5% in each tail, so the cutoff on the left has a left-tail area of 0.05 and the cutoff on the right has a left-tail area of 0.95. Getting the conversion right is essential, because using the wrong area gives a z-score with the wrong sign or the wrong magnitude, and the resulting x-value is wrong.

The z-score lookup for a given area is the reverse of the forward lookup. The table is searched for the area closest to the target, and the corresponding z-score is read. For a left-tail area of 0.90, the closest z-score is about +1.28. For a left-tail area of 0.95, the closest z-score is about +1.645. For a left-tail area of 0.025, the closest z-score is about −1.96. These specific values are worth remembering because they appear constantly in confidence intervals and hypothesis tests: ±1.645 for 90% confidence, ±1.96 for 95% confidence, and ±2.576 for 99% confidence.

Worked Example 6 (Scholarship Cutoff): SAT scores in a group are normally distributed with mu = 1050 and sigma = 120. What minimum score is needed to be in the TOP 10%?
- Top 10% means 90% (0.9000) of scores are BELOW this cutoff.
- From the z-table, the z-score for left area 0.9000 is z ≈ +1.28.
- x = 1050 + 1.28(120) = 1050 + 153.6 = 1203.6 (about 1204).

The example is the standard reverse-normal calculation. The cutoff for the top 10% is the value with 90% of the distribution below it, so the left-tail area is 0.90, and the z-score is +1.28. Un-standardizing gives about 1204, which is the minimum SAT score for the top 10%. The example is worth studying because it shows the conversion from "top 10%" to a left-tail area, which is the step most often missed. Reading "top 10%" as a left-tail area of 0.10 would give a z-score of −1.28 and a cutoff of about 896, which is the bottom 10% cutoff, not the top.

Worked Example 7 (95th percentile): The heights of adult men are normally distributed with mu = 70 inches and sigma = 3 inches. What is the 95th percentile of height?
- The 95th percentile has 95% of the distribution below it, so the left-tail area is 0.95.
- The z-score for left area 0.95 is z ≈ +1.645.
- x = 70 + 1.645(3) = 70 + 4.935 = 74.935 inches, about 75 inches.

The percentile example shows the reverse calculation applied to a percentile question. The 95th percentile is the value with 95% of the distribution below it, which corresponds to a z-score of +1.645, and the un-standardized value is about 75 inches. The example is worth studying because it shows the connection between percentiles and z-scores: every percentile corresponds to a specific z-score, and the z-score can be used to convert the percentile to a value in the original units.

Worked Example 8 (Warranty cutoff): A manufacturer wants to offer a warranty on a product whose lifetime is normally distributed with mu = 5 years and sigma = 0.8 years. The warranty should replace only the bottom 2% of products. What should the warranty period be?
- Bottom 2% corresponds to a left-tail area of 0.02.
- The z-score for left area 0.02 is z ≈ −2.05.
- x = 5 + (−2.05)(0.8) = 5 − 1.64 = 3.36 years, about 3 years and 4 months.

The warranty example shows the reverse calculation applied to a business decision. The manufacturer wants a warranty period such that only 2% of products fail under it, which corresponds to a left-tail area of 0.02 and a z-score of about −2.05. The un-standardized value is about 3.36 years, so the manufacturer should offer a warranty of about 3 years and 4 months. The example is worth studying because it shows how the reverse normal calculation is used to set policy, not just to answer exam questions: the same technique sets warranty periods, quality-control thresholds, and clinical guidelines.

Worked Example 9 (Middle 90%): What is the range of values that contains the middle 90% of a normal distribution with mu = 100 and sigma = 15?
- The middle 90% leaves 5% in each tail.
- The lower cutoff has left-tail area 0.05, z ≈ −1.645.
- The upper cutoff has left-tail area 0.95, z ≈ +1.645.
- Lower x = 100 + (−1.645)(15) = 100 − 24.675 = 75.325.
- Upper x = 100 + (1.645)(15) = 100 + 24.675 = 124.675.
- The middle 90% is roughly from 75.3 to 124.7.

The middle-range example shows the reverse calculation used twice to find both cutoffs. The middle 90% is the complement of the two tails, each with 5% of the area, so the two cutoffs correspond to left-tail areas of 0.05 and 0.95. The two z-scores are −1.645 and +1.645, and the two x-values are about 75.3 and 124.7. The example is worth studying because it shows how a single question can require two reverse calculations, and because the middle-90% range is a standard way to define "normal" or "typical" values in many contexts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. COMPARING SCORES FROM DIFFERENT DISTRIBUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Z-scores let us compare apples to oranges by measuring relative standing.

The comparison of values from different distributions is the third major application of z-scores, and it is one of the most useful because it turns raw scores that are not comparable into z-scores that are. A History score of 84 and a Chemistry score of 78 are not directly comparable, because the two exams may have different means and different spreads. But their z-scores are directly comparable, because the z-score is a measure of how many standard deviations the value lies above or below its own mean. A z-score of +2 is higher relative standing than a z-score of +1, regardless of the underlying distributions.

The comparison method is simple: compute the z-score for each value using its own distribution's mean and standard deviation, and compare the z-scores. The higher z-score corresponds to the higher relative standing. The raw values are irrelevant to the comparison once the z-scores are computed; the z-scores capture everything that matters about relative standing, because they measure position within the distribution rather than the raw magnitude.

The comparison method is used in many contexts. College admissions officers compare SAT and ACT scores by converting both to z-scores or to percentile ranks. Employers compare candidates from different schools or programs by comparing their grades to the distribution of grades at each institution. Patients' lab results are compared to reference ranges by converting to z-scores or percentile ranks. In each case, the raw numbers are not comparable, but the z-scores are, and the z-score comparison is the basis for the decision.

Worked Example 10 (Two exams): Maria scored 84 on a History exam (mu = 76, sigma = 8) and 78 on a Chemistry exam (mu = 68, sigma = 5). On which exam did she perform better relative to her class?
- History: z = (84 - 76) / 8 = +1.00.
- Chemistry: z = (78 - 68) / 5 = +2.00.
- Even though 84 > 78, Maria performed much better relative to her class in Chemistry (2 standard deviations above the mean vs. 1).

The example is the standard illustration of the comparison method. Maria's History score is higher in raw points, but her Chemistry score is higher in z-score, because the Chemistry exam had a lower mean and a smaller standard deviation, so her 78 was much further above the class average than her 84 was. The example makes the point vividly: raw scores are not comparable across distributions, but z-scores are. The comparison is the entire reason z-scores exist, and it is one of the most practically important applications in the topic.

Worked Example 11 (Standardized tests): A student scored 28 on the ACT (mu = 21, sigma = 5) and 1310 on the SAT (mu = 1060, sigma = 200). Which score is relatively higher?
- ACT: z = (28 - 21) / 5 = +1.40.
- SAT: z = (1310 - 1060) / 200 = +1.25.
- The ACT score is relatively higher, because its z-score is larger.

The standardized-test example is a real-world application of the comparison method. The ACT and SAT have different scales, different means, and different standard deviations, so the raw scores are not directly comparable. Converting to z-scores gives +1.40 for the ACT and +1.25 for the SAT, which means the ACT score is relatively higher. The example is worth studying because it is the kind of comparison that college admissions officers actually make, and because it shows that the comparison requires knowing the mean and standard deviation of each distribution, not just the raw scores.

Worked Example 12 (Manufacturing comparison): Two factories produce the same part. Factory A's part diameters are normally distributed with mu = 50 mm and sigma = 0.1 mm; Factory B's are normal with mu = 50 mm and sigma = 0.3 mm. A part from each factory is measured at 50.2 mm. Which part is more unusual relative to its factory's production?
- Factory A: z = (50.2 - 50) / 0.1 = +2.00.
- Factory B: z = (50.2 - 50) / 0.3 ≈ +0.67.
- The Factory A part is more unusual, because it is 2 standard deviations above the mean, while the Factory B part is only 0.67 standard deviations above.

The manufacturing comparison shows the same method applied to quality control. Both parts have the same measurement, but the part from Factory A is much more unusual relative to its production, because Factory A's production is much more tightly controlled (smaller sigma). The example is worth studying because it shows that the same raw value can have very different z-scores depending on the distribution it belongs to, and the z-score is what reveals which value is unusual relative to its own context.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WHEN THE NORMAL MODEL APPLIES (AND WHEN IT DOES NOT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The normal model is a model, not a fact about the world, and it applies only when the data are approximately normal. The following are the conditions under which the normal model is usually appropriate, and the situations in which it should be used with caution.

• The data are continuous and roughly symmetric. Heights, weights, test scores, and measurement errors are typically approximately normal. Counts (number of children, number of defects) and categorical data (yes/no) are not, and a different model (Poisson, binomial) is usually more appropriate.

• The data arise from many small independent effects. The central limit theorem says that the sum of many independent effects tends toward normal, which is why measurement errors and biological measurements are often approximately normal. Data that arise from a single dominant effect, or from a process with a hard boundary, may not be normal.

• The tails of the distribution are not too heavy. The normal model assigns very small probabilities to extreme values, and if the real data have heavy tails (more extreme values than the normal model predicts), the model will underestimate the probability of extreme events. This is a serious issue in finance, where asset returns have heavier tails than the normal model assumes.

• The mean and standard deviation are meaningful. The normal model is parameterized by the mean and standard deviation, and if those summaries are not meaningful (for example, because the distribution is strongly skewed or multimodal), the model will not fit well.

The normal model is remarkably robust: small departures from normality usually do not change the probabilities very much, especially in the central part of the distribution. But large departures, especially in the tails, can produce serious errors. Checking the data for skewness, multimodality, and heavy tails before applying the normal model is therefore an essential step, not an optional one.

Worked Example 13 (Checking normality): A company's customer service call times are strongly right-skewed, with a few very long calls and many short calls. Should the normal model be used to compute the probability that a call lasts more than 30 minutes?
- The distribution is strongly right-skewed, so the normal model is not appropriate.
- The right tail is heavier than the normal model predicts, so the normal model would underestimate the probability of long calls.
- A skewed distribution model (for example, the log-normal) would be more appropriate, or the empirical distribution could be used directly.

The example is a caution about the limits of the normal model. Call times are a classic example of a right-skewed distribution, and applying the normal model to it would give a probability of long calls that is too small. The example is worth studying because it shows that the normal model, powerful as it is, is not universal, and that checking the shape of the distribution before applying the model is an essential part of responsible data analysis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from using the wrong tail of the distribution or from applying the model to data that are not normal.

• Reading the z-table for the wrong region. The z-table gives the area to the left. "Greater than" questions require 1 minus the left-tail area, and "between" questions require the difference of two left-tail areas. Reading the left-tail area directly for a right-tail question is the most common error.

• Forgetting to subtract for "between" questions. The area between two z-scores is the difference of the two left-tail areas, not their sum and not the left-tail area of one of them.

• Using the wrong area for "top X%" questions. "Top 10%" means a left-tail area of 0.90, not 0.10. Converting the area before looking up the z-score is essential, and the conversion is easy to get wrong.

• Forgetting the sign of the z-score. A cutoff in the lower tail has a negative z-score, and a cutoff in the upper tail has a positive z-score. Using the wrong sign gives a cutoff on the wrong side of the mean.

• Using the sample standard deviation instead of the population standard deviation (or vice versa). The formulas in this topic assume that the mean and standard deviation are population parameters. If they are sample statistics, the z-scores are approximate, and a different distribution (the t-distribution) is sometimes used.

• Applying the normal model to skewed data. The normal model is a model, not a fact, and it does not apply to strongly skewed or multimodal data. Checking the shape of the distribution before applying the model is essential.

• Confusing z-scores with probabilities. A z-score is a standardized value, not a probability. It can be negative or greater than 1, and it is converted to a probability by looking it up in the z-table. Treating a z-score as a probability is a category error.

• Using the empirical rule when a precise answer is required. The empirical rule (68-95-99.7) is a useful approximation for rough estimates, but it does not replace the z-table when a precise probability is required.

Every one of these errors disappears if a sketch is drawn before the lookup, the area convention is checked explicitly, and the conditions for the normal model are verified before applying it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Forward problem (x → probability): compute z = (x - mu)/sigma, then find area. The z-table gives the area to the left, and the area to the right, between, or outside is computed from the left-tail area by complementing, subtracting, or combining.

• Reverse problem (percentile → x): find z for the left-tail area, then compute x = mu + z·sigma. The critical step is converting the given percentage or percentile to a left-tail area before looking up the z-score.

• Z-scores allow fair comparisons across datasets with different means and standard deviations. The higher z-score is the higher relative standing, regardless of the raw values.

• The z-table gives the area to the left by convention. A sketch of the distribution and the shaded region is the best defense against reading the wrong region, and it should be drawn before every lookup.

• The empirical rule (68-95-99.7) is a useful approximation for rough estimates: about 68% of the data fall within 1 standard deviation of the mean, about 95% within 2, and about 99.7% within 3. The z-table gives the precise values.

• The normal model is appropriate for continuous, roughly symmetric data that arise from many small independent effects. It is not appropriate for skewed, multimodal, or heavy-tailed data, and the shape of the distribution should be checked before applying the model.

• The most common applications are educational testing (percentiles, cutoffs, comparing scores), manufacturing quality control (tolerance bands, defect rates), healthcare (reference ranges, risk thresholds), and finance (returns, risk measures).

• The normal distribution is the default model for continuous data, and the z-score is the universal tool for using it. The two together answer the two fundamental questions of applied statistics: what is the probability of a given value or range, and what value corresponds to a given probability or percentile.

• The normal model is powerful but not universal. The central limit theorem explains why it appears so often, but the conditions for its applicability must be checked before it is used, and the model should be replaced by a more appropriate one when the data are not normal.

• The z-score is a measure of relative standing, and the comparison of z-scores across distributions is one of the most practically important applications of the normal model. It is the basis of standardized testing, quality control, clinical reference ranges, and many other real-world decisions.
`,
  examples: [
    "With mu = 500 and sigma = 100, the proportion of scores above 650 (z = 1.50) is 1 - 0.9332 = 0.0668 (6.68%).",
    "To find the 95th percentile when mu = 70 and sigma = 6: z ≈ 1.645, so x = 70 + 1.645(6) = 79.87.",
    "A z-score of -2.50 means the value is 2.5 standard deviations below the mean (unusually low).",
    "Comparing ACT 28 (mu=21, sigma=5 -> z=1.40) vs SAT 1310 (mu=1060, sigma=200 -> z=1.25): ACT 28 is relatively higher.",
    "If 1,000 parts are produced with mu = 50 mm and sigma = 0.2 mm, about 950 parts fall within 50 ± 0.4 mm.",
    "Battery lifespan: mu = 40, sigma = 5, P(X < 33) = P(Z < -1.40) = 0.0808.",
    "Battery lifespan: P(35 < X < 48) = 0.9452 - 0.1587 = 0.7865.",
    "Blood pressure: mu = 120, sigma = 12, P(X > 140) = 1 - 0.9525 = 0.0475.",
    "SAT cutoff for top 10%: mu = 1050, sigma = 120, left area 0.90, z = 1.28, x ≈ 1204.",
    "95th percentile of height: mu = 70, sigma = 3, z = 1.645, x ≈ 75 inches.",
    "Warranty cutoff for bottom 2%: mu = 5, sigma = 0.8, z = -2.05, x ≈ 3.36 years.",
    "Middle 90% of a normal distribution with mu = 100, sigma = 15: roughly 75.3 to 124.7.",
    "History (84, mu=76, sigma=8, z=1.00) vs Chemistry (78, mu=68, sigma=5, z=2.00): Chemistry is relatively higher.",
    "ACT 28 (z=1.40) vs SAT 1310 (z=1.25): the ACT score is relatively higher.",
    "Factory comparison: 50.2 mm is z = +2.00 in Factory A (sigma=0.1) but only z ≈ +0.67 in Factory B (sigma=0.3), so the Factory A part is more unusual.",
    "Checking normality: strongly right-skewed call times are not well modeled by a normal distribution, because the right tail is heavier than the normal model predicts.",
    "Empirical rule: about 68% within 1 sigma, 95% within 2 sigma, 99.7% within 3 sigma.",
    "z = -1.96 and z = +1.96 bracket the middle 95% of the standard normal distribution.",
    "z = -1.645 and z = +1.645 bracket the middle 90% of the standard normal distribution.",
    "The z-table gives the area to the left; a right-tail probability is always 1 minus the left-tail area.",
  ],
};

export default topic;