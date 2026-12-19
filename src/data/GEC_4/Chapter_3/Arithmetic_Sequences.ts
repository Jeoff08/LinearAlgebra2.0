// filename: arithmetic-sequences.ts

const topic = {
  id: "arithmetic-sequences",
  title: "Arithmetic Sequences",
  summary:
    "Identify arithmetic sequences by their common difference, find the nth term, and compute the sum of a finite arithmetic series.",
  details: `
An arithmetic sequence is a list of numbers in which each term after the first is obtained by adding a constant amount. Such patterns appear in linear growth, installment payments, and uniform spacing. Arithmetic sequences are one of the simplest and most important types of sequences in mathematics. They model any situation where a quantity changes by a fixed amount at each step saving a fixed amount of money each week, adding a fixed number of seats to each row of a theater, or counting by a constant increment. The arithmetic sequence is the discrete counterpart of a linear function: just as a linear function has a constant slope, an arithmetic sequence has a constant difference between consecutive terms. Understanding arithmetic sequences is therefore a stepping stone to understanding linear patterns, series, and eventually calculus. The two central questions of this topic are: What is the value of any given term? And what is the total of the first n terms? Both questions have elegant formulas that are easy to derive and apply.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION AND COMMON DIFFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence a₁, a₂, a₃, ..., aₙ, ... is an arithmetic sequence if there is a constant d, called the common difference, such that for every n ≥ 1:
  aₙ₊₁ - aₙ = d   (or equivalently, aₙ₊₁ = aₙ + d)

The definition requires that the difference between any two consecutive terms is always the same constant d. This is what makes the sequence "arithmetic" the change from one term to the next is uniform. To test whether a sequence is arithmetic, you subtract each term from the one that follows it. If all these differences are equal, the sequence is arithmetic, and the common difference is d. If even one difference is different, the sequence is not arithmetic.

For example, consider the sequence 3, 7, 11, 15, ... The differences are 7 - 3 = 4, 11 - 7 = 4, and 15 - 11 = 4. All differences are 4, so the sequence is arithmetic with d = 4. Now consider 2, 4, 8, 16, ... The differences are 2, 4, 8 not constant so this sequence is not arithmetic. (It is geometric, with a constant ratio of 2, but that is a different topic.) The test for an arithmetic sequence is therefore simple: check whether the consecutive differences are equal.

The sign of d tells you the behavior of the sequence:

• If d > 0, the sequence is increasing (e.g., 3, 7, 11, 15, ...; d = 4). Each term is larger than the previous one, so the sequence grows without bound. This models situations like saving more money each month or a population that grows by a fixed number each year.

• If d < 0, the sequence is decreasing (e.g., 20, 15, 10, 5, ...; d = -5). Each term is smaller than the previous one, so the sequence shrinks. This models situations like a car depreciating by a fixed amount each year or a debt being paid off in equal installments.

• If d = 0, the sequence is constant (e.g., 6, 6, 6, 6, ...; d = 0). Every term is the same, so the sequence does not change. This is a degenerate case of an arithmetic sequence, but it still satisfies the definition because the difference between consecutive terms is always 0.

The common difference is the single most important feature of an arithmetic sequence. Once you know a₁ and d, you can generate the entire sequence: a₂ = a₁ + d, a₃ = a₁ + 2d, a₄ = a₁ + 3d, and so on. This is why the pair (a₁, d) completely determines the sequence. In fact, any two terms of an arithmetic sequence are enough to find a₁ and d, and therefore to find every other term. For example, if you know a₃ = 11 and a₇ = 23, you can set up the equations a₁ + 2d = 11 and a₁ + 6d = 23, subtract to get 4d = 12, so d = 3, and then a₁ = 11 - 2(3) = 5. With a₁ = 5 and d = 3, you can find any term.

Real-world examples of arithmetic sequences are everywhere. When you save $50 each week, your savings balance forms an arithmetic sequence: 50, 100, 150, 200, ... with d = 50. When a theater has 15 seats in the first row, 18 in the second, 21 in the third, and so on, the number of seats per row is an arithmetic sequence with a₁ = 15 and d = 3. When a car is worth $20,000 and depreciates by $2,000 each year, its value forms an arithmetic sequence: 20,000, 18,000, 16,000, ... with d = -2,000. Recognizing these patterns is the first step toward using the formulas that follow.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE NTH TERM FORMULA (GENERAL TERM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given the first term a₁ and common difference d, the nth term aₙ is:
  aₙ = a₁ + (n - 1)d

Why (n - 1)? To reach the nth term from the 1st term, you add d exactly (n - 1) times.

This is the most important formula in the topic, and the reasoning behind it is worth understanding deeply. Start with the first term: a₁. To get the second term, you add d once: a₂ = a₁ + d. To get the third term, you add d twice: a₃ = a₁ + 2d. To get the fourth term, you add d three times: a₄ = a₁ + 3d. The pattern is clear: to get the nth term, you add d exactly (n - 1) times. So aₙ = a₁ + (n - 1)d. The (n - 1) appears because you start counting from the first term, which already exists you only need to add d for each step beyond the first. This is a common source of errors: students sometimes write aₙ = a₁ + nd, which would give the (n+1)th term, not the nth. Remember: from term 1 to term n, there are n - 1 steps.

The formula aₙ = a₁ + (n - 1)d can be used in two directions. If you know a₁, d, and n, you can find aₙ. If you know aₙ, a₁, and d, you can solve for n (to find which term has a particular value). Both directions are useful, and both appear in the worked examples below.

Worked Example 1: Find the 25th term of the arithmetic sequence 5, 9, 13, 17, ...
Step 1: Identify a₁ = 5 and d = 9 - 5 = 4.
Step 2: Substitute n = 25 into the formula:
  a₂₅ = 5 + (25 - 1)(4) = 5 + 24(4) = 5 + 96 = 101.

This example shows the formula in action. The first term is 5, and the common difference is 4. To reach the 25th term, you add 4 twenty-four times (not twenty-five times). The computation gives 101, which is the 25th term of the sequence.

Worked Example 2: Which term of the sequence 40, 37, 34, ... is -2?
Step 1: a₁ = 40, d = 37 - 40 = -3, and aₙ = -2.
Step 2: Solve -2 = 40 + (n - 1)(-3):
  -42 = -3(n - 1)
   14 = n - 1
    n = 15. So -2 is the 15th term.

This example shows the formula used in reverse: instead of finding aₙ from n, we find n from aₙ. The sequence is decreasing (d = -3), so eventually it reaches -2. Solving the equation gives n = 15, meaning -2 is the 15th term. This kind of problem is common in applications: for example, "In which year will the population reach a certain value?" or "After how many payments will the debt be paid off?"

A common variation of the nth term problem is to find a₁ when a later term and d are known. For example, if a₅ = 22 and d = 3, then 22 = a₁ + 4(3), so a₁ = 22 - 12 = 10. This is just the nth term formula solved for a₁ instead of aₙ. The formula is flexible: you can solve for any of the four quantities (a₁, d, n, aₙ) if you know the other three.

The nth term formula also shows that an arithmetic sequence is a linear function of n. If you write aₙ = a₁ + (n - 1)d = dn + (a₁ - d), you can see that aₙ is a linear expression in n with slope d and y-intercept a₁ - d. This connection between arithmetic sequences and linear functions is useful: the graph of an arithmetic sequence is a set of equally spaced points lying on a straight line. The common difference d is the slope of that line, and the first term a₁ is the value at n = 1. This geometric perspective helps visualize why arithmetic sequences grow at a constant rate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ARITHMETIC SERIES (SUM OF THE FIRST N TERMS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sum Sₙ of the first n terms of an arithmetic sequence is called an arithmetic series:
  Sₙ = (n / 2)(a₁ + aₙ)

Alternatively, substituting aₙ = a₁ + (n - 1)d gives:
  Sₙ = (n / 2)[2a₁ + (n - 1)d]

The sum formula has a beautiful and intuitive derivation, often attributed to the young Carl Friedrich Gauss. The story goes that Gauss's teacher asked the class to add the numbers from 1 to 100, expecting the students to be busy for a while. Gauss immediately wrote down 5,050, having noticed a pattern: if you pair the first and last terms (1 + 100 = 101), the second and second-to-last (2 + 99 = 101), and so on, every pair sums to the same value. There are 50 such pairs, so the total is 50 × 101 = 5,050. This is exactly the formula Sₙ = (n/2)(a₁ + aₙ): the average of the first and last terms, multiplied by the number of terms.

The derivation works for any arithmetic series. Write the sum forward and backward:
  Sₙ = a₁ + (a₁ + d) + (a₁ + 2d) + ... + aₙ
  Sₙ = aₙ + (aₙ - d) + (aₙ - 2d) + ... + a₁
Adding these two equations term by term, each pair sums to a₁ + aₙ. There are n such pairs, so 2Sₙ = n(a₁ + aₙ), which gives Sₙ = (n/2)(a₁ + aₙ). This derivation shows why the formula works and why it is so simple it exploits the symmetry of the sequence, pairing terms from opposite ends.

The second form of the formula, Sₙ = (n/2)[2a₁ + (n - 1)d], is useful when you know a₁, d, and n but not aₙ. It comes from substituting aₙ = a₁ + (n - 1)d into the first formula. Both forms are equivalent, and you can use whichever is more convenient for the problem at hand.

Worked Example 3: Find the sum of the first 20 terms of 3, 7, 11, 15, ...
Step 1: a₁ = 3, d = 4, n = 20.
Step 2: Find a₂₀ = 3 + (20 - 1)(4) = 3 + 76 = 79.
Step 3: Compute S₂₀ = (20 / 2)(3 + 79) = 10(82) = 820.

This example shows the standard procedure: first find the last term using the nth term formula, then plug into the sum formula. Alternatively, you could use the second form directly: S₂₀ = (20/2)[2(3) + (20 - 1)(4)] = 10[6 + 76] = 10(82) = 820. Both approaches give the same result.

A common application of the sum formula is to find the sum of consecutive integers. For example, the sum of the first 100 positive integers is S₁₀₀ = (100/2)(1 + 100) = 50 × 101 = 5,050. The sum of the first n positive integers is n(n + 1)/2, which is the special case of the arithmetic series formula with a₁ = 1 and d = 1. This is one of the most famous formulas in mathematics and is used throughout number theory and combinatorics.

The sum formula is also useful in real-world problems. For example, if a theater has 15 seats in the first row and 3 more seats in each subsequent row, how many seats are in the first 12 rows? The number of seats per row forms an arithmetic sequence with a₁ = 15 and d = 3. The 12th row has a₁₂ = 15 + 11(3) = 48 seats. The total number of seats in the first 12 rows is S₁₂ = (12/2)(15 + 48) = 6(63) = 378. This kind of calculation is essential in architecture, event planning, and any situation where seating or resources are arranged in an arithmetic pattern.

Another application is in finance. If you deposit $100 in the first month, $150 in the second, $200 in the third, and so on, your deposits form an arithmetic sequence with a₁ = 100 and d = 50. After 12 months, the total amount deposited is S₁₂ = (12/2)[2(100) + 11(50)] = 6[200 + 550] = 6(750) = $4,500. This shows how the sum formula can be used to compute totals over a period of time.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ARITHMETIC MEAN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If a, m, b form three consecutive terms of an arithmetic sequence, then m is the arithmetic mean (average) of a and b:
  m = (a + b) / 2.

The arithmetic mean is the number that sits exactly halfway between a and b on the number line. It is the "middle" term of an arithmetic progression of three terms. For example, if a = 14 and b = 38, the arithmetic mean is (14 + 38)/2 = 26. The sequence 14, 26, 38 is arithmetic with d = 12: 26 - 14 = 12 and 38 - 26 = 12. This confirms that 26 is the correct arithmetic mean.

The arithmetic mean is a special case of the general principle that in an arithmetic sequence, every term is the average of its neighbors. That is, for any three consecutive terms aₙ₋₁, aₙ, aₙ₊₁, we have aₙ = (aₙ₋₁ + aₙ₊₁)/2. This follows directly from the definition of the common difference: aₙ - aₙ₋₁ = d and aₙ₊₁ - aₙ = d, so aₙ - aₙ₋₁ = aₙ₊₁ - aₙ. Rearranging gives 2aₙ = aₙ₋₁ + aₙ₊₁, or aₙ = (aₙ₋₁ + aₙ₊₁)/2. This property is sometimes used as an alternative definition of an arithmetic sequence: a sequence is arithmetic if and only if every term is the average of its neighbors.

The arithmetic mean is used in many contexts. In statistics, the mean of a data set is the sum of the values divided by the number of values this is a generalization of the arithmetic mean of two numbers. In finance, the arithmetic mean return of an investment is the average of its returns over a period. In everyday life, when you "average" two numbers, you are computing their arithmetic mean. Understanding the arithmetic mean in the context of sequences provides a foundation for understanding averages in general.

The arithmetic mean is also related to the sum formula. If you have an arithmetic sequence with an odd number of terms, the middle term is the arithmetic mean of the first and last terms, and also the arithmetic mean of any symmetric pair of terms. This is why the sum formula Sₙ = (n/2)(a₁ + aₙ) works: the average of the first and last terms is the "typical" term of the sequence, and multiplying by the number of terms gives the total. For a sequence with an even number of terms, there is no single middle term, but the average of the two middle terms is still (a₁ + aₙ)/2, and the sum formula still holds.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• An arithmetic sequence has a constant common difference d = aₙ₊₁ - aₙ. To test whether a sequence is arithmetic, check that the difference between consecutive terms is always the same. The sign of d tells you whether the sequence is increasing (d > 0), decreasing (d < 0), or constant (d = 0).

• General term: aₙ = a₁ + (n - 1)d. The (n - 1) appears because you add d exactly n - 1 times to get from the first term to the nth term. This formula can be solved for any of the four quantities (a₁, d, n, aₙ) if the other three are known.

• Sum of first n terms: Sₙ = (n/2)(a₁ + aₙ) = (n/2)[2a₁ + (n - 1)d]. The first form is convenient when you know the first and last terms; the second form is convenient when you know a₁, d, and n but not aₙ. Both forms are derived from the same pairing argument (Gauss's trick).

• The arithmetic mean of a and b is (a + b)/2. In an arithmetic sequence, every term is the arithmetic mean of its neighbors. This property is sometimes used as an alternative definition of an arithmetic sequence.

• Arithmetic sequences model linear growth: saving a fixed amount each week, adding a fixed number of seats to each row, depreciating by a fixed amount each year, and so on. The common difference is the rate of change, and the nth term formula gives the value at any step.

• Arithmetic series are used to compute totals over a period: the total savings after n weeks, the total seats in n rows, the total distance traveled in n equal increments, and so on. The sum formula is one of the most useful tools in applied mathematics.

• The connection between arithmetic sequences and linear functions is worth remembering: aₙ = dn + (a₁ - d) is a linear function of n with slope d. The graph of an arithmetic sequence is a set of equally spaced points on a straight line.

• The formulas for arithmetic sequences and series are simple but powerful. They appear throughout mathematics, from algebra and number theory to calculus and finance. Mastering them is essential for further study in mathematics and its applications.
`,
  examples: [
    "Identify d in 12, 7, 2, -3, ...: d = 7 - 12 = -5.",
    "Find the 10th term of 4, 10, 16, ...: a₁₀ = 4 + (9)(6) = 58.",
    "Sum of integers 1 to 100: S₁₀₀ = (100/2)(1 + 100) = 50 × 101 = 5,050.",
    "Find the arithmetic mean between 14 and 38: (14 + 38)/2 = 26.",
    "Theater seating: 15 seats in row 1, +3 seats each row. Row 12 has 15 + 11(3) = 48 seats.",
    "Find a₁ if a₅ = 22 and d = 3: 22 = a₁ + 4(3) → a₁ = 10.",
  ],
};

export default topic;