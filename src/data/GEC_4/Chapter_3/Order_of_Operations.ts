// filename: order-of-operations.ts

const topic = {
  id: "order-of-operations",
  title: "Order of Operations",
  summary: "Apply the standard PEMDAS/GEMDAS hierarchy to evaluate arithmetic expressions consistently, including nested grouping symbols and exponents.",
  details: `
Without an agreed-upon order for performing arithmetic operations, an expression like 2 + 3 × 4 could yield two different answers (20 or 14). The Order of Operations establishes a universal convention so that every numerical expression has a single, unambiguous value.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE PEMDAS / GEMDAS HIERARCHY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Operations are performed in the following order from top to bottom:

1. G / P — Grouping Symbols (Parentheses):
   Evaluate expressions inside parentheses ( ), brackets [ ], braces { }, absolute value bars | |, or above/below a fraction bar first. Work from the innermost grouping symbol outward.

2. E — Exponents (and Roots):
   Evaluate all powers and roots from left to right.
   Watch out for signs:
   • (-3)² = (-3)(-3) = 9
   • -3² = -(3²) = -9 (the exponent applies only to 3, not the negative sign)

3. MD — Multiplication and Division:
   Perform all multiplications and divisions in order from LEFT TO RIGHT.
   Important: Multiplication does NOT always come before division; they have equal priority.

4. AS — Addition and Subtraction:
   Perform all additions and subtractions in order from LEFT TO RIGHT.
   Important: Addition does NOT always come before subtraction; they have equal priority.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WORKED EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Worked Example 1 (Left-to-Right Rule):
Evaluate 24 ÷ 4 × 3 - 5 + 2.
Step 1: Division and Multiplication from left to right:
  24 ÷ 4 = 6  →  6 × 3 = 18
  Expression becomes: 18 - 5 + 2
Step 2: Addition and Subtraction from left to right:
  18 - 5 = 13  →  13 + 2 = 15.

Worked Example 2 (Exponents and Grouping Symbols):
Evaluate 5 + 2[18 - 3(4 - 1)²].
Step 1: Innermost parentheses: (4 - 1) = 3
  = 5 + 2[18 - 3(3)²]
Step 2: Exponent inside brackets: 3² = 9
  = 5 + 2[18 - 3(9)]
Step 3: Multiplication inside brackets: 3(9) = 27
  = 5 + 2[18 - 27]
Step 4: Subtraction inside brackets: 18 - 27 = -9
  = 5 + 2(-9)
Step 5: Multiplication: 2(-9) = -18
  = 5 + (-18)
Step 6: Addition: 5 - 18 = -13.

Worked Example 3 (Fraction Bar as a Grouping Symbol):
Evaluate (4² + 8) / (2 × 5 - 4).
Treat numerator and denominator as separate grouped expressions:
  Numerator: 4² + 8 = 16 + 8 = 24
  Denominator: 2 × 5 - 4 = 10 - 4 = 6
  Divide: 24 / 6 = 4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. COMMON PITFALLS TO AVOID
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Pitfall 1: Doing multiplication before division when division comes first.
  Incorrect: 16 ÷ 4 × 2 = 16 ÷ 8 = 2.
  Correct:   16 ÷ 4 × 2 = 4 × 2 = 8.
• Pitfall 2: Doing addition before subtraction when subtraction comes first.
  Incorrect: 10 - 3 + 2 = 10 - 5 = 5.
  Correct:   10 - 3 + 2 = 7 + 2 = 9.
• Pitfall 3: Confusing -aⁿ with (-a)ⁿ.
  -2⁴ = -16, whereas (-2)⁴ = 16.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Follow PEMDAS: Grouping symbols → Exponents → Multiplication/Division (left to right) → Addition/Subtraction (left to right).
• Work from the innermost grouping symbols outward.
• A fraction bar groups the entire numerator and the entire denominator separately.
`,
  examples: [
    "Evaluate 3 + 4 × 5 = 3 + 20 = 23 (multiply before adding).",
    "Evaluate 36 ÷ 6 × 2 = 6 × 2 = 12 (left to right for division and multiplication).",
    "Evaluate 15 - 7 + 3 = 8 + 3 = 11 (left to right for subtraction and addition).",
    "Evaluate -4² + (-4)² = -16 + 16 = 0.",
    "Evaluate 2(3 + 5)² - 10 = 2(8)² - 10 = 2(64) - 10 = 128 - 10 = 118.",
    "Evaluate (3 × 6 - 2) / (2³) = (18 - 2) / 8 = 16 / 8 = 2.",
  ],
};

export default topic;
