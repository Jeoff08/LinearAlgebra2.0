// filename: irrational-numbers.ts

const topic = {
  id: "irrational-numbers",
  title: "Irrational Numbers",
  summary:
    "Recognize irrational numbers as non-terminating, non-repeating decimals, simplify radical expressions, and perform operations with square roots.",
  details: `
Not every length or number can be written as a ratio of two integers. For example, the diagonal of a 1×1 square has length √2, which the ancient Greeks discovered cannot be expressed as any fraction p/q. Such numbers are called irrational. The discovery of irrational numbers was a major turning point in the history of mathematics. Before it, the Pythagoreans believed that all numbers could be expressed as ratios of integers that the universe was built on whole numbers and their fractions. The realization that √2 is irrational shattered this belief and forced mathematicians to develop a more sophisticated understanding of number. Today, irrational numbers are a fundamental part of the real number system, and they appear everywhere in mathematics in geometry (diagonals, circle measurements), in calculus (limits, derivatives), in physics (wave equations, quantum mechanics), and in engineering (signal processing, electrical circuits). Understanding irrational numbers is therefore essential for understanding the real number system and its applications.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION AND RECOGNIZING IRRATIONAL NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An irrational number is a real number that CANNOT be written as a ratio p/q of two integers.
In decimal form, an irrational number is:
• Non-terminating (goes on forever) AND
• Non-repeating (never settles into a repeating block of digits).

The definition has two parts, and both are necessary. The first part says that an irrational number cannot be expressed as a fraction of two integers. The second part gives a practical test you can use with decimals: if a decimal goes on forever and never repeats, it represents an irrational number. These two descriptions are equivalent every irrational number has a non-terminating, non-repeating decimal expansion, and every non-terminating, non-repeating decimal represents an irrational number. Rational numbers, by contrast, always have decimal expansions that either terminate (like 0.25) or repeat (like 0.333...). So the decimal test is a reliable way to distinguish rational from irrational numbers.

The distinction between rational and irrational numbers is one of the most fundamental in mathematics. The rational numbers are those that can be written as fractions they are the numbers you can construct by dividing integers. The irrational numbers are everything else the "gaps" between the rational numbers on the number line. Together, the rational and irrational numbers make up the real numbers, which correspond to all the points on an infinite number line. This picture of the real number line is one of the great achievements of 19th-century mathematics, and it relies on a precise understanding of irrational numbers.

Famous Examples of Irrational Numbers:
• √2 ≈ 1.41421356...
• √3 ≈ 1.73205080...
• √n for any positive integer n that is not a perfect square (e.g., √5, √6, √7, √10).
• π (pi) ≈ 3.14159265... (ratio of a circle's circumference to its diameter)
• e ≈ 2.71828182... (Euler's number, base of natural logarithms)
• Constructed non-repeating decimals like 0.101001000100001...

These examples illustrate the range of irrational numbers. √2 and √3 are the simplest square roots that are irrational. The pattern extends: √n is irrational whenever n is a positive integer that is not a perfect square. Perfect squares (1, 4, 9, 16, ...) have integer square roots, so they are rational; all other positive integers have irrational square roots. π and e are the two most famous irrational constants in mathematics. π appears in every formula involving circles, spheres, and periodic phenomena; e appears in every formula involving exponential growth, decay, and continuous compounding. Both are irrational, and both have decimal expansions that go on forever without repeating. Constructed decimals like 0.101001000100001... show that irrational numbers are not just "weird" numbers that happen to appear in geometry they can be constructed deliberately by choosing digits that never repeat.

Caution: 22/7 and 3.14 are only RATIONAL APPROXIMATIONS of π, not equal to π.

This caution is important because it is a common misconception. 22/7 is a well-known approximation of π, and it is accurate to about two decimal places. But 22/7 is a rational number (it is a fraction of two integers), while π is irrational. They are not equal they are just close. Similarly, 3.14 is a rational approximation of π, accurate to two decimal places. Many students memorize 3.14 as "the value of π," but this is only an approximation. The true value of π is an irrational number that cannot be written exactly as a finite decimal or a fraction. This distinction matters in precise mathematical work, where approximations can lead to errors if the difference is significant. The takeaway is: approximations are useful, but they are not exact. Always be aware of when you are using an approximation and when you are using an exact value.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SQUARE ROOTS AND RADICALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Principal Square Root: For a ≥ 0, √a is the non-negative number b such that b² = a.
• Perfect Squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, ...
  Their square roots are rational integers (e.g., √49 = 7).

The principal square root is defined to be the non-negative root. This is important because every positive number has two square roots one positive and one negative. For example, both 7 and -7 square to 49, so both are square roots of 49. But the symbol √49 refers specifically to the principal (non-negative) square root, which is 7. If you want the negative root, you write -√49 = -7. This convention ensures that the square root symbol denotes a single, well-defined value, which is essential for doing arithmetic with radicals. Without this convention, expressions like √9 + √16 would be ambiguous would it be 3 + 4 = 7, or -3 + 4 = 1, or 3 - 4 = -1, or -3 - 4 = -7? The principal square root convention eliminates this ambiguity by always choosing the non-negative root.

Perfect squares are the integers whose square roots are integers. The first few are 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, and so on. Their square roots are 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, respectively. Perfect squares are important because they are the numbers whose square roots are rational. For any positive integer that is not a perfect square, its square root is irrational. This is why √2, √3, √5, √6, √7, √8, √10, and so on are all irrational they are the square roots of non-perfect squares. The perfect squares are the exceptions, and they are the only positive integers with rational square roots.

Properties of Radicals (for a ≥ 0, b > 0):
• Product Rule: √(ab) = √a · √b
• Quotient Rule: √(a/b) = √a / √b

These two properties are the foundation for simplifying and manipulating radical expressions. The product rule says that the square root of a product is the product of the square roots. This is what allows you to factor out perfect squares from inside a radical. The quotient rule says that the square root of a quotient is the quotient of the square roots. This is what allows you to split a fraction under a radical into a fraction of radicals, and it is the basis for rationalizing denominators. Both properties are intuitive when you think about what square roots mean the square root of a number is the side length of a square with that area. If you have a rectangle with area ab, you can think of it as a product of two squares with areas a and b, and the square root of the area is the geometric mean of the side lengths. These geometric interpretations make the properties feel natural rather than arbitrary.

Simplifying Radicals:
Factor out the largest perfect square factor from inside the radical.
Worked Example 1: Simplify √72.
  72 = 36 × 2 (36 is the largest perfect square factor)
  √72 = √(36 × 2) = √36 · √2 = 6√2.

The procedure for simplifying radicals is systematic: find the largest perfect square that divides the number inside the radical, factor it out, take its square root, and leave the remaining factor inside the radical. In the example, 72 = 36 × 2, and 36 is a perfect square (6² = 36), so √72 = √36 · √2 = 6√2. The result 6√2 is said to be in "simplest radical form" because the number inside the radical (2) has no perfect square factors other than 1. This is the standard form for radical expressions the radicand should not contain any perfect square factors larger than 1. Following this convention makes it easy to compare radical expressions and to combine like radicals. For example, 6√2 and 3√2 are like radicals because they have the same radicand (2), so they can be added to get 9√2. But 6√2 and 3√3 are not like radicals because their radicands are different, so they cannot be combined in the same way.

The process of simplifying radicals is sometimes called "extracting" the perfect square. It is the reverse of multiplying radicals: instead of combining √36 and √2 into √72, you are splitting √72 into √36 and √2 and then evaluating √36 as 6. This is why the product rule is so important it is the tool that allows you to go back and forth between combined and separated forms. Mastering this skill is essential for working with irrational numbers, because it is the way you bring irrational expressions into a standard, comparable form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. OPERATIONS WITH RADICALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Working with radicals requires understanding how they behave under addition, subtraction, multiplication, and division. The rules are similar to the rules for algebraic expressions, but there are important differences. The most important thing to remember is that radicals behave like variables in many ways you can only add or subtract "like" radicals, just as you can only add or subtract "like" terms in algebra. Multiplication and division, by contrast, can be done with any radicals, using the product and quotient rules.

1. Adding and Subtracting Like Radicals:
   Like radicals have the same index and the same radicand (number inside the root). Combine their coefficients just like algebraic like terms.
   Worked Example 2: Simplify 5√3 + √12 - 2√3.
     First simplify √12 = √(4 × 3) = 2√3.
     Then: 5√3 + 2√3 - 2√3 = (5 + 2 - 2)√3 = 5√3.

The key to adding and subtracting radicals is to simplify each radical first, so that you can identify like radicals. In the example, √12 is not in simplest form, but simplifying it gives 2√3, which is a like radical with 5√3 and -2√3. Once all the radicals are in simplest form, you can combine the ones that have the same radicand by adding or subtracting their coefficients. This is exactly analogous to combining like terms in algebra: 5x + 2x - 2x = 5x, and 5√3 + 2√3 - 2√3 = 5√3. The radicand (3) stays the same; only the coefficients (5, 2, -2) change. A common mistake is to try to add radicals with different radicands, such as √2 + √3. This cannot be simplified further it is not equal to √5. The sum √2 + √3 is an irrational number that cannot be expressed more simply in radical form. You can approximate it with a decimal, but you cannot combine it into a single radical. This is why recognizing like radicals is essential only like radicals can be combined.

2. Multiplying Radicals:
   Use √a · √b = √(ab), then simplify.
   Example: √6 · √10 = √60 = √(4 × 15) = 2√15.

Multiplication of radicals is more straightforward than addition because you can always multiply the radicands, regardless of whether they are the same. The product rule √a · √b = √(ab) applies to any non-negative a and b. After multiplying, you simplify the result by extracting any perfect square factors. In the example, √6 · √10 = √60, and then √60 = √(4 × 15) = 2√15. The key is to simplify at the end, just as you would with any radical expression. Multiplication is commutative and associative, so you can rearrange and group factors as convenient. This flexibility makes multiplication easier than addition there are no "like radical" restrictions. You can multiply any radicals together, and the result is always a single radical (which you may then simplify).

3. Rationalizing the Denominator:
   To eliminate a square root from a denominator, multiply numerator and denominator by that radical.
   Example: 6 / √3 = (6 / √3) × (√3 / √3) = (6√3) / 3 = 2√3.

Rationalizing the denominator is a standard procedure in algebra that removes radicals from the denominator of a fraction. The reason for rationalizing is that expressions with radicals in the denominator are considered "unsimplified" in standard mathematical convention they are harder to work with and harder to compare. By multiplying the numerator and denominator by the same radical, you can use the fact that √a · √a = a to eliminate the radical from the denominator. In the example, 6/√3 is multiplied by √3/√3, giving (6√3)/(√3 · √3) = (6√3)/3 = 2√3. The denominator is now a rational number (3), and the radical is in the numerator, which is the standard form. This procedure works whenever the denominator is a single square root. For more complicated denominators (like √2 + √3), you need to multiply by the conjugate (√2 - √3), but that is beyond the scope of this topic. The single-square-root case is the most common, and the procedure is straightforward: multiply by the radical over itself.

Rationalizing is not just a cosmetic procedure it has practical benefits. Expressions with rationalized denominators are easier to add, subtract, and compare. For example, 1/√2 and √2/2 are mathematically equal, but the second form is easier to work with because the denominator is rational. In calculus, rationalizing is often used to simplify limits and derivatives involving radicals. In numerical computation, rationalized forms are often more stable and accurate. So while rationalizing may seem like a pointless convention, it actually has real mathematical and practical value.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ESTIMATING IRRATIONAL SQUARE ROOTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To estimate √n, bracket n between two consecutive perfect squares.
Example: Estimate √20.
  16 < 20 < 25  →  √16 < √20 < √25  →  4 < √20 < 5.
  Since 20 is slightly closer to 16 than 25, √20 ≈ 4.47.

Estimating irrational square roots is a useful skill because it gives you a sense of the size of the number, which is often enough for practical purposes. The method is simple: find the two perfect squares that bracket the number, take their square roots, and you have an interval that contains the square root. In the example, 20 is between 16 and 25, so √20 is between 4 and 5. To get a more precise estimate, you can look at where 20 falls between 16 and 25 it is a bit closer to 16 (distance 4) than to 25 (distance 5), so √20 is a bit closer to 4 than to 5. A more careful calculation gives √20 ≈ 4.47, which is consistent with this estimate.

The estimation method can be refined by using the fact that the square root function is concave it grows more slowly as the input gets larger. This means that √n is always closer to the lower perfect square's root than a linear interpolation would suggest. For example, 20 is 4/9 of the way from 16 to 25, so a linear interpolation would give 4 + (4/9)(1) ≈ 4.44, but the actual square root is 4.47, which is slightly higher. The precise value can be computed with a calculator, but the estimate is close enough for most purposes. The important thing is to have a sense of magnitude to know that √20 is about 4.5, not 2 or 10. This kind of estimation is valuable in checking your work and in understanding the scale of irrational numbers.

Estimating square roots is also useful for identifying which numbers are irrational. If you can bracket a number between two perfect squares and it is not itself a perfect square, then its square root is irrational. This is the basis for the test mentioned earlier: √n is irrational whenever n is a positive integer that is not a perfect square. The estimation method makes this test concrete you can see exactly where the square root falls and confirm that it is not an integer. For example, √20 falls between 4 and 5, so it is not an integer, and therefore it is irrational. This reasoning works for any non-perfect-square integer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Irrational numbers have non-terminating, non-repeating decimals and cannot be written as p/q. This is the defining property of irrational numbers, and it distinguishes them from rational numbers, which always have terminating or repeating decimal expansions.

• √n is irrational whenever n is a positive integer that is not a perfect square. This is a simple and powerful test. Perfect squares have integer square roots, so they are rational; all other positive integers have irrational square roots. The same logic applies to cube roots and higher roots an nth root is rational exactly when the number is a perfect nth power.

• Simplify radicals by factoring out the largest perfect square. This brings the radical into standard form, where the radicand has no perfect square factors other than 1. Standard form makes it easier to compare radicals and to combine like radicals.

• Only like radicals (same radicand) can be combined by addition or subtraction. Just as you can only add like terms in algebra, you can only add like radicals. Multiplication and division, by contrast, can be done with any radicals using the product and quotient rules.

• Rationalize the denominator by multiplying numerator and denominator by the radical. This removes the radical from the denominator and puts the expression into standard form. The procedure is straightforward for single square roots, and it has practical benefits for computation and comparison.

• Estimate irrational square roots by bracketing between perfect squares. This gives you a sense of the magnitude of the number and helps you identify which numbers are irrational. The method is simple and reliable, and it works for any positive number.

• Irrational numbers are a fundamental part of the real number system. They fill the "gaps" between the rational numbers on the number line, and together with the rational numbers they make up all the points on the line. Understanding irrational numbers is essential for understanding the real numbers and their applications in geometry, calculus, physics, and engineering.

• The discovery of irrational numbers was a major turning point in the history of mathematics. It forced mathematicians to develop a more sophisticated understanding of number and laid the groundwork for the real number system that we use today. The ancient Greeks' discovery that √2 is irrational was a shock to their worldview, but it opened the door to a richer and more complete understanding of mathematics.
`,
  examples: [
    "Classify √16, √18, 0.25, π: √16 = 4 (rational), √18 = 3√2 (irrational), 0.25 = 1/4 (rational), π (irrational).",
    "Simplify √50 = √(25 × 2) = 5√2.",
    "Combine like radicals: 4√5 + 3√5 - √20 = 7√5 - 2√5 = 5√5.",
    "Multiply: (2√3)(5√6) = 10√18 = 10(3√2) = 30√2.",
    "Rationalize: 10 / √5 = (10√5) / 5 = 2√5.",
    "Estimate √55: Since 49 < 55 < 64, 7 < √55 < 8 (approximately 7.42).",
  ],
};

export default topic;