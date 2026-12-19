// filename: scatter-plots-correlation-and-regression-lines.ts

const topic = {
  id: "scatter-plots-correlation-and-regression-lines",
  title: "Scatter Plots, Correlation, and Regression Lines",
  summary: "Analyze bivariate data with scatter plots, interpret the correlation coefficient r, find and use least-squares regression lines, and avoid correlation-causation fallacies.",
  details: `
When we collect two quantitative variables on the same individuals such as study hours and exam scores, car weight and fuel efficiency, or height and weight we want to know whether a relationship exists and whether one variable can predict the other. This is the study of bivariate data, and it is where statistics moves from describing a single variable to describing the relationship between two variables. The tools in this topic scatter plots, the correlation coefficient, and the least-squares regression line are the standard way to summarize and model that relationship.

The distinction between a scatter plot, a correlation, and a regression line is worth stating clearly at the outset, because students often blur the three. A scatter plot is a graph of the ordered pairs, and it is the first step because it shows the shape of the relationship that the numbers alone cannot. The correlation coefficient r is a single number that summarizes the strength and direction of the linear relationship, and it is computed from the data without fitting a line. The least-squares regression line is an equation that predicts the response variable from the explanatory variable, and it is computed from the same data but produces a different kind of summary. Each of the three answers a different question, and a complete analysis uses all three.

The explanatory/response distinction is the key to setting up the analysis correctly. In a bivariate dataset, one variable is designated the explanatory (or independent) variable and the other the response (or dependent) variable. The explanatory variable goes on the horizontal axis, and the response variable goes on the vertical axis. The regression line predicts the response from the explanatory, and it matters which variable is which: reversing the roles produces a different regression line and (usually) a different slope. The correlation coefficient, by contrast, is symmetric r is the same regardless of which variable is called explanatory but the regression line is not.

The correlation coefficient r measures only the strength and direction of a linear relationship. This is its defining limitation, and it is worth emphasizing. A dataset can have a perfect curved relationship say, y = x² on a symmetric range of x and r can be near zero, because the relationship is not linear. A correlation of zero does not mean the variables are unrelated; it means they are not linearly related. This is why a scatter plot is the first step in every bivariate analysis: it reveals whether a linear summary is appropriate at all, and it catches the curved patterns, the clusters, and the outliers that r cannot describe.

The regression line is the linear model that best fits the data, in the specific sense of minimizing the sum of squared residuals. The line passes through the point of means, its slope is computed from the correlation and the ratio of the standard deviations, and its intercept follows from the slope and the means. The regression line is a predictive tool, and using it responsibly requires knowing its limitations: it predicts only within the range of the observed data (extrapolation is dangerous), it predicts the average response for a given x rather than any individual response, and it is only as good as the data and the linear pattern allow.

This topic covers the construction and interpretation of scatter plots, the three features to look for (direction, form, strength), the computation and interpretation of the correlation coefficient r, the properties and limitations of r, the computation of the least-squares regression line, the interpretation of slope and intercept, prediction and residuals, the coefficient of determination r², the distinction between correlation and causation, the role of lurking variables, the dangers of extrapolation, and a set of common errors that produce wrong or misleading conclusions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. SCATTER PLOTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A scatter plot graphs the ordered pairs (x, y) for the individuals in a bivariate dataset:
- x = the explanatory (independent) variable, plotted on the horizontal axis.
- y = the response (dependent) variable, plotted on the vertical axis.

The explanatory/response labeling is a decision made before plotting, and it reflects the question being asked. If the question is "does studying more predict higher exam scores?", study hours are the explanatory variable and exam score is the response. The regression line will then predict exam score from study hours, which is the direction of interest. Reversing the roles would answer a different question "does the exam score predict the study hours?" which is usually not the question anyone is asking.

The first step in reading a scatter plot is to describe three features: direction, form, and strength. These three features are what a scatter plot shows that a table of numbers does not, and they are the vocabulary in which scatter plots are described.

1. Direction: Does the pattern slope up from left to right (positive), slope down from left to right (negative), or show no pattern (none)? A positive direction means that larger x-values tend to be paired with larger y-values; a negative direction means larger x-values tend to be paired with smaller y-values.

2. Form: Do the points cluster around a straight line (linear), or do they follow a curve (nonlinear)? A scatter plot is the first and most reliable way to check linearity, and it is the reason a scatter plot should always be drawn before r or the regression line is computed. If the form is nonlinear, a linear summary is inappropriate regardless of how strong the pattern looks.

3. Strength: How tightly do the points hug the pattern? Tight clustering indicates a strong relationship; loose clustering indicates a weak one. Strength is the feature that r is designed to quantify, but the visual impression from the scatter plot is the first check on whether the relationship is strong enough to be useful.

Worked Example 1 (Describing a scatter plot): A scatter plot of study hours (x) vs. exam scores (y) shows points that trend upward from left to right, cluster fairly tightly around a straight band, and have one point far below the band. Describe the direction, form, and strength, and identify any unusual features.
- Direction: positive (more study hours are associated with higher scores).
- Form: linear (the points follow a straight band, not a curve).
- Strength: moderately strong (the points cluster fairly tightly around the band).
- Unusual feature: one point far below the band is a possible outlier and should be investigated.

The example shows how to describe a scatter plot in the standard vocabulary. The three features are stated in order, and the unusual point is noted separately. The example is worth studying because the description is the first step of every bivariate analysis, and because the outlier is the kind of feature that the summary numbers alone would not reveal. A scatter plot is the only tool that shows the outlier in context, and noting it is part of reading the plot.

Worked Example 2 (Nonlinear scatter plot): A scatter plot of x = age of a car (years) and y = resale value (thousands of dollars) shows points that fall quickly at first and then level off, forming a curved pattern. Describe the form and explain why a linear summary would be misleading.
- Form: nonlinear (the pattern is curved, with a steep decline at low ages and a shallow decline at high ages).
- A linear summary would be misleading because it would describe the average decline as constant, when in fact the decline is steepest for new cars and flattens out for older cars.
- The correlation r could be moderately strong and negative, but it would not capture the curvature, so the regression line would systematically over-predict the value of new cars and under-predict the value of old cars.

The example shows why the scatter plot must be examined before r or the regression line is computed. The curved pattern is a form that a linear summary cannot capture, and the example shows the specific way the linear model fails: it over-predicts at the low end and under-predicts at the high end. The example is worth studying because it shows that a strong correlation can coexist with a form that makes the regression line inappropriate a fact that is easy to miss if the scatter plot is skipped.

Worked Example 3 (No relationship): A scatter plot of x = shoe size and y = test score for a group of students shows a random cloud of points with no visible trend. Describe the direction and strength, and explain what r is likely to be.
- Direction: none (there is no visible trend in either direction).
- Strength: essentially zero (the points do not cluster around any pattern).
- r is likely close to 0, indicating no linear relationship.

The example shows the no-relationship case. The scatter plot is a random cloud, with no upward or downward trend, and r is likely near zero. The example is worth studying because it shows what a scatter plot looks like when there is no relationship, and because it is the baseline against which the other examples are compared. A scatter plot with a clear pattern looks nothing like this, and the contrast is what makes the description meaningful.

Properties of Scatter Plots:
- The explanatory variable goes on the horizontal axis and the response on the vertical axis.
- The plot reveals direction, form, and strength at a glance.
- Unusual features (outliers, clusters, gaps) are visible in the plot but not in the summary numbers.
- A scatter plot should always be drawn before r or the regression line is computed, because it is the check on whether a linear summary is appropriate.
- The plot does not by itself establish causation; it only shows association.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE CORRELATION COEFFICIENT (r)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Pearson's correlation coefficient r measures the strength and direction of the linear relationship between x and y. It is computed from the paired data and produces a single number between −1 and +1. The number is unitless, and it is interpreted as a description of how closely the points follow a straight line.

The sign of r gives the direction: a positive r means that larger x-values tend to be paired with larger y-values, and a negative r means that larger x-values tend to be paired with smaller y-values. The magnitude of r gives the strength: a value near +1 or −1 means the points lie almost exactly on a straight line, and a value near 0 means the points do not follow a straight line. The extremes r = +1 and r = −1 occur only when the points lie exactly on a line, with a positive slope for +1 and a negative slope for −1.

Key Properties of r:
- Always lies between −1 and +1: −1 ≤ r ≤ +1.
- r > 0 indicates a positive linear association; r < 0 indicates a negative linear association.
- r = +1 or r = −1 indicates a perfect straight-line relationship.
- r ≈ 0 indicates no linear relationship though a nonlinear relationship could still be present.
- r has no units, so it does not change if the units of x or y change (e.g., feet to meters).
- r is symmetric: swapping x and y does not change r.
- r is not resistant to outliers: a single extreme point can change r substantially.

The symmetry of r is worth emphasizing because it distinguishes r from the regression line. Because r is computed from standardized products of paired deviations, swapping x and y produces the same value. The regression line, by contrast, is not symmetric: the line that predicts y from x is not the same as the line that predicts x from y (unless the relationship is perfect). This means that r can be reported without committing to a direction, but a regression equation must be accompanied by a statement of which variable is explanatory and which is response.

The non-resistance of r is the property that most often surprises students. A single extreme point say, one individual with an unusually high value of x and an unusually low value of y can pull r toward zero or toward ±1, depending on where the point sits relative to the rest of the data. This is why a scatter plot is essential: the plot reveals whether a single point is driving the correlation, and the numerical value of r alone does not. If the plot shows a strong relationship with one far-away point, the correlation computed with and without that point should be compared, and the comparison reported.

Rough Strength Guidelines:
- |r| ≥ 0.8: strong linear correlation.
- 0.5 ≤ |r| < 0.8: moderate linear correlation.
- 0.3 ≤ |r| < 0.5: weak-to-moderate linear correlation.
- |r| < 0.3: weak linear correlation.

The guidelines are conventions, not laws, and the interpretation depends on the context. In some fields, an |r| of 0.5 is considered strong; in others, anything below 0.8 is considered weak. The guidelines above are the ones most commonly used in introductory statistics, and they should be treated as a starting point for interpretation rather than a precise scale.

Worked Example 4 (Interpreting r): A study finds r = −0.91 between hours of screen time per day and sleep quality score. Interpret the correlation.
- The sign is negative, so more screen time is associated with lower sleep quality.
- The magnitude is 0.91, which is above 0.8, so the linear relationship is very strong.
- Interpretation: screen time and sleep quality have a strong negative linear relationship.

The example shows the standard interpretation of r. The sign gives the direction and the magnitude gives the strength, and both are stated. The example is worth studying because the interpretation is the point of computing r: the number alone means nothing, but the sentence "strong negative linear relationship" is the conclusion. The warning about causation (below) applies here too, but the correlation itself is a description of the association, not a claim about its cause.

Worked Example 5 (Interpreting r near zero): A study finds r = 0.08 between shoe size and GPA. Interpret the correlation.
- The sign is positive but the magnitude is 0.08, which is below 0.3, so the linear relationship is essentially none.
- Interpretation: shoe size and GPA have almost no linear relationship.
- A near-zero r does not prove the variables are unrelated it only means the relationship is not linear. A scatter plot should be checked for a curved pattern before concluding that there is no relationship at all.

The example shows the near-zero case. The correlation is close to zero, so there is no meaningful linear relationship, and this is the correct conclusion for these variables. The caveat is important: a near-zero r rules out a linear relationship but not a nonlinear one, and the scatter plot is the check. The example is worth studying because it is a common misinterpretation to conclude "no relationship" from "no linear relationship," and the distinction matters.

Worked Example 6 (Correlation is not affected by units or by swapping): Suppose r = 0.72 for x = height in inches and y = weight in pounds. What is r if height is converted to centimeters and the variables are swapped?
- Changing units does not change r, so converting inches to centimeters leaves r = 0.72.
- Swapping x and y does not change r, so r = 0.72 remains.
- Correlation is unitless and symmetric.

The example shows the two invariance properties of r. Neither a change of units nor a swap of the variables affects r, and the example is worth studying because these properties distinguish r from the regression line, which does change when the variables are swapped. The example also reinforces that r is a pure number: it has no units, so it can be compared across studies with different measurement scales.

Worked Example 7 (Correlation and a nonlinear relationship): A dataset follows a perfect U-shape, y = (x − 5)² for x = 1, 2, ..., 9. A student computes r = 0. Why is this not evidence that x and y are unrelated?
- The relationship is perfectly deterministic y depends on x exactly so x and y are strongly related.
- But the relationship is not linear: y decreases for x < 5 and increases for x > 5, so the linear correlation r is near zero.
- A correlation of zero means no linear relationship, not no relationship.

The example is the classic counterexample to "r = 0 means no relationship." The relationship between x and y is as strong as it can be y is a deterministic function of x but the function is curved, and r is designed to measure only the linear component. The example is worth studying because it is the single most important limitation of the correlation coefficient, and because it shows why the scatter plot must be examined before any conclusion is drawn from r.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CORRELATION VS. CAUSATION AND LURKING VARIABLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Warning Correlation Does NOT Imply Causation!

A strong correlation between two variables does not mean that one causes the other. The correlation can arise from at least three different sources:
1. x causes y (the direction of interest, and the one that requires more than an observational study to establish).
2. y causes x (reverse causation).
3. A lurking (confounding) variable z causes both x and y, creating a spurious association between them.

The classic example is ice cream sales and drowning incidents, which are strongly positively correlated. The correlation does not mean that ice cream causes drowning, or that drowning causes ice cream sales. Instead, a lurking variable hot summer weather causes both: hot weather increases ice cream sales and also increases swimming (and therefore drownings). The correlation is real, but the causal explanation lies in the third variable.

The lurking-variable concept is worth stating precisely. A lurking variable is a variable that is not measured in the study but is associated with both the explanatory and the response variable, and it can produce a correlation between them that has nothing to do with a direct causal relationship. Because the lurking variable is not measured, it is invisible in the data, and the correlation alone cannot distinguish a genuine causal relationship from a spurious one.

The standard demonstration is Simpson's paradox, in which a lurking variable reverses or masks the direction of an association when groups are combined. The paradox shows that even the direction of an association can depend on variables that are not in the dataset, and it is a reminder that observational data can suggest associations but cannot by themselves establish causation. Establishing causation requires a controlled experiment, in which the explanatory variable is manipulated and the lurking variables are controlled, and even then the conclusion is about the experimental conditions.

Worked Example 8 (Lurking variable): A study finds a strong positive correlation between the number of firefighters at a fire and the amount of damage caused by the fire. Does sending more firefighters cause more damage?
- No. The correlation is real, but the causal direction is reversed in interpretation: larger fires require more firefighters and also cause more damage.
- The lurking variable is the size of the fire, which drives both the number of firefighters and the amount of damage.
- The correct interpretation is that the size of the fire is confounded with the number of firefighters, and the correlation does not support the claim that firefighters cause damage.

The example shows the lurking-variable reasoning in a classic case. The correlation is positive and strong, but the causal story is that a third variable the size of the fire drives both variables. The example is worth studying because it shows that a correlation can be genuine and yet completely misleading as a causal claim, and because it shows the role of a lurking variable: it explains the association without any direct causal link between the two observed variables.

Worked Example 9 (Reverse causation): A study finds a strong positive correlation between the amount of time students spend in tutoring and their exam scores. Can we conclude that tutoring causes higher scores?
- Not necessarily. It is possible that students who are already doing well (or who are more motivated) are more likely to seek tutoring, so the direction of causation could be from scores to tutoring rather than from tutoring to scores.
- The correlation is consistent with both directions, and the data alone cannot distinguish them.
- A controlled experiment, in which students are randomly assigned to tutoring or no tutoring, would be needed to establish the causal direction.

The example shows the reverse-causation possibility. The correlation is positive and strong, and the natural causal story is that tutoring improves scores, but the reverse story better students seek tutoring is equally consistent with the data. The example is worth studying because it shows that a correlation, no matter how strong, cannot by itself establish the direction of causation, and because it shows why randomized experiments are the standard for causal claims.

Worked Example 10 (Confounding vs. causation): A study finds that people who carry matches are more likely to develop lung cancer. What is the most likely explanation, and what would a causal claim require?
- The most likely explanation is a lurking variable: smoking. Smokers are more likely to carry matches and much more likely to develop lung cancer, so the correlation between carrying matches and cancer is spurious.
- A causal claim would require a controlled experiment or a carefully designed observational study that controls for smoking and other confounders.
- The correlation alone does not support the claim that carrying matches causes cancer.

The example shows the lurking-variable reasoning applied to a health-related case. The correlation between carrying matches and lung cancer is real, but the causal explanation lies in smoking, which is associated with both. The example is worth studying because it shows that a correlation can be statistically strong and still completely spurious as a causal claim, and because it shows what a causal claim would require: a design that controls for the confounders.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE LEAST-SQUARES REGRESSION LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the data show a linear trend, we model it with the least-squares regression line:

  y-hat = b0 + b1·x   (or y-hat = m·x + b)

Where:
- y-hat is the predicted value of y for a given value of x.
- b1 (or m) is the slope: the predicted change in y for each 1-unit increase in x.
- b0 (or b) is the y-intercept: the predicted value of y when x = 0.

The least-squares line is the line that minimizes the sum of the squared residuals, where a residual is the vertical distance between an observed point and the line. The line is unique for a given dataset, and it has two computational formulas that make the interpretation concrete.

Slope formula:
  b1 = r × (sy / sx)

The slope is the correlation multiplied by the ratio of the standard deviations. This formula is worth understanding because it shows the two things that determine the slope: the strength of the linear relationship (r) and the relative spread of the two variables (sy/sx). A strong correlation produces a steep slope when the response is much more variable than the explanatory variable, and a shallow slope when the reverse is true. The slope has units: units of y per unit of x.

Intercept formula:
  b0 = y-bar − b1 · x-bar

The intercept is computed from the slope and the two means. The formula guarantees that the regression line passes through the point (x-bar, y-bar), which is the point of means. This is a useful check on the computation: if the line does not pass through the point of means, the slope or intercept has been computed incorrectly.

Worked Example 11 (Interpretation of slope and intercept): Study hours (x) and exam score (y) are modeled by y-hat = 52 + 6.5x. Interpret the slope and intercept.
- Slope = 6.5: each additional hour of study predicts a 6.5-point increase in exam score.
- Intercept = 52: a student who studies 0 hours is predicted to score 52.
- The line passes through the point of means, so if x-bar and y-bar are, say, 5 and 84.5, then 84.5 = 52 + 6.5(5) = 52 + 32.5 = 84.5, which checks.

The example shows the standard interpretation of the regression equation. The slope is interpreted as a predicted change, and the intercept as a predicted value at x = 0. The example is worth studying because the interpretation is the point of the equation the numbers alone are meaningless and because the check on the point of means shows how to verify the computation.

Worked Example 12 (Prediction and residual): For the same model y-hat = 52 + 6.5x, predict the score for a student who studies 4 hours, and compute the residual if the student's actual score is 85.
- Predicted: y-hat = 52 + 6.5(4) = 52 + 26 = 78.
- Residual = observed − predicted = 85 − 78 = +7.
- The positive residual means the student scored 7 points above the prediction.

The example shows prediction and residual computation. The prediction is the value on the line, and the residual is the vertical distance from the point to the line. A positive residual means the observed value is above the line, and a negative residual means it is below. The example is worth studying because residuals are the building blocks of the least-squares criterion and of regression diagnostics, and because the sign of the residual is easy to get backwards. The residual is always observed minus predicted, not the other way around.

Worked Example 13 (Extrapolation danger): For the same model y-hat = 52 + 6.5x, predict the score for a student who studies 20 hours. Why is this prediction unreliable?
- Predicted: y-hat = 52 + 6.5(20) = 52 + 130 = 182.
- The prediction is unreliable because 20 hours is far outside the observed range of study hours, and the linear pattern may not continue that far.
- The predicted score of 182 is also impossible on a 100-point test, which is a clear signal that extrapolation has produced a meaningless result.

The example shows the danger of extrapolation in a concrete case. The linear model, extended far beyond the data, produces a prediction that is impossible on its face. The example is worth studying because it shows that the regression line is a local model it describes the relationship within the observed range and that extending it beyond that range is unjustified. The 182 is a warning sign, not a prediction.

Caution against Extrapolation: Do NOT use the regression line to predict y for x-values far outside the observed range of the data. The linear pattern may not continue outside the range, and the prediction may be meaningless or even impossible. The regression line describes the relationship within the observed data, not beyond it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE COEFFICIENT OF DETERMINATION (r²)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The coefficient of determination, denoted r², is the square of the correlation coefficient. It is interpreted as the proportion of the variation in the response variable that is explained by the linear relationship with the explanatory variable.

  r² = (correlation)²

The interpretation is the point: r² tells you how much of the variability in y is accounted for by the regression on x. If r = 0.9, then r² = 0.81, which means that about 81% of the variation in the response is explained by the linear relationship, and about 19% is unexplained (due to other factors, nonlinearity, or random variation). If r = 0.5, then r² = 0.25, which means that only 25% of the variation is explained a much weaker result than the correlation of 0.5 might suggest.

The coefficient of determination is worth reporting alongside r because it translates the correlation into a proportion, and proportions are easier to interpret than correlations. A correlation of 0.7 sounds strong, but it explains only 49% of the variation, which may or may not be impressive depending on the context. The r² value is the honest measure of how much predictive power the model has.

Worked Example 14 (Interpreting r²): A regression of exam score on study hours has r = 0.8. Find and interpret r².
- r² = 0.8² = 0.64.
- Interpretation: about 64% of the variation in exam scores is explained by the linear relationship with study hours, and about 36% is due to other factors.

The example shows the computation and interpretation of r². The correlation of 0.8 is squared to give 0.64, and the interpretation is stated as a proportion of explained variation. The example is worth studying because r² is often more informative than r: it converts the correlation into a proportion, which is easier to reason about, and it makes the limits of the model explicit.

Worked Example 15 (r² with a moderate correlation): A regression of weight on height has r = 0.6. Find and interpret r². Does the model explain most of the variation?
- r² = 0.6² = 0.36.
- Interpretation: about 36% of the variation in weight is explained by the linear relationship with height.
- The model does not explain most of the variation 64% is due to other factors so the linear model is only a partial description.

The example shows a moderate correlation and its r² value. The correlation of 0.6 sounds substantial, but it explains only 36% of the variation, which is a much weaker result. The example is worth studying because it shows why r² is a useful complement to r: it reveals that a moderate correlation leaves most of the variation unexplained, which is easy to miss if only r is reported.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. CHOOSING THE RIGHT ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tools in this topic are not interchangeable, and the choice among them depends on the question being asked and the shape of the data.

• Use a scatter plot first, always. It reveals the direction, form, and strength of the relationship, and it is the check on whether a linear summary is appropriate. No correlation or regression should be computed without a scatter plot.

• Use the correlation coefficient r when the question is "how strong is the linear relationship?" and when the relationship is linear. r is unitless, symmetric, and easy to interpret, and it is the standard summary of linear association.

• Use the coefficient of determination r² when the question is "how much of the variation is explained?" r² is a proportion, which is easier to interpret than r, and it makes the limits of the linear model explicit.

• Use the regression line when the question is "what value of y does the data predict for a given x?" The regression line is a predictive tool, and its slope and intercept have direct interpretations.

• Report all three when the analysis is complete. The scatter plot describes the relationship, r summarizes its strength and direction, and the regression line provides predictions. A complete analysis uses all three, and each contributes something the others do not.

Worked Example 16 (Choosing the analysis): For each situation, state which tool is most appropriate and explain why.
- Describing the relationship between two variables before any computation: a scatter plot, because it reveals direction, form, and strength and checks linearity.
- Summarizing the strength of a linear relationship in a single number: the correlation coefficient r.
- Predicting a student's exam score from their study hours: the regression line, because it produces a predicted value.
- Reporting how much of the variation in the response is explained: the coefficient of determination r².
- Checking whether a linear summary is appropriate at all: the scatter plot, because it reveals nonlinearity that r would miss.

The example shows the choice of tool applied to five situations. In each case, the choice follows from the question being asked, and the tools are complementary rather than competing. The example is worth studying because it shows that a complete analysis uses all the tools, and because it shows that the scatter plot is always the first step.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from skipping the scatter plot, misinterpreting r, or making a causal claim that the data cannot support.

• Computing r or the regression line without first examining a scatter plot. The scatter plot reveals nonlinearity, outliers, and clusters that r and the regression line would miss or misrepresent. No bivariate analysis should skip the plot.

• Interpreting r = 0 as "no relationship." A correlation of zero means no linear relationship; a nonlinear relationship could still be present. The scatter plot is the check.

• Interpreting a strong correlation as a causal relationship. Correlation does not imply causation. A strong correlation can arise from a lurking variable, reverse causation, or coincidence, and the data alone cannot distinguish these from a genuine causal link.

• Ignoring lurking variables. A lurking variable is associated with both x and y and can produce a spurious correlation. Always ask whether a third variable could explain the association.

• Reversing the role of x and y in the regression line. The explanatory and response variables are not interchangeable in the regression line. Reversing them produces a different line with a different slope and intercept.

• Interpreting the y-intercept outside the data range. The intercept is the predicted value at x = 0, but if x = 0 is far outside the observed range, the intercept is an extrapolation and may be meaningless.

• Extrapolating beyond the observed range. The linear pattern may not continue outside the data, and extrapolated predictions can be meaningless or impossible. Predictions should stay within the observed range of x.

• Confusing the residual with the observed or predicted value. The residual is observed minus predicted, and it can be positive or negative. It is not the observed value itself, nor the predicted value.

• Reporting r without r². The correlation r describes strength and direction, but r² describes the proportion of variation explained, which is the more informative measure of predictive power.

• Forgetting that r is not resistant to outliers. A single extreme point can change r substantially, so the correlation with and without the point should be compared, and the comparison reported.

Every one of these errors disappears if the scatter plot is drawn first, the explanatory/response roles are set deliberately, the limitations of r and the regression line are kept in mind, and the analysis is reported with the appropriate caveats.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A scatter plot displays the ordered pairs (x, y) and reveals direction, form, and strength. It is always the first step in a bivariate analysis.

• The explanatory variable goes on the horizontal axis and the response on the vertical axis. The roles are a decision, not an observation, and they matter for the regression line.

• The correlation coefficient r measures the strength and direction of the linear relationship. It satisfies −1 ≤ r ≤ 1, it is unitless, and it is symmetric in x and y.

• r > 0 indicates a positive linear association, r < 0 a negative one, and r ≈ 0 no linear association. A near-zero r does not rule out a nonlinear relationship.

• r is not resistant to outliers. A single extreme point can change r substantially, so the scatter plot must be examined before r is interpreted.

• Correlation does not imply causation. A strong correlation can arise from reverse causation, a lurking variable, or coincidence, and the data alone cannot distinguish these from a genuine causal link.

• The least-squares regression line is y-hat = b0 + b1·x. The slope b1 = r·(sy/sx) is the predicted change in y per unit of x, and the intercept b0 = y-bar − b1·x-bar is the predicted value at x = 0.

• The regression line always passes through the point of means (x-bar, y-bar). This is a useful check on the computation.

• The residual is observed minus predicted. The least-squares line is the line that minimizes the sum of squared residuals.

• Extrapolation beyond the observed range of x is dangerous. The linear pattern may not continue, and extrapolated predictions can be meaningless or impossible.

• The coefficient of determination r² is the proportion of the variation in the response that is explained by the linear relationship. It is a useful complement to r because it converts strength into a proportion.

• A complete analysis uses the scatter plot, the correlation, and the regression line together. Each answers a different question, and each contributes something the others do not.

• These tools describe association, not causation. Establishing causation requires a controlled experiment or a carefully designed observational study that controls for confounders.
`,
  examples: [
    "A correlation of r = -0.91 indicates a very strong negative linear relationship.",
    "A correlation of r = 0.08 indicates almost no linear relationship, though a nonlinear relationship could still be present.",
    "A perfect U-shaped relationship can have r near 0, because r measures only the linear component of the relationship.",
    "For y-hat = 120 - 3.2x (car age x in years vs. value y in $1000s), the car loses $3,200 in predicted value per year, and a brand-new car is predicted to be worth $120,000.",
    "For the same model, a 5-year-old car is predicted to be worth 120 - 3.2(5) = 120 - 16 = $104,000.",
    "If the observed score is 85 and the predicted score is 78, the residual is 85 - 78 = +7, meaning the student scored 7 points above the prediction.",
    "For y-hat = 52 + 6.5x with x = 4 study hours, the predicted score is 52 + 26 = 78; if the observed score is 85, the residual is +7.",
    "Extrapolating y-hat = 52 + 6.5x to x = 20 gives 182, which is impossible on a 100-point test a sign that extrapolation has gone too far.",
    "Changing units (e.g., feet to meters) does not change r, and swapping x and y does not change r, because r is unitless and symmetric.",
    "Ice cream sales and sunburns have a strong positive correlation due to the lurking variable 'sunny summer weather,' not because one causes the other.",
    "The number of firefighters at a fire and the amount of damage are positively correlated because the size of the fire drives both a classic lurking-variable case.",
    "Time spent in tutoring and exam scores are positively correlated, but the direction of causation could run either way; a controlled experiment would be needed to settle it.",
    "If r = 0.8, then r² = 0.64, meaning about 64% of the variation in the response is explained by the linear relationship.",
    "If r = 0.6, then r² = 0.36, meaning only 36% of the variation is explained a much weaker result than the correlation of 0.6 suggests.",
    "The regression line always passes through the point of means (x-bar, y-bar); if it does not, the slope or intercept is computed incorrectly.",
    "The slope b1 = r·(sy/sx) shows that the slope depends on both the strength of the correlation and the relative spread of the two variables.",
    "The intercept b0 = y-bar - b1·x-bar is the predicted value at x = 0, but it is only meaningful if x = 0 is within or near the observed range.",
    "A scatter plot should always be drawn before r or the regression line is computed, because it reveals nonlinearity, outliers, and clusters that the numbers miss.",
    "Reversing x and y in the regression line produces a different line; the explanatory and response roles are not interchangeable.",
    "A correlation of r = 0.08 between shoe size and GPA is near zero, so there is no meaningful linear relationship but the scatter plot should still be checked for a curved pattern.",
    "Simpson's paradox: an association can reverse direction when a lurking variable is accounted for, showing that observational correlations can be misleading without the right controls.",
  ],
};

export default topic;