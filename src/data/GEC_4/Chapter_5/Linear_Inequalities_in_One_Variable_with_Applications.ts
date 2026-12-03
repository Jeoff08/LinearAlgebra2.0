// filename: linear-inequalities-in-one-variable-with-applications.ts

const topic = {
  id: "linear-inequalities-in-one-variable-with-applications",
  title: "Linear Inequalities in One Variable with Applications",
  summary: "Solve linear and compound inequalities, express solutions using interval notation and number line graphs, and model real-world constraints.",
  details: `
While equations express exact equality (=), many real-world situations involve limits, budgets, or minimum requirements—such as "at most $50" or "at least 75%." These are modeled using linear inequalities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. INEQUALITY SYMBOLS AND INTERVAL NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• <  (less than): strict; open circle ○ on number line; parenthesis ( or ) in interval notation.
• >  (greater than): strict; open circle ○; parenthesis ( or ).
• ≤  (less than or equal to): inclusive; closed circle ●; bracket [ or ].
• ≥  (greater than or equal to): inclusive; closed circle ●; bracket [ or ].
• Infinity (-∞ and ∞) ALWAYS use parentheses, never brackets.

Examples:
• x > 3   →  (3, ∞)
• x ≤ -2  →  (-∞, -2]
• -1 ≤ x < 5  →  [-1, 5)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SOLVING LINEAR INEQUALITIES (THE SIGN-FLIP RULE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Solving a linear inequality follows the same steps as solving a linear equation, with ONE crucial exception:

THE GOLDEN RULE OF INEQUALITIES:
When you multiply or divide both sides of an inequality by a NEGATIVE number, you MUST REVERSE (flip) the inequality sign!
  Example: If -3x < 12, dividing by -3 gives x > -4.

Worked Example 1: Solve 4 - 2x ≥ 10.
Step 1: Subtract 4 from both sides:
  -2x ≥ 6
Step 2: Divide both sides by -2 (FLIP the ≥ to ≤):
  x ≤ -3.
Interval notation: (-∞, -3].

Worked Example 2: Solve 3(x - 2) < 5x + 4.
Step 1: Distribute: 3x - 6 < 5x + 4
Step 2: Subtract 5x: -2x - 6 < 4
Step 3: Add 6: -2x < 10
Step 4: Divide by -2 (FLIP sign): x > -5.
Interval notation: (-5, ∞).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. COMPOUND INEQUALITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A three-part ("and") inequality like a < bx + c ≤ d can be solved by performing the same operations to ALL THREE parts simultaneously.

Worked Example 3: Solve -3 ≤ 2x + 1 < 9.
Step 1: Subtract 1 from all three parts:
  -4 ≤ 2x < 8
Step 2: Divide all three parts by 2:
  -2 ≤ x < 4.
Interval notation: [-2, 4).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. APPLICATIONS OF INEQUALITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Key Phrases:
• "At least", "no less than", "minimum of" → ≥
• "At most", "no more than", "maximum of" → ≤
• "More than", "exceeds", "above" → >
• "Less than", "fewer than", "below" → <

Worked Example 4 (Test Average): A student scored 78, 84, and 80 on three exams. What score x on the fourth exam is needed to achieve an average of at least 85?
  (78 + 84 + 80 + x) / 4 ≥ 85
  242 + x ≥ 340
  x ≥ 98.
  The student needs at least 98 on the fourth exam.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Flip the inequality sign whenever you multiply or divide both sides by a negative number.
• Use ( ) for <, >, -∞, ∞; use [ ] for ≤ and ≥.
• "At least" means ≥; "at most" means ≤.
`,
  examples: [
    "Solve 5x - 3 > 17: 5x > 20 → x > 4, or (4, ∞).",
    "Solve -4x ≤ 28: divide by -4 and flip sign → x ≥ -7, or [-7, ∞).",
    "Solve 7 - 3x < 1: -3x < -6 → x > 2, or (2, ∞).",
    "Compound inequality: 1 < 3x - 2 ≤ 10 → 3 < 3x ≤ 12 → 1 < x ≤ 4, or (1, 4].",
    "Budget problem: $15 base fee + $2 per mile ≤ $45 → 15 + 2m ≤ 45 → m ≤ 15 miles.",
    "Interval to inequality: [-3, 5) represents -3 ≤ x < 5.",
  ],
};

export default topic;
