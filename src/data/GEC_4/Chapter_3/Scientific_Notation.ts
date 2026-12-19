// filename: scientific-notation.ts

const topic = {
  id: "scientific-notation",
  title: "Scientific Notation",
  summary:
    "Convert numbers between standard decimal form and scientific notation, and perform multiplication and division with very large or very small numbers.",
  details: `
Scientists, engineers, and astronomers frequently work with extremely large numbers (like the distance to a star) and extremely small numbers (like the mass of an electron). Scientific notation writes these numbers cleanly using powers of 10. Without scientific notation, it would be nearly impossible to work with these numbers without losing track of zeros or making counting errors. For example, the distance from Earth to the Sun is about 149,600,000,000 meters, and the mass of an electron is about 0.000000000000000000000000000000911 kilograms. Writing these numbers in standard decimal form is cumbersome, error-prone, and hard to compare. Scientific notation solves this problem by expressing every number in a standard form: a decimal between 1 and 10 multiplied by a power of 10. This form makes it easy to see the "order of magnitude" of a number whether it is in the billions, the millionths, or anywhere in between and it makes multiplication and division of very large or very small numbers almost as easy as arithmetic with single-digit numbers. The notation is used everywhere in science and engineering: in physics (atomic scales, astronomical distances), in chemistry (Avogadro's number, molecular masses), in computer science (floating-point representation of numbers), and in economics (national debts, market sizes). Mastering scientific notation is therefore essential for anyone working with quantitative data.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF SCIENTIFIC NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A number is in scientific notation when it is written in the form:
  a × 10ⁿ
where:
• 1 ≤ |a| < 10  (there is exactly one non-zero digit to the left of the decimal point)
• n is an integer (positive, negative, or zero).

The definition has two parts, and both are essential. The coefficient a must be a decimal number whose absolute value is at least 1 and less than 10. This means that a has exactly one non-zero digit to the left of the decimal point. For example, 3.45, 1.0, 9.8, and -7.2 are all valid coefficients. But 34.5, 0.45, 12, and 0.98 are not they would need to be adjusted by moving the decimal point and changing the exponent. The exponent n must be an integer, which means it can be positive, negative, or zero. Together, the coefficient and the exponent uniquely determine the number.

The restriction 1 ≤ |a| < 10 is what gives scientific notation its power. It ensures that there is exactly one way to write any nonzero number in scientific notation, so the representation is unique and unambiguous. For example, the number 4,850,000 can be written as 4.85 × 10⁶, but it could also be written as 48.5 × 10⁵ or 485 × 10⁴ or 0.485 × 10⁷. Only the first form satisfies the requirement that the coefficient is between 1 and 10, so only the first form is correct scientific notation. This uniqueness makes it easy to compare numbers you can compare the exponents first, and only if the exponents are equal do you need to compare the coefficients. The number with the larger exponent is always larger (assuming positive coefficients), which is why scientific notation makes it easy to order numbers by magnitude.

The condition 1 ≤ |a| < 10 uses absolute value because the coefficient can be negative. For example, -3.5 × 10⁴ is a valid scientific notation for -35,000. The absolute value condition ensures that the coefficient has the right "size" regardless of its sign. This is important for symmetry the scientific notation for a negative number should be the negative of the scientific notation for its positive counterpart. The absolute value condition guarantees this symmetry.

Meaning of the Exponent n:
• n > 0: Represents a large number (≥ 10). Move decimal n places RIGHT.
• n < 0: Represents a small number between 0 and 1. Move decimal |n| places LEFT.
• n = 0: Number is already between 1 and 10 (10⁰ = 1).

The exponent tells you how many places to move the decimal point when converting from scientific notation to standard form. A positive exponent means the number is large (at least 10), so you move the decimal point to the right to make the number larger. For example, 4.85 × 10⁶ means move the decimal point 6 places to the right, giving 4,850,000. A negative exponent means the number is small (between 0 and 1), so you move the decimal point to the left to make the number smaller. For example, 3.2 × 10⁻⁴ means move the decimal point 4 places to the left, giving 0.00032. A zero exponent means the number is already between 1 and 10, so no movement is needed. These three cases cover every possible value of the exponent, and understanding them is the key to converting between scientific notation and standard form.

The exponent also tells you the "order of magnitude" of the number roughly how many digits are in the number (for positive exponents) or how many leading zeros there are after the decimal point (for negative exponents). For example, 10⁶ means a number in the millions, 10⁹ means a number in the billions, and 10⁻⁶ means a number in the millionths. This is why scientists often say "on the order of 10⁶" to mean "in the millions" the exponent gives a quick sense of the scale of the number. This shorthand is one of the main reasons scientific notation is so useful in science and engineering.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONVERTING BETWEEN FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Converting between standard decimal form and scientific notation is a fundamental skill in working with very large and very small numbers. The two directions use different procedures, but both are based on the same idea: moving the decimal point changes the exponent. The key is to keep track of how many places you move the decimal point and in which direction, because that determines the sign and magnitude of the exponent.

Standard Form → Scientific Notation:
1. Move the decimal point so that only one non-zero digit remains to its left (this gives a).
2. Count the number of places moved to find |n|:
   • Moved LEFT (original number ≥ 10) → n is POSITIVE.
   • Moved RIGHT (original number < 1) → n is NEGATIVE.

The procedure for converting to scientific notation is systematic. Start by identifying where the decimal point is in the original number (if it is not written, it is at the end of the number). Then move the decimal point to the left (for numbers ≥ 10) or to the right (for numbers < 1) until there is exactly one non-zero digit to the left of the decimal point. Count how many places you moved, and use that count as the absolute value of the exponent. The sign of the exponent is positive if you moved the decimal point left (because the original number was large) and negative if you moved it right (because the original number was small).

The direction of movement is the key to getting the sign right. When you move the decimal point to the left, you are dividing by 10 for each place, so the exponent must be positive to compensate. For example, moving from 4,850,000 to 4.85 requires moving the decimal point 6 places to the left, so the exponent is +6, giving 4.85 × 10⁶. When you move the decimal point to the right, you are multiplying by 10 for each place, so the exponent must be negative to compensate. For example, moving from 0.00032 to 3.2 requires moving the decimal point 4 places to the right, so the exponent is -4, giving 3.2 × 10⁻⁴. This inverse relationship between the direction of movement and the sign of the exponent is the most important thing to remember.

Worked Example 1:
• Convert 4,850,000 to scientific notation:
  Move decimal 6 places left: 4.85 × 10⁶.
• Convert 0.00032 to scientific notation:
  Move decimal 4 places right: 3.2 × 10⁻⁴.

These two examples illustrate the two cases. In the first example, the number is large (4,850,000), so the decimal point is moved left, and the exponent is positive (6). In the second example, the number is small (0.00032), so the decimal point is moved right, and the exponent is negative (-4). Both results satisfy the condition that the coefficient is between 1 and 10, so both are correct scientific notation.

Scientific Notation → Standard Form:
• 6.04 × 10⁵: Move decimal 5 places right → 604,000.
• 1.9 × 10⁻³: Move decimal 3 places left → 0.0019.

The reverse conversion is even simpler you just move the decimal point according to the exponent. A positive exponent means move the decimal point to the right (making the number larger), and a negative exponent means move it to the left (making the number smaller). The number of places to move is the absolute value of the exponent. If you run out of digits while moving the decimal point, you add zeros. For example, 6.04 × 10⁵ requires moving the decimal point 5 places to the right. Starting from 6.04, moving 2 places gives 604, and moving 3 more places requires adding 3 zeros, giving 604,000. Similarly, 1.9 × 10⁻³ requires moving the decimal point 3 places to the left. Starting from 1.9, moving 1 place gives 0.19, and moving 2 more places gives 0.0019. This procedure always works, no matter how large or small the exponent is.

A common mistake is to move the decimal point in the wrong direction. To avoid this, remember that a positive exponent makes the number larger (so move right) and a negative exponent makes the number smaller (so move left). Another common mistake is to move the decimal point one too many or one too few places. To avoid this, count the places carefully and double-check by counting the digits in the result. For example, 6.04 × 10⁵ should have 6 digits in standard form (604,000 has 6 digits), and 1.9 × 10⁻³ should have 2 leading zeros after the decimal point (0.0019 has 2 leading zeros before the 1 and a total of 4 decimal places). These checks help you catch errors before they become problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. MULTIPLICATION AND DIVISION IN SCIENTIFIC NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Use the commutative/associative properties and the laws of exponents on the powers of 10:

The real power of scientific notation becomes apparent when you multiply or divide very large or very small numbers. Without scientific notation, multiplying numbers with many zeros is a tedious exercise in keeping track of digits. With scientific notation, multiplication and division reduce to two simple steps: operate on the coefficients and operate on the powers of 10. This is possible because of the commutative and associative properties of multiplication, which allow you to rearrange the factors and group the coefficients together and the powers of 10 together.

The laws of exponents are what make the powers of 10 easy to combine. When you multiply two powers of 10, you add the exponents: 10ᵐ × 10ⁿ = 10ᵐ⁺ⁿ. When you divide two powers of 10, you subtract the exponents: 10ᵐ ÷ 10ⁿ = 10ᵐ⁻ⁿ. These rules are the same as the general laws of exponents you learned earlier, applied specifically to base 10. The base 10 is special because it matches our decimal number system, which is why scientific notation is so natural it is essentially a way of writing numbers as a coefficient times a power of 10, and the arithmetic of powers of 10 is simple and intuitive.

1. Multiplication:
   (a × 10ᵐ) × (b × 10ⁿ) = (a × b) × 10ᵐ⁺ⁿ
   (Adjust the final result if a × b ≥ 10 so the coefficient stays between 1 and 10.)

The procedure for multiplication is straightforward. First, multiply the coefficients: a × b. Then, add the exponents: m + n. The result is (a × b) × 10ᵐ⁺ⁿ. However, this result may not be in proper scientific notation, because the product a × b might be greater than or equal to 10. For example, if a = 4 and b = 6, then a × b = 24, which is not between 1 and 10. In this case, you need to adjust the result by rewriting 24 as 2.4 × 10¹ and adding 1 to the exponent. This adjustment step is essential for the final answer to be in proper scientific notation.

The adjustment is based on the fact that any number can be written in scientific notation. If the coefficient is 24, you can rewrite it as 2.4 × 10¹, so the overall result becomes 2.4 × 10¹ × 10ᵐ⁺ⁿ = 2.4 × 10ᵐ⁺ⁿ⁺¹. This is the same as adding 1 to the exponent. In general, if a × b is between 10 and 100, you add 1 to the exponent; if it is between 100 and 1000, you add 2; and so on. For most problems, the coefficient will be between 1 and 100, so you only need to add 1. The adjustment step is a small but important detail without it, the answer would not be in proper scientific notation, and it would be harder to compare with other numbers.

Worked Example 2: Multiply (4 × 10⁵) × (6 × 10⁻²).
  = (4 × 6) × 10⁵⁺⁽⁻²⁾
  = 24 × 10³
  Adjust 24 = 2.4 × 10¹:
  = (2.4 × 10¹) × 10³ = 2.4 × 10⁴.

This example shows the full procedure, including the adjustment step. First, multiply the coefficients: 4 × 6 = 24. Then add the exponents: 5 + (-2) = 3. The result is 24 × 10³, which is not in proper scientific notation because 24 is not between 1 and 10. To fix this, rewrite 24 as 2.4 × 10¹ and add 1 to the exponent: 2.4 × 10¹ × 10³ = 2.4 × 10⁴. The final answer, 2.4 × 10⁴, is in proper scientific notation. This corresponds to 24,000 in standard form, which you can verify by computing (4 × 10⁵) = 400,000 and (6 × 10⁻²) = 0.06, then multiplying: 400,000 × 0.06 = 24,000. The result matches, confirming that the procedure is correct.

2. Division:
   (a × 10ᵐ) ÷ (b × 10ⁿ) = (a ÷ b) × 10ᵐ⁻ⁿ

   Worked Example 3: Divide (1.5 × 10⁻⁴) ÷ (3 × 10²).
     = (1.5 ÷ 3) × 10⁻⁴⁻²
     = 0.5 × 10⁻⁶
     Adjust 0.5 = 5 × 10⁻¹:
     = (5 × 10⁻¹) × 10⁻⁶ = 5 × 10⁻⁷.

The procedure for division is similar to multiplication. First, divide the coefficients: a ÷ b. Then, subtract the exponents: m - n. The result is (a ÷ b) × 10ᵐ⁻ⁿ. However, this result may not be in proper scientific notation, because the quotient a ÷ b might be less than 1. For example, if a = 1.5 and b = 3, then a ÷ b = 0.5, which is not between 1 and 10. In this case, you need to adjust the result by rewriting 0.5 as 5 × 10⁻¹ and subtracting 1 from the exponent (which is the same as adding -1). This adjustment step is the mirror image of the multiplication adjustment.

The adjustment for division is based on the fact that any number less than 1 can be written in scientific notation with a negative exponent. If the coefficient is 0.5, you can rewrite it as 5 × 10⁻¹, so the overall result becomes 5 × 10⁻¹ × 10ᵐ⁻ⁿ = 5 × 10ᵐ⁻ⁿ⁻¹. This is the same as subtracting 1 from the exponent. In general, if a ÷ b is between 0.1 and 1, you subtract 1 from the exponent; if it is between 0.01 and 0.1, you subtract 2; and so on. For most problems, the coefficient will be between 0.1 and 1, so you only need to subtract 1.

The example in the file illustrates this adjustment: (1.5 × 10⁻⁴) ÷ (3 × 10²) = 0.5 × 10⁻⁶. Since 0.5 is not between 1 and 10, we rewrite it as 5 × 10⁻¹ and adjust the exponent: 5 × 10⁻¹ × 10⁻⁶ = 5 × 10⁻⁷. The final answer, 5 × 10⁻⁷, is in proper scientific notation. This corresponds to 0.0000005 in standard form, which you can verify by computing 1.5 × 10⁻⁴ = 0.00015 and 3 × 10² = 300, then dividing: 0.00015 ÷ 300 = 0.0000005. The result matches, confirming the procedure is correct.

A common mistake in division is to subtract the exponents in the wrong order. Remember that when you divide, you subtract the exponent of the denominator from the exponent of the numerator: m - n. For example, in (1.5 × 10⁻⁴) ÷ (3 × 10²), the numerator exponent is -4 and the denominator exponent is 2, so the result is -4 - 2 = -6. If you subtracted in the wrong order (2 - (-4) = 6), you would get the wrong sign. Always subtract the denominator exponent from the numerator exponent. Another common mistake is to forget the adjustment step. If the coefficient is not between 1 and 10, the answer is not in proper scientific notation, and it should be adjusted. Checking that the coefficient is between 1 and 10 is a quick way to catch this error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. REAL-WORLD APPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Light travels at approximately 3.0 × 10⁸ meters per second. How far does light travel in 2.5 × 10³ seconds?
  Distance = Speed × Time = (3.0 × 10⁸) × (2.5 × 10³) = 7.5 × 10¹¹ meters.

This application shows how scientific notation makes it easy to compute with very large numbers. The speed of light is about 300,000,000 meters per second, and the time is 2,500 seconds (about 42 minutes). Without scientific notation, you would need to multiply 300,000,000 by 2,500, which requires careful counting of zeros and is prone to errors. With scientific notation, you simply multiply the coefficients (3.0 × 2.5 = 7.5) and add the exponents (8 + 3 = 11), giving 7.5 × 10¹¹ meters. This is a distance of 750,000,000,000 meters, or 750 million kilometers about five times the distance from Earth to the Sun.

The result is so large that it is almost impossible to visualize, but scientific notation makes it easy to state and compare. You can immediately see that the distance is on the order of 10¹¹ meters, which is much larger than the distance to the Moon (about 3.8 × 10⁸ meters) but much smaller than the distance to the nearest star (about 4 × 10¹⁶ meters). This sense of scale is one of the main benefits of scientific notation it lets you compare numbers across many orders of magnitude without getting lost in a sea of zeros.

Scientific notation is used in countless real-world applications. Astronomers use it to describe the distances to stars and galaxies. Chemists use it to describe the number of atoms in a mole (Avogadro's number, about 6.022 × 10²³). Physicists use it to describe the masses of subatomic particles (the mass of an electron is about 9.11 × 10⁻³¹ kilograms). Engineers use it to describe the frequencies of electromagnetic waves and the sizes of microchips. Economists use it to describe national debts and market sizes. In every case, scientific notation makes it possible to write and manipulate numbers that would otherwise be too large or too small to handle conveniently.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Scientific notation is a × 10ⁿ with 1 ≤ |a| < 10 and integer n. This is the definition of scientific notation. The coefficient a must be between 1 and 10 (in absolute value), and the exponent n must be an integer. This restriction ensures that every nonzero number has a unique scientific notation.

• Large numbers (≥ 10) have positive exponents; small decimals (< 1) have negative exponents. This is the key to the sign of the exponent. When converting to scientific notation, moving the decimal point left gives a positive exponent, and moving it right gives a negative exponent. When converting from scientific notation, a positive exponent means moving the decimal point right, and a negative exponent means moving it left.

• Multiply/divide coefficients separately from powers of 10, then re-normalize if needed. This is the procedure for multiplication and division in scientific notation. Multiply or divide the coefficients, add or subtract the exponents, and then adjust the result if the coefficient is not between 1 and 10. The adjustment is a small but important step without it, the answer would not be in proper form.

• The laws of exponents are the foundation for arithmetic in scientific notation. When multiplying powers of 10, add the exponents; when dividing, subtract the exponents. These rules are the same as the general laws of exponents, applied to base 10.

• Scientific notation makes it easy to compare numbers by order of magnitude. The exponent gives a quick sense of the scale of the number whether it is in the millions, billions, millionths, or any other range. Two numbers in scientific notation can be compared by comparing their exponents first, and only if the exponents are equal do you compare the coefficients.

• Scientific notation is used throughout science, engineering, and mathematics. It is the standard way to write very large or very small numbers in these fields, and it is essential for working with astronomical distances, atomic masses, chemical quantities, and economic figures. Mastering it is essential for anyone working with quantitative data.

• Converting between scientific notation and standard form requires careful counting of decimal places. The direction of movement determines the sign of the exponent: left for positive, right for negative. The number of places determines the magnitude of the exponent. Always double-check your work by counting the digits or zeros in the result.

• The adjustment step in multiplication and division is what keeps the answer in proper scientific notation. Without it, the coefficient might be greater than 10 (in multiplication) or less than 1 (in division), which would violate the definition. Always check that the final coefficient is between 1 and 10, and adjust if necessary.
`,
  examples: [
    "Standard to scientific: 93,000,000 = 9.3 × 10⁷.",
    "Small decimal to scientific: 0.0000074 = 7.4 × 10⁻⁶.",
    "Scientific to standard: 3.08 × 10⁴ = 30,800.",
    "Scientific to standard: 8.2 × 10⁻⁴ = 0.00082.",
    "Multiply: (2.5 × 10⁴) × (4 × 10³) = 10 × 10⁷ = 1.0 × 10⁸.",
    "Divide: (8.4 × 10⁹) ÷ (2.1 × 10⁴) = 4.0 × 10⁵.",
  ],
};

export default topic;