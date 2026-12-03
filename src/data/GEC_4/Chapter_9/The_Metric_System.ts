const topic = {
  id: "the-metric-system",
  title: "The Metric System",
  summary:
    "The metric system (International System of Units or SI) is a decimal-based measurement system built on powers of 10, making unit conversions straightforward through prefix scaling.",
  details: `
The metric system, formally standardized as the International System of Units (SI), is the primary system of measurement used worldwide in science, industry, and everyday life. Unlike the U.S. customary system, which uses irregular conversion factors (such as 12 inches in a foot or 16 ounces in a pound), the metric system is entirely base-10. Every unit scales by powers of 10, indicated by standardized prefixes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. BASE UNITS AND COMMON PREFIXES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The three most common everyday metric base quantities are:
• Length: meter (m)
• Mass (weight): gram (g)  [Note: kilogram (kg) is the official SI base unit of mass]
• Capacity (liquid volume): liter (L)

Metric prefixes multiply or divide the base unit by powers of 10:
• kilo- (k)   = 1,000        = 10^3
• hecto- (h)  = 100          = 10^2
• deka- (da)  = 10           = 10^1
• [Base Unit] = 1            = 10^0   (m, g, or L)
• deci- (d)   = 0.1          = 10^-1
• centi- (c)  = 0.01         = 10^-2
• milli- (m)  = 0.001        = 10^-3

A helpful mnemonic for remembering the order from largest to smallest is:
"King Henry Died By Drinking Chocolate Milk"
(Kilo - Hecto - Deka - Base - Deci - Centi - Milli)

Additional scientific prefixes include:
• mega- (M) = 1,000,000 = 10^6
• micro- (μ) = 0.000001 = 10^-6
• nano- (n) = 0.000000001 = 10^-9

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONVERTING WITHIN THE METRIC SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Because every step in the metric ladder represents a factor of 10, converting between metric units simply requires moving the decimal point:
• Moving to a SMALLER unit (down the ladder, right): multiply by 10 for each step (move the decimal point to the RIGHT).
• Moving to a LARGER unit (up the ladder, left): divide by 10 for each step (move the decimal point to the LEFT).

Worked Example 1:
Convert 4.75 kilometers (km) to meters (m).
Step 1: Count the steps from kilo- to the base unit (meter):
  kilo -> hecto -> deka -> base (3 steps to the right).
Step 2: Move the decimal point 3 places to the right (multiply by 10^3 = 1,000):
  4.75 × 1,000 = 4,750 m.

Worked Example 2:
Convert 380 milliliters (mL) to liters (L).
Step 1: Count the steps from milli- to the base unit (liter):
  milli -> centi -> deci -> base (3 steps to the left).
Step 2: Move the decimal point 3 places to the left (divide by 1,000):
  380 ÷ 1,000 = 0.38 L.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DIMENSIONAL ANALYSIS AND MIXED UNIT CONVERSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When converting between metric and U.S. customary units (or performing multi-step conversions), dimensional analysis (the factor-label method) ensures accuracy by canceling units algebraically.

Common Length Benchmarks & Approximate Conversions:
• 1 inch (in.) = 2.54 centimeters (cm) (exact)
• 1 meter (m) ≈ 3.28 feet (ft) ≈ 1.094 yards (yd)
• 1 kilometer (km) ≈ 0.621 miles (mi)
• 1 mile (mi) ≈ 1.609 kilometers (km)

Worked Example 3:
A road sign in Canada indicates that the next town is 85 km away. How far is this in miles? (Round to the nearest tenth.)
Step 1: Set up the conversion factor using 1 km ≈ 0.6214 mi (or 1 mi ≈ 1.609 km):
  85 km × (1 mi / 1.609 km)
Step 2: Cancel km and compute:
  85 ÷ 1.609 ≈ 52.8 miles.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ESTIMATING WITH METRIC BENCHMARKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Developing intuition for metric sizes helps prevent calculation errors:
• 1 millimeter (mm): thickness of a credit card or dime
• 1 centimeter (cm): width of a fingernail or standard paperclip
• 1 meter (m): width of a standard doorway or height of a kitchen counter
• 1 kilometer (km): about a 10–12 minute brisk walk (0.62 miles)
• 1 milliliter (mL): about 20 drops of water (1/5 of a teaspoon)
• 1 liter (L): a standard reusable water bottle (a little more than 1 quart)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• The metric system is a base-10 system, so conversions only require multiplying or dividing by powers of 10 (shifting the decimal point).
• Memorize the prefix ladder: Kilo (10^3), Hecto (10^2), Deka (10^1), Base (10^0), Deci (10^-1), Centi (10^-2), Milli (10^-3).
• Moving from a larger unit to a smaller unit increases the numerical value (decimal moves right); moving from smaller to larger decreases it (decimal moves left).
• Use dimensional analysis (multiplying by unit fractions equal to 1) for converting between metric and customary units.
`,
  examples: [
    "Convert 6.2 m to centimeters: 6.2 × 100 = 620 cm.",
    "Convert 2,450 mg to grams: 2,450 ÷ 1,000 = 2.45 g.",
    "Convert 0.085 kL to milliliters: 0.085 × 1,000,000 = 85,000 mL.",
    "A 5K race is 5 kilometers. In miles: 5 × 0.621 ≈ 3.1 miles.",
    "A doorway is about 2 meters tall, which is 200 cm or 2,000 mm.",
    "Convert 15 inches to centimeters: 15 × 2.54 = 38.1 cm.",
  ],
};

export default topic;
