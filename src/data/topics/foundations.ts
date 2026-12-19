const topic = {
  id: "foundations",
  title: "Foundations & Prerequisites",
  summary:
    "Core arithmetic and algebra skills: expressions, real/complex numbers, coordinate geometry, functions, basic proof techniques and notation.",
  details: `
Foundations & Prerequisites are the basic mathematical concepts and skills that students need to understand before studying Linear Algebra. They are called "foundations" because they serve as the building blocks for more advanced mathematical ideas. Linear Algebra involves equations, vectors, matrices, functions, and transformations, so having a good understanding of basic mathematics makes these topics much easier to learn.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. BASIC ARITHMETIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Arithmetic is the most fundamental branch of mathematics. It deals with the four basic operations addition, subtraction, multiplication, and division applied to numbers, including integers, fractions, decimals, and negative numbers. A strong command of arithmetic is essential for Linear Algebra because every matrix computation, whether it be addition, multiplication, or determinant evaluation, ultimately relies on these elementary operations. Without automatic recall of arithmetic facts, students can become bogged down in tedious calculations and miss the underlying structure. Moreover, arithmetic fluency enables you to check your work quickly and develop numerical intuition. In Linear Algebra, you will often handle large numbers, fractions, and decimals; being comfortable with arithmetic ensures you can focus on the concepts rather than struggling with the numbers themselves.

Example: Before solving a matrix operation such as:

  [2  3]   [1  2]   [3  5]
  [4  5] + [3  4] = [7  9]

a student must already understand how to add numbers correctly.

Key skills to have automatic:

  • Order of operations (PEMDAS/BODMAS): parentheses, exponents, multiplication/division, addition/subtraction, left to right.
  • Signed numbers: (-3)(-4) = 12, and -3 + 4 = 1.
  • Fractions: a/b + c/d = (ad + bc)/(bd), and (a/b)/(c/d) = (ad)/(bc).
  • Percentages, ratios, and proportions, which appear in scaling and applications.
  • Estimation and sanity-checking: is this answer plausible?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. ALGEBRA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Algebra extends arithmetic by introducing variables symbols that stand for unknown numbers and teaching us how to manipulate expressions and equations. Skills such as expanding brackets, factoring, collecting like terms, and solving linear and quadratic equations are used repeatedly in Linear Algebra. For example, when you compute the determinant of a 2×2 matrix, you are performing algebraic multiplication and subtraction. When you solve a system of linear equations, you are essentially solving multiple algebraic equations simultaneously. Furthermore, abstract algebra concepts like vector spaces and linear transformations rely on algebraic structures. A solid grounding in algebra ensures that you can manipulate symbolic expressions with confidence, which is crucial when deriving formulas or performing symbolic computations in more advanced topics.

Example: Consider the equation:

  2x + 5 = 15

To solve it, we subtract 5 from both sides and then divide by 2:

  2x = 10
  x = 5

This basic process of manipulating equations becomes very important when solving systems of linear equations using Linear Algebra methods.

Core algebra moves:

  • Expanding: (x + 2)(x - 3) = x² - x - 6
  • Factoring: x² - x - 6 = (x + 2)(x - 3)
  • Collecting like terms: 3x + 4y - x + 2y = 2x + 6y
  • Solving a linear equation: isolate the variable by inverse operations
  • Solving a quadratic: factor, complete the square, or use the quadratic formula

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SYSTEMS OF EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A system of equations consists of two or more equations that share the same variables, and the solution is the set of values that satisfy all equations simultaneously. This is the direct precursor to Linear Algebra, where systems are represented compactly using matrices. Understanding how to solve simple systems by substitution or elimination gives you intuition for the more general methods (like Gaussian elimination) that you will learn later. Moreover, the concepts of consistency, uniqueness, and the number of solutions core to Linear Algebra are first encountered here. Systems of equations appear in countless applications, from economics to engineering, so mastering them is not only a prerequisite but also a valuable skill in its own right.

Example:

  2x + y = 5
  x - y = 1

The goal is to find values of x and y that satisfy both equations.

Solution: x = 2, y = 1

Later in Linear Algebra, this same type of problem can be represented using a matrix and solved using methods such as Gaussian elimination.

The three possible outcomes of a linear system:

  • Exactly one solution (consistent and independent)
  • Infinitely many solutions (consistent and dependent)
  • No solution (inconsistent)

These three cases reappear later as the rank and nullity story of matrices.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A function is a rule that assigns to each input exactly one output. In Linear Algebra, we encounter linear transformations, which are special kinds of functions that map vectors to vectors while preserving addition and scalar multiplication. Understanding functions, especially the concepts of domain, codomain, range, and inverse, is crucial because transformations are the central objects of study. Moreover, the notation f(x) = y becomes A v = w in matrix form. Additionally, the composition of functions mirrors matrix multiplication. A deep appreciation of functions helps you grasp why matrices act the way they do and how they can represent geometric operations like rotations, reflections, and projections.

Example: If f(x) = 2x + 3, then when x = 4:

  f(4) = 2(4) + 3 = 11

Vocabulary to know:

  • Domain: the set of allowed inputs.
  • Codomain: the set the outputs are declared to live in.
  • Range (image): the set of outputs actually produced.
  • Inverse function: f⁻¹ undoes f, when it exists.
  • Composition: (f ∘ g)(x) = f(g(x)), the analogue of matrix multiplication AB.

A linear transformation is a function T with two properties:

  • Additivity: T(u + v) = T(u) + T(v)
  • Homogeneity: T(cu) = c T(u)

These two properties are exactly what matrix multiplication satisfies, which is why matrices and linear maps are the same idea in two languages.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COORDINATE GEOMETRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Coordinate geometry, also known as analytic geometry, bridges algebra and geometry by representing geometric objects with coordinates. This is the foundation for vectors, which are the basic building blocks of Linear Algebra. Points, lines, planes, and higher-dimensional spaces are all described using coordinates. The slope of a line, the distance between points, and the equation of a circle all translate directly into vector operations like dot products and norms. Visualising matrices as transformations of the coordinate plane becomes much easier when you are already comfortable with plotting points and interpreting graphs. Furthermore, the concept of linear independence and bases can be understood geometrically as directions in space.

Example: The points (2,3) and (4,7) can be used to determine the slope of a line:

  m = (7 - 3) / (4 - 2) = 4 / 2 = 2

Useful formulas:

  • Distance between points: d = √((x₂ - x₁)² + (y₂ - y₁)²)
  • Midpoint: ((x₁ + x₂)/2, (y₁ + y₂)/2)
  • Line: y = mx + b, or ax + by = c
  • Circle: (x - h)² + (y - k)² = r²

The distance formula is really just the norm of the difference vector, and the line equation ax + by = c is really just a dot product equation. Seeing that connection early makes vectors feel natural rather than new.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. BASIC GEOMETRY & TRIGONOMETRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Geometry provides the language for describing shapes, angles, distances, and area, while trigonometry relates angles to side lengths in triangles. In Linear Algebra, these concepts appear when dealing with vectors: the magnitude of a vector is a distance, the angle between two vectors is found using the dot product (which involves cosine), and rotations are expressed using sine and cosine. Moreover, orthogonality and projections are geometric ideas that are central to many algorithms, including least squares and principal component analysis. A working knowledge of the Pythagorean theorem, basic trigonometric identities, and properties of triangles will help you interpret the geometric meaning of matrix operations and make the subject much more intuitive.

Example: The Pythagorean theorem can determine the length of a vector:

  √(3² + 4²) = √(9 + 16) = √25 = 5

Thus, a vector with components (3, 4) has a magnitude of 5.

Trigonometry essentials:

  • SOH-CAH-TOA: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent
  • Pythagorean identity: sin²θ + cos²θ = 1
  • Special angles: 0°, 30°, 45°, 60°, 90°
  • Angle addition: cos(α + β) = cos α cos β - sin α sin β

The rotation matrix uses exactly these identities:

  R(θ) = [ cos θ   -sin θ ]
         [ sin θ    cos θ ]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. MATHEMATICAL NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Mathematics has its own concise language of symbols and notation that allows complex ideas to be expressed precisely. In Linear Algebra, you will encounter symbols like ℝ for real numbers, ℂ for complex numbers, ∑ for summation, ∏ for product, ∈ for "belongs to", and many others. Understanding this notation is critical because definitions, theorems, and proofs are all written in this shorthand. For example, the notation A ∈ ℝ^{m×n} tells you that A is a matrix with m rows and n columns of real numbers. Without familiarity with this notation, reading textbooks or research papers becomes daunting. Moreover, notation like ||v|| for norm and ⟨u,v⟩ for inner product are ubiquitous, so mastering them early will save you time and confusion.

Example: x ∈ ℝ means that x belongs to the set of real numbers.

Understanding mathematical notation allows students to read Linear Algebra definitions and formulas more easily.

Symbol table:

  ∈      belongs to
  ∉      does not belong to
  ⊆      subset of
  ∪      union
  ∩      intersection
  ∅      empty set
  ℝ      real numbers
  ℂ      complex numbers
  ℤ      integers
  ℕ      natural numbers
  ℚ      rational numbers
  ∀      for all
  ∃      there exists
  ⇒      implies
  ⇔      if and only if
  ∑      summation
  ∏      product
  ||v||  norm (length) of v
  ⟨u,v⟩  inner (dot) product of u and v
  ⊗      tensor product (advanced)
  ≈      approximately equal
  ≠      not equal
  ≤ ≥    less/greater than or equal

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. PROBLEM-SOLVING & LOGICAL REASONING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Linear Algebra is not merely a collection of formulas; it requires critical thinking, pattern recognition, and the ability to construct logical arguments. Problem-solving skills involve breaking down complex problems, identifying relevant information, choosing appropriate strategies, and verifying results. Logical reasoning is essential for understanding proofs, which are an integral part of advanced Linear Algebra. You will need to decide whether a set of vectors is linearly independent, whether a matrix is diagonalizable, or whether a transformation is invertible each of these requires a chain of logical deductions. Moreover, being able to communicate your reasoning clearly, both in writing and verbally, is a valuable skill that is developed through practice. Embracing a problem-solving mindset will enable you to tackle unfamiliar challenges with confidence.

Example: When solving a system of equations, students need to decide which equation to manipulate, what operation to perform, and how to verify the final answer.

A practical problem-solving loop:

  1. Understand: what is given, what is asked, what is unknown?
  2. Translate: convert words into symbols, diagrams, or matrices.
  3. Plan: choose a method and estimate the answer.
  4. Execute: carry out the steps carefully.
  5. Verify: substitute back, check special cases, check units or dimensions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. NUMBER SYSTEMS: FROM NATURALS TO COMPLEX NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Numbers come in nested families, each larger than the last:

  ℕ = {1, 2, 3, ...}                natural numbers (counting numbers)
  ℤ = {..., -2, -1, 0, 1, 2, ...}   integers (add negatives and zero)
  ℚ = {p/q : p, q ∈ ℤ, q ≠ 0}       rationals (fractions)
  ℝ                                 reals (all points on the number line)
  ℂ = {a + bi : a, b ∈ ℝ}           complex numbers, where i² = -1

Why this matters in Linear Algebra:

  • Matrix entries are usually real numbers, but complex entries are equally valid.
  • The characteristic polynomial of a real matrix may have complex roots, which is why ℂ shows up when computing eigenvalues of rotations.
  • The field you work over (ℝ versus ℂ) changes which matrices are diagonalizable and which are not.
  • A vector space is always defined relative to a field, so knowing what a field is matters later.

Complex number arithmetic:

  • Addition: (a + bi) + (c + di) = (a + c) + (b + d)i
  • Multiplication: (a + bi)(c + di) = (ac - bd) + (ad + bc)i
  • Conjugate: the conjugate of a + bi is a - bi
  • Modulus: |a + bi| = √(a² + b²)
  • Key identity: i² = -1, i³ = -i, i⁴ = 1

Example: (2 + 3i)(1 - i) = 2 - 2i + 3i - 3i² = 2 + i + 3 = 5 + i

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. EXPONENTS, RADICALS, AND POLYNOMIALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Exponent rules:

  • aᵐ · aⁿ = a^(m+n)
  • aᵐ / aⁿ = a^(m-n)
  • (aᵐ)ⁿ = a^(mn)
  • (ab)ⁿ = aⁿbⁿ
  • a⁰ = 1 for a ≠ 0
  • a^(-n) = 1/aⁿ
  • a^(1/n) = the nth root of a

Radical rules:

  • √(ab) = √a · √b
  • √(a/b) = √a / √b
  • √(a²) = |a|

Polynomials:

  • Degree: the highest power of the variable.
  • Standard form: aₙxⁿ + ... + a₁x + a₀
  • Expanding and factoring are inverse operations.
  • The quadratic formula solves ax² + bx + c = 0:

      x = (-b ± √(b² - 4ac)) / (2a)

  • The discriminant b² - 4ac tells you the nature of the roots:
      positive → two distinct real roots
      zero     → one repeated real root
      negative → two complex conjugate roots

Example: Solve x² - 5x + 6 = 0.

  Factor: (x - 2)(x - 3) = 0, so x = 2 or x = 3.
  Check with the quadratic formula: a = 1, b = -5, c = 6,
  discriminant = 25 - 24 = 1, so x = (5 ± 1)/2 = 3 or 2.

Why this matters: the characteristic polynomial in the eigenvalues topic is a polynomial like λ² - 7λ + 10 = 0, and finding its roots is exactly this skill.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. INEQUALITIES, ABSOLUTE VALUE, AND INTERVALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inequalities describe ranges rather than single values, and they appear constantly when discussing solution sets, norms, and error bounds.

Rules for inequalities:

  • Adding the same quantity to both sides preserves the inequality.
  • Multiplying or dividing by a positive number preserves it.
  • Multiplying or dividing by a negative number reverses it.

Example:

  2x - 3 < 7
  2x < 10
  x < 5

Absolute value:

  • |x| = x if x ≥ 0, and |x| = -x if x < 0.
  • |x| is the distance from x to 0.
  • |x - a| < r means x lies within distance r of a, i.e. a - r < x < a + r.

Intervals:

  (a, b)      open: a < x < b
  [a, b]      closed: a ≤ x ≤ b
  [a, b)      half-open: a ≤ x < b
  (a, ∞)      unbounded above

In Linear Algebra these ideas reappear as the norm ||v|| ≥ 0, the triangle inequality ||u + v|| ≤ ||u|| + ||v||, and the Cauchy-Schwarz inequality |⟨u,v⟩| ≤ ||u|| ||v||.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. SETS, QUANTIFIERS, AND LOGIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sets are collections of objects, and Linear Algebra is built on sets of vectors, sets of scalars, and sets of solutions.

Basic set operations:

  • A ∪ B: union, elements in A or B
  • A ∩ B: intersection, elements in both
  • A ⊆ B: A is a subset of B
  • A × B: Cartesian product, ordered pairs (a, b)
  • ∅: the empty set

Quantifiers:

  • ∀ x ∈ S, P(x) means "for every x in S, P(x) holds."
  • ∃ x ∈ S such that P(x) means "there is at least one x in S with P(x)."

A typical Linear Algebra statement written in this language:

  "The set S is linearly independent" means:
  ∀ c₁, ..., cₙ ∈ ℝ, if c₁v₁ + ... + cₙvₙ = 0 then c₁ = ... = cₙ = 0.

Logical connectives:

  • AND (conjunction), OR (disjunction), NOT (negation)
  • ⇒ means implies: if P then Q.
  • ⇔ means if and only if: P and Q are equivalent.
  • Contrapositive: (P ⇒ Q) is equivalent to (not Q ⇒ not P).

Example: "If A is invertible, then det(A) ≠ 0" is equivalent to "If det(A) = 0, then A is not invertible."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. SUMMATION AND PRODUCT NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Summation notation compresses long sums:

  ∑ (i = 1 to n) aᵢ = a₁ + a₂ + ... + aₙ

Product notation compresses long products:

  ∏ (i = 1 to n) aᵢ = a₁ · a₂ · ... · aₙ

Examples:

  ∑ (i = 1 to 4) i = 1 + 2 + 3 + 4 = 10
  ∑ (i = 1 to 3) i² = 1 + 4 + 9 = 14
  ∏ (i = 1 to 3) i = 1 · 2 · 3 = 6

Useful identities:

  • ∑ (i = 1 to n) 1 = n
  • ∑ (i = 1 to n) i = n(n + 1)/2
  • ∑ (i = 1 to n) i² = n(n + 1)(2n + 1)/6
  • ∑ (i = 1 to n) c aᵢ = c ∑ aᵢ
  • ∑ (aᵢ + bᵢ) = ∑ aᵢ + ∑ bᵢ

Why this matters: matrix multiplication is defined using summation, and the determinant of an n×n matrix is defined as a signed sum of products over permutations. The dot product is also a summation:

  u · v = ∑ (i = 1 to n) uᵢ vᵢ

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. BASIC PROOF TECHNIQUES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Proofs are how mathematics guarantees that a statement is true in every case, not just the ones you checked. Four techniques cover most of what you will see:

A. Direct proof.
   Assume the hypothesis, then use definitions and known facts to derive the conclusion.

   Claim: The sum of two even integers is even.
   Proof: Let m = 2a and n = 2b for integers a and b.
          Then m + n = 2a + 2b = 2(a + b), which is even because a + b is an integer.

B. Proof by contradiction.
   Assume the statement is false and derive an impossibility.

   Claim: √2 is irrational.
   Proof: Suppose √2 = p/q in lowest terms. Then p² = 2q², so p² is even, so p is even.
          Write p = 2k. Then 4k² = 2q², so q² = 2k², so q is even.
          But then p and q share a factor of 2, contradicting "lowest terms."
          Therefore √2 is irrational.

C. Proof by contrapositive.
   To prove "P ⇒ Q," prove "not Q ⇒ not P" instead, since these are logically equivalent.

   Claim: If n² is even, then n is even.
   Contrapositive: If n is odd, then n² is odd.
   Proof: n = 2k + 1, so n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, which is odd.

D. Proof by induction.
   To prove a statement for all n ≥ 1:
     Base case: verify it for n = 1.
     Inductive step: assume it holds for n = k, and prove it for n = k + 1.

   Claim: 1 + 2 + ... + n = n(n + 1)/2.
   Base case: n = 1 gives 1 = 1(2)/2 = 1.
   Inductive step: assume 1 + ... + k = k(k + 1)/2.
     Then 1 + ... + k + (k + 1) = k(k + 1)/2 + (k + 1)
                                = (k + 1)(k/2 + 1)
                                = (k + 1)(k + 2)/2,
     which is the formula for n = k + 1. Done.

Practical advice: when a proof is requested in Linear Algebra, start by writing down the definitions of every term in the statement. Most proofs then reduce to applying those definitions carefully.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. LINEARITY: WHY THE WORD "LINEAR" MATTERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A linear function in the one-variable sense is a function of the form f(x) = mx + b, whose graph is a line. Linear Algebra uses a stricter notion: linear maps are those that preserve sums and scalar multiples.

  • Additive: T(u + v) = T(u) + T(v)
  • Homogeneous: T(cu) = c T(u)

Consequences:

  • T(0) = 0 for every linear map.
  • A function f(x) = mx + b is only linear in this stricter sense when b = 0. The "b" is an affine term, not a linear one.
  • Matrices are exactly the linear maps from ℝⁿ to ℝᵐ.
  • Linearity is what lets us compute with matrices efficiently: T(c₁v₁ + ... + cₙvₙ) = c₁T(v₁) + ... + cₙT(vₙ).

Example: The map T(x, y) = (2x + 3y, x - y) is linear, because it is a matrix multiplication:

  T(v) = [ 2   3 ] [x]
         [ 1  -1 ] [y]

The map S(x, y) = (2x + 3y + 1, x - y) is not linear, because S(0, 0) = (1, 0) ≠ (0, 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. COMMON PITFALLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  • Order of operations errors: 2 + 3 × 4 is 14, not 20.
  • Dropping minus signs: -x² means -(x²), not (-x)².
  • Assuming √(a + b) = √a + √b, which is false.
  • Treating division by zero as allowed, including in matrix inverses.
  • Confusing the words "linear" in the school sense with "linear" in the vector space sense.
  • Forgetting that you cannot add matrices of different sizes.
  • Using a theorem without checking its hypotheses, for example assuming a matrix is invertible when its determinant is zero.
  • Reading a proof as a story rather than as a chain of implications with a hypothesis and a conclusion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. SELF-CHECK DIAGNOSTIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You are ready to start Linear Algebra if you can do all of the following without hesitation:

  1. Compute 3/4 + 5/6 and simplify the result.
  2. Expand (x + 3)(x - 2) and factor x² + 5x + 6.
  3. Solve 3x - 7 = 2x + 5.
  4. Solve the system 2x + y = 5 and x - y = 1 by elimination.
  5. Find the slope and distance between (1, 2) and (4, 6).
  6. Compute the length of the vector (3, 4).
  7. Use sin θ and cos θ to describe a rotation of 45°.
  8. Explain what x ∈ ℝ means and what ∀ and ∃ mean.
  9. Prove directly that the sum of two odd integers is even.
 10. State why f(x) = 2x + 1 is not a linear map in the vector space sense.

If any item feels shaky, review that section before moving on. The effort pays off many times over in later topics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Foundations & Prerequisites are the mathematical building blocks needed to study Linear Algebra effectively. The most important prerequisites include:

  ✓ Arithmetic
  ✓ Algebra
  ✓ Equations
  ✓ Systems of Equations
  ✓ Functions
  ✓ Coordinate Geometry
  ✓ Basic Geometry
  ✓ Trigonometry
  ✓ Mathematical Notation
  ✓ Problem-Solving Skills
  ✓ Number systems: ℕ, ℤ, ℚ, ℝ, ℂ
  ✓ Exponents, radicals, and polynomials
  ✓ Inequalities, absolute value, and intervals
  ✓ Sets, quantifiers, and logic
  ✓ Summation and product notation
  ✓ Proof techniques: direct, contradiction, contrapositive, induction
  ✓ The precise meaning of linearity

For example, knowing how to solve a simple equation such as 2x + 5 = 15 helps prepare a student for solving systems of equations, while understanding coordinates and slopes prepares them for vectors and geometric interpretations.

Once these foundations are understood, students can move on to the major topics of Linear Algebra, such as:

  • Vectors
  • Matrices
  • Systems of Linear Equations
  • Determinants
  • Vector Spaces
  • Linear Transformations
  • Eigenvalues
  • Eigenvectors
  `,
  examples: [
    "Simplify (2x+3)-(x-5) = x+8",
    "Prove that the sum of two even integers is even.",
    "Solve 2x + 5 = 15 → x = 5",
    "Solve system: 2x+y=5, x-y=1 → x=2, y=1",
    "Find slope: (2,3) and (4,7) → m=2",
    "Vector magnitude: √(3²+4²) = 5",
    "Expand (x+3)(x-2) = x² + x - 6",
    "Solve x² - 5x + 6 = 0 → x = 2 or x = 3",
    "Compute (2+3i)(1-i) = 5 + i",
    "Solve 2x - 3 < 7 → x < 5",
    "Compute ∑(i=1 to 4) i = 10",
    "Prove by contradiction that √2 is irrational",
  ],
};

export default topic;