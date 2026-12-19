// filename: geometric-sequences.ts

const topic = {
  id: "geometric-sequences",
  title: "Geometric Sequences",
  summary:
    "Identify geometric sequences by their common ratio, find the nth term, and compute finite and infinite geometric series sums.",
  details: `
While arithmetic sequences grow by adding a constant, geometric sequences grow (or decay) by multiplying by a constant factor. They model compound interest, population growth, radioactive decay, and fractal patterns. The distinction between arithmetic and geometric sequences is one of the most important ideas in elementary mathematics: arithmetic sequences change at a constant rate (linear growth), while geometric sequences change at a constant percentage rate (exponential growth). This difference has profound consequences geometric sequences can grow explosively or shrink to nearly nothing, and they are the mathematical foundation for understanding exponential functions, compound interest, and exponential decay. A geometric sequence is what you get when you repeatedly multiply by the same number: 2, 6, 18, 54 is geometric because each term is 3 times the previous one. The common ratio r is the single number that determines the entire behavior of the sequence, just as the common difference d determines an arithmetic sequence. Understanding r its value, its sign, and its magnitude is the key to mastering geometric sequences.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION AND COMMON RATIO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence a₁, a₂, a₃, ..., aₙ, ... is a geometric sequence if there is a non-zero constant r, called the common ratio, such that for every n ≥ 1:
  aₙ₊₁ / aₙ = r   (or equivalently, aₙ₊₁ = aₙ · r)

The definition requires that the ratio between any two consecutive terms is always the same constant r. This is what makes the sequence "geometric" the multiplicative change from one term to the next is uniform. To test whether a sequence is geometric, you divide each term by the one that precedes it. If all these ratios are equal, the sequence is geometric, and the common ratio is r. If even one ratio is different, the sequence is not geometric. Note that the ratio must be non-zero: if r = 0, then every term after the first would be 0, and the ratio aₙ₊₁/aₙ would be undefined (division by zero) for n ≥ 2. So r ≠ 0 by definition.

For example, consider the sequence 2, 6, 18, 54, ... The ratios are 6/2 = 3, 18/6 = 3, and 54/18 = 3. All ratios are 3, so the sequence is geometric with r = 3. Now consider 2, 4, 6, 8, ... The ratios are 4/2 = 2, 6/4 = 1.5, and 8/6 ≈ 1.33 not constant so this sequence is not geometric. (It is arithmetic, with d = 2.) The test for a geometric sequence is therefore simple: check whether the consecutive ratios are equal. This is the mirror image of the test for an arithmetic sequence, where you check whether the consecutive differences are equal.

The sign and magnitude of r tell you the behavior of the sequence:

• If r > 1, the sequence is increasing and grows without bound (e.g., 2, 6, 18, 54, ...; r = 3). Each term is larger than the previous one, and the growth accelerates. This models situations like compound interest, population growth, and the spread of a virus in its early stages. The larger r is, the faster the growth.

• If 0 < r < 1, the sequence is decreasing and approaches zero (e.g., 80, 40, 20, 10, ...; r = 1/2). Each term is smaller than the previous one, and the decay slows down as the terms get smaller. This models situations like radioactive decay, depreciation, and cooling. The smaller r is (closer to 0), the faster the decay.

• If r < 0, the sequence alternates in sign (e.g., 3, -6, 12, -24, ...; r = -2). Each term has the opposite sign of the previous one. The magnitude may grow, shrink, or stay the same depending on |r|. This models situations like alternating currents, oscillating systems, and certain types of financial payments.

• If r = 1, the sequence is constant (e.g., 7, 7, 7, 7, ...). Every term is the same because multiplying by 1 does not change the value. This is a degenerate case of a geometric sequence, but it still satisfies the definition (as long as a₁ ≠ 0).

• If r = -1, the sequence alternates between a₁ and -a₁ (e.g., 5, -5, 5, -5, ...). This is a special case of the alternating behavior, where the magnitude stays constant.

The common ratio is the single most important feature of a geometric sequence. Once you know a₁ and r, you can generate the entire sequence: a₂ = a₁r, a₃ = a₁r², a₄ = a₁r³, and so on. This is why the pair (a₁, r) completely determines the sequence. In fact, any two terms of a geometric sequence are enough to find a₁ and r, and therefore to find every other term. For example, if you know a₂ = 6 and a₅ = 48, you can set up the equations a₁r = 6 and a₁r⁴ = 48, divide the second by the first to get r³ = 8, so r = 2, and then a₁ = 6/2 = 3. With a₁ = 3 and r = 2, you can find any term.

Real-world examples of geometric sequences are everywhere. Compound interest is the classic example: if you invest $1,000 at 5% annual interest, the balance after each year is 1.05 times the previous balance, forming a geometric sequence with r = 1.05. Population growth is another: if a population grows by 3% per year, the population each year is 1.03 times the previous year's population, forming a geometric sequence with r = 1.03. Radioactive decay: if a substance has a half-life of 10 years, the amount remaining after each 10-year period is half the previous amount, forming a geometric sequence with r = 1/2. Depreciation: if a car loses 20% of its value each year, its value each year is 0.80 times the previous year's value, forming a geometric sequence with r = 0.80. These examples show that geometric sequences are not just abstract mathematical objects they are the natural language for describing any process that changes by a constant percentage rate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE NTH TERM FORMULA (GENERAL TERM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given the first term a₁ and common ratio r, the nth term aₙ is:
  aₙ = a₁ · rⁿ⁻¹

The reasoning behind the formula is similar to the arithmetic case, but with multiplication instead of addition. Start with the first term: a₁. To get the second term, you multiply by r once: a₂ = a₁r. To get the third term, you multiply by r twice: a₃ = a₁r². To get the fourth term, you multiply by r three times: a₄ = a₁r³. The pattern is clear: to get the nth term, you multiply by r exactly (n - 1) times. So aₙ = a₁ · rⁿ⁻¹. The (n - 1) appears for the same reason as in the arithmetic case you start counting from the first term, which already exists, so you only need n - 1 multiplications to reach the nth term. This is a common source of errors: students sometimes write aₙ = a₁ · rⁿ, which would give the (n+1)th term, not the nth. Remember: from term 1 to term n, there are n - 1 multiplications by r.

The formula aₙ = a₁ · rⁿ⁻¹ can be used in two directions. If you know a₁, r, and n, you can find aₙ. If you know aₙ, a₁, and r, you can solve for n (to find which term has a particular value). Both directions are useful, and both appear in the worked examples below.

Worked Example 1: Find the 7th term of the geometric sequence 3, 6, 12, 24, ...
Step 1: a₁ = 3, r = 6/3 = 2, n = 7.
Step 2: a₇ = 3 · 2⁷⁻¹ = 3 · 2⁶ = 3 · 64 = 192.

This example shows the formula in action. The first term is 3, and the common ratio is 2. To reach the 7th term, you multiply by 2 six times (not seven times). The computation gives 192, which is the 7th term of the sequence. Notice how quickly the terms grow by the 7th term, the value has already reached 192, which illustrates the explosive growth characteristic of geometric sequences with r > 1.

Worked Example 2: A car valued at $20,000 depreciates by 20% each year (retaining 80% of its value). What is its value at the start of year 4 (after 3 years)?
  a₁ = 20,000, r = 0.80, n = 4.
  a₄ = 20,000 · (0.80)³ = 20,000 · 0.512 = $10,240.

This example shows the formula applied to a real-world problem. The key is to identify the first term and the common ratio correctly. The car starts at $20,000, so a₁ = 20,000. It retains 80% of its value each year, so r = 0.80. We want the value at the start of year 4, which is after 3 years of depreciation, so n = 4. Plugging into the formula gives $10,240. Notice that the value has roughly halved in 3 years this is the characteristic of exponential decay with r = 0.80. If the car depreciated by 50% each year (r = 0.50), it would be worth only $2,500 after 3 years, showing how sensitive the result is to the value of r.

A common variation of the nth term problem is to find a₁ when a later term and r are known. For example, if a₄ = 54 and r = 3, then 54 = a₁ · 3³ = 27a₁, so a₁ = 2. This is just the nth term formula solved for a₁ instead of aₙ. The formula is flexible: you can solve for any of the four quantities (a₁, r, n, aₙ) if you know the other three. This flexibility is one of the reasons geometric sequences are so useful in applications you can answer a wide range of questions with a single formula.

The nth term formula also shows that a geometric sequence is an exponential function of n. If you write aₙ = a₁ · rⁿ⁻¹ = (a₁/r) · rⁿ, you can see that aₙ is an exponential expression in n with base r and coefficient a₁/r. This connection between geometric sequences and exponential functions is important: the graph of a geometric sequence is a set of points that lie on an exponential curve. The common ratio r is the base of the exponential, and the first term a₁ is the value at n = 1. This geometric perspective helps visualize why geometric sequences grow so much faster than arithmetic sequences exponential growth is much more rapid than linear growth.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FINITE GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sum Sₙ of the first n terms of a geometric sequence (with r ≠ 1) is:
  Sₙ = a₁ (1 - rⁿ) / (1 - r)   or equivalently   Sₙ = a₁ (rⁿ - 1) / (r - 1)

(If r = 1, all terms equal a₁, so Sₙ = n · a₁.)

The sum formula for a geometric series is one of the most elegant results in elementary mathematics. It can be derived by a clever algebraic trick. Write the sum out:
  Sₙ = a₁ + a₁r + a₁r² + ... + a₁rⁿ⁻¹
Multiply both sides by r:
  rSₙ = a₁r + a₁r² + a₁r³ + ... + a₁rⁿ
Subtract the second equation from the first:
  Sₙ - rSₙ = a₁ - a₁rⁿ
Factor both sides:
  Sₙ(1 - r) = a₁(1 - rⁿ)
Divide by (1 - r), assuming r ≠ 1:
  Sₙ = a₁(1 - rⁿ) / (1 - r)
This derivation shows why the formula works the multiplication by r shifts the terms so that most of them cancel when you subtract. The only terms that survive are the first term of the original sum and the last term of the shifted sum. This "telescoping" trick is a standard technique in mathematics and is used in many other contexts.

The two forms of the formula, Sₙ = a₁(1 - rⁿ)/(1 - r) and Sₙ = a₁(rⁿ - 1)/(r - 1), are equivalent one is just the negative of the other in both numerator and denominator. The first form is often more convenient when |r| < 1, because then rⁿ is small and 1 - rⁿ is close to 1. The second form is often more convenient when r > 1, because then rⁿ is large and rⁿ - 1 is close to rⁿ. Both forms give the same result, so you can use whichever is more convenient for the problem at hand.

The special case r = 1 deserves a mention. If r = 1, then every term of the sequence is a₁, so the sum of the first n terms is simply n · a₁. The formula Sₙ = a₁(1 - rⁿ)/(1 - r) is undefined when r = 1 because it involves division by zero, which is why the r = 1 case must be handled separately. This is a common source of errors students sometimes plug r = 1 into the formula and get a division-by-zero error. Always check whether r = 1 before using the sum formula.

Worked Example 3: Find the sum of the first 6 terms of 2, 6, 18, 54, ...
  a₁ = 2, r = 3, n = 6.
  S₆ = 2(3⁶ - 1) / (3 - 1) = 2(729 - 1) / 2 = 728.

This example shows the sum formula in action. The first term is 2, the common ratio is 3, and we want the sum of the first 6 terms. Plugging into the formula gives 728. We can check this by adding the terms directly: 2 + 6 + 18 + 54 + 162 + 486 = 728. The formula gives the same result, confirming that it works. Notice how much faster the formula is than adding the terms one by one this is the power of the formula, especially for large n.

A common application of the finite sum formula is to compute the total amount in a savings account after n deposits, where each deposit is a fixed percentage larger than the previous one. For example, if you deposit $100 in the first month, $110 in the second, $121 in the third, and so on (increasing by 10% each month), the deposits form a geometric sequence with a₁ = 100 and r = 1.10. The total deposited after 12 months is S₁₂ = 100(1.10¹² - 1)/(1.10 - 1) = 100(3.1384 - 1)/0.10 = 100(21.384) = $2,138.40. This kind of calculation is essential in finance, where geometric series model compound interest, annuities, and loan payments.

Another application is in computing the total distance traveled by a bouncing ball. If a ball is dropped from a height of 10 feet and bounces back to 60% of its previous height each time, the total distance traveled (up and down) is a geometric series with a₁ = 10 (the initial drop) and r = 0.60 (each bounce is 60% of the previous). The total distance is 10 + 2(10)(0.60) + 2(10)(0.60)² + ... = 10 + 2(10)(0.60)/(1 - 0.60) = 10 + 12/0.40 = 10 + 30 = 40 feet. This kind of problem is a classic application of geometric series and shows how the formula can be used to compute infinite sums as well as finite ones.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. INFINITE GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If |r| < 1 (i.e., -1 < r < 1), the terms approach 0 and the infinite sum converges to:
  S_∞ = a₁ / (1 - r)

If |r| ≥ 1, the infinite geometric series diverges (has no finite sum).

The infinite geometric series is one of the most important results in mathematics. It says that if the common ratio is strictly between -1 and 1, the infinite sum of the terms has a finite value, given by the simple formula a₁/(1 - r). The intuition is that when |r| < 1, each term is smaller than the previous one (in magnitude), and the terms approach 0. The sum of infinitely many terms can still be finite because the terms get small fast enough. For example, the series 1/2 + 1/4 + 1/8 + 1/16 + ... sums to 1, even though it has infinitely many terms. Each term is half the previous one, so the total is finite.

The formula S_∞ = a₁/(1 - r) can be derived from the finite sum formula by taking the limit as n approaches infinity. If |r| < 1, then rⁿ approaches 0 as n approaches infinity. So the finite sum Sₙ = a₁(1 - rⁿ)/(1 - r) approaches a₁(1 - 0)/(1 - r) = a₁/(1 - r). This is the infinite sum. The derivation shows that the infinite sum is the limit of the finite sums, which is the precise mathematical meaning of "infinite series." It is not that you can actually add infinitely many terms it is that the finite sums get closer and closer to a limiting value, and that value is defined to be the infinite sum.

If |r| ≥ 1, the terms do not approach 0, so the infinite sum does not converge to a finite value. For example, the series 2 + 4 + 8 + 16 + ... diverges because the terms grow without bound. Similarly, the series 1 + 1 + 1 + ... diverges because the terms do not approach 0. The condition |r| < 1 is necessary and sufficient for convergence of a geometric series. If |r| = 1, the series either diverges (if r = 1, the sum grows without bound) or oscillates (if r = -1, the sum alternates between a₁ and 0). Neither case has a finite sum in the usual sense.

Worked Example 4: Find the sum of the infinite series 12 + 4 + 4/3 + 4/9 + ...
  a₁ = 12, r = 4/12 = 1/3. Since |1/3| < 1, the sum exists:
  S_∞ = 12 / (1 - 1/3) = 12 / (2/3) = 18.

This example shows the infinite sum formula in action. The first term is 12, and the common ratio is 1/3, which is between -1 and 1, so the series converges. Plugging into the formula gives 18. We can check this by adding the terms: 12 + 4 + 4/3 + 4/9 + ... = 12 + 4 + 1.333 + 0.444 + ... ≈ 18. The partial sums get closer and closer to 18, confirming that the infinite sum is 18. Notice that the infinite sum is not infinitely large it is a finite number, even though there are infinitely many terms. This is the surprising and beautiful thing about convergent infinite series.

The infinite geometric series has many important applications. In finance, the present value of a perpetuity (an infinite stream of equal payments) is a geometric series with r = 1/(1 + i), where i is the interest rate. The formula S_∞ = a₁/(1 - r) gives the present value of all future payments. In physics, the total distance traveled by a bouncing ball (including infinitely many bounces) is a geometric series, as we saw earlier. In computer science, the analysis of algorithms often involves geometric series for example, the total time taken by a recursive algorithm that halves the problem size at each step is a geometric series. In probability, the probability of eventually getting a success in a sequence of independent trials is a geometric series. These applications show that the infinite geometric series is not just a mathematical curiosity it is a practical tool for modeling real-world phenomena.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. GEOMETRIC MEAN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If a, g, b are positive consecutive terms of a geometric sequence, then g is the geometric mean of a and b:
  g = √(ab).

The geometric mean is the number that sits "multiplicatively" halfway between a and b. It is the middle term of a geometric progression of three terms. For example, if a = 4 and b = 25, the geometric mean is √(4 × 25) = √100 = 10. The sequence 4, 10, 25 is geometric with r = 10/4 = 2.5 and 25/10 = 2.5. This confirms that 10 is the correct geometric mean.

The geometric mean differs from the arithmetic mean in an important way. The arithmetic mean of 4 and 25 is (4 + 25)/2 = 14.5, while the geometric mean is 10. The geometric mean is always less than or equal to the arithmetic mean (for positive numbers), with equality only when a = b. This is a famous inequality in mathematics, called the AM-GM inequality (arithmetic mean–geometric mean inequality). It says that for any positive numbers a and b, (a + b)/2 ≥ √(ab). The geometric mean is the appropriate average when the quantities being averaged are multiplied together rather than added for example, when averaging growth rates or ratios.

The geometric mean is used in many contexts. In finance, the geometric mean return of an investment is the average rate of return that would give the same final value if the investment grew at a constant rate. It is often more appropriate than the arithmetic mean for averaging percentage changes. In geometry, the geometric mean appears in the altitude of a right triangle: the altitude to the hypotenuse is the geometric mean of the two segments of the hypotenuse. In statistics, the geometric mean is used to average data that spans several orders of magnitude, such as population growth rates or economic indices. Understanding the geometric mean deepens your understanding of geometric sequences and their applications.

The property that every term of a geometric sequence is the geometric mean of its neighbors is analogous to the property that every term of an arithmetic sequence is the arithmetic mean of its neighbors. In a geometric sequence, for any three consecutive terms aₙ₋₁, aₙ, aₙ₊₁, we have aₙ = √(aₙ₋₁ · aₙ₊₁) (assuming all terms are positive). This follows directly from the definition of the common ratio: aₙ/aₙ₋₁ = r and aₙ₊₁/aₙ = r, so aₙ/aₙ₋₁ = aₙ₊₁/aₙ. Cross-multiplying gives aₙ² = aₙ₋₁ · aₙ₊₁, so aₙ = √(aₙ₋₁ · aₙ₊₁). This property is sometimes used as an alternative definition of a geometric sequence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• A geometric sequence has a constant common ratio r = aₙ₊₁ / aₙ. To test whether a sequence is geometric, check that the ratio between consecutive terms is always the same. The sign and magnitude of r tell you whether the sequence grows, decays, or alternates.

• General term: aₙ = a₁ · rⁿ⁻¹. The (n - 1) appears because you multiply by r exactly n - 1 times to get from the first term to the nth term. This formula can be solved for any of the four quantities (a₁, r, n, aₙ) if the other three are known.

• Finite sum (r ≠ 1): Sₙ = a₁(1 - rⁿ)/(1 - r). The formula is derived by a telescoping trick multiplying the sum by r and subtracting. The special case r = 1 must be handled separately: Sₙ = n · a₁.

• Infinite sum (|r| < 1): S_∞ = a₁/(1 - r). The series converges only when the common ratio is strictly between -1 and 1. If |r| ≥ 1, the series diverges. The infinite sum is the limit of the finite sums as n approaches infinity.

• The geometric mean of a and b is √(ab). In a geometric sequence, every term is the geometric mean of its neighbors (assuming positive terms). The geometric mean is always less than or equal to the arithmetic mean, with equality only when a = b.

• Geometric sequences model exponential growth and decay: compound interest, population growth, radioactive decay, depreciation, and fractal patterns. The common ratio r is the growth (or decay) factor per period, and the nth term formula gives the value at any step.

• Geometric series are used to compute totals over a period: the total amount in a savings account after n deposits, the total distance traveled by a bouncing ball, the present value of a perpetuity, and so on. The sum formulas are among the most useful tools in applied mathematics.

• The connection between geometric sequences and exponential functions is worth remembering: aₙ = (a₁/r) · rⁿ is an exponential function of n with base r. The graph of a geometric sequence is a set of points on an exponential curve. This is why geometric sequences grow so much faster than arithmetic sequences exponential growth is much more rapid than linear growth.

• The formulas for geometric sequences and series are simple but powerful. They appear throughout mathematics, from algebra and number theory to finance and physics. Mastering them is essential for further study in mathematics and its applications.
`,
  examples: [
    "Find r in 5, 15, 45, 135, ...: r = 15/5 = 3.",
    "Find the 5th term of 64, 32, 16, ...: a₅ = 64 · (1/2)⁴ = 64/16 = 4.",
    "Alternating sequence: a₁ = 2, r = -3 gives 2, -6, 18, -54, 162, ...",
    "Finite sum of 1 + 2 + 4 + 8 + 16 (n=5, r=2): S₅ = 1(2⁵ - 1)/(2 - 1) = 31.",
    "Infinite sum of 9 + 3 + 1 + 1/3 + ...: S_∞ = 9 / (1 - 1/3) = 27/2 = 13.5.",
    "Geometric mean of 4 and 25: √(4 × 25) = √100 = 10.",
  ],
};

export default topic;