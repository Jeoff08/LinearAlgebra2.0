// filename: understanding-percent.ts

const topic = {
  id: "understanding-percent",
  title: "Understanding Percent",
  summary: "Learn how percentages represent parts per hundred, how to convert between percents, decimals, and fractions, and how to solve percent problems and percent change.",
  details: `
A percent is a ratio whose denominator is 100. The word "percent" literally means "per hundred" (from Latin per centum), and the symbol % means "divided by 100." Percentages are used everywhere in daily life—from test scores and nutrition labels to interest rates, discounts, and statistical reports.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CONVERTING BETWEEN PERCENTS, DECIMALS, AND FRACTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Because a percent is out of 100, converting among the three forms is straightforward:

- Percent to Decimal:
  Remove the % sign and divide by 100 (move the decimal point 2 places to the left).
  Example: 45% = 45 / 100 = 0.45
  Example: 7.5% = 0.075
  Example: 125% = 1.25

- Decimal to Percent:
  Multiply by 100 (move the decimal point 2 places to the right) and add %.
  Example: 0.62 = 62%
  Example: 0.008 = 0.8%
  Example: 1.4 = 140%

- Percent to Fraction:
  Write the percent over 100 and simplify to lowest terms.
  Example: 25% = 25/100 = 1/4
  Example: 12.5% = 12.5/100 = 125/1000 = 1/8

- Fraction to Percent:
  Divide the numerator by the denominator to get a decimal, then multiply by 100%.
  Example: 3/8 = 0.375 = 37.5%

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE PERCENT EQUATION AND PERCENT PROPORTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Every basic percent problem involves three quantities:
- Part (P): the portion of the whole
- Base / Whole (B): the total or original amount
- Rate / Percent (R): the percentage (written as a decimal in the equation)

The Percent Equation:
  Part = Percent × Whole
  P = R × B

The Percent Proportion:
  Part / Whole = Percent / 100

Worked Examples:
1. Finding the Part: What is 35% of 240?
   P = 0.35 × 240 = 84.

2. Finding the Percent: 18 is what percent of 72?
   18 = R × 72  =>  R = 18 / 72 = 0.25 = 25%.

3. Finding the Whole: 42 is 60% of what number?
   42 = 0.60 × B  =>  B = 42 / 0.60 = 70.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. PERCENT INCREASE AND PERCENT DECREASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Percent change measures how much a quantity grows or shrinks relative to its original value.

  Percent Change = (New Value - Original Value) / Original Value × 100%

- If the result is positive, it is a percent increase.
- If the result is negative, it is a percent decrease (often stated as a positive percentage "decrease").

Worked Examples:
1. A town's population grew from 12,000 to 13,800. Find the percent increase.
   Change = 13,800 - 12,000 = 1,800
   Percent Increase = (1,800 / 12,000) × 100% = 0.15 × 100% = 15%.

2. A laptop's price dropped from $1,000 to $820. Find the percent decrease.
   Change = 1,000 - 820 = 180
   Percent Decrease = (180 / 1,000) × 100% = 18%.

Common Pitfall:
A 20% increase followed by a 20% decrease does NOT return to the original value!
Start with 100: +20% gives 120. Then -20% of 120 is -24, leaving 96 (a net 4% decrease).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Percent means "per 100": x% = x / 100.
- To convert percent to decimal, move the decimal 2 places left; to convert decimal to percent, move 2 places right.
- Use P = R × B to solve for the part, rate, or whole.
- Always divide by the ORIGINAL value when calculating percent increase or decrease.
`,
  examples: [
    "Convert 3/5 to a percent: 3 / 5 = 0.60 = 60%.",
    "Convert 0.045 to a percent: 0.045 × 100% = 4.5%.",
    "Find 15% of 80: 0.15 × 80 = 12.",
    "27 is what percent of 90? 27 / 90 = 0.30 = 30%.",
    "If 24 is 40% of a number, the number is 24 / 0.40 = 60.",
    "A shirt increases from $25 to $30: percent increase = (30 - 25) / 25 × 100% = 20%."
  ],
};

export default topic;
