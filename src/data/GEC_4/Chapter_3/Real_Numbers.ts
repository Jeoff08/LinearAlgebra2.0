// filename: real-numbers.ts

const topic = {
  id: "real-numbers",
  title: "Real Numbers",
  summary: "Explore the complete real number system, classify numbers into subsets, and apply the commutative, associative, distributive, identity, and inverse properties.",
  details: `
When we combine the rational numbers and the irrational numbers, we fill every single point on the continuous number line. This complete set is called the set of Real Numbers, denoted by R.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. SUBSETS OF THE REAL NUMBER SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The real numbers are organized into nested subsets:

1. Natural Numbers (N): {1, 2, 3, 4, ...}
2. Whole Numbers (W): {0, 1, 2, 3, ...}
3. Integers (Z): {..., -3, -2, -1, 0, 1, 2, 3, ...}
4. Rational Numbers (Q): {p/q | p, q ∈ Z, q ≠ 0} (includes N, W, Z, terminating decimals, repeating decimals)
5. Irrational Numbers (I or R \\ Q): Non-terminating, non-repeating decimals (e.g., √2, π, e). Note: Q and I have NO overlap.
6. Real Numbers (R): All rational and irrational numbers together (R = Q ∪ I).

Hierarchy: N ⊂ W ⊂ Z ⊂ Q ⊂ R, and I ⊂ R.

Worked Example 1: Classify each number into all applicable subsets of R.
• 7: Natural, Whole, Integer, Rational, Real.
• 0: Whole, Integer, Rational, Real.
• -4: Integer, Rational, Real.
• 3/5: Rational, Real.
• √11: Irrational, Real.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROPERTIES OF REAL NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For any real numbers a, b, and c:

1. Closure Property:
   a + b ∈ R and a · b ∈ R (adding or multiplying real numbers always yields a real number).

2. Commutative Property (Order can change):
   • Addition: a + b = b + a
   • Multiplication: a · b = b · a
   (Note: Subtraction and division are NOT commutative.)

3. Associative Property (Grouping can change):
   • Addition: (a + b) + c = a + (b + c)
   • Multiplication: (a · b) · c = a · (b · c)

4. Distributive Property (Multiplication over Addition/Subtraction):
   • a(b + c) = ab + ac
   • a(b - c) = ab - ac

5. Identity Property:
   • Additive Identity is 0: a + 0 = a and 0 + a = a
   • Multiplicative Identity is 1: a · 1 = a and 1 · a = a

6. Inverse Property:
   • Additive Inverse (Opposite): For every a, a + (-a) = 0.
   • Multiplicative Inverse (Reciprocal): For every a ≠ 0, a · (1/a) = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ORDERING AND INTERVALS ON THE REAL LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Trichotomy Property: For any two real numbers a and b, exactly one of the following holds:
  a < b,   a = b,   or   a > b.
• Transitive Property: If a < b and b < c, then a < c.
• Completeness: Every point on the number line corresponds to a unique real number, and every real number corresponds to a unique point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Real numbers = Rational numbers ∪ Irrational numbers.
• Every integer is rational, but no number is both rational and irrational.
• Commutative changes order; Associative changes grouping; Distributive connects multiplication with addition/subtraction.
• 0 is the additive identity; 1 is the multiplicative identity.
`,
  examples: [
    "Classify -√25: Since -√25 = -5, it is an Integer, Rational, and Real number.",
    "Commutative Property: 7 + (-3) = (-3) + 7.",
    "Associative Property: (2 × 5) × 9 = 2 × (5 × 9).",
    "Distributive Property: 4(x + 6) = 4x + 24.",
    "Additive Inverse of -8/3 is 8/3 because -8/3 + 8/3 = 0.",
    "Multiplicative Inverse of -5/4 is -4/5 because (-5/4)(-4/5) = 1.",
  ],
};

export default topic;
