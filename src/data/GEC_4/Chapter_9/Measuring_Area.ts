const topic = {
  id: "measuring-area",
  title: "Measuring Area",
  summary:
    "Area measures the two-dimensional space enclosed within a boundary using square units, requiring squared conversion factors when changing between metric or customary units.",
  details: `
Area quantifies the amount of two-dimensional surface inside a closed figure. Because area involves two perpendicular dimensions (length and width), it is measured in square units—such as square centimeters (cm^2), square meters (m^2), hectares (ha), or square feet (ft^2).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. UNDERSTANDING SQUARE UNITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A square unit is a square whose sides each have a length of 1 unit:
• 1 cm^2 is a square measuring 1 cm by 1 cm.
• 1 m^2 is a square measuring 1 m by 1 m.

Crucial Rule for Converting Area Units:
When converting linear units, you multiply or divide by the conversion factor k.
When converting AREA units, you must multiply or divide by k^2 (the square of the linear conversion factor)!

Why? Consider a square that is 1 meter on each side:
• Area = 1 m × 1 m = 1 m^2.
• Since 1 m = 100 cm, the same square is 100 cm by 100 cm.
• Area = 100 cm × 100 cm = 10,000 cm^2.
Therefore, 1 m^2 = 10,000 cm^2 (NOT 100 cm^2!).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. METRIC AREA CONVERSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Each step on the metric prefix ladder corresponds to a factor of 10 in length, so each step corresponds to a factor of 10^2 = 100 in area:
• 1 km^2 = 1,000 m × 1,000 m = 1,000,000 m^2 (10^6 m^2)
• 1 m^2 = 100 dm^2 = 10,000 cm^2 = 1,000,000 mm^2
• 1 cm^2 = 100 mm^2

Land Area Units in the Metric System:
• 1 are (a) = 100 m^2 (a 10 m × 10 m square)
• 1 hectare (ha) = 100 ares = 10,000 m^2 (a 100 m × 100 m square)
• 1 km^2 = 100 hectares

Worked Example 1:
Convert 3.5 m^2 to square centimeters (cm^2).
Step 1: Linear conversion: 1 m = 100 cm.
Step 2: Square the conversion factor: 1 m^2 = 100^2 cm^2 = 10,000 cm^2.
Step 3: Multiply: 3.5 × 10,000 = 35,000 cm^2.

Worked Example 2:
A rectangular park measures 450 m by 200 m. Find its area in hectares.
Step 1: Area in m^2 = 450 m × 200 m = 90,000 m^2.
Step 2: Divide by 10,000 m^2/ha: 90,000 ÷ 10,000 = 9 hectares.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. METRIC AND CUSTOMARY AREA BENCHMARKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Common Customary-to-Metric Area Conversions:
• 1 in.^2 = (2.54 cm)^2 = 6.4516 cm^2
• 1 ft^2 ≈ 0.0929 m^2   (or 1 m^2 ≈ 10.764 ft^2)
• 1 yd^2 ≈ 0.8361 m^2   (or 1 m^2 ≈ 1.196 yd^2)
• 1 acre ≈ 0.4047 hectares ≈ 4,047 m^2
• 1 mi^2 ≈ 2.59 km^2

Worked Example 3:
A living room floor has an area of 24 m^2. How many square feet is this? (Round to the nearest whole number.)
Step 1: Use 1 m^2 ≈ 10.764 ft^2.
Step 2: Multiply: 24 × 10.764 = 258.336 ≈ 258 ft^2.

Worked Example 4:
A farm covers 120 acres. Estimate its area in hectares.
Step 1: Use 1 acre ≈ 0.4047 ha.
Step 2: Multiply: 120 × 0.4047 = 48.564 ≈ 48.6 hectares.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Area is measured in square units because it spans two dimensions.
• To convert area units, square the linear conversion factor: if 1 unit A = k unit B, then 1 unit A^2 = k^2 unit B^2.
• In the metric system, each single prefix step changes area by a factor of 100 (decimal moves 2 places per step).
• A hectare (ha) equals 10,000 m^2 and is the standard metric unit for measuring land, roughly 2.47 acres.
`,
  examples: [
    "Convert 4.2 cm^2 to mm^2: since 1 cm = 10 mm, 1 cm^2 = 100 mm^2, so 4.2 × 100 = 420 mm^2.",
    "Convert 25,000 cm^2 to m^2: 25,000 ÷ 10,000 = 2.5 m^2.",
    "Convert 0.75 km^2 to hectares: 0.75 × 100 = 75 ha.",
    "A 10 in. × 8 in. photo has area 80 in.^2, which is 80 × 6.4516 ≈ 516.1 cm^2.",
    "A 5-hectare field equals 50,000 m^2, or about 12.36 acres.",
  ],
};

export default topic;
