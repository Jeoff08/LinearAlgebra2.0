// filename: systems-of-linear-equations-in-two-variables.ts

const topic = {
  id: "systems-of-linear-equations-in-two-variables",
  title: "Systems of Linear Equations in Two Variables",
  summary:
    "Solve 2×2 systems of linear equations by graphing, substitution, and elimination, classify solution types as consistent, inconsistent, or dependent using slopes and algebraic tests, and model real-world two-variable problems including ticket sales, mixtures, break-even analysis, and investment splitting.",
  details: `
A system of linear equations consists of two or more linear equations considered together. A solution to a 2×2 system is an ordered pair (x, y) that satisfies BOTH equations simultaneously. The phrase "simultaneously" is the heart of the definition: the solution is not a number that works in one equation, but a pair of numbers that works in every equation at once. This is what makes systems fundamentally different from single equations, and it is why a system can have no solution at all  the two equations may describe conditions that simply cannot hold at the same time.

Systems of linear equations are the workhorse of applied algebra. They appear whenever a problem involves two unknown quantities that are connected by two independent pieces of information  two totals, two rates, two constraints. A business wants to know how many of two products to sell to hit a revenue target; a chemist wants to know how much of two solutions to mix to reach a target concentration; an investor wants to know how to split money between two accounts to reach a target interest; a driver wants to know when two vehicles will meet. In each case, the two unknowns are linked by two relationships, and the system is the mathematical form of those relationships. The methods in this topic  graphing, substitution, and elimination  are three different ways of extracting the same answer from that structure, and each is best suited to a different form of the problem.

The deeper idea, which connects this topic to the rest of algebra, is that a 2×2 system is a geometric question about two lines. Each linear equation in two variables graphs as a straight line, and the solution of the system is the point (or points) where those lines meet. The three possible outcomes of a system  one solution, no solution, infinitely many solutions  correspond exactly to the three ways two lines can interact in a plane: crossing once, running parallel forever, or lying on top of one another. This geometric picture is not just a visual aid; it is the reason the algebra behaves the way it does, and it explains why a system that "simplifies to 0 = 0" has infinitely many solutions while one that "simplifies to 0 = 5" has none. This topic covers all three methods, the classification of systems, and a set of applied modeling problems with careful attention to setting up the two equations correctly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THREE POSSIBLE OUTCOMES (GEOMETRIC INTERPRETATION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two lines in a plane can interact in one of three ways, and these three cases exhaust every possibility for a 2×2 linear system. Understanding them geometrically is the key to interpreting both the algebra and the applications.

1. Intersecting Lines (Consistent, Independent): Exactly ONE solution (x, y). Slopes are different.

Two lines with different slopes must cross at exactly one point, because they are heading in different directions and cannot stay apart forever. That crossing point is the unique solution of the system. The terminology is worth decoding: the system is "consistent" because a solution exists (the equations are not in conflict), and "independent" because the two equations carry genuinely different information (neither is a disguised copy of the other). This is the normal case in applied problems, and it is the outcome you should expect when a word problem gives you two genuinely different facts about two unknowns.

2. Parallel Lines (Inconsistent): NO solution (∅). Slopes are equal, y-intercepts are different. Algebraically simplifies to a false statement like 0 = 5.

Parallel lines have the same slope but different y-intercepts, so they never meet. There is no point that lies on both lines, so there is no ordered pair that satisfies both equations. The system is called "inconsistent" because the two equations contradict each other: they ask for the same direction of travel at two different heights, which is impossible. When you solve such a system algebraically, the variables cancel and you are left with a false numerical statement such as 0 = 5 or 3 = -2. That false statement is the algebraic signature of parallel lines, and it is a completely valid answer  "no solution" is a real outcome, not a failure to solve the problem.

3. Coincident / Same Line (Consistent, Dependent): INFINITELY MANY solutions. Slopes and y-intercepts are equal. Algebraically simplifies to a true statement like 0 = 0.

Coincident lines are the same line drawn twice, so every point on that line satisfies both equations. The system is "consistent" (solutions exist) but "dependent" (the two equations carry the same information, so one is redundant). Algebraically, the variables cancel and you are left with a true statement such as 0 = 0, and the solution set is the entire line  usually described parametrically, for example "all points (x, y) with y = 2x - 1." In applied problems, this case usually means you have been given the same condition twice in different disguises, which is a signal that the problem does not contain enough independent information to pin down a single answer.

A useful classification test: put both equations in slope-intercept form y = mx + b.
• Different slopes → one solution (intersecting).
• Same slope, different intercepts → no solution (parallel).
• Same slope, same intercept → infinitely many solutions (coincident).

This slope test is a fast way to predict the outcome before doing any algebra, and it is especially useful for checking your work: if the slopes are different, your algebra had better produce exactly one solution, and if they are the same, it had better not produce one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. METHOD 1: SUBSTITUTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Best when one variable is already isolated or has a coefficient of 1 or -1.

Substitution is the most intuitive of the three methods: you use one equation to express one variable in terms of the other, and then you replace that variable in the second equation. The result is a single equation in a single variable, which you already know how to solve. The reason the method is recommended when a coefficient is ±1 is purely practical: solving for a variable with coefficient 1 avoids fractions, and fraction-free work is far less error-prone. If neither equation has a coefficient of ±1, substitution still works but usually produces messy fractions, and elimination is the better choice.

Steps:
1. Solve one equation for one variable (e.g., y = ...).
2. Substitute that expression into the OTHER equation.
3. Solve the resulting one-variable equation.
4. Back-substitute to find the second variable.

Step 2 contains the single most important word in the procedure: OTHER. You must substitute into the equation you did not use to isolate the variable. If you substitute back into the same equation, you get a true statement about a single variable that tells you nothing about the second variable  the equivalent of saying "y = y." This is the most common substitution error, and it is worth checking explicitly on every problem.

Worked Example 1: Solve the system:
  y = 2x - 1
  3x + 2y = 12

Step 1: y is already isolated. Substitute (2x - 1) for y in the second equation:
  3x + 2(2x - 1) = 12

Step 2: Solve for x:
  3x + 4x - 2 = 12 → 7x = 14 → x = 2.

Step 3: Find y: y = 2(2) - 1 = 3.

Solution: (2, 3).

This example is the ideal case for substitution: one variable is handed to you already isolated, so the first step costs nothing. The check is to substitute (2, 3) into both original equations: the first gives 3 = 2(2) - 1 = 3, and the second gives 3(2) + 2(3) = 6 + 6 = 12. Both hold, so the solution is confirmed. Checking in both equations  not just one  is essential, because a pair that satisfies only one equation is not a solution at all.

Worked Example 2: Solve the system:
  x + 2y = 7
  3x - y = 7

Neither variable is isolated, but x has coefficient 1 in the first equation, so solve for x:
  x = 7 - 2y.
Substitute into the second equation (the one not used):
  3(7 - 2y) - y = 7
  21 - 6y - y = 7
  21 - 7y = 7
  -7y = -14 → y = 2.
Back-substitute: x = 7 - 2(2) = 3.
Solution: (3, 2). Check: 3 + 4 = 7 ✓ and 9 - 2 = 7 ✓.

This second example shows the more typical situation, where you must do a little work before substituting. The choice of which variable to isolate was driven by the coefficient of 1 on x  isolating y instead would have produced fractions (y = (7 - x)/2), which is correct but slower and more error-prone. The habit of scanning for a coefficient of ±1 before starting is what makes substitution efficient.

Worked Example 3 (Inconsistent): Solve the system:
  y = 3x + 2
  6x - 2y = 5

Substitute the first into the second:
  6x - 2(3x + 2) = 5
  6x - 6x - 4 = 5
  -4 = 5  →  FALSE.

The variables cancelled and left the false statement -4 = 5, so the system is inconsistent and has no solution. Geometrically, the second equation rewrites as y = 3x - 2.5, which has the same slope (3) as the first but a different intercept (2 vs. -2.5)  parallel lines. The algebra and the geometry agree, as they must, and seeing both is a good way to build intuition for what "no solution" really means.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. METHOD 2: ELIMINATION (ADDITION METHOD)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Best when both equations are in standard form Ax + By = C.

Elimination is the method of choice when both equations are already arranged as Ax + By = C, which is exactly the form in which most applied problems are first written. The strategy is to add the two equations in such a way that one variable cancels, leaving a single equation in the other variable. The key is that addition only cancels a variable when its coefficients are opposites, so the preparatory step is to multiply one or both equations by suitable constants to create that opposition. Elimination is often faster than substitution on standard-form systems, and it avoids fractions entirely when the coefficients are integers.

Steps:
1. Multiply one or both equations by constants so that the coefficients of x (or y) are opposites.
2. Add the equations together to eliminate that variable.
3. Solve for the remaining variable, then back-substitute.

Step 1 is where the judgment lies. You have two choices  eliminate x or eliminate y  and the better choice is the one that produces the smaller multipliers and the simpler arithmetic. A useful shortcut is to look at the coefficients: if one is a multiple of the other, only one equation needs to be multiplied; if they are relatively prime, both usually do. Choosing the easier variable to eliminate is worth a moment's thought, because it can cut the arithmetic roughly in half.

Worked Example 4: Solve the system:
  2x + 3y = 13
  5x - 2y = 4

Multiply Eq. 1 by 2 and Eq. 2 by 3 to eliminate y (coefficients +6 and -6):
  4x + 6y = 26
  15x - 6y = 12

Add the two equations:
  19x = 38 → x = 2.

Substitute x = 2 into Eq. 1:
  2(2) + 3y = 13 → 4 + 3y = 13 → 3y = 9 → y = 3.

Solution: (2, 3).

The multipliers here were chosen to make the y-coefficients opposites: multiplying the first equation by 2 turns +3y into +6y, and multiplying the second by 3 turns -2y into -6y. Adding then cancels y entirely. A useful discipline is to write out both multipliers explicitly before multiplying, as done here, and then to double-check that the target coefficients really are opposites. Many elimination errors come from a sign slip in this step, and a quick glance at the coefficient pairs catches them.

Worked Example 5: Solve the system:
  3x + 4y = 10
  2x + 5y = 9

Eliminating x: multiply Eq. 1 by 2 and Eq. 2 by -3 (or by 3 and use subtraction):
  6x + 8y = 20
  -6x - 15y = -27
Add: -7y = -7 → y = 1.
Back-substitute into Eq. 1: 3x + 4(1) = 10 → 3x = 6 → x = 2.
Solution: (2, 1). Check: 3(2) + 4(1) = 10 ✓ and 2(2) + 5(1) = 9 ✓.

This example illustrates a subtle but important point: when eliminating x here, the second equation was multiplied by a negative number, which is perfectly legitimate but requires care with signs across the entire equation. Multiplying by -3 changes every term's sign, not just the x-term. An alternative is to multiply by positive constants and then subtract the equations rather than add them; both approaches are correct, and you should use whichever you find less error-prone. The underlying principle is identical: you are creating opposite coefficients so that one variable disappears.

Worked Example 6 (Dependent): Solve the system:
  x - 2y = 4
  3x - 6y = 12

Multiply Eq. 1 by 3:
  3x - 6y = 12
  3x - 6y = 12
Subtract: 0 = 0  →  TRUE.

The variables cancelled and left the true statement 0 = 0, so the system is dependent with infinitely many solutions. Notice that the second equation is exactly 3 times the first, which is why the two equations carry the same information. The solution set is the entire line x - 2y = 4, which can be described as all pairs (x, y) with x = 2y + 4, or equivalently as the line y = (x - 4)/2. Recognizing the multiple relationship between the equations (or between their coefficients) is a quick way to spot this case before solving.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. METHOD 3: GRAPHING (AND WHY IT IS MOSTLY A VISUAL TOOL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Graphing is the most direct interpretation of a system: graph both lines and read off the intersection point. It is the method that makes the geometry visible, and it is the best way to understand the three outcomes, but it is the least precise of the three methods for actually finding a numerical answer.

The procedure is straightforward:
1. Rewrite each equation in slope-intercept form y = mx + b, or find its intercepts (set x = 0, then set y = 0).
2. Graph both lines carefully on the same set of axes.
3. Read the coordinates of the intersection point, or observe that the lines are parallel or coincident.

Graphing is excellent for building intuition and for a quick visual check: if your algebraic solution is (2, 3), a sketch should show the two lines crossing at a point in that vicinity. It is poor for exact answers, because reading coordinates off a hand-drawn graph is inherently approximate  a solution like (7/3, 1/3) cannot be read reliably from a picture. Graphs can also mislead when the intersection lies far from the origin or when the slopes are nearly equal, since nearly parallel lines are hard to distinguish. This is why graphing is used as a visualization and verification tool in practice, while substitution and elimination do the exact computation.

The graphing method is nevertheless the cleanest way to demonstrate the three-outcome classification. Plotting y = 2x + 1 and y = 2x - 3 immediately shows two parallel lines that never meet; plotting y = 2x + 1 and y = -x + 4 shows a single crossing point; plotting y = 2x + 1 and 2y = 4x + 2 shows the same line drawn twice. Each picture corresponds to exactly one of the three algebraic cases, and seeing all three side by side is the fastest way to internalize the classification.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. APPLICATIONS (WORD PROBLEMS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The art of solving a word problem with a system of equations lies in identifying the two unknowns and then finding the two independent relationships that connect them. Most applied systems have a recognizable structure: one equation expresses a total quantity, and the other expresses a total value (money, weight, concentration, or distance). The quantity equation is usually the simpler one to write; the value equation is where the real modeling happens.

A general procedure:
1. Define the variables clearly, with units (e.g., let a = number of adult tickets, s = number of student tickets).
2. Write a quantity equation: the total number of items is a sum of the two unknowns.
3. Write a value equation: the total money, weight, concentration, or distance is a weighted sum of the two unknowns, where the weights are the per-item rates given in the problem.
4. Solve by substitution or elimination, whichever suits the forms of the equations.
5. Interpret the answer in the context of the problem, and check that it is physically sensible (no negative counts, no impossible fractions where whole items are required).

Worked Example 7 (Ticket Sales): A theater sold 200 tickets for a total of $1,550. Adult tickets cost $10 and student tickets cost $5. How many of each were sold?

Let a = adult tickets, s = student tickets.
  a + s = 200        (quantity equation)
  10a + 5s = 1550    (value equation)

Multiply Eq. 1 by -5: -5a - 5s = -1000.
Add to Eq. 2: 5a = 550 → a = 110 adult tickets.
Then s = 200 - 110 = 90 student tickets.

The two equations here are the standard quantity-and-value pair. The quantity equation counts tickets; the value equation counts dollars, with each ticket weighted by its price. Elimination was chosen because the value equation's coefficients (10 and 5) are both multiples of the quantity equation's coefficients (1 and 1), so a single multiplication clears the way. The answer checks: 110 + 90 = 200 tickets, and 10(110) + 5(90) = 1100 + 450 = $1,550. The results are also sensible  more adult tickets than student tickets, which is consistent with the average ticket price of $7.75 being closer to the student price only if student sales were substantial, and 90 is indeed substantial.

Worked Example 8 (Mixture Problem): Mix x liters of 10% acid solution and y liters of 30% acid solution to obtain 20 liters of 25% acid solution.

Let x = liters of 10% acid, y = liters of 30% acid.
  x + y = 20                  (volume equation)
  0.10x + 0.30y = 0.25(20)    (acid equation)

The second equation simplifies to 0.10x + 0.30y = 5. Multiply by 10 to clear decimals:
  x + 3y = 50.
Subtract the volume equation: (x + 3y) - (x + y) = 50 - 20 → 2y = 30 → y = 15 L.
Then x = 20 - 15 = 5 L.

Solution: 5 liters of 10% acid and 15 liters of 30% acid.

Mixture problems are the classic second application, and they follow the same quantity-and-value pattern with a twist: the "value" is the amount of pure acid, which is the concentration times the volume for each solution. The equation 0.10x + 0.30y = 5 says that the pure acid from the two parts must add up to the pure acid in the final mixture. The check is straightforward: 5 + 15 = 20 L total, and 0.10(5) + 0.30(15) = 0.5 + 4.5 = 5 L of pure acid, which is indeed 25% of 20 L. Note also that the answer is intuitively reasonable: to reach a 25% concentration, which is closer to 30% than to 10%, you should need more of the stronger solution, and indeed you need three times as much.

Worked Example 9 (Break-Even Analysis): A company has fixed costs of $500 plus $4 per unit, and sells each unit for $9. How many units must be sold to break even?

Let x = number of units.
  Cost:     C = 500 + 4x
  Revenue:  R = 9x
Break-even occurs when C = R:
  500 + 4x = 9x
  500 = 5x → x = 100 units.
At x = 100, both C and R equal $900.

Break-even analysis is the business application of the intersection of two lines: the cost line and the revenue line. The solution is the point where they cross, and its x-coordinate is the number of units at which the company neither makes nor loses money. Below 100 units, cost exceeds revenue (a loss); above 100 units, revenue exceeds cost (a profit). This is a good example of why the geometric picture matters: the intersection point is not just a solution to two equations, it is the threshold between two different business regimes, and interpreting it that way is the point of the exercise.

Worked Example 10 (Investment Splitting): An investor puts part of $10,000 into an account earning 4% simple interest and the rest into an account earning 6%. The total annual interest is $520. How much is in each account?

Let x = amount at 4%, y = amount at 6%.
  x + y = 10000              (total principal)
  0.04x + 0.06y = 520        (total interest)
Multiply the second equation by 100: 4x + 6y = 52000.
Multiply the first by 4: 4x + 4y = 40000.
Subtract: 2y = 12000 → y = 6000.
Then x = 10000 - 6000 = 4000.
Solution: $4,000 at 4% and $6,000 at 6%.

Investment problems are structurally identical to mixture problems: the "value" equation is the total interest, and the "concentration" is the interest rate. The check confirms it: 0.04(4000) + 0.06(6000) = 160 + 360 = $520. The answer is also intuitively sensible, since more money is in the higher-rate account, which is consistent with the average rate of 5.2% being above the midpoint of 5%.

In all of these applications, the final step is interpretation. A solution such as x = -3 tickets or y = 2.5 cars is algebraically valid but practically meaningless, so the context must always be consulted before the answer is reported. Fractional answers are often acceptable for quantities like liters, dollars, or hours, but they are usually unacceptable for counts of discrete items, in which case the problem may require rounding or may have been set up with slightly unrealistic numbers. Recognizing these practical constraints is part of what distinguishes a correct mathematical answer from a correct real-world answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A 2×2 linear system has exactly one of three outcomes: a unique solution (intersecting lines), no solution (parallel lines), or infinitely many solutions (coincident lines). These three cases exhaust every possibility, and the slope comparison y = mx + b provides a quick prediction before any algebra is done.

• Substitution shines when a variable has coefficient ±1, because it avoids fractions. The critical step is substituting into the OTHER equation  substituting back into the same equation produces a tautology and no information.

• Elimination shines when both equations are in Ax + By = C form. The preparatory step is multiplying one or both equations by constants to create opposite coefficients for the variable you want to eliminate, and the choice of which variable to eliminate should favor the smaller multipliers.

• Graphing is the clearest way to see the three outcomes, but it is imprecise for exact answers. Use it for visualization and verification, and use substitution or elimination for the actual computation.

• Algebraic signatures identify the outcome automatically: arriving at a false statement such as 0 = 5 means no solution (parallel lines), and arriving at a true statement such as 0 = 0 means infinitely many solutions (the same line). These are valid answers, not errors.

• Always check your ordered pair (x, y) in BOTH original equations. A pair that satisfies only one equation is not a solution to the system, and checking both is the fastest way to catch arithmetic errors.

• Most applied systems follow a quantity-and-value pattern: one equation counts the items (a + s = 200), and the other counts the money, weight, concentration, or distance (10a + 5s = 1550). Identifying these two roles is the key modeling step in ticket, mixture, investment, and break-even problems.

• Interpret the solution in context. Negative counts, fractional items, and concentrations outside 0–100% are signs that the algebra may be right but the setup or the domain needs a second look.
`,
  examples: [
    "Substitution: x + y = 10 and x - y = 4 → x = y + 4 → (y+4) + y = 10 → y = 3, x = 7 → (7, 3).",
    "Elimination: 3x + y = 11 and 2x - y = 4 → add directly: 5x = 15 → x = 3, y = 2 → (3, 2).",
    "Inconsistent system: 2x + y = 5 and 2x + y = 9 → subtract: 0 = 4 (False) → No solution; the lines are parallel.",
    "Dependent system: x - 2y = 4 and 3x - 6y = 12 → 0 = 0 (True) → infinitely many solutions on the line x = 2y + 4.",
    "Slope test: y = 3x + 1 and y = 3x - 2 have equal slopes (3) but different intercepts → no solution.",
    "Mixture problem: Mix x L of 10% acid and y L of 30% acid for 20 L of 25% acid: x+y=20, 0.10x+0.30y=5 → x=5 L, y=15 L.",
    "Break-even point: Cost C = 500 + 4x and Revenue R = 9x break even when 9x = 500 + 4x → x = 100 units ($900).",
    "Investment split: $10,000 at 4% and 6% earning $520 total → x + y = 10000, 0.04x + 0.06y = 520 → $4,000 and $6,000.",
    "Elimination with decimals: 0.5x + 0.2y = 3 and x + y = 8 → multiply the first by 10: 5x + 2y = 30 → x = 14/3, y = 10/3.",
    "Substitution with a fraction result: 2x + 3y = 7 and x = y + 1 → 2(y+1) + 3y = 7 → 5y = 5 → y = 1, x = 2.",
    "Distance problem: Two cars leave the same point, one at 50 mph and one at 65 mph; the faster car is 30 miles ahead when 65t - 50t = 30 → t = 2 hours.",
    "Check both equations: (2, 3) in y = 2x - 1 gives 3 = 3 ✓ and in 3x + 2y = 12 gives 12 = 12 ✓.",
  ],
};

export default topic;