// filename: prime-and-composite-numbers.ts

const topic = {
  id: "prime-and-composite-numbers",
  title: "Prime and Composite Numbers",
  summary:
    "Classify natural numbers as prime, composite, or neither, and use prime factorization to find the greatest common factor (GCF) and least common multiple (LCM).",
  details: `
Every natural number greater than 1 can be classified as either prime or composite based on its divisors. Understanding prime numbers often called the "building blocks" of arithmetic is essential for factoring, simplifying fractions, and solving problems in number theory. Prime numbers have fascinated mathematicians for thousands of years. The ancient Greeks, including Euclid, studied them extensively and proved some of their most important properties including the fact that there are infinitely many primes. Today, prime numbers are not just a theoretical curiosity: they are the foundation of modern cryptography, including the RSA algorithm that secures online banking and messaging. They appear in computer science (hash functions, error-correcting codes), in physics (quantum mechanics, random number generation), and in biology (cicada life cycles). A prime number is the multiplicative equivalent of an atom a number that cannot be broken down into smaller factors. Every other number is built from primes in a unique way, which is why primes are often called the "building blocks" of arithmetic. This topic introduces the classification of numbers, the divisibility rules that help you test for factors, the Fundamental Theorem of Arithmetic, and the two most important applications of prime factorization: the greatest common factor (GCF) and the least common multiple (LCM).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITIONS AND CLASSIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Natural Numbers (Counting Numbers): N = {1, 2, 3, 4, 5, ...}
• Divisibility: A natural number a is divisible by a natural number b if there is a natural number q such that a = b × q (with remainder 0). We say b is a factor or divisor of a.

The concept of divisibility is the foundation for everything in this topic. When we say that a is divisible by b, we mean that b "goes into" a evenly, with no remainder. For example, 12 is divisible by 3 because 12 = 3 × 4, so 3 is a factor of 12. The number q in the definition is the quotient the result of dividing a by b. Divisibility is a relationship between two numbers, and it is closely related to the idea of factors and multiples. If b divides a, then b is a factor of a, and a is a multiple of b. This dual perspective factors from the "inside out" and multiples from the "outside in" is one of the most useful ideas in number theory.

Classification of Natural Numbers:
1. Prime Number: A natural number greater than 1 that has exactly two distinct positive factors: 1 and itself.
   Examples: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, ...
   Note: 2 is the only even prime number.

A prime number is a number that cannot be divided evenly by anything other than 1 and itself. This is why primes are the "atoms" of arithmetic they cannot be broken down into smaller factors. The first few primes are 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, and so on. There is no simple formula for generating all primes; they appear to be scattered among the natural numbers according to a pattern that mathematicians are still trying to understand. This irregularity is one of the reasons primes are so fascinating they are simultaneously simple to define and mysterious in their distribution.

The number 2 is special because it is the only even prime. Every other even number greater than 2 is divisible by 2, so it has at least three factors (1, 2, and itself), which makes it composite. This is why all primes after 2 are odd. The fact that 2 is the only even prime is a small but important observation that is used frequently in number theory proofs. For example, if you know that a number is even and prime, you can immediately conclude that it is 2. This kind of reasoning is common in mathematical arguments.

2. Composite Number: A natural number greater than 1 that has more than two positive factors (i.e., it can be divided evenly by a number other than 1 and itself).
   Examples: 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, ...

A composite number is the opposite of a prime it can be "composed" from smaller factors. The word "composite" comes from the Latin "componere," meaning "to put together." Every composite number has at least one factor other than 1 and itself. For example, 4 = 2 × 2, so 2 is a factor of 4 other than 1 and 4. Similarly, 6 = 2 × 3, 8 = 2 × 4, 9 = 3 × 3, and so on. The first few composite numbers are 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, and so on. Notice that 1 is not composite, because it has only one factor (itself), not more than two.

The classification of a number as prime or composite is fundamental to number theory. Every natural number greater than 1 is either prime or composite there is no third category. This dichotomy is the basis for many important theorems, including the Fundamental Theorem of Arithmetic, which says that every composite number can be factored into primes in a unique way. The classification is also useful in practice: when you are simplifying fractions or finding common denominators, you need to know whether the numbers involved are prime or composite, because that determines the best strategy for factoring them.

3. Neither Prime nor Composite: The number 1 has only one positive factor (itself), so it is neither prime nor composite. Zero (0) is also neither prime nor composite.

The number 1 is a special case that requires its own category. It has only one positive factor itself so it does not meet the definition of a prime (which requires exactly two factors) or a composite (which requires more than two). The number 1 is sometimes called a "unit" in number theory, and it plays a special role in multiplication (it is the multiplicative identity). The number 0 is also neither prime nor composite for a different reason: every number divides 0, so 0 has infinitely many factors, which means it does not fit the definition of either category. In most contexts, discussions of prime and composite numbers focus on natural numbers greater than 1, so 0 and 1 are treated as special cases.

The exclusion of 1 from the primes is not arbitrary it is essential for the Fundamental Theorem of Arithmetic to hold. If 1 were considered prime, then every number could be factored into primes in infinitely many ways (by adding factors of 1), and the theorem's uniqueness would fail. By defining primes as numbers with exactly two factors, mathematicians ensure that the prime factorization of every number is unique. This is a beautiful example of how a carefully chosen definition can make a whole theory work smoothly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DIVISIBILITY RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Quick tests to determine whether a number is divisible by small primes or integers:

Divisibility rules are shortcuts that let you determine whether one number divides another without performing the full division. They are especially useful for testing whether a large number is prime or composite, because you can quickly check divisibility by small primes. If none of the small primes divide the number, and the number is not a perfect square, then it is prime. This is the basis for most primality tests used in practice.

• Divisible by 2: The last digit is even (0, 2, 4, 6, or 8).

The divisibility rule for 2 is the simplest. Since 10 is divisible by 2, the divisibility of a number by 2 depends only on its last digit. If the last digit is even, the whole number is even (and therefore divisible by 2). If the last digit is odd, the whole number is odd (and therefore not divisible by 2). This rule is so simple that it is often taken for granted, but it is worth understanding why it works: any number can be written as 10 × (the number formed by all but the last digit) + (the last digit). Since 10 × (anything) is divisible by 2, the divisibility of the whole number by 2 is determined entirely by the last digit.

• Divisible by 3: The sum of the digits is divisible by 3.

The divisibility rule for 3 is less obvious but equally useful. The reason it works is that 10 ≡ 1 (mod 3), so every power of 10 is also congruent to 1 mod 3. This means that a number is congruent to the sum of its digits mod 3. So if the sum of the digits is divisible by 3, the number itself is divisible by 3. For example, 123: 1 + 2 + 3 = 6, which is divisible by 3, so 123 is divisible by 3 (123 = 3 × 41). This rule is particularly useful because it works for numbers of any size you can keep summing the digits until you get a single digit, and if that digit is 0, 3, 6, or 9, the original number is divisible by 3.

• Divisible by 4: The number formed by the last two digits is divisible by 4.

The divisibility rule for 4 works because 100 is divisible by 4. Any number can be written as 100 × (the number formed by all but the last two digits) + (the number formed by the last two digits). Since 100 × (anything) is divisible by 4, the divisibility of the whole number by 4 depends only on the last two digits. For example, 1,236: the last two digits are 36, which is divisible by 4 (36 = 4 × 9), so 1,236 is divisible by 4. This rule is convenient because you only need to look at the last two digits, regardless of how large the number is.

• Divisible by 5: The last digit is 0 or 5.

The divisibility rule for 5 is similar to the rule for 2. Since 10 is divisible by 5, the divisibility of a number by 5 depends only on its last digit. If the last digit is 0 or 5, the number is divisible by 5. Otherwise, it is not. For example, 1,235 ends in 5, so it is divisible by 5 (1,235 = 5 × 247). This rule is simple and easy to apply, and it is often used in mental arithmetic.

• Divisible by 6: The number is divisible by both 2 and 3.

The divisibility rule for 6 combines the rules for 2 and 3. Since 6 = 2 × 3, a number is divisible by 6 if and only if it is divisible by both 2 and 3. For example, 534: the last digit is 4 (even, so divisible by 2) and 5 + 3 + 4 = 12 (divisible by 3), so 534 is divisible by 6 (534 = 6 × 89). This rule is useful because it reduces the problem to two simpler checks that you already know how to do.

• Divisible by 8: The number formed by the last three digits is divisible by 8.

The divisibility rule for 8 works because 1,000 is divisible by 8. Any number can be written as 1,000 × (the number formed by all but the last three digits) + (the number formed by the last three digits). Since 1,000 × (anything) is divisible by 8, the divisibility of the whole number by 8 depends only on the last three digits. For example, 24,136: the last three digits are 136, which is divisible by 8 (136 = 8 × 17), so 24,136 is divisible by 8. This rule is less commonly used than the rules for 2, 3, 4, 5, and 9, but it is useful for large numbers.

• Divisible by 9: The sum of the digits is divisible by 9.

The divisibility rule for 9 is similar to the rule for 3. The reason it works is that 10 ≡ 1 (mod 9), so every power of 10 is congruent to 1 mod 9. This means that a number is congruent to the sum of its digits mod 9. So if the sum of the digits is divisible by 9, the number itself is divisible by 9. For example, 729: 7 + 2 + 9 = 18, which is divisible by 9, so 729 is divisible by 9 (729 = 9 × 81). The rule for 9 is stronger than the rule for 3 if a number is divisible by 9, it is automatically divisible by 3, but not vice versa.

• Divisible by 10: The last digit is 0.

The divisibility rule for 10 is the simplest of all. Since 10 is divisible by 10 (obviously), a number is divisible by 10 if and only if its last digit is 0. For example, 1,230 ends in 0, so it is divisible by 10. This rule is trivial but useful, especially in decimal contexts.

These divisibility rules are not just computational tricks they are windows into the structure of numbers. Each rule reflects a property of the base-10 number system and the modular arithmetic of the number in question. Understanding why the rules work deepens your understanding of place value and modular arithmetic, and it makes the rules easier to remember. In practice, the rules for 2, 3, 5, and 9 are the most frequently used, because they are simple and applicable to numbers of any size. The rules for 4, 6, 8, and 10 are also useful, especially when combined with the others.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FUNDAMENTAL THEOREM OF ARITHMETIC & PRIME FACTORIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Fundamental Theorem of Arithmetic:
Every composite natural number can be expressed as a product of prime numbers in a unique way (disregarding the order of the factors).

The Fundamental Theorem of Arithmetic is one of the most important results in all of mathematics. It says that prime factorization is unique: every composite number has exactly one prime factorization, apart from the order in which the primes are written. For example, 12 = 2 × 2 × 3, and there is no other way to factor 12 into primes (ignoring the order of the factors). This uniqueness is what makes primes the "building blocks" of arithmetic just as every molecule is composed of a unique combination of atoms, every composite number is composed of a unique combination of primes.

The theorem has two parts: existence and uniqueness. Existence says that every composite number can be factored into primes. This is proved by strong induction: if a number is prime, it is its own factorization; if it is composite, it can be written as a product of two smaller numbers, and each of those can be factored into primes (by the induction hypothesis). Uniqueness says that there is only one way to do this. This is the harder part to prove, and it relies on Euclid's lemma: if a prime p divides a product ab, then p divides a or p divides b. From this, it follows that if two prime factorizations of the same number exist, they must contain the same primes. The proof is elegant and is one of the highlights of elementary number theory.

Methods for Prime Factorization:
1. Factor Tree: Repeatedly split the number into any two factors until all branches end in prime numbers.
2. Upside-Down Division (Ladder Method): Repeatedly divide by the smallest prime factor until the quotient is 1.

The factor tree method is the most intuitive way to find the prime factorization of a number. You start by splitting the number into any two factors, then split each factor into two more factors, and so on, until all the "leaves" of the tree are prime numbers. The prime numbers at the leaves, when multiplied together, give the original number. The beauty of the factor tree is that it does not matter which factors you choose at each step the final set of primes will always be the same, by the Fundamental Theorem of Arithmetic. This is a consequence of uniqueness: no matter how you factor the number, you will always end up with the same primes.

The ladder method (also called upside-down division) is a more systematic approach. You repeatedly divide the number by the smallest prime factor that goes into it, writing the prime on the left and the quotient below. You continue until the quotient is 1. The primes on the left, when multiplied together, give the original number. The ladder method is often faster than the factor tree because it always starts with the smallest prime, which reduces the number quickly. It is especially useful for large numbers, where the factor tree can have many branches.

Worked Example 1: Find the prime factorization of 180.
Using the ladder method:
  2 | 180
  2 |  90
  3 |  45
  3 |  15
  5 |   5
        1
So, 180 = 2 × 2 × 3 × 3 × 5 = 2² × 3² × 5.

This example shows the ladder method in action. We start by dividing 180 by 2 (the smallest prime), getting 90. We divide 90 by 2 again, getting 45. Now 45 is not divisible by 2, so we move to the next prime, 3. We divide 45 by 3, getting 15. We divide 15 by 3 again, getting 5. Now 5 is not divisible by 3, so we move to the next prime, 5. We divide 5 by 5, getting 1. The process stops because we have reached 1. The primes on the left are 2, 2, 3, 3, 5, so 180 = 2² × 3² × 5. We can check this by multiplying: 2 × 2 = 4, 3 × 3 = 9, 4 × 9 = 36, 36 × 5 = 180. The factorization is correct.

The prime factorization is often written using exponents to group repeated primes. For example, 180 = 2² × 3² × 5. This form is more compact and easier to read, and it is especially useful when computing GCF and LCM, because you can compare the exponents directly. The exponent of each prime tells you how many times that prime appears in the factorization. For example, the exponent of 2 is 2, the exponent of 3 is 2, and the exponent of 5 is 1. When a prime does not appear in the factorization, its exponent is 0.

Prime factorization is useful for many purposes beyond GCF and LCM. It is used in cryptography (the RSA algorithm relies on the difficulty of factoring large numbers into primes), in computer science (hash functions, error-correcting codes), and in pure mathematics (number theory, algebra). It is also useful for simplifying fractions: to reduce a fraction to lowest terms, you divide the numerator and denominator by their GCF, which can be found from their prime factorizations. And it is useful for finding square roots: if a number is a perfect square, its prime factorization has all even exponents, which makes it easy to find the square root. For example, 180 = 2² × 3² × 5, so √180 = 2 × 3 × √5 = 6√5. This kind of manipulation is common in algebra and calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. GREATEST COMMON FACTOR (GCF) AND LEAST COMMON MULTIPLE (LCM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Greatest Common Factor (GCF) [or GCD]: The largest natural number that divides each of the given numbers without a remainder.
  Using Prime Factorization: Take the product of all common prime factors raised to the LOWEST power they appear in any of the factorizations.

The GCF is the largest number that "fits into" all the given numbers evenly. It is useful for simplifying fractions: to reduce a/b to lowest terms, divide both a and b by GCF(a, b). It is also useful for factoring algebraic expressions: to factor 12x + 18, you first find GCF(12, 18) = 6, then write 6(2x + 3). The GCF is the "greatest common divisor" in the sense that every other common divisor divides it. This maximality property is what makes the GCF unique and useful.

The prime factorization method for finding the GCF is straightforward: factor each number into primes, identify the primes that appear in all factorizations (the common primes), and for each common prime, take the smallest exponent that appears. The product of these primes raised to their smallest exponents is the GCF. The reason for taking the smallest exponent is that the GCF must divide each number, so it cannot contain more copies of a prime than any of the numbers do. For example, if one number has 2³ and another has 2², the GCF can have at most 2², because 2³ does not divide the second number.

• Least Common Multiple (LCM): The smallest natural number that is a multiple of each of the given numbers.
  Using Prime Factorization: Take the product of ALL prime factors that appear in any factorization, raised to the HIGHEST power they appear.

The LCM is the smallest number that all the given numbers "fit into" evenly. It is useful for finding common denominators when adding or subtracting fractions: the LCM of the denominators is the least common denominator. It is also useful for solving problems involving periodic events: if one event happens every 8 minutes and another every 14 minutes, they will next happen together after LCM(8, 14) = 56 minutes. The LCM is the "least common multiple" in the sense that every other common multiple is a multiple of it. This minimality property is what makes the LCM unique and useful.

The prime factorization method for finding the LCM is the dual of the GCF method: factor each number into primes, identify all primes that appear in any factorization (the union of the prime sets), and for each prime, take the largest exponent that appears. The product of these primes raised to their largest exponents is the LCM. The reason for taking the largest exponent is that the LCM must be a multiple of each number, so it must contain at least as many copies of each prime as any of the numbers do. For example, if one number has 2³ and another has 2², the LCM must have at least 2³, because the LCM must be a multiple of the first number.

Worked Example 2: Find the GCF and LCM of 24 and 36.
Step 1: Prime factorize each number.
  24 = 2³ × 3¹
  36 = 2² × 3²
Step 2: Find GCF (common primes, lowest exponents).
  GCF(24, 36) = 2² × 3¹ = 4 × 3 = 12.
Step 3: Find LCM (all primes, highest exponents).
  LCM(24, 36) = 2³ × 3² = 8 × 9 = 72.

This example illustrates the entire process. First, we factor both numbers into primes: 24 = 2³ × 3¹ and 36 = 2² × 3². Then we find the GCF by taking the common primes (2 and 3) with the lowest exponents (2² and 3¹), giving 12. Then we find the LCM by taking all primes (2 and 3) with the highest exponents (2³ and 3²), giving 72. The results are consistent with the identity GCF × LCM = a × b, which we will discuss next.

Useful Identity: For any two positive integers a and b,
  GCF(a, b) × LCM(a, b) = a × b.
Check: 12 × 72 = 864, and 24 × 36 = 864.

This identity is a beautiful relationship between the GCF and LCM. It says that the product of the GCF and LCM of two numbers equals the product of the numbers themselves. The reason is that the GCF captures the "overlap" in the prime factorizations (the common primes with the lowest exponents), while the LCM captures the "union" (all primes with the highest exponents). When you multiply the GCF and LCM, each prime's contribution is (lowest exponent) + (highest exponent), which equals the sum of the exponents in the two numbers. So the product of the GCF and LCM equals the product of the two numbers. This identity is useful for finding one of the GCF or LCM when the other is known, and it provides a nice check on your work.

The identity GCF × LCM = a × b holds for any two positive integers, not just for the example above. It is a general theorem that can be proved using prime factorization. The proof is straightforward: write a and b in prime factorization form, and use the fact that the exponent of each prime in the GCF is the minimum of its exponents in a and b, while the exponent in the LCM is the maximum. The sum of the minimum and maximum is the sum of the two exponents, which is exactly the exponent in a × b. So the product of the GCF and LCM equals a × b. This is a nice example of how prime factorization can be used to prove general theorems about numbers.

The GCF and LCM have many applications in mathematics and everyday life. In arithmetic, they are used to simplify fractions and find common denominators. In algebra, they are used to factor polynomials and simplify rational expressions. In number theory, they are used to study the structure of integers and to prove theorems like the Fundamental Theorem of Arithmetic. In everyday life, they are used to solve problems involving periodic events, such as "When will two buses next arrive at the same time?" or "How many tiles of the largest possible size can tile a rectangular floor?" These applications show that the GCF and LCM are not just abstract mathematical concepts they are practical tools for solving real-world problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Primes have exactly 2 factors (1 and themselves); composites have more than 2; 1 is neither. This classification is the foundation of number theory. Every natural number greater than 1 is either prime or composite, and the distinction is based on the number of factors.

• 2 is the smallest and only even prime number. All other even numbers are composite because they are divisible by 2. This makes 2 a special case in many proofs and arguments.

• Every composite number has a unique prime factorization. This is the Fundamental Theorem of Arithmetic. The uniqueness is what makes primes the "building blocks" of arithmetic every composite number can be built from primes in exactly one way.

• GCF uses common primes with the smallest exponents; LCM uses all primes with the largest exponents. These rules follow from the definitions of GCF and LCM and from the properties of prime factorization. The identity GCF × LCM = a × b provides a useful check on your work.

• Divisibility rules are shortcuts for testing whether a number is divisible by small primes. The rules for 2, 3, 5, and 9 are the most commonly used, but the rules for 4, 6, 8, and 10 are also useful in certain contexts. Understanding why the rules work deepens your understanding of place value and modular arithmetic.

• Prime factorization is useful for simplifying fractions, finding common denominators, simplifying radicals, and solving problems in number theory and cryptography. It is one of the most powerful tools in elementary mathematics.

• The classification of a number as prime or composite has important implications in many areas of mathematics and its applications. Primes are used in cryptography, computer science, and number theory; composites are used in algebra, arithmetic, and everyday problem-solving.

• The study of prime numbers is one of the oldest and most active areas of mathematics. Questions like "Are there infinitely many primes?" (yes, proved by Euclid) and "Are there infinitely many twin primes?" (unknown) have fascinated mathematicians for centuries. Understanding the basics of primes is the first step toward appreciating the richness of number theory.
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