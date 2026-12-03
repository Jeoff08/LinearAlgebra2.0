// filename: ratios-and-proportions.ts

const topic = {
  id: "ratios-and-proportions",
  title: "Ratios and Proportions",
  summary: "Express comparisons as ratios and unit rates, solve proportions using cross-multiplication, and apply proportional reasoning to scale, mixture, and variation problems.",
  details: `
Ratios and proportions allow us to compare quantities and scale relationships up or down—from reading maps and adjusting recipes to calculating unit prices and converting currencies.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. RATIOS AND UNIT RATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Ratio: A comparison of two quantities by division, written as a:b, a/b, or "a to b" (with b ≠ 0).
  Always simplify ratios to lowest terms, and convert to the same units when comparing like quantities.
  Example: Ratio of 40 minutes to 2 hours = 40 min / 120 min = 1/3 (or 1:3).

• Rate: A ratio comparing two quantities with DIFFERENT units (e.g., miles per hour, dollars per pound).
• Unit Rate: A rate with a denominator of 1.
  Example: $12.60 for 3 pounds of apples → $12.60 / 3 lb = $4.20 per pound.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROPORTIONS AND CROSS-MULTIPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A proportion is an equation stating that two ratios are equal:
  a / b = c / d   (where b ≠ 0, d ≠ 0)

Cross-Multiplication Property:
  a / b = c / d   if and only if   a · d = b · c.

Worked Example 1: Solve the proportion 5 / 8 = x / 24.
  5 · 24 = 8 · x
  120 = 8x  →  x = 15.

Worked Example 2: Solve (x + 2) / 6 = (x - 1) / 4.
  4(x + 2) = 6(x - 1)
  4x + 8 = 6x - 6
  14 = 2x  →  x = 7.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. APPLICATIONS OF PROPORTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Tip: When setting up a proportion from a word problem, keep corresponding units in the same positions (e.g., both numerators in miles, both denominators in hours).

Worked Example 3 (Scale Map): On a map, 2 inches represents 75 miles. How many miles does 5.5 inches represent?
  2 in / 75 mi = 5.5 in / x mi
  2x = 75(5.5) = 412.5
  x = 206.25 miles.

Worked Example 4 (Similar Triangles): A 6-foot tall person casts a 4-foot shadow. At the same time, a tree casts a 18-foot shadow. How tall is the tree?
  (Height of person) / (Shadow of person) = (Height of tree) / (Shadow of tree)
  6 / 4 = h / 18
  4h = 108  →  h = 27 feet.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DIRECT AND INVERSE VARIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Direct Variation: y = kx (as x increases, y increases proportionally; k is the constant of variation).
• Inverse Variation: y = k / x (as x increases, y decreases proportionally; xy = k).

Example (Inverse Variation): If 6 workers can paint a house in 8 hours, how long will it take 4 workers?
  Total work = 6 × 8 = 48 worker-hours.
  Time for 4 workers = 48 / 4 = 12 hours.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• A ratio compares two quantities; a unit rate has a denominator of 1.
• Solve proportions a/b = c/d using cross-multiplication: ad = bc.
• Keep units consistent across numerators and denominators when setting up word problems.
`,
  examples: [
    "Simplify ratio 18:24 by dividing by 6 → 3:4.",
    "Unit price: 12 ounces for $3.00 → $3.00 / 12 = $0.25 per ounce.",
    "Solve 7 / 10 = 21 / x: 7x = 210 → x = 30.",
    "Solve (2x - 1) / 3 = 5 / 2: 2(2x - 1) = 15 → 4x - 2 = 15 → x = 17/4.",
    "Recipe scaling: 3 cups flour for 24 cookies. For 40 cookies: 3/24 = x/40 → x = 5 cups.",
    "Direct variation: y varies directly as x; if y = 18 when x = 3, then k = 6, so when x = 5, y = 30.",
  ],
};

export default topic;
