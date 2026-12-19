// filename: rational-numbers.ts

const topic = {
  id: "rational-numbers",
  title: "Rational Numbers",
  summary:
    "Define rational numbers as ratios of integers, convert between fractions and decimals, and perform arithmetic operations with fractions.",
  details: `
When we divide one integer by another, the result is not always an integer. Rational numbers fill in the gaps between integers on the number line and allow us to represent parts of a whole, ratios, and exact measurements. The word "rational" comes from "ratio" a rational number is, by definition, a ratio of two integers. This is one of the most important number systems in mathematics, sitting between the integers and the real numbers in the hierarchy of number sets. Rational numbers are the numbers you use every day when you split a bill, measure ingredients in a recipe, or calculate a discount. They are also the foundation for algebra, where expressions like x/2 and 3/(x+1) are rational expressions built from rational numbers. Understanding rational numbers their definitions, their decimal representations, and the rules for arithmetic with fractions is essential for almost every branch of mathematics. This topic covers the definition and forms of rational numbers, the two-way conversion between fractions and decimals, simplification and comparison, the four arithmetic operations, and the surprising density property that distinguishes rational numbers from integers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION AND FORMS OF RATIONAL NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A rational number is any number that can be written as a fraction p/q, where p and q are integers and q ≠ 0.
  Q = { p/q | p, q ∈ Z, q ≠ 0 }

The definition has several important parts. First, p and q must be integers they can be positive, negative, or zero. Second, q cannot be zero, because division by zero is undefined. Third, the fraction p/q is not required to be in lowest terms any representation counts. For example, 1/2, 2/4, 3/6, and -5/-10 are all representations of the same rational number. The set of all rational numbers is denoted by the symbol Q, which comes from the word "quotient." This symbol is used throughout mathematics to refer to the rational numbers as a number system.

The condition q ≠ 0 is essential because division by zero is not defined. If q were allowed to be zero, expressions like 1/0 would be meaningless. In the formal definition of rational numbers, the exclusion of zero from the denominator is what makes the concept well-defined. This is a subtle but important point: the rational numbers are not just "any fraction" they are fractions with nonzero integer denominators. This restriction ensures that every rational number has a well-defined value and behaves consistently under arithmetic operations.

Note: Every integer n is rational because n = n/1.

This observation shows that the integers are a subset of the rational numbers. Every integer can be written as a fraction with denominator 1, so every integer is rational. For example, 5 = 5/1, -3 = -3/1, and 0 = 0/1. This means the rational numbers are an extension of the integers they include all the integers plus all the fractions in between. The relationship between the number systems can be summarized as: N ⊂ W ⊂ Z ⊂ Q ⊂ R, where N is the natural numbers, W is the whole numbers, Z is the integers, Q is the rational numbers, and R is the real numbers. Each set is contained in the next, and the rational numbers occupy a central position in this hierarchy.

Decimal Representations of Rational Numbers:
Every rational number has a decimal form that either:
1. Terminates (ends): e.g., 3/4 = 0.75,  7/8 = 0.875
2. Repeats in a fixed pattern: e.g., 1/3 = 0.333... = 0.3̄,  5/11 = 0.4545... = 0.4̄5̄

The decimal representation of a rational number is always either terminating or repeating there is no third possibility. This is a fundamental theorem about rational numbers, and it distinguishes them from irrational numbers, whose decimal expansions are non-terminating and non-repeating. The reason rational numbers have this property is that when you divide p by q, the long division process can only produce q different remainders (0 through q - 1). If the remainder ever becomes 0, the decimal terminates. If the remainder repeats, the decimal repeats. Since there are only q possible remainders, the process must either terminate or repeat within q steps. This is a beautiful argument that connects the arithmetic of fractions to the structure of decimal expansions.

The notation for repeating decimals uses a bar over the repeating block. For example, 0.333... is written as 0.3̄, and 0.4545... is written as 0.4̄5̄. The bar indicates which digits repeat. If the repeating block has more than one digit, the bar extends over the entire block. For example, 0.123123123... is written as 0.1̄2̄3̄. This notation is compact and precise, and it is used throughout mathematics to represent repeating decimals.

Terminating decimals are a special case of repeating decimals where the repeating block is 0. For example, 0.75 = 0.75000... = 0.750̄. So technically, every rational number has a repeating decimal expansion some just repeat 0. This observation unifies the two cases: every rational number has a decimal expansion that eventually repeats, whether it repeats 0 (terminating) or some other pattern (repeating). This is another way of saying that rational numbers are exactly the numbers with eventually repeating decimal expansions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONVERTING BETWEEN FRACTIONS AND DECIMALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Converting between fractions and decimals is a fundamental skill in working with rational numbers. The two directions fraction to decimal and decimal to fraction use different techniques, and each has its own subtleties. Mastering both directions gives you flexibility in choosing the representation that is most convenient for a given problem.

Fraction → Decimal: Divide the numerator by the denominator.
  Example: 3/8 = 3 ÷ 8 = 0.375.

The fraction-to-decimal conversion is straightforward: you perform the division indicated by the fraction. For 3/8, you divide 3 by 8 using long division: 8 goes into 3 zero times (so the decimal starts with 0.), then 8 goes into 30 three times (giving 0.3 with remainder 6), then 8 goes into 60 seven times (giving 0.37 with remainder 4), then 8 goes into 40 five times (giving 0.375 with remainder 0). The result is 0.375, a terminating decimal. This process works for any fraction, and it always produces either a terminating or repeating decimal, as we discussed earlier.

Terminating Decimal → Fraction: Use place value and simplify.
  Example: 0.35 = 35/100 = 7/20.

The decimal-to-fraction conversion for terminating decimals is based on place value. The decimal 0.35 means 35 hundredths, so it can be written as 35/100. Then you simplify by dividing the numerator and denominator by their greatest common factor. In this example, GCF(35, 100) = 5, so 35/100 = 7/20. The number of decimal places determines the power of 10 in the denominator: one decimal place gives tenths (denominator 10), two decimal places give hundredths (denominator 100), three decimal places give thousandths (denominator 1000), and so on. This method works for any terminating decimal and is one of the most useful skills in arithmetic.

The simplification step is important because the fraction 35/100 is not in lowest terms both numerator and denominator are divisible by 5. Dividing by the GCF gives 7/20, which is the simplest form. A fraction is in lowest terms when the numerator and denominator have no common factors other than 1. This is the standard form for fractions, and it is what is usually expected in mathematical answers. Simplifying fractions is not just a matter of style it makes the fraction easier to work with in subsequent calculations, and it reveals the underlying relationship between the numerator and denominator.

Repeating Decimal → Fraction (Algebraic Method):
Worked Example 1: Convert x = 0.272727... to a simplified fraction.
  Step 1: Let x = 0.272727...
  Step 2: Multiply by 100 (since 2 digits repeat): 100x = 27.272727...
  Step 3: Subtract the original equation:
    100x - x = 27.272727... - 0.272727...
         99x = 27
  Step 4: Solve for x: x = 27/99 = 3/11.

The algebraic method for converting repeating decimals to fractions is one of the most elegant techniques in elementary mathematics. The idea is to use the repeating pattern to eliminate the infinite decimal tail. By multiplying the number by a power of 10 equal to the length of the repeating block, you shift the decimal point so that the repeating parts align. Then subtracting the original equation from the shifted equation cancels the repeating parts, leaving a simple equation that can be solved for the fraction.

In the example, the repeating block is "27" (two digits), so we multiply by 100 to shift the decimal point two places. This gives 100x = 27.272727..., while the original equation is x = 0.272727.... Subtracting the second from the first eliminates the repeating decimal tail: 100x - x = 27, so 99x = 27. Solving for x gives x = 27/99, which simplifies to 3/11 (dividing both numerator and denominator by 9). The result is a fraction in lowest terms, which is the standard form.

This method works for any repeating decimal. The key is to choose the multiplier correctly: if the repeating block has k digits, multiply by 10^k. If there is a non-repeating part before the repeating block (like in 0.123333...), you need to multiply by an additional power of 10 to shift the decimal point past the non-repeating part, then subtract. The general procedure is: (1) let x be the decimal, (2) multiply by 10^k where k is the number of digits in the repeating block, (3) subtract the original equation, (4) solve for x, (5) simplify the fraction. This method is reliable and works for any repeating decimal, no matter how long the repeating block is.

The fact that every repeating decimal can be converted to a fraction is another confirmation that rational numbers are exactly the numbers with terminating or repeating decimal expansions. This connection between fractions and decimals is one of the most important ideas in the study of rational numbers it shows that the two representations are just different ways of looking at the same underlying mathematical objects.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SIMPLIFYING AND COMPARING FRACTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Simplifying and comparing fractions are two of the most basic skills in working with rational numbers. Simplifying a fraction means writing it in lowest terms, which makes it easier to work with and easier to compare with other fractions. Comparing fractions means determining which is larger or whether they are equal, which is essential for solving equations and inequalities involving rational numbers.

• Fundamental Principle of Fractions: (a × c) / (b × c) = a / b (for b ≠ 0, c ≠ 0).

The Fundamental Principle of Fractions says that multiplying the numerator and denominator of a fraction by the same nonzero number does not change the value of the fraction. This is the basis for simplifying fractions and for finding common denominators. For example, 2/3 = (2 × 4)/(3 × 4) = 8/12, and 8/12 = (8 ÷ 4)/(12 ÷ 4) = 2/3. The principle works in both directions: you can multiply to get an equivalent fraction, or divide to simplify. This is why fractions can have many different representations they are all the same number, just written differently.

The condition c ≠ 0 is important because multiplying by 0 would give 0/0, which is undefined. The condition b ≠ 0 is also important because the denominator of a fraction cannot be zero. These restrictions ensure that the Fundamental Principle of Fractions is well-defined. In practice, you apply the principle with c being a common factor of the numerator and denominator, which is how you simplify fractions.

• A fraction a/b is in lowest terms (simplest form) when GCF(a, b) = 1.

A fraction is in lowest terms when the numerator and denominator have no common factors other than 1. For example, 3/4 is in lowest terms because GCF(3, 4) = 1, but 6/8 is not in lowest terms because GCF(6, 8) = 2. To simplify 6/8, you divide both numerator and denominator by 2 to get 3/4. This process is called "reducing" the fraction, and the result is the simplest form of the fraction. Writing fractions in lowest terms is a standard convention in mathematics it makes the fraction easier to read and compare, and it reveals the underlying relationship between the numerator and denominator.

The process of simplifying a fraction can be done in one step (divide by the GCF) or in multiple steps (divide by any common factor, then repeat). For example, to simplify 24/36, you could divide by 12 directly (since GCF(24, 36) = 12) to get 2/3, or you could divide by 6 to get 4/6, then divide by 2 to get 2/3. Both methods give the same result, but the one-step method is faster and less prone to errors. The key is to find the GCF of the numerator and denominator, which can be done using prime factorization or the Euclidean algorithm.

• Cross-Multiplication for Equality/Inequality (with positive denominators b, d > 0):
  a/b = c/d  if and only if  a × d = b × c.
  a/b < c/d  if and only if  a × d < b × c.

Cross-multiplication is a powerful technique for comparing fractions without finding a common denominator. The idea is to multiply the numerator of one fraction by the denominator of the other, and vice versa, then compare the products. If the products are equal, the fractions are equal; if one product is larger, the corresponding fraction is larger. For example, to compare 2/3 and 3/5, you compute 2 × 5 = 10 and 3 × 3 = 9. Since 10 > 9, you conclude that 2/3 > 3/5. This method works because multiplying both sides of the comparison by the positive denominators preserves the inequality, and the result is an integer comparison that is easy to evaluate.

The condition b, d > 0 is important because cross-multiplication assumes that the denominators are positive. If a denominator is negative, you need to be careful with the direction of the inequality multiplying by a negative number reverses the inequality. In practice, it is usually easiest to rewrite fractions with positive denominators before cross-multiplying, so you do not have to worry about this subtlety. For example, -2/3 can be written as 2/(-3), but for comparison purposes, it is usually better to keep the negative sign in the numerator and make the denominator positive.

Cross-multiplication is more efficient than finding a common denominator for comparing two fractions, because it avoids the need to compute the LCM. It is especially useful when the fractions have large denominators, where finding the LCM would be tedious. However, for adding or subtracting fractions, you do need a common denominator, so cross-multiplication is only useful for comparison and equality testing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. OPERATIONS WITH RATIONAL NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The four arithmetic operations addition, subtraction, multiplication, and division have specific rules for rational numbers. These rules are more involved than the rules for integers, because fractions require common denominators for addition and subtraction, and reciprocals for division. But once you master the rules, working with rational numbers is just as systematic as working with integers.

1. Addition and Subtraction:
   • Same Denominator: a/c ± b/c = (a ± b)/c

When two fractions have the same denominator, adding or subtracting them is straightforward: you simply add or subtract the numerators and keep the denominator. For example, 3/7 + 2/7 = 5/7, and 5/8 - 2/8 = 3/8. The reason this works is that both fractions represent parts of the same whole (the denominator), so you can combine the parts directly. This is the simplest case of fraction addition and subtraction, and it is the basis for the more general case with different denominators.

   • Different Denominators: Find the Least Common Denominator (LCD = LCM of denominators), rewrite as equivalent fractions, then add or subtract numerators.
     a/b ± c/d = (ad ± bc) / bd

When the denominators are different, you need to find a common denominator before you can add or subtract. The least common denominator (LCD) is the LCM of the denominators, and it is the smallest number that both denominators divide evenly. Once you have the LCD, you rewrite each fraction as an equivalent fraction with the LCD as the denominator, then add or subtract the numerators. For example, to add 2/3 and 1/4, the LCD is 12, so 2/3 = 8/12 and 1/4 = 3/12, giving 8/12 + 3/12 = 11/12. This process is more involved than the same-denominator case, but it is systematic and reliable.

The formula a/b ± c/d = (ad ± bc)/bd is a shortcut that works for any two fractions, but it often produces a result that is not in lowest terms. For example, 2/3 + 1/4 = (2 × 4 + 1 × 3)/(3 × 4) = (8 + 3)/12 = 11/12. This formula is useful for small denominators, but for larger denominators, it is usually better to find the LCD and work step by step, to avoid large numbers and unnecessary simplification.

2. Multiplication:
   Multiply numerators together and denominators together (cross-cancel common factors first when possible):
     (a/b) × (c/d) = (ac) / (bd)

Multiplication of fractions is actually simpler than addition you just multiply the numerators and multiply the denominators. There is no need for a common denominator. For example, 2/3 × 4/5 = (2 × 4)/(3 × 5) = 8/15. The result is often not in lowest terms, so you may need to simplify at the end. To make the simplification easier, you can cross-cancel common factors before multiplying. For example, in 4/9 × 3/10, you can cancel the 4 and 10 (dividing both by 2) and the 3 and 9 (dividing both by 3), giving 2/3 × 1/5 = 2/15. Cross-canceling is a useful technique for keeping the numbers small and avoiding large products.

The reason multiplication of fractions works this way is that multiplying by a fraction is equivalent to multiplying by the numerator and dividing by the denominator. For example, 2/3 × 4/5 means "take 4/5 of 2/3," which is (2 × 4)/(3 × 5). This interpretation is useful for understanding fraction multiplication in real-world contexts, such as finding a fraction of a quantity.

3. Division:
   Multiply by the reciprocal of the divisor ("Keep, Change, Flip"):
     (a/b) ÷ (c/d) = (a/b) × (d/c) = (ad) / (bc),  where c ≠ 0.

Division of fractions is equivalent to multiplying by the reciprocal of the divisor. The reciprocal of c/d is d/c (swap the numerator and denominator), and dividing by a fraction is the same as multiplying by its reciprocal. The mnemonic "Keep, Change, Flip" captures this: keep the first fraction, change the division sign to multiplication, and flip the second fraction (use its reciprocal). For example, 2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6. The result is the same as if you had computed (2 × 5)/(3 × 4) directly, but the "Keep, Change, Flip" method is easier to remember and apply.

The condition c ≠ 0 is important because you cannot divide by zero. If c = 0, the divisor is zero, and the expression is undefined. This is the same restriction as in the definition of rational numbers the denominator of any fraction must be nonzero. In practice, when dividing fractions, you should always check that the divisor is not zero before applying the rule.

Worked Example 2: Evaluate (2/3 + 1/4) ÷ (5/6).
  Step 1: Add inside parentheses (LCD of 3 and 4 is 12):
    2/3 + 1/4 = 8/12 + 3/12 = 11/12.
  Step 2: Divide by 5/6 (multiply by reciprocal 6/5):
    (11/12) × (6/5) = 66/60 = 11/10 (or 1 1/10).

This example combines all four operations in a single expression. First, we perform the addition inside the parentheses, using the LCD to combine the fractions. Then we perform the division by multiplying by the reciprocal. The result is 66/60, which simplifies to 11/10 (dividing both numerator and denominator by 6). The final answer can be written as an improper fraction (11/10) or as a mixed number (1 1/10). Both forms are correct, and the choice depends on the context improper fractions are often preferred in algebra, while mixed numbers are more intuitive in everyday contexts.

The example illustrates the importance of following the order of operations: parentheses first, then multiplication and division from left to right, then addition and subtraction from left to right. This is the same order of operations you learned for integers, applied to fractions. The key difference is that fractions require special procedures for addition and subtraction (common denominators) and for division (multiplying by the reciprocal). Once you master these procedures, the order of operations applies uniformly to all rational expressions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. DENSITY PROPERTY OF RATIONAL NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Between any two distinct rational numbers, there is always another rational number (for instance, their average (a + b)/2). Therefore, there are infinitely many rational numbers between any two rational numbers.

The density property is one of the most surprising and important features of the rational numbers. It says that no matter how close two rational numbers are, there is always another rational number between them. For example, between 1/3 and 1/2, there is 5/12 (their average). Between 1/3 and 5/12, there is 3/8. Between 1/3 and 3/8, there is 17/48. This process can be repeated indefinitely, producing an infinite sequence of rational numbers between any two given rational numbers.

The proof of the density property is simple: if a and b are distinct rational numbers with a < b, then their average (a + b)/2 is also a rational number (since the sum and product of rational numbers are rational), and it satisfies a < (a + b)/2 < b. So there is always at least one rational number between any two distinct rational numbers. By repeating this process, you can generate infinitely many rational numbers between any two given rational numbers. This is why the rational numbers are said to be "dense" in the real number line they are packed so tightly that there are no gaps between them.

The density property distinguishes the rational numbers from the integers. The integers are discrete between 2 and 3 there are no other integers. But the rational numbers are dense between any two rational numbers there are infinitely many others. This is one of the key differences between discrete and continuous number systems, and it is the reason rational numbers are used to model continuous quantities like length, time, and temperature. Even though the rational numbers have "gaps" (the irrational numbers), they are so densely packed that they can approximate any real number to any desired degree of accuracy.

The density property also has implications for the decimal representation of rational numbers. Since there are infinitely many rational numbers between any two, there is no "next" rational number after a given one you cannot list the rational numbers in order like you can with the integers. This is why the rational numbers are sometimes said to be "countably infinite" but "densely ordered" there are countably many of them, but they are packed densely on the number line. This combination of countability and density is one of the most fascinating aspects of the rational numbers, and it is a key part of the mathematical theory of infinity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Rational numbers are ratios p/q of integers with q ≠ 0. This is the definition of rational numbers, and it is the foundation for everything in this topic. Every integer is rational (since n = n/1), and the rational numbers form a number system that sits between the integers and the real numbers.

• Their decimals always terminate or repeat. This is a fundamental property of rational numbers. Terminating decimals (like 0.75) and repeating decimals (like 0.333...) are the two possible forms. Irrational numbers, by contrast, have non-terminating, non-repeating decimals.

• Addition/subtraction requires a common denominator; multiplication goes straight across; division multiplies by the reciprocal. These are the four basic operations for rational numbers. Each has its own rule, and mastering them is essential for working with fractions in algebra, science, and everyday life.

• Fractions should be simplified to lowest terms by dividing by the GCF. This is a standard convention in mathematics it makes fractions easier to read and compare, and it reveals the underlying relationship between the numerator and denominator.

• Cross-multiplication is an efficient way to compare fractions. It avoids the need to find a common denominator, and it works for any two fractions with positive denominators. The method is based on the Fundamental Principle of Fractions and is a useful shortcut in many contexts.

• Repeating decimals can be converted to fractions using the algebraic method. The method involves multiplying by a power of 10 to shift the decimal point, subtracting to eliminate the repeating part, and solving for the fraction. This technique works for any repeating decimal and is a beautiful application of algebra to arithmetic.

• Rational numbers are dense: between any two distinct rational numbers, there is always another rational number. This property distinguishes rational numbers from integers and is the reason rational numbers are used to model continuous quantities. The density property also implies that there are infinitely many rational numbers between any two given rational numbers.

• The relationship between number systems is N ⊂ W ⊂ Z ⊂ Q ⊂ R. Each set is contained in the next, and the rational numbers occupy a central position in this hierarchy. Understanding this hierarchy is essential for understanding the structure of the real number system.

• Rational numbers are used throughout mathematics and its applications in algebra (rational expressions), in geometry (ratios and proportions), in probability (odds and probabilities), in finance (interest rates and discounts), and in everyday life (measurements, recipes, and splitting bills). Mastering rational numbers is essential for further study in mathematics and its applications.
`,
  examples: [
    "Simplify 24/36: divide numerator and denominator by GCF(24, 36) = 12 to get 2/3.",
    "Add 5/6 + 3/8: LCD is 24, so 20/24 + 9/24 = 29/24.",
    "Multiply (4/9) × (3/10) = 12/90 = 2/15.",
    "Divide (7/8) ÷ (14/15) = (7/8) × (15/14) = 15/16.",
    "Convert 0.6̄ to a fraction: x = 0.666..., 10x - x = 6, so 9x = 6 → x = 2/3.",
    "Find a rational number between 1/3 and 1/2: Average = (1/3 + 1/2)/2 = (5/6)/2 = 5/12.",
  ],
};

export default topic;