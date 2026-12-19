// filename: ratios-and-proportions.ts

const topic = {
  id: "ratios-and-proportions",
  title: "Ratios and Proportions",
  summary:
    "Express comparisons as ratios and unit rates, simplify ratios with consistent units, solve proportions using cross-multiplication, set up proportional models for scale drawings, similar figures, recipes, and mixtures, and distinguish direct variation from inverse variation in applied problems.",
  details: `
Ratios and proportions allow us to compare quantities and scale relationships up or down  from reading maps and adjusting recipes to calculating unit prices and converting currencies. They are among the oldest and most practical ideas in mathematics: the ancient Egyptians used unit fractions and proportional reasoning to divide loaves and measure land, the Greeks built the theory of similar figures on ratios, and the merchants of the medieval and Renaissance world ran entire trading economies on the arithmetic of proportion. Today, proportional reasoning is the everyday mathematics of the supermarket, the pharmacy, the construction site, the laboratory, and the financial spreadsheet. Whenever you compare two quantities, ask how they scale together, or convert from one unit to another, you are working with ratios and proportions.

The central idea is deceptively simple: a ratio is a comparison, a proportion is a statement that two comparisons are equal, and cross-multiplication is the algebraic tool that turns that statement into an equation you can solve. But the power of the topic lies in its versatility. The same small toolkit handles a remarkable range of problems  unit pricing, map scales, similar triangles, recipe scaling, mixture concentration, currency conversion, and the two great families of variation (direct and inverse). The common thread is that all of these problems involve quantities that change together in a fixed ratio, and once you can identify that ratio, the unknown quantity follows from a single equation.

This topic covers the definition and simplification of ratios and unit rates, the cross-multiplication property and its use in solving proportions, a collection of applied modeling problems with careful attention to unit consistency, and the distinction between direct and inverse variation. Throughout, the emphasis is on the modeling step  setting up the proportion correctly  because that is where most errors occur. The algebra of cross-multiplication is mechanical and reliable; the judgment of which quantities correspond, and in which positions they belong, is the real skill.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. RATIOS AND UNIT RATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Ratio: A comparison of two quantities by division, written as a:b, a/b, or "a to b" (with b ≠ 0).

A ratio is the mathematical form of the question "how many times as large is this quantity as that one?" If a recipe uses 3 cups of flour and 2 cups of sugar, the ratio of flour to sugar is 3:2, meaning there are 3 cups of flour for every 2 cups of sugar. The order matters: 3:2 and 2:3 describe different relationships, and reversing the order is a common source of errors in word problems. A ratio can compare part to part (boys to girls in a class) or part to whole (boys to total students), and the context usually makes clear which is intended  but when it does not, the problem should be read very carefully.

Always simplify ratios to lowest terms, and convert to the same units when comparing like quantities.

Simplifying a ratio is exactly the same operation as reducing a fraction: divide both quantities by their greatest common factor. The ratio 18:24 simplifies to 3:4 because both numbers are divisible by 6. Simplification is not just cosmetic  it reveals the underlying relationship in its clearest form, and it makes later calculations smaller and less error-prone. The second rule, converting to the same units, is even more important, because a ratio of unlike units is meaningless as a pure number. The ratio of 40 minutes to 2 hours is not 40:2  it is 40 minutes to 120 minutes, which simplifies to 1:3. The most common mistake in the entire topic is to compare quantities in different units and treat the resulting numbers as if they were comparable.

Example: Ratio of 40 minutes to 2 hours = 40 min / 120 min = 1/3 (or 1:3).

• Rate: A ratio comparing two quantities with DIFFERENT units (e.g., miles per hour, dollars per pound).

A rate is a ratio in which the two quantities being compared have different units. The word "rate" signals that we are measuring how one quantity changes with respect to another: miles per hour measures distance per unit of time, dollars per pound measures cost per unit of weight, and watts measure energy per unit of time. Rates are everywhere in daily life, and they are the natural bridge between ratios and the applied world, because most real-world comparisons involve quantities of different kinds.

• Unit Rate: A rate with a denominator of 1.
  Example: $12.60 for 3 pounds of apples → $12.60 / 3 lb = $4.20 per pound.

A unit rate is simply a rate expressed per one unit of the denominator. Unit rates are the most useful form of a rate because they allow direct comparison: if apples cost $4.20 per pound at one store and $3.95 per pound at another, the comparison is immediate. Computing a unit rate is always a division: divide the numerator quantity by the denominator quantity, and attach the appropriate "per" phrase. The unit rate is also called the constant of proportionality in many contexts, because it is exactly the number k such that y = kx when y and x are in a proportional relationship. This connection between unit rate, constant of proportionality, and slope of a line is one of the deepest ideas in elementary mathematics, and it ties this topic to linear functions and to graphing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROPORTIONS AND CROSS-MULTIPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A proportion is an equation stating that two ratios are equal:
  a / b = c / d   (where b ≠ 0, d ≠ 0)

A proportion says that two different pairs of quantities stand in the same ratio  that the relationship between a and b is the same as the relationship between c and d. This is the mathematical form of scaling: if a recipe uses 3 cups of flour for 2 cups of sugar, then doubling the recipe uses 6 cups of flour for 4 cups of sugar, and the proportion 3/2 = 6/4 expresses that fact. Proportions are the algebraic engine of all proportional reasoning, and every applied problem in this topic ultimately reduces to setting one up and solving it.

Cross-Multiplication Property:
  a / b = c / d   if and only if   a · d = b · c.

The cross-multiplication property is the standard tool for solving proportions. It says that the product of the means (the inner terms b and c) equals the product of the extremes (the outer terms a and d). The "if and only if" is important: the property is reversible, which means cross-multiplication is not just a solving technique but an equivalent characterization of proportionality. Two ratios are equal exactly when their cross-products are equal. The proof is a two-line algebraic manipulation: multiply both sides of a/b = c/d by bd, and the denominators cancel to give ad = bc. Because the derivation is so simple, cross-multiplication is fully reliable, and it works for any proportion in which the denominators are nonzero.

Worked Example 1: Solve the proportion 5 / 8 = x / 24.
  5 · 24 = 8 · x
  120 = 8x  →  x = 15.

This example is the simplest possible use of cross-multiplication: one unknown in one position, and the arithmetic is straightforward. The check is to substitute back into the original proportion: 5/8 = 15/24, and 15/24 reduces to 5/8 by dividing both parts by 3, so the solution is confirmed. Checking by substitution is a good habit, especially when the numbers are less friendly than these.

Worked Example 2: Solve (x + 2) / 6 = (x - 1) / 4.
  4(x + 2) = 6(x - 1)
  4x + 8 = 6x - 6
  14 = 2x  →  x = 7.

This example shows that the "quantities" in a proportion need not be single numbers: they can be algebraic expressions. Cross-multiplication works exactly the same way, producing a linear equation that is then solved by the usual steps. Substituting x = 7 back into the original proportion gives 9/6 on the left and 6/4 on the right, and both simplify to 3/2, confirming the solution. The structural lesson is that cross-multiplication is not a special trick for simple numbers  it is a general algebraic identity, and it works whenever the proportion involves expressions rather than constants.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. APPLICATIONS OF PROPORTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Tip: When setting up a proportion from a word problem, keep corresponding units in the same positions (e.g., both numerators in miles, both denominators in hours).

The single most valuable piece of advice in this entire topic is the unit-position rule. When you set up a proportion, decide which quantity goes in the numerator and which in the denominator, and then use that same arrangement on both sides of the equation. If inches are in the numerator on the left, inches must be in the numerator on the right; if miles are in the denominator on the left, miles must be in the denominator on the right. This discipline makes the setup almost automatic and provides a built-in check: if the units on the two sides do not match position by position, the proportion is wrong and the solution will be nonsense. Many students who "hate word problems" are really struggling with this single step, and fixing it solves most of their difficulty.

Worked Example 3 (Scale Map): On a map, 2 inches represents 75 miles. How many miles does 5.5 inches represent?
  2 in / 75 mi = 5.5 in / x mi
  2x = 75(5.5) = 412.5
  x = 206.25 miles.

Map-scale problems are the archetypal proportion application, because the very idea of a scale is a statement of proportionality: a fixed ratio between map distance and real distance. The setup here places inches in the numerator and miles in the denominator on both sides, respecting the unit-position rule. The cross-multiplication gives 2x = 412.5, so x = 206.25 miles. The answer is reasonable: 5.5 inches is 2.75 times 2 inches, and 2.75 times 75 miles is about 206 miles, so the scale factor confirms the arithmetic.

Worked Example 4 (Similar Triangles): A 6-foot tall person casts a 4-foot shadow. At the same time, a tree casts an 18-foot shadow. How tall is the tree?
  (Height of person) / (Shadow of person) = (Height of tree) / (Shadow of tree)
  6 / 4 = h / 18
  4h = 108  →  h = 27 feet.

Similar-triangle problems are the geometric heart of proportional reasoning. Two triangles are similar when their corresponding angles are equal, and a fundamental theorem of geometry says that corresponding sides of similar triangles are in the same ratio. The classic application is indirect measurement: you cannot climb the tree, but you can measure its shadow and the shadow of a person of known height, and the sun's rays make the two triangles similar. The key modeling step is identifying the corresponding pairs  height corresponds to height, shadow corresponds to shadow  and placing them in the same positions in the proportion. Here the ratio 6/4 = h/18 gives h = 27 feet, which is reasonable for a tree casting a shadow four and a half times the person's shadow.

Worked Example 5 (Recipe Scaling): A recipe calls for 3 cups of flour to make 24 cookies. How much flour is needed for 40 cookies?
  3 cups / 24 cookies = x cups / 40 cookies
  24x = 120  →  x = 5 cups.

Recipe scaling is proportional reasoning in the kitchen, and it is a good illustration of why unit rates and proportions are two views of the same idea. The unit rate is 3/24 = 1/8 cup per cookie, and multiplying by 40 gives 5 cups. Alternatively, the proportion 3/24 = x/40 gives 24x = 120, so x = 5. Both methods work, and both should give the same answer, which is a useful cross-check. The proportion method is often easier to set up when the scaling factor is not obvious, and the unit-rate method is often easier to remember.

Worked Example 6 (Mixture Concentration): A cleaning solution is made by mixing 2 parts concentrate with 5 parts water. How much concentrate is needed to make 28 liters of solution?
  The ratio of concentrate to TOTAL solution is 2:(2+5) = 2:7.
  2 / 7 = x / 28
  7x = 56  →  x = 8 liters of concentrate.

Mixture problems are the most common place where students set up a proportion incorrectly, because the given ratio is usually part-to-part but the total is part-to-whole. The ratio 2 parts concentrate to 5 parts water is a part-to-part ratio; the total is 2 + 5 = 7 parts, so the concentrate is 2/7 of the whole. Setting up the proportion as 2/5 = x/28 would be wrong, because it compares concentrate to water rather than concentrate to total. The correct proportion 2/7 = x/28 gives x = 8 liters. This example is worth studying closely: it shows that the hardest part of a proportion problem is not the cross-multiplication, but the careful reading that identifies which quantities the ratio actually compares.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DIRECT AND INVERSE VARIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Direct Variation: y = kx (as x increases, y increases proportionally; k is the constant of variation).

Direct variation is the algebraic form of the statement "y is proportional to x." It means the ratio y/x is constant, and that constant is k. If a car travels at a constant speed, the distance traveled is directly proportional to the time, and the constant of variation is the speed. If a store sells apples at a fixed price per pound, the cost is directly proportional to the weight, and the constant of variation is the unit price. In every direct-variation relationship, doubling x doubles y, tripling x triples y, and so on. The graph of a direct variation is a straight line through the origin, with slope k. This is the most important connection between this topic and linear functions: direct variation is precisely the family of lines through the origin.

• Inverse Variation: y = k / x (as x increases, y decreases proportionally; xy = k).

Inverse variation is the algebraic form of the statement "y is inversely proportional to x." It means the product xy is constant, and that constant is k. If 6 workers can paint a house in 8 hours, the total work required is 6 × 8 = 48 worker-hours, and that total is fixed regardless of how many workers are assigned. Doubling the number of workers halves the time; tripling the number of workers reduces the time to one third. The graph of an inverse variation is a hyperbola, not a line, and the product xy is constant on every point of the curve. The distinction between direct and inverse variation is one of the most important conceptual distinctions in the entire topic, because the two families behave in opposite ways and are easily confused when a problem is read carelessly.

Example (Inverse Variation): If 6 workers can paint a house in 8 hours, how long will it take 4 workers?
  Total work = 6 × 8 = 48 worker-hours.
  Time for 4 workers = 48 / 4 = 12 hours.

The worker-hours computation is the clearest illustration of inverse variation in everyday life. The total amount of work is fixed; the number of workers and the time required are inversely proportional. The product 6 × 8 = 48 is the constant of variation k, and the new time is 48/4 = 12 hours. The check is intuitive: fewer workers should take longer, and 12 hours is indeed more than 8 hours, so the direction of the answer is correct. Whenever an inverse-variation answer comes out in the wrong direction  more workers taking longer, for instance  the setup has gone wrong, and the intuitive check will catch it immediately.

The distinction between the two variations is best stated as a question about the product versus the ratio. In direct variation, the ratio y/x is constant; in inverse variation, the product xy is constant. When reading a word problem, ask which quantity is fixed: if the "rate" is fixed (price per pound, speed, concentration), the relationship is direct; if the "total" is fixed (total work, total distance, total cost), the relationship is inverse. This single question resolves almost every variation problem correctly, and it is worth committing to memory.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A ratio compares two quantities by division; simplify it to lowest terms and convert to the same units before comparing. The order of the terms matters, because 3:2 and 2:3 describe different relationships.

• A rate compares quantities with different units; a unit rate has a denominator of 1 and is the most useful form for comparison. The unit rate is also the constant of proportionality in a direct-variation relationship.

• A proportion is an equation stating that two ratios are equal: a/b = c/d. It is the algebraic form of scaling, and it is the engine behind every applied problem in this topic.

• Solve proportions a/b = c/d using cross-multiplication: ad = bc. The property is reversible, works for algebraic expressions as well as numbers, and can always be checked by substituting the solution back into the original proportion.

• The unit-position rule is the most important modeling habit: keep corresponding units in the same positions on both sides of the proportion. If inches are in the numerator on the left, inches must be in the numerator on the right. This single discipline prevents most word-problem errors.

• In mixture problems, distinguish part-to-part ratios from part-to-whole ratios. The ratio 2 parts concentrate to 5 parts water means concentrate is 2/7 of the total solution, not 2/5 of it.

• Direct variation has the form y = kx, meaning y/x is constant. It describes a fixed rate (price per unit, speed, concentration) and graphs as a line through the origin. Inverse variation has the form y = k/x, meaning xy is constant. It describes a fixed total (total work, total distance, total cost) and graphs as a hyperbola.

• When reading a variation problem, ask which quantity is fixed. If the rate is fixed, the relationship is direct; if the total is fixed, the relationship is inverse. This question resolves almost every variation problem correctly.

• Proportional reasoning is the everyday mathematics of maps, recipes, prices, mixtures, similar figures, and conversions. It is also the conceptual foundation of linear functions, slope, and constant rate of change, which makes it one of the most important topics in elementary algebra.
`,
  examples: [
    "Simplify ratio 18:24 by dividing by 6 → 3:4.",
    "Unit price: 12 ounces for $3.00 → $3.00 / 12 = $0.25 per ounce.",
    "Solve 7 / 10 = 21 / x: 7x = 210 → x = 30.",
    "Solve (2x - 1) / 3 = 5 / 2: 2(2x - 1) = 15 → 4x - 2 = 15 → x = 17/4.",
    "Recipe scaling: 3 cups flour for 24 cookies. For 40 cookies: 3/24 = x/40 → x = 5 cups.",
    "Direct variation: y varies directly as x; if y = 18 when x = 3, then k = 6, so when x = 5, y = 30.",
    "Inverse variation: 8 workers finish in 5 days → total = 40 worker-days; 10 workers take 40/10 = 4 days.",
    "Map scale: 1 inch = 40 miles. A 3.5-inch distance represents 3.5 × 40 = 140 miles.",
    "Similar triangles: A 5-ft pole casts a 3-ft shadow while a building casts a 24-ft shadow → 5/3 = h/24 → h = 40 ft.",
    "Mixture: 3 parts juice to 4 parts water → juice is 3/7 of the total; for 21 L of drink, 3/7 = x/21 → x = 9 L juice.",
    "Currency conversion: $1 = 0.92 euros → $250 = 250 × 0.92 = 230 euros.",
    "Ratio of 45 minutes to 1.5 hours = 45/90 = 1:2.",
  ],
};

export default topic;