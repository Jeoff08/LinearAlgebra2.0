// filename: scatter-plots-correlation-and-regression-lines.ts

const topic = {
  id: "scatter-plots-correlation-and-regression-lines",
  title: "Scatter Plots, Correlation, and Regression Lines",
  summary: "Analyze bivariate data with scatter plots, interpret the correlation coefficient r, find and use least-squares regression lines, and avoid correlation-causation fallacies.",
  details: `
When we collect two quantitative variables on the same individuals—such as study hours and exam scores, or car weight and fuel efficiency—we want to know whether a relationship exists and whether one variable can predict the other.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. SCATTER PLOTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A scatter plot graphs ordered pairs (x, y):
- x = Explanatory (independent) variable on the horizontal axis.
- y = Response (dependent) variable on the vertical axis.

Look for three features:
1. Direction: Positive (slopes up left-to-right), Negative (slopes down left-to-right), or None.
2. Form: Linear (points cluster around a straight line) or Nonlinear (curved).
3. Strength: How tightly the points hug the pattern.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE CORRELATION COEFFICIENT (r)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Pearson's correlation coefficient r measures the strength and direction of a LINEAR relationship between x and y.

Key Properties of r:
- Always lies between -1 and +1:  -1 <= r <= 1.
- r > 0: positive linear association; r < 0: negative linear association.
- r = +1 or r = -1: perfect straight line.
- r ≈ 0: no linear relationship (though there could still be a curved one!).
- r has NO units and does not change if you swap x and y or change units (e.g., feet to meters).

Rough Strength Guidelines:
- |r| >= 0.8: Strong linear correlation
- 0.5 <= |r| < 0.8: Moderate linear correlation
- |r| < 0.3: Weak linear correlation

Warning — Correlation Does NOT Imply Causation!
Two variables can be strongly correlated because of a lurking/confounding variable (e.g., ice cream sales and drowning incidents both rise in summer because of hot weather, not because ice cream causes drowning).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. LEAST-SQUARES REGRESSION LINE (LINE OF BEST FIT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When data shows a linear trend, we model it with the regression line:

  y-hat = b0 + b1·x   (or y-hat = m·x + b)

Where:
- y-hat is the predicted value of y.
- Slope (b1 or m): The predicted change in y for each 1-unit increase in x.
  Formula: b1 = r × (sy / sx)
- y-intercept (b0 or b): The predicted value of y when x = 0.
  Formula: b0 = y-bar - b1 · x-bar
  (The regression line ALWAYS passes through the point (x-bar, y-bar)!)

Worked Example:
Suppose study hours (x) and exam score (y) are modeled by:
  y-hat = 52 + 6.5x
- Slope = 6.5: Each additional hour of study predicts a 6.5-point increase in exam score.
- Intercept = 52: Studying 0 hours predicts a score of 52.
- Prediction for x = 4 hours: y-hat = 52 + 6.5(4) = 52 + 26 = 78.

Residual = Observed y - Predicted y-hat.
Caution against Extrapolation: Do NOT use the regression line to predict y for x-values far outside the observed range of data (e.g., predicting x = 20 hours in the example above gives 182, which is impossible on a 100-point test!).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Scatter plots display pairs (x, y) to reveal direction, form, and strength.
- Correlation r satisfies -1 <= r <= 1 and measures linear strength/direction only.
- Correlation does not prove causation; always check for confounding variables.
- Regression line y-hat = b0 + b1·x predicts y from x; beware of extrapolation beyond the data range.
`,
  examples: [
    "A correlation of r = -0.91 indicates a very strong negative linear relationship.",
    "A correlation of r = 0.08 indicates almost no linear relationship.",
    "For y-hat = 120 - 3.2x (car age x in years vs. value y in $1000s), the car loses $3,200 in predicted value per year.",
    "If observed score is 85 and predicted score y-hat is 78, the residual is 85 - 78 = +7.",
    "Ice cream sales and sunburns have a strong positive correlation due to the lurking variable 'sunny summer weather'."
  ],
};

export default topic;
