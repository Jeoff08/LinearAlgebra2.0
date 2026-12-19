// filename: measuring-area.ts

const topic = {
  id: "measuring-area",
  title: "Measuring Area",
  summary:
    "Area measures the two-dimensional space enclosed within a boundary using square units, requiring squared conversion factors when changing between metric or customary units.",
  details: `
Area quantifies the amount of two-dimensional surface inside a closed figure. Because area involves two perpendicular dimensions (length and width), it is measured in square units such as square centimeters (cm²), square meters (m²), hectares (ha), or square feet (ft²). This is the first topic in which the units themselves carry the structure of the measurement, and that structure is the source of both the conceptual interest and the most common errors. A length is a one-dimensional quantity measured in one-dimensional units; an area is a two-dimensional quantity measured in two-dimensional units, and the two-dimensionality is not a decoration it is the whole point.

The reason area is measured in square units is worth stating explicitly. A square unit is the area of a square whose sides are one unit long. The unit "1 cm²" is not a length or a number; it is a shape the area of a 1 cm × 1 cm square. To say that a rectangle has an area of 12 cm² is to say that it can be exactly tiled by 12 of those unit squares. This tiling interpretation is what makes area a measure of surface rather than a measure of length, and it is the interpretation that makes conversions work the way they do.

The most important consequence of the two-dimensionality is the rule for converting between area units. Linear conversions are simple: if 1 meter is 100 centimeters, then a length of 3 meters is 300 centimeters, and you multiply by the conversion factor. Area conversions are not simple in the same way. If 1 meter is 100 centimeters, then 1 square meter is 100 centimeters times 100 centimeters, which is 10,000 square centimeters not 100. The conversion factor is squared, and the squaring is not a technicality. It is the direct consequence of the fact that area has two dimensions, and it is the single most common source of error in this topic.

The metric system has a special elegance for area conversions because its prefixes are all powers of ten. Each step on the prefix ladder from millimeters to centimeters to decimeters to meters to dekameters to hectometers to kilometers is a factor of 10 in length and a factor of 100 in area. This means that area conversions within the metric system are pure decimal shifts, and the shift is two decimal places per prefix step rather than one. A student who remembers that "each metric prefix step is a factor of 10" can convert areas by remembering that "each metric prefix step in area is a factor of 100," and the two facts are linked by the squaring of the conversion factor.

The metric system also has dedicated land-area units that do not appear in the other topics: the are and the hectare. The are is 100 square meters (a 10 m × 10 m square), and the hectare is 100 ares, which is 10,000 square meters (a 100 m × 100 m square). These units exist because square meters are too small for land measurement and square kilometers are too large, and the hectare fills the gap in the way that the acre fills it in the customary system. The hectare is the standard unit for land area in most of the world, and the acre is the standard unit in the United States, so converting between them is a practical skill.

This topic covers the meaning of square units, the reason area conversions square the linear conversion factor, the metric area conversions at every prefix step, the land-area units (are, hectare, and square kilometer), the customary-to-metric area conversions (square inches, square feet, square yards, acres, and square miles), the computation of areas of rectangles and other simple figures, and a set of common errors that produce wrong conversions or wrong units.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. UNDERSTANDING SQUARE UNITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A square unit is a square whose sides each have a length of 1 unit:
- 1 cm² is a square measuring 1 cm by 1 cm.
- 1 m² is a square measuring 1 m by 1 m.
- 1 ft² is a square measuring 1 ft by 1 ft.

The definition is worth reading carefully, because the square unit is a shape rather than a length. "1 cm²" does not mean "1 centimeter" and it does not mean "1 centimeter squared" in the sense of a length multiplied by itself; it means the area of a square that is one centimeter on each side. The notation is a shorthand for that shape, and the shape is what gets tiled to measure areas.

The tiling interpretation is the reason the formulas for areas work. A rectangle that is 4 cm long and 3 cm wide can be tiled by a grid of unit squares: 4 squares across and 3 squares down, for a total of 12 squares. Each square is 1 cm², so the rectangle's area is 12 cm². The formula "area = length × width" is just a shortcut for counting the squares in the grid, and it works for the same reason that multiplication is repeated addition: the grid has length many columns and width many rows, and the number of cells is the product.

Crucial Rule for Converting Area Units:
When converting linear units, you multiply or divide by the conversion factor k.
When converting AREA units, you must multiply or divide by k² (the square of the linear conversion factor).

The rule is worth deriving rather than memorizing. Consider a square that is 1 meter on each side:
- Area = 1 m × 1 m = 1 m².
- Since 1 m = 100 cm, the same square is 100 cm by 100 cm.
- Area = 100 cm × 100 cm = 10,000 cm².
- Therefore, 1 m² = 10,000 cm² (NOT 100 cm²!).

The derivation shows where the square comes from. The side length is converted once for the length and once for the width, so the conversion factor is applied twice which is why it is squared. A square meter is 100 centimeters on each side, so it contains 100 × 100 = 10,000 square centimeters. The "square" in "square unit" is the reason the conversion factor is squared, and the derivation is the clearest way to remember the rule.

Worked Example 1 (Deriving a metric area conversion): Show that 1 cm² = 100 mm².
- Linear conversion: 1 cm = 10 mm.
- The square is 1 cm by 1 cm, which is 10 mm by 10 mm.
- Area = 10 mm × 10 mm = 100 mm².
- Therefore, 1 cm² = 100 mm².

The example is the smallest case of the squaring rule. The conversion factor is 10, and the area conversion factor is 100, which is 10². The example is worth studying because the numbers are small enough to verify by direct tiling: a 1 cm square can be tiled by a 10 × 10 grid of 1 mm squares, and counting the grid gives 100. The same reasoning applies at every scale, and the example is the template for the larger conversions in the next section.

Worked Example 2 (Deriving a larger metric area conversion): Show that 1 m² = 10,000 cm².
- Linear conversion: 1 m = 100 cm.
- The square is 1 m by 1 m, which is 100 cm by 100 cm.
- Area = 100 cm × 100 cm = 10,000 cm².
- Therefore, 1 m² = 10,000 cm².

The example is the canonical derivation of the squaring rule. The conversion factor of 100 is squared to give 10,000, and the result is four orders of magnitude rather than two. The example is worth studying because it is the conversion most often gotten wrong: a student who multiplies by 100 instead of 10,000 will be off by a factor of 100. The derivation makes the correct factor memorable, and it is worth re-deriving whenever the numbers are uncertain.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. METRIC AREA CONVERSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each step on the metric prefix ladder corresponds to a factor of 10 in length, so each step corresponds to a factor of 10² = 100 in area:
- 1 km² = 1,000 m × 1,000 m = 1,000,000 m² (10⁶ m²)
- 1 m² = 100 dm² = 10,000 cm² = 1,000,000 mm²
- 1 cm² = 100 mm²

The pattern is worth stating as a rule: each single prefix step changes the area by a factor of 100, and the decimal point moves two places per step rather than one. From mm² to cm² is one step and a factor of 100; from cm² to dm² is another step and another factor of 100; from dm² to m² is another step and another factor of 100; and so on. A conversion that crosses two prefix steps changes the area by a factor of 100 × 100 = 10,000, and a conversion that crosses three steps changes it by a factor of 1,000,000.

Land Area Units in the Metric System:
- 1 are (a) = 100 m² (a 10 m × 10 m square)
- 1 hectare (ha) = 100 ares = 10,000 m² (a 100 m × 100 m square)
- 1 km² = 100 hectares

The land-area units deserve a separate note because they are not part of the prefix ladder. The are and the hectare are dedicated units for measuring land, and their sizes are chosen to be convenient for that purpose. The are is a 10 m × 10 m square, which is about the size of a small garden plot. The hectare is a 100 m × 100 m square, which is about the size of a sports field or a small farm. The square kilometer is 100 hectares, which is about the size of a large city park or a small town. These units are connected to the prefix ladder by the identities 1 ha = 10,000 m² and 1 km² = 100 ha, and those identities are the bridge between the two systems of land measurement.

Worked Example 3 (Converting square meters to square centimeters): Convert 3.5 m² to square centimeters (cm²).
- Step 1: Linear conversion: 1 m = 100 cm.
- Step 2: Square the conversion factor: 1 m² = 100² cm² = 10,000 cm².
- Step 3: Multiply: 3.5 × 10,000 = 35,000 cm².

The example is the standard application of the squaring rule. The conversion factor of 100 is squared to 10,000, and the given area is multiplied by that factor. The example is worth studying because the arithmetic is simple but the factor is easy to get wrong: multiplying by 100 instead of 10,000 would give 350 cm², which is off by a factor of 100 and is too small to be plausible for a 3.5 m² area.

Worked Example 4 (Converting square centimeters to square meters): Convert 25,000 cm² to m².
- Step 1: Linear conversion: 1 m = 100 cm, so 1 m² = 10,000 cm².
- Step 2: Divide: 25,000 ÷ 10,000 = 2.5 m².
- Check: 2.5 m² is 2.5 × 10,000 = 25,000 cm².

The example shows the reverse direction: converting from a smaller unit to a larger one requires division. The direction of the operation is the source of another common error multiplying when you should divide and the check at the end is the remedy. The example is worth studying because it shows the check in action: the answer can be verified by converting back, and the conversion back should recover the original number.

Worked Example 5 (Converting square kilometers to hectares): Convert 0.75 km² to hectares.
- Step 1: Use 1 km² = 100 hectares.
- Step 2: Multiply: 0.75 × 100 = 75 hectares.
- Check: 75 ha = 75 × 10,000 = 750,000 m²; and 0.75 km² = 0.75 × 1,000,000 = 750,000 m², so the two agree.

The example shows the land-area conversion between square kilometers and hectares. The factor of 100 comes from the identity 1 km² = 100 ha, and the check verifies the result by converting both quantities to square meters. The example is worth studying because the land-area conversions are less familiar than the prefix-ladder conversions, and because the check through a common unit is a general strategy for verifying any conversion.

Worked Example 6 (Converting square millimeters to square centimeters): Convert 4,200 mm² to cm².
- Step 1: Linear conversion: 1 cm = 10 mm, so 1 cm² = 100 mm².
- Step 2: Divide: 4,200 ÷ 100 = 42 cm².
- Check: 42 cm² = 42 × 100 = 4,200 mm².

The example shows a conversion that crosses a single prefix step. The factor of 100 is the square of the linear factor of 10, and the division moves the decimal point two places to the left. The example is worth studying because the single-step metric conversions are the most common in practice, and because the decimal-point movement is a quick way to perform them without a calculator.

Worked Example 7 (Computing area and converting to hectares): A rectangular park measures 450 m by 200 m. Find its area in hectares.
- Step 1: Area in m² = 450 m × 200 m = 90,000 m².
- Step 2: Divide by 10,000 m²/ha: 90,000 ÷ 10,000 = 9 hectares.
- Check: 9 ha = 9 × 10,000 = 90,000 m².

The example combines an area computation with a unit conversion, which is the most common form of problem in this topic. The area is computed in square meters first, and then converted to hectares. The example is worth studying because it shows the standard two-step workflow: compute in a familiar unit, then convert to the requested unit. The check confirms the conversion, and the answer of 9 hectares is a plausible size for a park a hectare is about the size of a sports field, so a park of 9 hectares is a substantial but realistic green space.

Worked Example 8 (Computing area of a square in acres-equivalent): A square plot of land measures 100 m on each side. Find its area in hectares and in square meters.
- Area in m² = 100 m × 100 m = 10,000 m².
- Area in hectares = 10,000 ÷ 10,000 = 1 hectare.
- So a 100 m × 100 m square is exactly 1 hectare.

The example shows the defining square of the hectare. The hectare is defined as a 100 m × 100 m square, so the example is a direct illustration of the definition. The example is worth studying because the definition is the most memorable way to remember the size of the hectare: it is the area of a square that is 100 meters on each side, which is a useful mental image for estimating land areas.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. METRIC AND CUSTOMARY AREA BENCHMARKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Common Customary-to-Metric Area Conversions:
- 1 in.² = (2.54 cm)² = 6.4516 cm²
- 1 ft² ≈ 0.0929 m²   (or 1 m² ≈ 10.764 ft²)
- 1 yd² ≈ 0.8361 m²   (or 1 m² ≈ 1.196 yd²)
- 1 acre ≈ 0.4047 hectares ≈ 4,047 m²
- 1 mi² ≈ 2.59 km²

The customary-to-metric conversions are the ones you cannot derive from a prefix ladder, because the customary system is not decimal. Each conversion factor is a number that has to be looked up or remembered, and the factors are not clean powers of ten. The square-inch conversion is the cleanest of the bunch because 1 inch is defined as exactly 2.54 centimeters, so 1 in.² is exactly 2.54² = 6.4516 cm². The square-foot and square-yard conversions are derived from the inch conversion and are therefore exact as well, though they are usually rounded in practice. The acre and the square mile are the two land-area conversions, and their factors are the ones most often needed in real-world problems.

The conversions are worth learning as a set of benchmarks, in the same way that the Empirical Rule's percentages are learned as benchmarks in the normal distribution topic. The benchmarks are the factors that appear most often, and knowing them by memory saves a lookup. The most useful three are: 1 ft² ≈ 0.0929 m², 1 m² ≈ 10.764 ft², and 1 acre ≈ 0.4047 ha. The square-inch factor of 6.4516 is exact and worth remembering, and the square-mile factor of 2.59 is useful for geographic problems.

Worked Example 9 (Converting square meters to square feet): A living room floor has an area of 24 m². How many square feet is this? (Round to the nearest whole number.)
- Step 1: Use 1 m² ≈ 10.764 ft².
- Step 2: Multiply: 24 × 10.764 = 258.336 ≈ 258 ft².
- Interpretation: a 24 m² living room is about 258 square feet.

The example is the standard square-meter-to-square-foot conversion. The factor of 10.764 is the reciprocal of the square-foot factor of 0.0929, and the two factors are consistent: 1/0.0929 ≈ 10.764. The example is worth studying because it shows the direction of the conversion multiplying when going from the larger unit (m²) to the smaller unit (ft²) and because the answer of 258 ft² is a plausible size for a living room.

Worked Example 10 (Converting square feet to square meters): A room has an area of 500 ft². How many square meters is this? (Round to one decimal place.)
- Step 1: Use 1 ft² ≈ 0.0929 m².
- Step 2: Multiply: 500 × 0.0929 = 46.45 ≈ 46.5 m².
- Check: 46.5 m² × 10.764 ≈ 500.5 ft², which confirms the result up to rounding.

The example shows the reverse conversion: from square feet to square meters. The factor of 0.0929 is the direct conversion factor, and the check through the reciprocal factor confirms the result. The example is worth studying because the check is a general strategy: converting back should recover the original number, and if it does not, the factor or the operation is wrong.

Worked Example 11 (Converting square inches to square centimeters): A 10 in. × 8 in. photo has area 80 in.². What is its area in square centimeters?
- Step 1: Use 1 in.² = 6.4516 cm² (exactly, since 1 in. = 2.54 cm).
- Step 2: Multiply: 80 × 6.4516 = 516.128 ≈ 516.1 cm².
- Interpretation: the photo's area is about 516 square centimeters.

The example shows the square-inch-to-square-centimeter conversion, which is exact because the inch is defined as exactly 2.54 cm. The area of 80 in.² is computed first from the dimensions, and the conversion factor of 6.4516 is then applied. The example is worth studying because the exactness of the inch conversion makes it a good benchmark: the factor 6.4516 is exactly 2.54², and it can be re-derived from the linear conversion at any time.

Worked Example 12 (Converting acres to hectares): A farm covers 120 acres. Estimate its area in hectares.
- Step 1: Use 1 acre ≈ 0.4047 ha.
- Step 2: Multiply: 120 × 0.4047 = 48.564 ≈ 48.6 hectares.
- Interpretation: a 120-acre farm is about 48.6 hectares.

The example is the standard acre-to-hectare conversion. The factor of 0.4047 is the benchmark for the acre-hectare conversion, and the result is rounded to one decimal place. The example is worth studying because the acre and the hectare are the two land-area units most often used in practice, and because the conversion factor of 0.4047 is worth remembering: an acre is a little less than half a hectare, so 100 acres is a little less than 50 hectares.

Worked Example 13 (Converting hectares to acres): A field of 5 hectares is to be described in acres. Estimate the area in acres.
- Step 1: Use 1 ha ≈ 2.471 acres (the reciprocal of 0.4047).
- Step 2: Multiply: 5 × 2.471 = 12.355 ≈ 12.4 acres.
- Check: 12.4 acres × 0.4047 ≈ 5.02 ha, which confirms the result up to rounding.

The example shows the reverse conversion: from hectares to acres. The factor of 2.471 is the reciprocal of 0.4047, and the check confirms the result. The example is worth studying because the hectare-to-acre direction is common in the United States, where land is usually measured in acres, and because the reciprocal relationship between the two factors is a useful check on the arithmetic.

Worked Example 14 (Converting square miles to square kilometers): A county has an area of 1,200 mi². Estimate its area in square kilometers.
- Step 1: Use 1 mi² ≈ 2.59 km².
- Step 2: Multiply: 1,200 × 2.59 = 3,108 ≈ 3,100 km².
- Interpretation: the county's area is about 3,100 square kilometers.

The example shows the square-mile-to-square-kilometer conversion. The factor of 2.59 is the benchmark for this conversion, and the result is rounded to a reasonable number of significant figures. The example is worth studying because square miles and square kilometers are the units used for large geographic areas, and because the factor of 2.59 is worth remembering: a square mile is about two and a half square kilometers, so 1,000 square miles is about 2,590 square kilometers.

Worked Example 15 (Combining area computation and conversion): A rectangular field measures 300 yards by 200 yards. Find its area in square yards, square meters, and acres.
- Area in yd² = 300 × 200 = 60,000 yd².
- Area in m² = 60,000 × 0.8361 ≈ 50,166 m².
- Area in acres = 50,166 ÷ 4,047 ≈ 12.4 acres.
- Check: 12.4 acres × 4,047 ≈ 50,183 m², which confirms the result up to rounding.

The example combines three conversions in sequence. The area is computed in square yards first, then converted to square meters, then to acres. The example is worth studying because it shows that conversions can be chained, and because the check at the end confirms the chain of operations. The answer of about 12.4 acres is a plausible size for a field, which is a useful sanity check on the arithmetic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from forgetting to square the conversion factor or from multiplying when the conversion requires division.

• Multiplying by the linear conversion factor instead of its square. Converting 3 m² to cm² by multiplying by 100 gives 300 cm², but the correct answer is 30,000 cm². The linear factor is 100, and the area factor is 100² = 10,000. The error is a factor of 100, and it is the single most common mistake in the topic.

• Multiplying when the conversion requires division. Converting from a smaller unit to a larger unit (cm² to m², for example) requires division, not multiplication. The direction of the operation is determined by the direction of the conversion: smaller-to-larger divides, and larger-to-smaller multiplies.

• Forgetting that the metric prefix step changes area by a factor of 100 rather than 10. A student who remembers that a prefix step is a factor of 10 may apply that factor to areas and get an answer that is off by a factor of 10. The area factor is 10² = 100 per prefix step, and the decimal point moves two places rather than one.

• Confusing the hectare with the are or with the square kilometer. The hectare is 10,000 m², the are is 100 m², and the square kilometer is 1,000,000 m². The three units differ by factors of 100, and mixing them up produces answers that are off by one or two orders of magnitude.

• Using the wrong conversion factor for acres and hectares. The factor is 1 acre ≈ 0.4047 ha, not 1 acre ≈ 2.47 ha. The two numbers are reciprocals, and using the wrong one inverts the answer. The check is to ask whether an acre is larger or smaller than a hectare: an acre is smaller, so converting acres to hectares must reduce the number.

• Forgetting to take the square root when converting back from an area to a linear dimension. If an area conversion uses a factor of k², then converting a linear dimension uses a factor of k. Mixing the two operations produces answers that are off by a square root, and the units are a warning sign: a length should be in linear units, not in square units.

• Reporting the answer with the wrong units. An area answer must have square units (or hectares or acres). A length answer must have linear units. The units are part of the answer, and an answer without units is incomplete.

• Rounding too early in a multi-step conversion. Rounding the intermediate results can accumulate error, especially when the conversion factor is not a clean number. Carry extra digits through the intermediate steps and round only the final answer.

Every one of these errors disappears if the conversion factor is squared before it is applied, the direction of the operation is checked against the direction of the conversion, and the answer is verified by converting back to the original unit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Area is measured in square units because it spans two dimensions. A square unit is the area of a square whose sides are one unit long.

• To convert area units, square the linear conversion factor: if 1 unit A = k unit B, then 1 unit A² = k² unit B².

• In the metric system, each single prefix step changes area by a factor of 100 (the decimal point moves two places per step), not by a factor of 10.

• 1 m² = 10,000 cm², 1 cm² = 100 mm², and 1 km² = 1,000,000 m². These are the metric area conversions most often needed.

• A hectare (ha) equals 10,000 m² (a 100 m × 100 m square) and is the standard metric unit for measuring land, roughly 2.47 acres.

• The are equals 100 m², and 1 km² equals 100 hectares. The hectare is the unit most often used for land, and the are is rarely used outside of formal contexts.

• The customary-to-metric area conversions are: 1 in.² = 6.4516 cm², 1 ft² ≈ 0.0929 m², 1 yd² ≈ 0.8361 m², 1 acre ≈ 0.4047 ha ≈ 4,047 m², and 1 mi² ≈ 2.59 km².

• The factors 0.0929 and 10.764 are reciprocals, and so are 0.4047 and 2.471. Knowing both directions of a conversion is useful for checking the arithmetic.

• Converting from a smaller unit to a larger unit requires division, and converting from a larger unit to a smaller unit requires multiplication. The direction of the operation follows the direction of the conversion.

• The check on any conversion is to convert back to the original unit. If the conversion back does not recover the original number, the factor or the operation is wrong.

• The hectare is the standard land unit in most of the world, and the acre is the standard land unit in the United States, so converting between them is a practical skill.

• The square-inch conversion is exact (1 in. = 2.54 cm exactly), and the other customary conversions are derived from it. The exactness makes the square-inch factor a useful benchmark.
`,
  examples: [
    "Convert 4.2 cm^2 to mm^2: since 1 cm = 10 mm, 1 cm^2 = 100 mm^2, so 4.2 × 100 = 420 mm^2.",
    "Convert 25,000 cm^2 to m^2: 25,000 ÷ 10,000 = 2.5 m^2.",
    "Convert 0.75 km^2 to hectares: 0.75 × 100 = 75 ha.",
    "A 10 in. × 8 in. photo has area 80 in.^2, which is 80 × 6.4516 ≈ 516.1 cm^2.",
    "A 5-hectare field equals 50,000 m^2, or about 12.36 acres.",
    "1 m^2 = 10,000 cm^2 because 1 m = 100 cm and 100^2 = 10,000; multiplying 3.5 m^2 by 100 instead of 10,000 gives an answer that is 100 times too small.",
    "A 100 m × 100 m square is exactly 1 hectare, which is the definition of the unit.",
    "Convert 3.5 m^2 to cm^2: 3.5 × 10,000 = 35,000 cm^2.",
    "Convert 4,200 mm^2 to cm^2: 4,200 ÷ 100 = 42 cm^2.",
    "A rectangular park measuring 450 m by 200 m has an area of 90,000 m^2, or 9 hectares.",
    "Convert 500 ft^2 to m^2: 500 × 0.0929 = 46.45 ≈ 46.5 m^2.",
    "Convert 24 m^2 to ft^2: 24 × 10.764 = 258.336 ≈ 258 ft^2.",
    "A 120-acre farm equals 120 × 0.4047 ≈ 48.6 hectares.",
    "A 5-hectare field equals 5 × 2.471 ≈ 12.4 acres.",
    "A county of 1,200 mi^2 equals 1,200 × 2.59 ≈ 3,100 km^2.",
    "A 300 yd × 200 yd field has an area of 60,000 yd^2, which is about 50,166 m^2, or about 12.4 acres.",
    "1 km^2 = 100 hectares = 1,000,000 m^2, because 1 km = 1,000 m and 1,000^2 = 1,000,000.",
    "1 in.^2 = (2.54 cm)^2 = 6.4516 cm^2, exactly, because the inch is defined as exactly 2.54 cm.",
    "1 ft^2 ≈ 0.0929 m^2 and 1 m^2 ≈ 10.764 ft^2 are reciprocals: 1/0.0929 ≈ 10.764.",
    "1 acre ≈ 0.4047 ha and 1 ha ≈ 2.471 acres are reciprocals: 1/0.4047 ≈ 2.471.",
    "Converting from a smaller unit to a larger unit requires division: 25,000 cm^2 ÷ 10,000 = 2.5 m^2.",
    "Converting from a larger unit to a smaller unit requires multiplication: 3.5 m^2 × 10,000 = 35,000 cm^2.",
    "Each metric prefix step changes area by a factor of 100, so from mm^2 to m^2 (three steps) the factor is 100^3 = 1,000,000.",
    "The check on any conversion is to convert back: 42 cm^2 × 100 = 4,200 mm^2, which recovers the original number.",
    "An answer without units is incomplete: an area must be reported in square units (cm^2, m^2, ft^2) or in land units (hectares, acres).",
  ],
};

export default topic;