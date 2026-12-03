// filename: prime-and-composite-numbers.ts

const topic = {
  id: "prime-and-composite-numbers",
  title: "Prime and Composite Numbers",
  summary: "Classify natural numbers as prime, composite, or neither, and use prime factorization to find the greatest common factor (GCF) and least common multiple (LCM).",
  details: `
Every natural number greater than 1 can be classified as either prime or composite based on its divisors. Understanding prime numbers—often called the "building blocks" of arithmetic—is essential for factoring, simplifying fractions, and solving problems in number theory.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITIONS AND CLASSIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Natural Numbers (Counting Numbers): N = {1, 2, 3, 4, 5, ...}
• Divisibility: A natural number a is divisible by a natural number b if there is a natural number q such that a = b × q (with remainder 0). We say b is a factor or divisor of a.

Classification of Natural Numbers:
1. Prime Number: A natural number greater than 1 that has exactly two distinct positive factors: 1 and itself.
   Examples: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, ...
   Note: 2 is the only even prime number.

2. Composite Number: A natural number greater than 1 that has more than two positive factors (i.e., it can be divided evenly by a number other than 1 and itself).
   Examples: 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, ...

3. Neither Prime nor Composite: The number 1 has only one positive factor (itself), so it is neither prime nor composite. Zero (0) is also neither prime nor composite.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DIVISIBILITY RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Quick tests to determine whether a number is divisible by small primes or integers:
• Divisible by 2: The last digit is even (0, 2, 4, 6, or 8).
• Divisible by 3: The sum of the digits is divisible by 3.
• Divisible by 4: The number formed by the last two digits is divisible by 4.
• Divisible by 5: The last digit is 0 or 5.
• Divisible by 6: The number is divisible by both 2 and 3.
• Divisible by 8: The number formed by the last three digits is divisible by 8.
• Divisible by 9: The sum of the digits is divisible by 9.
• Divisible by 10: The last digit is 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FUNDAMENTAL THEOREM OF ARITHMETIC & PRIME FACTORIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Fundamental Theorem of Arithmetic:
Every composite natural number can be expressed as a product of prime numbers in a unique way (disregarding the order of the factors).

Methods for Prime Factorization:
1. Factor Tree: Repeatedly split the number into any two factors until all branches end in prime numbers.
2. Upside-Down Division (Ladder Method): Repeatedly divide by the smallest prime factor until the quotient is 1.

Worked Example 1: Find the prime factorization of 180.
Using the ladder method:
  2 | 180
  2 |  90
  3 |  45
  3 |  15
  5 |   5
        1
So, 180 = 2 × 2 × 3 × 3 × 5 = 2² × 3² × 5.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. GREATEST COMMON FACTOR (GCF) AND LEAST COMMON MULTIPLE (LCM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Greatest Common Factor (GCF) [or GCD]: The largest natural number that divides each of the given numbers without a remainder.
  Using Prime Factorization: Take the product of all common prime factors raised to the LOWEST power they appear in any of the factorizations.

• Least Common Multiple (LCM): The smallest natural number that is a multiple of each of the given numbers.
  Using Prime Factorization: Take the product of ALL prime factors that appear in any factorization, raised to the HIGHEST power they appear.

Worked Example 2: Find the GCF and LCM of 24 and 36.
Step 1: Prime factorize each number.
  24 = 2³ × 3¹
  36 = 2² × 3²
Step 2: Find GCF (common primes, lowest exponents).
  GCF(24, 36) = 2² × 3¹ = 4 × 3 = 12.
Step 3: Find LCM (all primes, highest exponents).
  LCM(24, 36) = 2³ × 3² = 8 × 9 = 72.

Useful Identity: For any two positive integers a and b,
  GCF(a, b) × LCM(a, b) = a × b.
Check: 12 × 72 = 864, and 24 × 36 = 864.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Primes have exactly 2 factors (1 and themselves); composites have more than 2; 1 is neither.
• 2 is the smallest and only even prime number.
• Every composite number has a unique prime factorization.
• GCF uses common primes with the smallest exponents; LCM uses all primes with the largest exponents.
`,
  examples: [
    "Classify 1, 2, 9, 17, 21: 1 is neither; 2 and 17 are prime; 9 (3×3) and 21 (3×7) are composite.",
    "Test 534 for divisibility by 6: Last digit is 4 (divisible by 2) and 5+3+4 = 12 (divisible by 3), so 534 is divisible by 6.",
    "Prime factorization of 84: 84 = 2 × 42 = 2 × 2 × 21 = 2² × 3 × 7.",
    "Find GCF(48, 60): 48 = 2⁴ × 3 and 60 = 2² × 3 × 5, so GCF = 2² × 3 = 12.",
    "Find LCM(12, 18): 12 = 2² × 3 and 18 = 2 × 3², so LCM = 2² × 3² = 36.",
    "Two bells ring every 8 min and 14 min. They ring together again after LCM(8, 14) = 56 minutes.",
  ],
};

export default topic;
