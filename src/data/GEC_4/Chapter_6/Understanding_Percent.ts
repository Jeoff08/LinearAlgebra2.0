// filename: understanding-percent.ts

const topic = {
  id: "understanding-percent",
  title: "Understanding Percent",
  summary:
    "Learn how percentages represent parts per hundred, convert fluently among percents, decimals, and fractions, solve all three types of percent problems using the percent equation and proportion, compute percent increase and percent decrease correctly using the original value as the base, and avoid the common errors that make percentage reasoning unreliable.",
  details: `
A percent is a ratio whose denominator is 100. The word "percent" literally means "per hundred" (from Latin per centum), and the symbol % means "divided by 100." Percentages are used everywhere in daily life  from test scores and nutrition labels to interest rates, discounts, and statistical reports. They are one of the few mathematical ideas that nearly everyone encounters every day, and they are also one of the few that nearly everyone occasionally gets wrong. The reason is not that percentages are hard; it is that percentages are applied to a base, and identifying the correct base is where most errors occur. A 20% increase followed by a 20% decrease does not return to the original value, a 50% decrease requires a 100% increase to recover, and a 10% raise after a 10% pay cut does not restore the original salary. Each of these surprises comes from the same source: the percentage is applied to a different base the second time.

The unifying idea of the topic is that every percentage problem is a statement about three quantities: the part, the whole (or base), and the rate. Any two of them determine the third, and every percent problem in elementary mathematics reduces to identifying which two are given and solving for the third. The percent equation P = R × B and the percent proportion P/B = R/100 are two forms of the same relationship, and either can be used to solve any of the three problem types. Once the relationship is understood, the many formulas that appear throughout personal finance  discounts, markups, taxes, interest, rates of return  all become applications of the same idea rather than separate rules to memorize.

The second unifying idea is that percent change is measured relative to the original value, not to the new value. This sounds like a small technical point, but it is the source of most of the confusion about percentages in public discussion. If a stock falls from $100 to $50, that is a 50% decrease. If it then rises from $50 back to $100, that is a 100% increase, not a 50% increase, because the base has changed. The asymmetry is not a flaw in the mathematics; it is a consequence of measuring change relative to a base that itself changes. Understanding it is what allows you to interpret news reports, evaluate discounts, and check whether a claimed percentage is being computed on the right base.

This topic covers the meaning of percent and the conversion among percents, decimals, and fractions; the percent equation and percent proportion and the three types of percent problems; percent increase and percent decrease with the original-value base; a set of common errors that make percentage reasoning unreliable; and a large collection of applied examples. Throughout, the emphasis is on understanding the base, because that is what distinguishes reliable percentage reasoning from guesswork.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CONVERTING BETWEEN PERCENTS, DECIMALS, AND FRACTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because a percent is out of 100, converting among the three forms is straightforward. The conversions are mechanical, but they are worth practicing until they are automatic, because every later calculation depends on them.

- Percent to Decimal:
  Remove the % sign and divide by 100 (move the decimal point 2 places to the left).
  Example: 45% = 45 / 100 = 0.45.
  Example: 7.5% = 0.075.
  Example: 125% = 1.25.

The rule is a direct consequence of the definition: a percent is a number over 100, so dividing by 100 converts it to a decimal. The phrase "move the decimal point two places to the left" is just a shortcut for dividing by 100. For a percent greater than 100%, the resulting decimal is greater than 1  a fact that surprises some people but is correct: 125% of a number is more than the number itself, so the multiplier must be greater than 1.

- Decimal to Percent:
  Multiply by 100 (move the decimal point 2 places to the right) and add %.
  Example: 0.62 = 62%.
  Example: 0.008 = 0.8%.
  Example: 1.4 = 140%.

This is the inverse of the previous conversion, and the shortcut is to move the decimal point two places to the right. The important thing to remember is the direction: a decimal is converted to a percent by multiplying, so the number gets larger (or the same) in magnitude. A common error is to move the decimal the wrong way, turning 0.62 into 0.0062 or 6200 instead of 62%.

- Percent to Fraction:
  Write the percent over 100 and simplify to lowest terms.
  Example: 25% = 25/100 = 1/4.
  Example: 12.5% = 12.5/100 = 125/1000 = 1/8.

The fraction form is often the most useful one for exact calculations, because fractions avoid the rounding that decimals introduce. The procedure is mechanical: place the percent over 100, remove any decimal point by multiplying numerator and denominator by a power of 10 if necessary, and simplify. The result is an exact fraction equal to the percent, and it is often easier to compute with than the decimal form.

- Fraction to Percent:
  Divide the numerator by the denominator to get a decimal, then multiply by 100%.
  Example: 3/8 = 0.375 = 37.5%.

The fraction-to-percent conversion combines the two previous steps: divide to get a decimal, then multiply to get a percent. The division may or may not terminate; if it does not (as with 1/3 = 0.333...), the percent is a repeating decimal, and it is usually written as a rounded value or as a fraction. The example 3/8 = 37.5% is exact, because 3/8 terminates.

Worked Example 1 (All four conversions on one number): Express 0.375 as a percent, as a fraction in lowest terms, and as a percent in fraction form.
- As a percent: 0.375 × 100% = 37.5%.
- As a fraction: 0.375 = 375/1000 = 3/8.
- As a percent fraction: 37.5% = 37.5/100 = 375/1000 = 3/8.
- All three forms describe the same number, and the choice among them depends on the calculation to be performed.

The example makes the point that the three forms are not different numbers but different representations of one number. The decimal form is convenient for calculator arithmetic, the fraction form is convenient for exact computation and simplification, and the percent form is convenient for communication and comparison. A fluent user of percentages moves among the forms as needed rather than being locked into one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE PERCENT EQUATION AND PERCENT PROPORTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every basic percent problem involves three quantities:
- Part (P): the portion of the whole.
- Base / Whole (B): the total or original amount.
- Rate / Percent (R): the percentage (written as a decimal in the equation).

The three quantities are always related by a single equation, and every problem in this section is a matter of identifying which two are given and solving for the third. The naming is worth internalizing: "part" is the piece, "whole" is the total it comes from, and "rate" is the fraction the piece represents.

The Percent Equation:
  Part = Percent × Whole
  P = R × B

The Percent Proportion:
  Part / Whole = Percent / 100

The two forms are equivalent, and the choice between them is a matter of preference. The equation form is usually faster when the rate is already a decimal, because it is a single multiplication. The proportion form is usually clearer when the problem is stated in words, because the correspondence between the words and the positions in the proportion is easy to see. Both forms are worth knowing, and both give the same answer.

The single most important skill in this section is identifying the base correctly. The base is the quantity that the percentage is a percentage of  the whole, the original, the total. In the sentence "18 is 25% of 72," the base is 72, because the 25% is 25% of 72. In the sentence "42 is 60% of what number?", the base is the unknown, because the 60% is 60% of that unknown number. In the sentence "what is 35% of 240?", the base is 240. Reading the sentence carefully and asking "the percentage is of what?" identifies the base almost every time.

Worked Example 2 (Finding the part): What is 35% of 240?
- P = 0.35 × 240 = 84.

This is the simplest type: the rate and the base are given, and the part is unknown. The multiplication is direct, and the answer is a number smaller than the base because the rate is less than 100%. The check is that 84/240 = 0.35, confirming the relationship.

Worked Example 3 (Finding the rate): 18 is what percent of 72?
- 18 = R × 72.
- R = 18 / 72 = 0.25 = 25%.

This type is slightly harder because the unknown is the rate, not the part. The solution is a division: divide the part by the base. The result is a decimal, which is then converted to a percent. The check is that 25% of 72 is 18, confirming the relationship.

Worked Example 4 (Finding the whole): 42 is 60% of what number?
- 42 = 0.60 × B.
- B = 42 / 0.60 = 70.

This type is the one most likely to be answered incorrectly, because the unknown is the base rather than the part or rate. The solution is again a division, but this time it is the part divided by the rate rather than the part divided by the base. The result is larger than the part, which is the check that the answer is sensible: if 42 is 60% of a number, the number must be larger than 42, and 70 is.

Worked Example 5 (Using the proportion form): Solve 18 is what percent of 72? using the percent proportion.
- P / B = R / 100.
- 18 / 72 = R / 100.
- Cross-multiply: 18 × 100 = 72 × R, so 1800 = 72R, and R = 25%.
- The answer matches the equation form, as it must.

The proportion form is often easier for beginners because it keeps the structure of the problem visible. The left side is part over whole; the right side is rate over 100. The cross-multiplication then produces a simple linear equation. With practice, both forms become equally fast, and the choice is a matter of personal preference.

Worked Example 6 (A percent greater than 100): 150 is 125% of what number?
- 150 = 1.25 × B.
- B = 150 / 1.25 = 120.
- Check: 125% of 120 = 1.25 × 120 = 150, as required.

The percent-greater-than-100 case is worth including because it confuses people who expect a percent to be less than 100. A rate of 125% means the part is larger than the base by 25%, which is perfectly possible: a price with a 25% markup is 125% of the wholesale cost, and a population that has grown by a quarter is 125% of its original size. The arithmetic is identical to the other cases; only the interpretation changes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. PERCENT INCREASE AND PERCENT DECREASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Percent change measures how much a quantity grows or shrinks relative to its original value.

  Percent Change = (New Value - Original Value) / Original Value × 100%

- If the result is positive, it is a percent increase.
- If the result is negative, it is a percent decrease (often stated as a positive percentage "decrease").

The formula is the same for increases and decreases; the sign of the numerator determines which one it is. The most important feature of the formula is the denominator: it is always the original value, never the new value. This is the feature that distinguishes correct percent-change calculations from incorrect ones, and it is the feature that explains most of the counterintuitive results in percentage reasoning.

The reason the original value is the base is that percent change is intended to measure growth or shrinkage relative to where the quantity started. If a price rises from $100 to $120, the increase is $20, and the natural question is "20 is what percent of 100?"  that is, the change relative to the starting point. If the denominator were the new value, the answer would be 20/120 = 16.7%, which does not answer the natural question. The convention is not arbitrary; it reflects the purpose of the measure.

Worked Example 7 (Percent increase): A town's population grew from 12,000 to 13,800. Find the percent increase.
- Change = 13,800 - 12,000 = 1,800.
- Percent Increase = (1,800 / 12,000) × 100% = 0.15 × 100% = 15%.

The calculation is a direct application of the formula. The change is 1,800, the original value is 12,000, and the ratio is 0.15, which is 15%. The check is that 15% of 12,000 is 1,800, confirming that the new value of 13,800 is indeed 15% larger than the original.

Worked Example 8 (Percent decrease): A laptop's price dropped from $1,000 to $820. Find the percent decrease.
- Change = 1,000 - 820 = 180.
- Percent Decrease = (180 / 1,000) × 100% = 18%.

The decrease calculation uses the same formula, with a positive numerator representing a decrease. The result of 18% means the new price is 82% of the original (1 - 0.18 = 0.82), which is a useful cross-check: 0.82 × 1,000 = 820.

Worked Example 9 (A common pitfall): A price increases by 20% and then decreases by 20%. Does it return to the original price?
- Start with 100. A 20% increase gives 100 × 1.20 = 120.
- A 20% decrease of 120 is 120 × 0.80 = 96.
- The final value is 96, not 100, so the net change is a 4% decrease.

The pitfall example is the single most important illustration in the topic. The intuition that "+20% then -20% returns to the original" is wrong because the second percentage is applied to a different base. The 20% decrease is 20% of 120, which is 24, not 20% of 100. The net result is a 4% decrease, and the only way to see it is to track the base at each step. This same structure explains why a stock that falls 50% must rise 100% to recover, and why a pay cut followed by an equal-percentage raise does not restore the original salary.

Worked Example 10 (Recovering a loss requires a larger percentage gain): A stock falls 50%, from $100 to $50. What percentage increase is needed to return to $100?
- Required change: $100 - $50 = $50.
- Required percent increase: ($50 / $50) × 100% = 100%.
- A 50% decrease requires a 100% increase to recover.

The asymmetry between losses and gains is a direct consequence of the original-value base. After a 50% loss, the base for the recovery is $50, not $100, so a $50 gain is a 100% increase rather than a 50% one. The general rule is that a loss of r% requires a gain of r/(100 - r) × 100% to recover, which grows rapidly as r increases: a 20% loss requires a 25% gain, a 50% loss requires a 100% gain, and a 90% loss requires a 900% gain. This is why protecting against large losses is so important in investing.

Worked Example 11 (Successive percentage changes as a single factor): A quantity increases by 10%, then by 20%. What is the net percent change?
- After 10%: × 1.10.
- After 20%: × 1.20.
- Combined: 1.10 × 1.20 = 1.32, a 32% net increase, not 30%.

The combined effect of successive percentage changes is the product of the individual factors, not the sum of the percentages. This is the same principle as chain discounts in the retail topic, and it applies to any sequence of percentage changes. The product is always slightly more (for increases) or slightly less (for decreases) than the sum, and the difference grows as the percentages get larger. The factor method is the reliable way to compute successive changes.

Worked Example 12 (Percent change in reverse): After a 25% increase, a price is $150. What was the original price?
- The new price is 125% of the original: 1.25 × B = 150.
- B = 150 / 1.25 = $120.
- Check: 25% of $120 is $30, and $120 + $30 = $150.

This is the reverse of a percent increase, and it uses the same division principle as the percent equation. The base is the original price, and it is recovered by dividing the new price by the factor (1 + rate). A common error is to subtract 25% of $150 from $150, which gives $112.50  the wrong answer, because the 25% was taken of the original price, not of the new price. The division by 1.25 recovers the original correctly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and nearly all of them come from applying a percentage to the wrong base.

• Using the new value instead of the original value as the base for percent change. This is the most common error in percentage reasoning. A $10 increase from $100 is 10%, but a $10 decrease from $110 is 9.09%, because the base has changed. Always use the original value.

• Adding successive percentages instead of multiplying the factors. A 20% increase followed by a 20% decrease is not a net 0% change; the factors are 1.20 and 0.80, whose product is 0.96, a 4% net decrease. Multiply the factors.

• Reversing a percent change by applying the opposite percent. To undo a 20% discount, divide by 0.80, not add 20%. The opposite percent is applied to a different base and never exactly undoes the original change.

• Forgetting to convert the percent to a decimal before multiplying. A rate of 25% is R = 0.25, not R = 25. An answer that is 100 times too large usually means the percent was not converted.

• Confusing percent change with percentage points. A change from 5% to 6% is an increase of 1 percentage point but a 20% increase in the rate itself. The distinction matters in news reporting and in comparing rates.

• Assuming a percent greater than 100 is impossible. A 150% increase means the new value is 2.5 times the original, and a 125% markup means the price is 2.25 times the cost. Percentages can exceed 100% when the new quantity is more than the original.

• Misreading "of" and "is" in word problems. The word "of" signals the base, and the word "is" signals the part. "18 is 25% of 72" has part 18, rate 25%, and base 72. Reading the sentence structure carefully resolves most word-problem confusion.

Every one of these errors disappears if the base is identified explicitly before any arithmetic is done. The habit of writing down "part = ?, rate = ?, base = ?" before solving is the single most effective defense against percentage errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Percent means "per 100": x% = x / 100. The definition is the source of every conversion and every formula in the topic.

• To convert percent to decimal, move the decimal 2 places left; to convert decimal to percent, move 2 places right. To convert percent to fraction, place it over 100 and simplify; to convert fraction to percent, divide and multiply by 100.

• Use P = R × B (or the proportion P/B = R/100) to solve for the part, rate, or whole. The three problem types are the same relationship with a different unknown, and identifying the base correctly is the key skill.

• Always divide by the ORIGINAL value when calculating percent increase or decrease. The formula is (New - Original) / Original × 100%, and the original value is the base because that is what "change relative to" means.

• A percent increase followed by an equal percent decrease does not return to the original value. The factors multiply, so a 20% increase and a 20% decrease give 1.20 × 0.80 = 0.96, a 4% net decrease.

• Successive percentage changes combine by multiplying their factors, not by adding the percentages. The combined factor is the product of the individual factors, and the combined percent change is that product minus 1.

• A percent decrease of r% requires a percent increase of r/(100 - r) × 100% to recover. A 50% loss requires a 100% gain, a 20% loss requires a 25% gain, and a 90% loss requires a 900% gain.

• Reverse a percent change by dividing by the factor, not by applying the opposite percent. To undo a 20% increase, divide by 1.20; to undo a 20% decrease, divide by 0.80.

• Percentages can exceed 100%, and a percentage greater than 100 means the new quantity is more than the original. The arithmetic is unchanged; only the interpretation is different.

• Percent change and percentage points are different measures. A change from 5% to 6% is 1 percentage point but a 20% increase, and confusing the two is a common source of misinterpretation.
`,
  examples: [
    "Convert 3/5 to a percent: 3 / 5 = 0.60 = 60%.",
    "Convert 0.045 to a percent: 0.045 × 100% = 4.5%.",
    "Find 15% of 80: 0.15 × 80 = 12.",
    "27 is what percent of 90? 27 / 90 = 0.30 = 30%.",
    "If 24 is 40% of a number, the number is 24 / 0.40 = 60.",
    "A shirt increases from $25 to $30: percent increase = (30 - 25) / 25 × 100% = 20%.",
    "Express 0.375 as a percent and as a fraction: 37.5% and 3/8.",
    "A price rises 20% then falls 20%: 100 × 1.20 × 0.80 = 96, a net 4% decrease.",
    "A 50% loss requires a 100% gain to recover: from $100 to $50 then back to $100.",
    "A 20% loss requires a 25% gain to recover: from $100 to $80, then 25% of $80 is $20, back to $100.",
    "Successive changes of 10% then 20%: 1.10 × 1.20 = 1.32, a 32% net increase, not 30%.",
    "Reverse a 25% increase: a $150 price after a 25% increase came from $150 / 1.25 = $120.",
    "Reverse a 30% discount: a $70 sale price after 30% off came from $70 / 0.70 = $100.",
    "150 is 125% of 120: 1.25 × 120 = 150, a case where the percent exceeds 100.",
    "Percentage points vs. percent: 5% to 6% is +1 percentage point but a 20% increase in the rate.",
    "Find 7.5% of 400: 0.075 × 400 = 30.",
    "What percent of 250 is 45? 45 / 250 = 0.18 = 18%.",
    "A 15% decrease from 200: 200 × 0.85 = 170.",
  ],
};

export default topic;