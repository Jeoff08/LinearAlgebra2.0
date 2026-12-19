const topic = {
  id: "numerical-linear-algebra",
  title: "Numerical Linear Algebra",
  summary:
    "Numerical stability, floating point errors, and numerical algorithms like iterative methods.",
  details: `
Numerical Linear Algebra is the branch of Linear Algebra that focuses on using computational and numerical methods to solve problems involving vectors, matrices, and systems of linear equations.

While traditional Linear Algebra often focuses on exact mathematical solutions, Numerical Linear Algebra focuses on finding accurate approximations using computers, especially when dealing with very large or complicated problems.

For example, a small system such as:

  2x + y = 5
  3x + 2y = 8

can be solved by hand. However, real-world problems may involve thousands or millions of equations and unknowns. Solving those systems manually would be impractical.

Numerical Linear Algebra provides algorithms that allow computers to solve these problems efficiently.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHY IS NUMERICAL LINEAR ALGEBRA IMPORTANT?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Numerical Linear Algebra is the backbone of modern scientific computing and data analysis. In virtually every field that uses computers to model physical phenomena, process signals, or analyse large datasets, numerical linear algebra provides the necessary algorithms. The importance lies in the scale: real problems routinely involve matrices with millions of entries, and exact symbolic solutions are impossible. Moreover, numerical methods must contend with finite precision arithmetic, which introduces unavoidable errors. Understanding how to choose the right algorithm and how to interpret its results is therefore essential for obtaining reliable and efficient computations. This discipline bridges pure mathematics with practical implementation, ensuring that theoretical solutions are realised in a form that machines can handle accurately and quickly.

Suppose a scientific simulation produces the system:

  A x = b

where A contains thousands of rows and columns.

A computer cannot simply "solve for x" in the same way a person solves a small equation on paper. It needs an efficient algorithm.

Numerical Linear Algebra provides methods such as:
  • Gaussian Elimination
  • LU Decomposition
  • QR Decomposition
  • Cholesky Decomposition
  • Iterative Methods
  • Eigenvalue Algorithms
  • Singular Value Decomposition
  • Least-Squares Methods

These methods allow computers to solve large mathematical problems.

────────────────────────────────────────────────────────────────────────────────

Where the field sits

  Pure Linear Algebra        Numerical Linear Algebra
  ─────────────────────      ───────────────────────────
  Exact symbolic answers     Approximate answers
  Infinite precision         Finite precision (typically double)
  Proofs of existence        Bounds on error and cost
  Closed-form formulas       Algorithms and iteration
  Small illustrative cases   Large-scale problems

The shift in emphasis is not a change of subject but a change of
concern: the same matrices, viewed through the lens of what a machine
can actually do in finite time with finite memory.

────────────────────────────────────────────────────────────────────────────────

The three central questions

  1. How accurate is the answer?    → error analysis
  2. How stable is the algorithm?   → backward stability
  3. How expensive is the method?   → complexity

Almost every topic in this field is a response to one of these three
questions. When studying an algorithm, always ask: which of these three
does it solve, and at what cost?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EXACT SOLUTIONS VS. NUMERICAL SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In theoretical Linear Algebra, we often seek exact symbolic expressions for solutions, such as fractions or radicals. However, computers represent numbers in binary floating-point format, which can only approximate many real numbers. Consequently, numerical methods produce approximate solutions that are subject to rounding and truncation errors. The challenge is to ensure that these approximations are sufficiently close to the true solution for the intended application. This fundamental distinction between exact and numerical solutions drives the entire field of numerical linear algebra. It forces us to consider not only the solution itself but also the errors involved, the stability of the algorithm, and the conditioning of the problem. By acknowledging that approximations are the norm in computation, we can develop robust methods that give reliable answers despite unavoidable numerical inaccuracies.

In theoretical Linear Algebra, we may obtain an exact answer such as:

  x = 1/3

A numerical computer algorithm might represent the same value approximately as:

  x ≈ 0.333333

The numerical answer is not necessarily exactly equal to the mathematical value, but it can be extremely close.

This introduces an important concept:

  Approximation

Numerical Linear Algebra is therefore concerned not only with obtaining an answer but also with determining how accurate that answer is.

────────────────────────────────────────────────────────────────────────────────

Three kinds of accuracy statements

When we report a numerical answer, we can quantify it in three ways:

  • Absolute error:  |x̂ - x|
    The raw difference. Misleading when x is very small or very large.

  • Relative error:  |x̂ - x| / |x|
    The difference scaled by the magnitude of the answer. This is the
    standard measure when x ≠ 0, because it treats errors proportionally.

  • Number of correct digits:  -log₁₀(relative error)
    A convenient shorthand. Relative error 10⁻⁶ means "about 6 digits
    correct."

Example:

  x = 0.3333333...
  x̂ = 0.333333
  absolute error ≈ 3.3 × 10⁻⁷
  relative error ≈ 10⁻⁶ (about 6 correct digits)

The relative error is what most numerical analysis is about, because
floating-point arithmetic gives relative precision, not absolute
precision.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. EXAMPLE: SOLVING A LINEAR SYSTEM NUMERICALLY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Solving a linear system numerically is the quintessential task of numerical linear algebra. It involves representing the system in matrix form and then applying a systematic algorithm that a computer can execute. The example below illustrates the basic process, but the underlying principles extend to systems of any size. For small systems, the numerical solution often coincides with the exact solution to machine precision, but for larger or ill-conditioned systems, careful attention must be paid to error propagation. The choice of algorithm whether direct or iterative depends on the structure and size of the matrix, as well as on the required accuracy. Ultimately, numerical solving is about transforming a mathematical problem into a sequence of arithmetic operations that can be reliably performed by a computer, yielding a usable solution within acceptable error bounds.

Consider:

  2x + y = 5
  3x + 2y = 8

We can write the system in matrix form:

  A x = b

where:

  A = [2  1]    x = [x]    b = [5]
      [3  2]        [y]        [8]

Using numerical Linear Algebra, we could solve this system using Gaussian Elimination, LU Decomposition, or another numerical method.

The exact solution is:

  x = 2,    y = 1

For a much larger system, the same basic mathematical idea can be implemented using a computer algorithm.

────────────────────────────────────────────────────────────────────────────────

The general workflow

  1. Model:      write the problem as A x = b (or A x ≈ b)
  2. Analyze:    check conditioning, symmetry, sparsity, size
  3. Choose:     pick factorization or iterative method
  4. Compute:    factor once, solve many times if needed
  5. Verify:     check the residual ||b - A x̂||
  6. Refine:     if needed, iterative refinement or higher precision

Step 5 is often skipped by beginners. Skipping it means you have no
evidence your answer is trustworthy. Always check the residual.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FLOATING-POINT NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Floating-point representation is the way computers store real numbers in a finite number of bits, typically following the IEEE 754 standard. This representation is analogous to scientific notation, with a sign, an exponent, and a mantissa (significand). Because only a limited number of digits can be stored, most real numbers cannot be represented exactly. This leads to round-off errors that accumulate during arithmetic operations. Understanding floating-point arithmetic is crucial because it affects the accuracy and stability of numerical algorithms. For instance, subtracting two nearly equal numbers can cause catastrophic cancellation, and multiplying by a large number can amplify small errors. Awareness of these limitations allows us to design algorithms that are robust to floating-point inaccuracies, ensuring that the final result is trustworthy despite the inherent approximations.

Computers usually cannot represent every real number exactly.

Instead, they use floating-point representation.

For example, a computer may store:

  1/3

approximately as:

  0.3333333333333333

This creates a small difference between the exact mathematical value and the computer's stored value.

This difference is called round-off error.

Example:

  exact value = 1/3
  computer approximation ≈ 0.333333

The difference between the exact value and approximation is an error.

Understanding floating-point arithmetic is one of the most important parts of Numerical Linear Algebra.

────────────────────────────────────────────────────────────────────────────────

IEEE 754 double precision

A standard double-precision number uses 64 bits:

  1 bit   sign
  11 bits exponent (range about 10⁻³⁰⁸ to 10³⁰⁸)
  52 bits significand (about 15–17 significant decimal digits)

Key constants:

  eps = 2⁻⁵² ≈ 2.22 × 10⁻¹⁶       machine epsilon (for double)

The machine epsilon is the distance from 1 to the next representable
number:

  eps ≈ 2.22 × 10⁻¹⁶

This means: for any real number x, the nearest double-precision number
differs from x by at most about eps · |x| (relative error bound). In
decimal terms, double precision gives about 15–16 digits of accuracy
on input and output, and about 16 digits of mantissa precision in the
arithmetic itself.

────────────────────────────────────────────────────────────────────────────────

Floating-point arithmetic is not exact

The fundamental fact: (a + b) + c ≠ a + (b + c) in general, because
each operation rounds to the nearest representable value.

Example:

  a = 1
  b = 10⁻¹⁶
  c = -1

  (a + b) + c  = (1 + 10⁻¹⁶) - 1
                ≈ 1 - 1     (the 10⁻¹⁶ is lost in rounding)
                = 0

  a + (b + c)  = 1 + (10⁻¹⁶ - 1)
                ≈ 1 + (-1)  (still loses the tiny term)
                = 0

Wait in this case both give zero, but in many cases the order
matters. The real danger is when a small term is added to a large term
and then the large term is cancelled:

  a = 10²⁰
  b = 1
  c = -10²⁰

  (a + b) + c  = 0
  a + (b + c)  = 1

Two different answers for the same mathematical expression! This is why
the order of operations matters in numerical code.

────────────────────────────────────────────────────────────────────────────────

Subnormal numbers and overflow

Very small numbers (below about 2.2 × 10⁻³⁰⁸) gradually lose precision
("subnormal" or "denormal" numbers). Very large numbers (above about
1.8 × 10³⁰⁸) overflow to infinity. Both extreme regimes are rarely
useful in practice but can appear in ill-scaled problems.

The practical rule: keep all intermediate values within a reasonable
range, and rescale when necessary (this is why algorithms often
normalize by the largest entry).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CATASTROPHIC CANCELLATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Subtracting two nearly equal numbers loses most of the significant
digits. This is the single most common source of numerical error in
practice.

Example:

  a = 1.000000000000001
  b = 1.000000000000000
  a - b = 10⁻¹⁵        (true answer: 10⁻¹⁵, but the subtraction is
                       only accurate to about 1 digit because a and b
                       themselves were only known to ~16 digits)

The result "10⁻¹⁵" has lost almost all of its precision, because a and
b each had an uncertainty of about 10⁻¹⁶, so the difference has an
uncertainty of about 2 × 10⁻¹⁶ a relative uncertainty of ~20%.

────────────────────────────────────────────────────────────────────────────────

The quadratic formula example

Solving x² + bx + c = 0 for one root gives:

  x = (-b + √(b² - 4c)) / 2

When b is large and c is small, -b + √(b² - 4c) is the difference of
two nearly equal numbers catastrophic cancellation. The standard fix
is to compute the root as:

  x = 2c / (-b - √(b² - 4c))

which avoids the cancellation because both numerator and denominator
have the same sign.

This pattern (reformulate to avoid subtracting nearly equal numbers)
recurs throughout numerical linear algebra.

────────────────────────────────────────────────────────────────────────────────

Catastrophic cancellation in matrix computations

  • Normal equations: cond(Aᵀ A) = cond(A)², so the subtraction
    in the normal equations can lose half the digits
  • Dot products: summing nearly equal positive and negative terms can
    lose precision; Kahan summation helps but is not a cure
  • Gram-Schmidt: classical GS suffers from cancellation because it
    subtracts projections; modified GS (MGS) and Householder QR avoid it
  • Subtraction in residual computation: computing r = b - A x̂
    when ||r|| is much smaller than ||b|| loses precision; often
    computed in extended precision or by special tricks

The general fix is the same: reformulate the algorithm so that no
subtraction of nearly equal quantities is required.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. NUMERICAL ERROR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Numerical error is the discrepancy between the exact mathematical result and the computed result. It arises from two primary sources: round-off error and truncation error. Round-off error is due to the finite precision of floating-point arithmetic, while truncation error occurs when an infinite process (such as an infinite series or an integral) is approximated by a finite number of steps. Both types of errors are inevitable in numerical computations, and they must be managed through careful algorithm design and analysis. The magnitude of these errors determines the reliability of the computed solution. In numerical linear algebra, we often quantify errors using norms and use them to guide the choice of algorithm. By understanding the nature and sources of error, we can make informed decisions about when a solution is "good enough" for a given application.

Numerical computations can contain different types of errors.

Two important types are:

────────────────────────────────────────────────────────────────────────────────

Round-Off Error

Round-off error occurs because computers use a finite number of digits to represent numbers.

Example: 1/7 cannot be represented exactly using a finite decimal expansion.

The computer must approximate it.

────────────────────────────────────────────────────────────────────────────────

Truncation Error

Truncation error occurs when an infinite or continuous mathematical process is approximated using a finite calculation.

Example: An infinite series might be approximated by keeping only the first few terms:

  1 + 1/2 + 1/4 + 1/8 + ...

If we stop after several terms, the result is an approximation.

────────────────────────────────────────────────────────────────────────────────

A third source: data error

Input data is often already approximate (measured quantities, rounded
records). If b is only known to 4 digits, then the solution cannot be
more accurate than 4 digits regardless of how well the algorithm runs.

Error in a solution can therefore come from three sources:

  Total error  ≤  data error + truncation error + round-off error

Only the last two are under the algorithm designer's control. The first
is a property of the input.

────────────────────────────────────────────────────────────────────────────────

Error propagation

In a chain of operations, errors propagate. For a function f(x):

  error in f ≈ |f'(x)| · error in x

In multiple variables:

  error in f ≈ Σᵢ |∂f/∂xᵢ| · error in xᵢ

For linear algebra, the "function" is the map x ↦ A⁻¹ b, and the
derivative is A⁻¹. So:

  error in x ≤ cond(A) · (relative error in b)

This is the key inequality behind the condition number (next section).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. FORWARD ERROR AND BACKWARD ERROR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two complementary perspectives on error are forward error and backward error. Forward error measures how far the computed solution is from the true solution, typically using a vector norm. It is the most direct measure of accuracy but is often difficult to estimate without knowing the true solution. Backward error, on the other hand, asks how much the input data (the matrix A and the right-hand side b) would have to be perturbed for the computed solution to be exactly correct. Backward error is easier to compute and provides a stability measure: if the backward error is small, the algorithm is said to be backward stable. This concept is crucial because a small backward error implies that the computed solution is the exact solution of a nearby problem, which is often acceptable in practice. The relationship between forward and backward error is mediated by the condition number, providing a comprehensive error analysis.

Numerical Linear Algebra also studies how errors affect solutions.

Forward error measures how far the computed answer is from the true answer.

If the exact solution is x and the computed solution is x̂, then the error can be represented as:

  e = x̂ - x

Backward error asks a different question:

  How much would the original problem need to change for the computed answer to be exactly correct?

Backward error is especially important when evaluating the stability of numerical algorithms.

────────────────────────────────────────────────────────────────────────────────

Precise definitions

  Forward error:
    The size of x̂ - x, measured by a norm, usually relative:

    ||x̂ - x|| / ||x||

  Backward error:
    The size of the smallest perturbation (δA, δb) such that:

    (A + δA) x̂ = b + δb

    measured as:

    ||δA|| / ||A||  and  ||δb|| / ||b||

────────────────────────────────────────────────────────────────────────────────

The fundamental inequality

The relationship between the three quantities is:

  forward error  ≤  cond(A)  ×  backward error

This is the single most important inequality in numerical linear algebra.
Read it as: the forward error is controlled by two things how
sensitive the problem is (cond) and how much error the algorithm
introduces (backward error).

Consequences:

  • Well-conditioned problem + backward stable algorithm → small forward error
  • Ill-conditioned problem + backward stable algorithm → possibly large
    forward error (unavoidable)
  • Well-conditioned problem + unstable algorithm → large forward error
    (the algorithm's fault)

The inequality separates the problem's inherent difficulty from the
algorithm's contribution, which is exactly what makes backward error
analysis useful.

────────────────────────────────────────────────────────────────────────────────

Backward stability

An algorithm is backward stable if the backward error is on the order
of machine epsilon:

  ||δA|| / ||A|| ≤ c · eps

for a modest constant c (often around 1 to 10).

Backward stable algorithms:

  • Gaussian elimination with partial pivoting
  • Cholesky
  • Householder QR
  • Givens QR
  • SVD
  • The power method (for dominant eigenvalues)

Not backward stable:

  • Gaussian elimination without pivoting (can have exponential growth)
  • Classical Gram-Schmidt (cancellation can amplify errors)
  • Normal equations for least squares (squares the condition number)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. STABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Numerical stability is a property of an algorithm that ensures small perturbations in the input (due to rounding or measurement errors) do not lead to disproportionately large changes in the output. An algorithm is stable if its results are insensitive to these perturbations. Backward stability, in particular, guarantees that the computed solution is the exact solution of a slightly perturbed problem, which is often sufficient for practical purposes. Stability is a key criterion when choosing an algorithm because unstable algorithms can produce wildly incorrect results even when the problem itself is well-conditioned. Many classical methods, such as Gaussian elimination with partial pivoting, are stable in practice, while others, like the normal equations for least squares, can be unstable for ill-conditioned systems. Understanding stability allows us to select and implement algorithms that yield reliable answers across a wide range of problems.

An algorithm is considered numerically stable when small computational errors do not cause large changes in the final result.

Example: Suppose the exact answer is x = 10.

If a small computational error changes the result to 10.0001, the algorithm may be considered stable for that problem.

However, if the same tiny numerical error causes the answer to become 1000, the algorithm is highly sensitive to numerical errors.

Therefore:

  Stability is about controlling the effect of computational errors.

────────────────────────────────────────────────────────────────────────────────

Stability vs conditioning: the key distinction

  Stability     is a property of the ALGORITHM
  Conditioning  is a property of the PROBLEM

An algorithm can be stable on a well-conditioned problem and produce
accurate results. The same stable algorithm on an ill-conditioned
problem may still produce inaccurate results, because the problem
itself amplifies small errors.

An unstable algorithm on a well-conditioned problem may produce
inaccurate results, but this is fixable by choosing a better algorithm.

An unstable algorithm on an ill-conditioned problem may produce
nonsense, and the blame is shared.

The practical rule: choose a stable algorithm, then check whether the
problem is well-conditioned. If the problem is ill-conditioned, no
algorithm can give you full accuracy, but you can at least avoid making
things worse.

────────────────────────────────────────────────────────────────────────────────

Measuring stability empirically

Two diagnostics are widely used:

  1. Backward error estimate: ||b - A x̂|| / (||A|| ||x̂|| + ||b||)
     Small (≈ eps) → algorithm is backward stable for this problem

  2. Residual relative to the size of the inputs:
     ||r|| / (||A|| ||x̂||)
     Small → the computed solution satisfies the original system to
     high relative accuracy

Neither is a perfect guarantee, but both are cheap and catch most
problems in practice.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. CONDITIONING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Conditioning is a property of the mathematical problem itself, independent of the algorithm used to solve it. It measures the sensitivity of the solution to perturbations in the input data. A well-conditioned problem has a condition number close to 1, meaning that small changes in the input cause only small changes in the output. An ill-conditioned problem has a large condition number, meaning that even tiny input errors can drastically change the output. The condition number of a matrix A, often denoted κ(A), is defined as ||A||·||A⁻¹|| for nonsingular matrices (under a chosen norm). A large condition number indicates that the matrix is nearly singular, and solving systems involving it may be numerically unstable. It is important to distinguish conditioning from stability: while stability is about the algorithm, conditioning is about the inherent difficulty of the problem. A well-conditioned problem can be solved stably, but an ill-conditioned problem may produce large errors regardless of the algorithm, so careful analysis is required.

Another important concept is conditioning.

The condition of a problem describes how sensitive its solution is to small changes in the input.

  • A well-conditioned problem does not change much when its input changes slightly.

  • An ill-conditioned problem can change dramatically even when the input changes only a little.

For a matrix A, the condition number is commonly written as κ(A) and, for a nonsingular matrix under a chosen norm:

  κ(A) = ||A|| · ||A⁻¹||

A large condition number generally indicates that the problem is sensitive to errors.

────────────────────────────────────────────────────────────────────────────────

The 2-norm condition number

The most common choice is the 2-norm (spectral norm). For a nonsingular
matrix A with singular values σ₁ ≥ σ₂ ≥ ... ≥ σₙ > 0:

  cond₂(A) = σ₁ / σₙ

This is always ≥ 1, equals 1 for orthogonal matrices, and becomes very
large when the matrix is nearly singular.

Geometric interpretation: the condition number is the ratio of the
longest to shortest axis of the image of the unit sphere under A. An
orthogonal matrix maps the sphere to a sphere (cond = 1), while a
nearly-singular matrix squashes the sphere into a thin ellipsoid (cond
huge).

────────────────────────────────────────────────────────────────────────────────

Properties of the condition number

  cond(A) ≥ 1
  cond(I) = 1
  cond(cA) = cond(A)               (scale-invariant)
  cond(A⁻¹) = cond(A)              (symmetric in A and A⁻¹)
  cond(QA) = cond(A) for orthogonal Q
  cond₂(A) = σ_max / σ_min
  cond₂(AᵀA) = cond₂(A)²

The last property is the reason normal equations are dangerous.

────────────────────────────────────────────────────────────────────────────────

Reading condition numbers

  cond(A) ≈ 1         excellent
  cond(A) ≈ 10        about 1 digit lost
  cond(A) ≈ 10⁶       about 6 digits lost (double gives ~10 digits)
  cond(A) ≈ 10¹²      about 12 digits lost (double gives ~4 digits)
  cond(A) ≈ 10¹⁶      essentially no accuracy in double precision

────────────────────────────────────────────────────────────────────────────────

Sensitivity of the solution

For a perturbed system (A + δA)(x + δx) = b + δb, the relative change
in x satisfies:

  ||δx|| / ||x|| ≤ cond(A) · ( ||δA||/||A|| + ||δb||/||b|| ) / (1 - cond(A)·||δA||/||A||)

The second term in the denominator accounts for the possibility that
A + δA becomes singular. For small δA, this reduces to the simpler
bound:

  ||δx|| / ||x|| ≤ cond(A) · (relative input error)

So a relative input error of 10⁻⁸ with cond(A) = 10⁶ allows a relative
output error up to 10⁻². That is the price of an ill-conditioned
problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. GAUSSIAN ELIMINATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Gaussian elimination is the classic direct method for solving linear systems. It systematically transforms the coefficient matrix into upper triangular form through a series of row operations, making back substitution straightforward. This algorithm is the workhorse of many numerical libraries and is the basis for LU decomposition. Its complexity is O(n³) for dense matrices, which is acceptable for moderate sizes but becomes prohibitive for very large systems. In practice, Gaussian elimination is implemented with partial pivoting to enhance numerical stability, swapping rows to ensure that the pivot (the element used to eliminate below) is as large as possible. Understanding Gaussian elimination is essential because it underpins many more advanced techniques and provides a concrete example of how numerical linear algebra turns abstract matrix theory into a practical computational procedure.

One of the fundamental numerical methods for solving systems is Gaussian Elimination.

Suppose:

  A x = b

Gaussian Elimination transforms the system into an upper triangular system:

  U x = c

The triangular system can then be solved using back substitution.

Example:

  2x + y = 5
  3x + 2y = 8

We can eliminate x from the second equation and obtain a simpler equation for y.

For large systems, a computer performs these operations systematically.

────────────────────────────────────────────────────────────────────────────────

The algorithm in outline

  for k = 1, ..., n-1:
    choose a pivot in column k
    for i = k+1, ..., n:
      m = a[i, k] / a[k, k]
      for j = k, ..., n:
        a[i, j] -= m * a[k, j]
      b[i] -= m * b[k]

  back substitution:
    for i = n, ..., 1:
      x[i] = (b[i] - Σ_{j>i} a[i, j] x[j]) / a[i, i]

Operations count: about (2/3) n³ flops for the elimination step and n²
flops for back substitution.

────────────────────────────────────────────────────────────────────────────────

Why it works and what can go wrong

Why it works: row operations correspond to algebraic operations on
equations, and the solution set is preserved. In exact arithmetic, the
final triangular system has the same solution as the original.

What can go wrong in floating point:

  • Small pivots → large multipliers → amplification of rounding error
  • Growth of intermediate entries (the "growth factor")
  • Complete loss of accuracy for nearly singular matrices

Pivoting fixes the first issue in practice, and the growth factor is
typically modest for well-behaved matrices. The nearly singular case
is unfixable: that is a conditioning problem, not an algorithm problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. LU DECOMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LU decomposition factors a square matrix A into the product of a lower triangular matrix L and an upper triangular matrix U. It is essentially a record of the Gaussian elimination process, storing the elimination multipliers in L and the reduced matrix in U. The main advantage of LU decomposition is that it separates the work of elimination from the solution phase. Once the decomposition is computed, solving A x = b for any new b requires only forward and back substitution, which are O(n²) each. This makes LU decomposition extremely efficient for problems with multiple right-hand sides. Moreover, it provides a convenient way to compute determinants and matrix inverses, though these are often avoided in numerical practice due to stability concerns. With partial pivoting, LU decomposition is a stable and versatile tool for general linear systems.

Numerical Linear Algebra also uses LU Decomposition.

The matrix is written as:

  A = L U

where L is lower triangular and U is upper triangular.

Then:

  A x = b

becomes:

  L U x = b

We introduce an intermediate vector y:

  L y = b    followed by    U x = y

LU Decomposition is particularly useful when the same matrix A must be used with many different vectors b.

────────────────────────────────────────────────────────────────────────────────

Cost analysis

  LU factorization:    ≈ (2/3) n³ flops
  Forward solve:       ≈ n² flops
  Back solve:          ≈ n² flops

For k right-hand sides:

  LU once + k solves:  ≈ (2/3) n³ + 2k n²

  k separate eliminations: ≈ k (2/3) n³

Savings are substantial when k is more than a handful. For k = 100,
LU is about 50× faster than repeating elimination.

────────────────────────────────────────────────────────────────────────────────

Determinant from LU

  det(A) = det(P)⁻¹ · ∏ᵢ uᵢᵢ

where P is the permutation from pivoting (det(P) = ±1) and uᵢᵢ are the
diagonal entries of U. The sign of det(A) is the parity of the number
of row swaps times the sign of the product of the diagonal entries.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. PIVOTING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Pivoting is a technique used during Gaussian elimination to improve numerical stability. When the pivot (the diagonal element used to eliminate entries below) is zero or very small, the algorithm may fail or produce large errors due to division by a tiny number. Pivoting involves swapping rows (partial pivoting) or columns (complete pivoting) to bring a larger element into the pivot position. Partial pivoting, which is the most common, only exchanges rows, which is enough to ensure stability for many practical problems. By choosing the largest available pivot, we reduce the growth of round-off errors and make the algorithm more robust. Pivoting also allows the algorithm to handle matrices that are singular or nearly singular, though in the singular case the decomposition will reveal the rank deficiency. Understanding pivoting is essential for implementing reliable linear solvers.

During Gaussian Elimination, we sometimes encounter a zero or very small pivot.

Example:

  A = [0  2]
      [1  3]

The first pivot is zero, so we cannot divide by it.

We can exchange the rows:

  [1  3]
  [0  2]

This process is called pivoting.

A common method is partial pivoting, where rows are exchanged so that a suitable large pivot is placed in the current position.

Pivoting helps improve numerical stability.

────────────────────────────────────────────────────────────────────────────────

Partial pivoting in detail

At step k, look at column k, rows k through n:

  Find r = argmax over i in {k, ..., n} of |a[i, k]|

  If r ≠ k, swap rows k and r (and record the swap)

  Compute multipliers m[i] = a[i, k] / a[k, k] for i > k

Because the pivot is the largest available in its column, every
multiplier satisfies:

  |m[i]| ≤ 1

This bounded-multiplier property is what makes partial pivoting so
effective: it prevents the explosive growth of intermediate values that
would occur with a tiny pivot.

────────────────────────────────────────────────────────────────────────────────

Growth factor

Even with pivoting, the entries of U can grow during elimination. The
growth factor is:

  ρ = (max over all intermediate entries) / (max over original entries)

For most matrices ρ is modest (say 1 to 10). A few pathological matrices
have exponentially large ρ, but these are rare and generally not
produced by real applications.

Complete pivoting (row AND column swaps to bring the globally largest
entry into the pivot position) keeps ρ under tighter control, but the
extra search and column permutations make it more expensive. Partial
pivoting is the standard in practice because it already provides
excellent stability at much lower cost.

────────────────────────────────────────────────────────────────────────────────

The permutation matrix form

With pivoting, the decomposition becomes:

  P A = L U

where P is a permutation matrix that records the row swaps. To solve
A x = b:

  P A x = P b
  L U x = P b
  L y = P b
  U x = y

The critical step that beginners miss: apply P to b before forward
substitution. Forgetting this gives a plausible-looking but completely
wrong answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. ITERATIVE METHODS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Iterative methods offer an alternative to direct methods for solving linear systems, particularly useful when the matrix is large and sparse. Instead of performing a fixed number of operations to obtain the solution, iterative methods start with an initial guess and refine it successively until a convergence criterion is met. Each iteration typically involves multiplying the matrix by a vector, which is cheap for sparse matrices. The cost per iteration is O(n²) for dense matrices, but for sparse matrices it can be much less. The convergence rate depends on the spectral properties of the matrix; for many problems, iterative methods can be orders of magnitude faster than direct methods. However, they may not converge at all for some matrices, and their analysis requires understanding of eigenvalues and vector norms. Popular iterative methods include Jacobi, Gauss-Seidel, and Krylov subspace methods like Conjugate Gradient and GMRES.

Not every large system should be solved using direct methods such as Gaussian Elimination.

For very large systems, iterative methods can be more efficient.

Instead of directly calculating the exact solution in a fixed number of elimination steps, an iterative method starts with an initial approximation and repeatedly improves it.

Example:

  x⁽⁰⁾ is an initial guess.

The algorithm produces:

  x⁽¹⁾, then x⁽²⁾, then x⁽³⁾

and continues until the solution is sufficiently accurate.

Conceptually:

  x⁽⁰⁾ → x⁽¹⁾ → x⁽²⁾ → ... → x

────────────────────────────────────────────────────────────────────────────────

The unified view: splitting A

Most classical iterative methods can be written in the form:

  A = M - N

where M is easy to invert and N is the remainder. Then the iteration is:

  M x⁽ᵏ⁺¹⁾ = N x⁽ᵏ⁾ + b

or equivalently:

  x⁽ᵏ⁺¹⁾ = M⁻¹ N x⁽ᵏ⁾ + M⁻¹ b

The iteration matrix is T = M⁻¹ N. Convergence depends entirely on T:

  convergence  ⟺  ρ(T) < 1

where ρ(T) is the spectral radius (largest absolute eigenvalue).

Different choices of M give different methods:

  M = D          →  Jacobi (D is the diagonal of A)
  M = D + L      →  Gauss-Seidel (L is the strictly lower part)
  M = ω⁻¹ D + L  →  Successive Over-Relaxation (SOR)

────────────────────────────────────────────────────────────────────────────────

Convergence criteria in practice

  • Relative residual:  ||b - A x⁽ᵏ⁾|| / ||b|| < tol
  • Relative step:      ||x⁽ᵏ⁾ - x⁽ᵏ⁻¹⁾|| / ||x⁽ᵏ⁾|| < tol
  • Maximum iterations reached

Combining a residual check with a step-size check catches most
problems (a small residual with a large step means the iteration has
not settled; a small step with a large residual means convergence is
too slow).

Typical tolerances: 10⁻⁶ to 10⁻¹⁰ depending on the problem.

────────────────────────────────────────────────────────────────────────────────

Cost per iteration

  Dense A (n×n):      O(n²) per iteration (one matrix-vector product)
  Sparse A (nnz):     O(nnz) per iteration
  Iterative with k iterations:  O(k · nnz)

Compare with direct methods: O(n³) for dense, O(nnz · fill) for sparse.

For very large sparse systems (n = 10⁶, nnz = 10⁷) with a good
preconditioner, iterative methods can be orders of magnitude faster
than direct ones.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. JACOBI METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Jacobi method is one of the simplest iterative techniques for solving linear systems. It isolates each variable in terms of the others and updates all components simultaneously using the previous iteration's values. This makes the method easy to implement and inherently parallelizable, as each new value depends only on the old values. However, its convergence is guaranteed only for strictly diagonally dominant matrices (or positive definite matrices in some variants). The convergence rate can be slow, often linear, but for many practical problems with well-conditioned matrices, it is acceptable. The Jacobi method is a good starting point for understanding iterative methods and is often used as a preconditioner for more sophisticated Krylov methods. Its simplicity also makes it a useful teaching tool for illustrating the principles of fixed-point iteration.

The Jacobi Method is an iterative technique for solving systems of linear equations.

Consider:

  A x = b

Each variable is isolated using the corresponding equation, and new approximations are calculated repeatedly.

Example:

  4x + y = 9
  x + 3y = 7

We can rewrite these as:

  x = (9 - y) / 4
  y = (7 - x) / 3

Starting with an initial guess such as:

  x⁽⁰⁾ = 0,    y⁽⁰⁾ = 0

we repeatedly calculate improved values.

The process continues until the values converge to the solution.

────────────────────────────────────────────────────────────────────────────────

Worked iteration by hand

System:

  4x + y = 9
  x + 3y = 7

Rearranged:

  x = (9 - y) / 4
  y = (7 - x) / 3

Starting from (0, 0):

  Iteration 1:
    x⁽¹⁾ = (9 - 0) / 4 = 2.25
    y⁽¹⁾ = (7 - 0) / 3 = 2.333...

  Iteration 2:
    x⁽²⁾ = (9 - 2.333) / 4 = 1.6667
    y⁽²⁾ = (7 - 2.25) / 3 = 1.5833

  Iteration 3:
    x⁽³⁾ = (9 - 1.5833) / 4 = 1.8542
    y⁽³⁾ = (7 - 1.6667) / 3 = 1.7778

  Iteration 4:
    x⁽⁴⁾ = (9 - 1.7778) / 4 = 1.8056
    y⁽⁴⁾ = (7 - 1.8542) / 3 = 1.7153

  Iteration 5:
    x⁽⁵⁾ = (9 - 1.7153) / 4 = 1.8212
    y⁽⁵⁾ = (7 - 1.8056) / 3 = 1.7315

The exact solution is (2, 1). The iterates are converging towards it,
oscillating slightly as they approach. This oscillation is
characteristic of Jacobi on symmetric positive-definite systems.

────────────────────────────────────────────────────────────────────────────────

The iteration matrix

Writing A = D + L + U (diagonal, strictly lower, strictly upper):

  Jacobi:   x⁽ᵏ⁺¹⁾ = D⁻¹ (b - (L + U) x⁽ᵏ⁾)

The iteration matrix is:

  T_J = -D⁻¹ (L + U)

Convergence requires ρ(T_J) < 1.

A sufficient condition: A is strictly diagonally dominant (|aᵢᵢ| > Σ_{j≠i} |aᵢⱼ| for all i).

────────────────────────────────────────────────────────────────────────────────

Parallelism

The Jacobi update for component i only uses components from the
previous iteration, so all n updates can be done simultaneously on n
processors. This makes Jacobi attractive on parallel hardware, even
though it requires more iterations than Gauss-Seidel sequentially.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. GAUSS-SEIDEL METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Gauss-Seidel method improves upon the Jacobi method by using the most recently computed values as soon as they are available. This typically accelerates convergence compared to Jacobi, often by a factor of two or more, without increasing the computational cost per iteration. The method is sequential in nature because each new component is computed using already updated components from the same iteration. This makes it less parallelizable than Jacobi but often faster in practice. Like Jacobi, convergence is guaranteed for strictly diagonally dominant matrices and for symmetric positive-definite matrices under certain conditions. The Gauss-Seidel method is widely used in applications such as power flow analysis in electrical engineering and in the solution of partial differential equations via finite differences, where matrices are often diagonally dominant.

The Gauss-Seidel Method is another iterative method.

It is similar to Jacobi iteration, but it immediately uses newly calculated values.

Example: If a new value of x is calculated, that new value is immediately used when calculating y.

This can often make Gauss-Seidel converge faster than the basic Jacobi Method for suitable systems.

────────────────────────────────────────────────────────────────────────────────

Worked iteration by hand

Same system:

  4x + y = 9
  x + 3y = 7

Rearranged:

  x = (9 - y) / 4
  y = (7 - x) / 3

Starting from (0, 0):

  Iteration 1:
    x⁽¹⁾ = (9 - 0) / 4 = 2.25
    y⁽¹⁾ = (7 - 2.25) / 3 = 1.5833    (uses the NEW x⁽¹⁾!)

  Iteration 2:
    x⁽²⁾ = (9 - 1.5833) / 4 = 1.8542
    y⁽²⁾ = (7 - 1.8542) / 3 = 1.7153

  Iteration 3:
    x⁽³⁾ = (9 - 1.7153) / 4 = 1.8212
    y⁽³⁾ = (7 - 1.8212) / 3 = 1.7263

  Iteration 4:
    x⁽⁴⁾ = (9 - 1.7263) / 4 = 1.8184
    y⁽⁴⁾ = (7 - 1.8184) / 3 = 1.7272

Compare with Jacobi at iteration 3: Gauss-Seidel has already reached
1.8212, 1.7263 while Jacobi was at 1.8542, 1.7778. The Gauss-Seidel
iterates are closer to the true solution (2, 1). This illustrates the
faster convergence in action.

────────────────────────────────────────────────────────────────────────────────

The iteration matrix

Gauss-Seidel:  x⁽ᵏ⁺¹⁾ = (D + L)⁻¹ (b - U x⁽ᵏ⁾)

The iteration matrix is:

  T_GS = -(D + L)⁻¹ U

Convergence requires ρ(T_GS) < 1.

Sufficient conditions:

  • A is strictly diagonally dominant, OR
  • A is symmetric positive definite

In fact, for SPD matrices, Gauss-Seidel always converges regardless of
the initial guess. This makes it a reliable method for many
engineering problems.

────────────────────────────────────────────────────────────────────────────────

Relation to Jacobi

For SPD matrices, it can be shown that:

  ρ(T_GS) = ρ(T_J)²

So if Jacobi has spectral radius 0.5, Gauss-Seidel has 0.25 a factor
of 2 reduction in the asymptotic error per iteration. This is why
Gauss-Seidel typically converges about twice as fast as Jacobi.

────────────────────────────────────────────────────────────────────────────────

Successive Over-Relaxation (SOR)

A further generalization: replace the Gauss-Seidel update with:

  x⁽ᵏ⁺¹⁾ = (1 - ω) x⁽ᵏ⁾ + ω (Gauss-Seidel update)

For 0 < ω < 2, the method converges for SPD matrices. The parameter ω
is tuned:

  ω = 1     →  Gauss-Seidel
  ω > 1     →  over-relaxation (can converge faster)
  ω < 1     →  under-relaxation (damps oscillations)

For certain structured matrices, the optimal ω is known in closed form
and can give dramatic speedups. SOR is a classic method for
discretized PDEs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Convergence is the property of an iterative method that ensures the sequence of approximations approaches the true solution as the number of iterations increases. It is the most critical factor in deciding whether an iterative method is suitable for a given problem. Convergence can be analysed using error vectors and matrix norms; the error at iteration k is typically bounded by a constant times the k-th power of the spectral radius of the iteration matrix. If the spectral radius is less than 1, the method converges; otherwise, it diverges. For practical purposes, we monitor the residual or the change in the solution to detect convergence. Achieving fast convergence is often the goal, leading to the development of preconditioners and acceleration techniques. Understanding convergence helps in selecting the appropriate method and in setting termination criteria for stopping the iterations.

An iterative method is useful only if the sequence of approximations approaches the desired solution.

Example:

  x⁽¹⁾ = 1.5
  x⁽²⁾ = 1.75
  x⁽³⁾ = 1.875
  x⁽⁴⁾ = 1.9375

and so on.

If the values approach x = 2, then the method is converging.

If the values move farther away from the solution, the method is diverging.

Therefore, convergence is an important consideration when using iterative methods.

────────────────────────────────────────────────────────────────────────────────

The error bound

For a linear iteration x⁽ᵏ⁺¹⁾ = T x⁽ᵏ⁾ + c with solution x*, the error
satisfies:

  ||x⁽ᵏ⁾ - x*|| ≤ ||T||ᵏ · ||x⁽⁰⁾ - x*||

for any consistent norm. Therefore:

  convergence  ⟺  ||T|| < 1  for some induced norm
  convergence  ⟺  ρ(T) < 1  (spectral radius; exact criterion)

The spectral radius gives the asymptotic rate: after k iterations, the
error is roughly ρ(T)ᵏ times the initial error. The number of
iterations to reduce the error by a factor of ε is:

  k ≈ log(ε) / log(ρ(T))

This is the theoretical basis for convergence rate estimates.

────────────────────────────────────────────────────────────────────────────────

Rate classification

  ρ(T) close to 1     →  slow convergence (many iterations)
  ρ(T) ≈ 0.9          →  about 220 iterations to reduce error by 10⁻¹⁰
  ρ(T) ≈ 0.5          →  about 33 iterations to reduce error by 10⁻¹⁰
  ρ(T) ≈ 0.1          →  about 10 iterations to reduce error by 10⁻¹⁰

The number of iterations grows as 1 / (1 - ρ(T)) for ρ(T) near 1.
This is why reducing ρ(T) from 0.99 to 0.9 can give a 10× speedup.

────────────────────────────────────────────────────────────────────────────────

The practical stopping rule

Since ||T|| is not usually known, we monitor:

  • The residual:  r⁽ᵏ⁾ = b - A x⁽ᵏ⁾
  • The step size:  ||x⁽ᵏ⁾ - x⁽ᵏ⁻¹⁾||

Stop when both are below a tolerance. A common combined test:

  ||r⁽ᵏ⁾|| / ||b|| < tol

with tol typically 10⁻⁶ to 10⁻¹⁰. Setting tol too tight wastes
iterations (round-off dominates); setting it too loose gives a poor
answer.

────────────────────────────────────────────────────────────────────────────────

The relationship between residual and error

A small residual is necessary but not sufficient for a small error:

  ||x - x̂|| ≤ ||A⁻¹|| · ||b - A x̂|| = ||b - A x̂|| / σ_min(A)

The factor 1/σ_min can be huge for ill-conditioned A. So a residual of
10⁻¹⁰ can correspond to an error of 10⁻⁴ when σ_min = 10⁻⁶. This is
one of the most common misconceptions in numerical work: "the residual
is small, therefore the answer is good." It is true only if the matrix
is well-conditioned.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. RESIDUAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The residual is a practical measure of how well a computed solution satisfies the original system. It is defined as r = b - A x̂, where x̂ is the computed solution. A small residual indicates that the equations are nearly satisfied, which is often a necessary condition for a good solution. However, a small residual does not guarantee that x̂ is close to the true solution, especially when the matrix is ill-conditioned; a large condition number can amplify small residual errors into large forward errors. Nevertheless, the residual is easy to compute and is used in stopping criteria for iterative methods. Monitoring the residual allows us to assess progress and decide when to terminate the iteration. In backward error analysis, the residual directly measures the perturbation needed to make x̂ the exact solution, linking residual to stability.

In numerical Linear Algebra, the residual measures how well a computed solution satisfies the original system.

Suppose we have:

  A x̂ ≈ b

The residual is:

  r = b - A x̂

If r is close to zero, the computed solution satisfies the system closely.

Example: If:

  r = [0.001]
      [-0.002]

the residual is small, indicating that the computed solution is a good fit to the equations.

However, a small residual does not always guarantee that the computed solution is close to the true solution, especially when the problem is ill-conditioned.

────────────────────────────────────────────────────────────────────────────────

Computing the residual accurately

In floating point, computing r = b - A x̂ directly can lose precision
when ||r|| << ||b|| (catastrophic cancellation). Two practical fixes:

  1. Iterative refinement: compute r in extended precision (or with a
     compensated summation), solve A δx = r, update x̂ ← x̂ + δx

  2. Normalized residual: report ||r|| / (||A|| ||x̂|| + ||b||) rather
     than ||r|| alone, which accounts for the scale of the problem

The normalized backward error is:

  η = ||b - A x̂|| / (||A|| ||x̂|| + ||b||)

A backward stable algorithm produces η ≈ eps.

────────────────────────────────────────────────────────────────────────────────

The residual's role in iterative refinement

Iterative refinement uses the residual to improve a computed solution:

  1. Solve A x̂ ≈ b (in floating point)
  2. Compute r = b - A x̂ (accurately)
  3. Solve A δx = r (using the same factorization)
  4. Update x̂ ← x̂ + δx
  5. Repeat if needed

This can recover accuracy lost in the initial solve, especially when A
is ill-conditioned but the residual can be computed accurately. It is
a standard technique in high-precision numerical libraries.

────────────────────────────────────────────────────────────────────────────────

Residual vs error: the key inequality

  ||x - x̂||  ≤  cond(A) · ||r|| / ||A|| / ||x||

or, more simply:

  relative error  ≤  cond(A) · relative residual

This formalizes the point: a small residual only guarantees a small
error when the condition number is small.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QR DECOMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

QR decomposition is a powerful factorization that expresses a matrix A as the product of an orthogonal matrix Q and an upper triangular matrix R. The orthogonality of Q (Qᵀ Q = I) means that it preserves norms, making QR decomposition numerically stable and especially suited for least-squares problems. It is computed using Householder reflections or Givens rotations, both of which are stable and widely implemented. QR decomposition also plays a key role in eigenvalue algorithms (the QR algorithm) and in the solution of linear systems, particularly when the matrix is ill-conditioned. For overdetermined systems, QR provides a direct way to find the least-squares solution without forming the normal equations, thus avoiding squaring the condition number. Its versatility and stability make it a cornerstone of numerical linear algebra.

QR Decomposition expresses a matrix as:

  A = Q R

where Q is orthogonal and R is upper triangular.

QR is particularly useful for:
  • Least-squares problems
  • Orthogonalization
  • Eigenvalue algorithms
  • Numerically stable computations

Because orthogonal transformations preserve lengths and angles, QR methods can have strong numerical stability properties.

────────────────────────────────────────────────────────────────────────────────

QR for least squares

Given A (m×n) and b (m×1) with m ≥ n:

  A = Q R (thin)
  ||b - A x||² = ||b - Q R x||²
               = ||Qᵀ b - R x||² + ||(I - Q Qᵀ) b||²

The second term is independent of x, so the problem reduces to:

  R x̂ = Qᵀ b

which is triangular and solved by back substitution.

Why this matters:

  Normal equations:   cond(AᵀA) = cond(A)²
  QR:                 uses A directly, condition number = cond(A)

For a problem with cond(A) = 10⁶, normal equations effectively lose
12 digits (leaving only ~4 accurate digits in double precision), while
QR loses only 6 digits (leaving ~10 accurate digits). This is why QR
is the default for least squares in numerical libraries.

────────────────────────────────────────────────────────────────────────────────

Householder vs Givens

Householder reflections:
  • Each step zeroes an entire column below the diagonal
  • Cost: about 2 n² (m - n/3) flops
  • Standard for dense matrices

Givens rotations:
  • Each step zeroes a single entry
  • Cost: about 2 m n² flops (slightly higher)
  • Preferred for sparse matrices (because you can rotate to eliminate
    a single entry without disturbing zeros elsewhere)
  • Easily parallelized (each rotation acts on two rows)

Both are backward stable. The choice is a matter of structure.

────────────────────────────────────────────────────────────────────────────────

The QR algorithm for eigenvalues

Apply QR repeatedly, reversing the order of the factors:

  A⁽⁰⁾ = A
  A⁽ᵏ⁾ = Qₖ Rₖ        (QR factorization)
  A⁽ᵏ⁺¹⁾ = Rₖ Qₖ

Under mild conditions, A⁽ᵏ⁾ converges to a triangular (or
quasi-triangular) matrix whose diagonal entries are the eigenvalues of
A. This is the standard eigenvalue algorithm for dense matrices and
underlies most library implementations.

The reason it works: A⁽ᵏ⁺¹⁾ = Rₖ Qₖ = Qₖᵀ (Qₖ Rₖ) Qₖ = Qₖᵀ A⁽ᵏ⁾ Qₖ, so
each step is a similarity transformation. Since A⁽ᵏ⁾ → T (Schur form),
the eigenvalues are preserved and readable off the diagonal.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. CHOLESKY DECOMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cholesky decomposition is a specialized factorization for symmetric positive-definite matrices, which arise frequently in statistics, optimisation, and physical simulations. It factors A as A = L Lᵀ, where L is lower triangular. The decomposition is about twice as efficient as LU because it exploits symmetry and does not require pivoting for stability. Its existence is equivalent to positive definiteness, so it serves as a check for this property. Cholesky is used in solving linear systems, in generating correlated random variables, and in Kalman filters. Its square-root form also helps in maintaining numerical stability and is the basis for many advanced algorithms. The ease of computation and storage efficiency make Cholesky the method of choice for positive-definite problems.

For a symmetric positive-definite matrix:

  A = L Lᵀ

This is called Cholesky Decomposition.

Because it takes advantage of the special structure of the matrix, Cholesky can be more efficient than general LU Decomposition.

It is commonly used in numerical optimization, statistics, simulations, and solving systems involving covariance matrices.

────────────────────────────────────────────────────────────────────────────────

Cost and properties

  Factorization:  ≈ (1/3) n³ flops (half of LU)
  Storage:        roughly half of LU (lower triangle only)
  Stability:      backward stable, no pivoting needed
  Existence:      iff A is symmetric positive definite
  Failure mode:   sqrt of a negative number if A is not SPD

For SPD matrices, Cholesky is the fastest direct method available.

────────────────────────────────────────────────────────────────────────────────

Cholesky as an SPD test

During the Cholesky computation, the diagonal entries are computed as:

  lⱼⱼ = sqrt( aⱼⱼ - Σ_{k<j} lⱼₖ² )

If the argument of the square root becomes ≤ 0, the matrix is not
positive definite (or is numerically indistinguishable from non-PD).

This is the standard numerical test for positive definiteness. It is
much cheaper than computing eigenvalues: O((1/3) n³) vs O((4/3) n³).

────────────────────────────────────────────────────────────────────────────────

Solving with Cholesky

  A x = b
  L Lᵀ x = b
  L y = b      (forward substitution)
  Lᵀ x = y     (back substitution)

For symmetric positive definite systems, this is the standard direct
solver.

────────────────────────────────────────────────────────────────────────────────

Numerical caution

Even for theoretically SPD matrices, rounding can occasionally cause a
Cholesky factorization to fail if the matrix is nearly singular or if
the computed matrix has small negative eigenvalues due to rounding. In
such cases, adding a small regularization (A + ε I) restores positive
definiteness and makes Cholesky succeed, at the cost of a slight bias.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. EIGENVALUE PROBLEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Eigenvalue problems are central to many areas of science and engineering, from vibration analysis to quantum mechanics. The problem is to find scalars λ (eigenvalues) and nonzero vectors v (eigenvectors) such that A v = λ v. For large matrices, directly solving the characteristic polynomial is impractical; instead, numerical algorithms like the QR algorithm or power iteration are used. These methods exploit iterative transformations to converge to the eigenvalues and eigenvectors without forming the polynomial. The QR algorithm, in particular, is the standard for dense eigenvalue problems due to its stability and efficiency. Eigenvalue computations are essential for understanding the behaviour of dynamical systems, performing principal component analysis, and many other applications. Numerical methods for eigenvalues require careful attention to conditioning and stability, as small perturbations can significantly affect the computed spectrum.

Numerical Linear Algebra also deals with finding eigenvalues and eigenvectors.

The eigenvalue problem is:

  A v = λ v

The goal is to find the values of λ and corresponding vectors v.

For large matrices, directly solving the characteristic polynomial can be computationally expensive.

Therefore, numerical algorithms such as the QR Algorithm are used to approximate eigenvalues efficiently.

────────────────────────────────────────────────────────────────────────────────

Why the characteristic polynomial is avoided

For an n×n matrix, the characteristic polynomial is:

  p(λ) = det(A - λ I)

Expanding this determinant for n ≥ 5 is impractical, and even for
moderate n the coefficients of p(λ) can be extremely ill-conditioned:
a tiny change in the coefficients can cause large changes in the roots.

Example: for n = 20, the coefficients of p(λ) can range over many
orders of magnitude, and computing the roots from the coefficients is
numerically hopeless even in double precision. The Wilkinson polynomial
is the classic demonstration: a polynomial with seemingly innocent
roots can have severely ill-conditioned coefficients.

This is why eigenvalue algorithms work directly with A, not with
p(λ).

────────────────────────────────────────────────────────────────────────────────

Power iteration

The simplest eigenvalue algorithm, for finding the dominant eigenvalue
(largest magnitude):

  x⁽⁰⁾ = random vector
  for k = 0, 1, 2, ...:
    y⁽ᵏ⁾ = A x⁽ᵏ⁾
    x⁽ᵏ⁺¹⁾ = y⁽ᵏ⁾ / ||y⁽ᵏ⁾||
    λ⁽ᵏ⁾ = x⁽ᵏ⁾ᵀ A x⁽ᵏ⁾ / (x⁽ᵏ⁾ᵀ x⁽ᵏ⁾)       (Rayleigh quotient)

The sequence λ⁽ᵏ⁾ converges to the dominant eigenvalue, with rate
proportional to |λ₂ / λ₁|ᵏ, where λ₁ is the dominant eigenvalue and λ₂
is the second largest in magnitude.

Limitations:
  • Only finds the dominant eigenvalue
  • Slow if λ₁ and λ₂ have similar magnitudes
  • Fails if the initial vector is orthogonal to the dominant eigenvector

Inverse iteration (applying power iteration to A⁻¹) finds the smallest
eigenvalue. Shifted inverse iteration (applying it to (A - σ I)⁻¹)
finds the eigenvalue nearest σ.

────────────────────────────────────────────────────────────────────────────────

The QR algorithm

For dense matrices, the QR algorithm is the standard method:

  1. Reduce A to Hessenberg form (upper Hessenberg: zeros below the
     first subdiagonal) via Householder reflections
  2. Iterate:
       A⁽ᵏ⁾ = Qₖ Rₖ
       A⁽ᵏ⁺¹⁾ = Rₖ Qₖ
  3. Use shifts (Wilkinson shifts) to accelerate convergence
  4. When the subdiagonal entries become small, deflate: split the
     matrix into smaller blocks and continue on each

Each iteration is a similarity transformation, so the eigenvalues are
preserved. The shifts accelerate convergence to cubic (or better) per
iteration in the final stages. The algorithm converges to the Schur
form, whose diagonal entries are the eigenvalues.

This is the algorithm behind most library eigenvalue routines
(LAPACK's dgeev, for example).

────────────────────────────────────────────────────────────────────────────────

Symmetric eigenvalue problems

For symmetric A, the eigenvalues are real, and the eigenvectors can be
chosen orthonormal. The symmetric eigenvalue problem is much better
conditioned than the general case, and specialized algorithms exploit
this:

  • Jacobi rotations (slow but very accurate)
  • Tridiagonalization + QR algorithm (standard library method)
  • Lanczos iteration (for large sparse symmetric matrices)

The spectral theorem guarantees:

  A = Q D Qᵀ

with Q orthogonal and D diagonal. This is the gold standard of
eigenvalue decompositions and underlies PCA, vibration analysis, and
many other applications.

────────────────────────────────────────────────────────────────────────────────

Eigenvalue conditioning

The sensitivity of an eigenvalue to perturbations depends on the
matrix's structure:

  • Symmetric A: eigenvalues are well-conditioned; perturbation in
    A of size ε causes eigenvalue changes of at most ε (by Weyl's
    inequality)
  • Non-symmetric A: eigenvalues can be extremely sensitive,
    especially when eigenvectors are nearly parallel (defective or
    nearly-defective matrices)
  • Jordan blocks: eigenvalues can have sensitivity of order ε^(1/k)
    for a k×k Jordan block, which is much worse than linear

The practical rule: eigenvalue computation is stable for symmetric
matrices, but for general non-symmetric matrices you should be
prepared for the eigenvalues to change significantly under small
perturbations of the matrix.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. SINGULAR VALUE DECOMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Singular Value Decomposition (SVD) is one of the most versatile and powerful tools in numerical linear algebra. It factors any matrix A (rectangular or square) as A = U Σ Vᵀ, where U and V are orthogonal matrices and Σ is a diagonal matrix of non-negative singular values. The singular values reveal the intrinsic structure: their magnitudes indicate the importance of each dimension, and their count gives the rank of A. SVD is used in data compression, where keeping only the largest singular values yields low-rank approximations; in least-squares, where it provides the minimum-norm solution; and in principal component analysis, where it captures the dominant modes of variation. Its numerical stability and ability to handle rank-deficient matrices make it the method of choice for many problems. The SVD is computationally more expensive than other factorizations, but its benefits often outweigh the cost.

Another important numerical technique is Singular Value Decomposition:

  A = U Σ Vᵀ

SVD is particularly valuable because it works with rectangular matrices and can reveal the important structure of a dataset.

It is used in:
  • Data compression
  • Dimensionality reduction
  • Image processing
  • Machine learning
  • Recommendation systems
  • Least squares
  • Rank approximation

────────────────────────────────────────────────────────────────────────────────

Properties

For A of size m×n (m ≥ n):

  U:    m×n (thin) or m×m (full), orthogonal
  Σ:    n×n (thin) or m×n (full), diagonal with σ₁ ≥ σ₂ ≥ ... ≥ σₙ ≥ 0
  V:    n×n, orthogonal

Key facts:

  • σᵢ ≥ 0, always real and non-negative
  • rank(A) = number of nonzero σᵢ
  • cond₂(A) = σ₁ / σₙ (when σₙ ≠ 0)
  • ||A||₂ = σ₁ (spectral norm)
  • ||A||_F = √(Σ σᵢ²) (Frobenius norm)
  • The columns of U span Col(A), the columns of V span Row(A)

────────────────────────────────────────────────────────────────────────────────

The pseudoinverse via SVD

The Moore-Penrose pseudoinverse is:

  A⁺ = V Σ⁺ Uᵀ

where Σ⁺ is the transpose of Σ with each nonzero singular value
inverted (zeros stay zero).

For any matrix A and any vector b:

  x̂ = A⁺ b

is the minimum-norm least-squares solution:

  • Among all x minimizing ||A x - b||, x̂ has the smallest ||x||
  • If A has full column rank, x̂ is the unique least-squares solution
  • If A is underdetermined, x̂ is the minimum-norm solution

This is the most general way to solve linear systems.

────────────────────────────────────────────────────────────────────────────────

Numerical rank and truncation

In floating point, singular values never become exactly zero; they
become very small. The numerical rank is defined by a threshold:

  rank(A) = number of σᵢ > tol · σ₁

with tol typically around eps · max(m, n) or 10⁻¹⁰ to 10⁻¹² for double
precision. Singular values below this threshold are treated as zero.

This is how SVD handles rank-deficient problems gracefully: it identifies
which directions carry real information and discards the rest.

────────────────────────────────────────────────────────────────────────────────

Computational cost

For A of size m×n with m ≥ n:

  Full SVD:   ≈ 2 m n² - (2/3) n³ flops (roughly like QR)
  Thin SVD:   same asymptotic cost, less storage

SVD is more expensive than LU or QR but provides the most information
and the best stability. It is the tool of choice when rank deficiency,
ill-conditioning, or near-dependence is a concern.

────────────────────────────────────────────────────────────────────────────────

SVD for data analysis

The SVD of a data matrix X (n observations × p features) gives:

  X = U Σ Vᵀ

The columns of V are the principal directions (loadings). The columns
of U Σ are the principal component scores. The singular values σᵢ
encode the variance:

  variance along PC i = σᵢ² / (n - 1)

This is exactly Principal Component Analysis, expressed as SVD. The
SVD route is numerically superior to forming the covariance matrix
XᵀX/（n-1) and eigendecomposing it (the latter squares the condition
number).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. SPARSE MATRICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sparse matrices are matrices where most of the entries are zero. They arise naturally in many applications, such as finite element discretisations of partial differential equations, network analysis, and large-scale optimisation. Exploiting sparsity is essential for solving large problems because storing and operating on all entries would be prohibitively expensive. Sparse storage formats, such as compressed sparse row (CSR) or coordinate (COO), store only the non-zero entries along with their indices, drastically reducing memory usage. Moreover, algorithms designed for sparse matrices, including sparse LU, sparse Cholesky, and iterative methods, are much faster than their dense counterparts. Understanding sparse matrix techniques is a key skill in scientific computing and data science, where large but sparse datasets are common.

Large real-world systems often contain matrices where most entries are zero.

Example:

  A = [5  0  0  0]
      [0  3  0  0]
      [0  0  7  0]
      [0  0  0  2]

This is a sparse matrix because most entries are zero.

Instead of storing every zero, numerical software can store only the nonzero values and their locations.

This can greatly reduce:
  • Memory usage
  • Computation time
  • Storage requirements

Sparse matrix methods are extremely important when dealing with very large systems.

────────────────────────────────────────────────────────────────────────────────

The core sparse formats

COO (Coordinate format):
  • Store (row, column, value) triples
  • Simple to construct (append entries as you generate them)
  • Not optimized for arithmetic (finding a row requires searching)
  • Useful for matrix assembly

CSR (Compressed Sparse Row):
  • Store values in a single array, with two index arrays:
    - indices: column index of each nonzero
    - indptr: start position of each row in the values/indices arrays
  • Fast row access
  • Standard for most sparse linear algebra operations

CSC (Compressed Sparse Column):
  • Same idea, but column-major
  • Fast column access
  • Often used for operations that traverse columns

  Format   Best for                        Common use
  ────────────────────────────────────────────────────────────
  COO      Building a matrix incrementally  Input format
  CSR      Row-oriented operations         Matrix-vector products
  CSC      Column-oriented operations      Factorization

────────────────────────────────────────────────────────────────────────────────

Sparsity and cost

For a sparse matrix with nnz non-zeros:

  Memory:         O(nnz) instead of O(n²)
  Matrix-vector:  O(nnz) instead of O(n²)
  LU or Cholesky: O(nnz · fill) depends on the ordering
  Iterative:      O(k · nnz) for k iterations

The "fill" is the number of new non-zeros introduced by factorization.
For structured problems (e.g., 2D PDEs on a grid), good orderings keep
fill relatively small, making sparse direct solvers practical for
large problems.

────────────────────────────────────────────────────────────────────────────────

A concrete sparsity example

Consider the 2D Poisson equation discretized on a 100×100 grid:

  • Grid points: 10,000
  • Unknowns:     10,000
  • Matrix size:  10,000 × 10,000 = 10⁸ entries
  • Non-zeros:    about 5 × 10,000 = 50,000

If stored densely, the matrix uses 10⁸ × 8 = 800 MB. Stored sparsely
(CSR), it uses about 50,000 × 12 = 600 KB a 1,000× reduction.

The dense LU factorization of this matrix would cost 10¹² flops and
require 800 MB of memory. The sparse version (with a good ordering)
costs about 10⁸ flops and uses about 10 MB. This is why sparse
methods are essential.

────────────────────────────────────────────────────────────────────────────────

Fill-in and ordering

The fill-in produced during sparse LU or Cholesky depends strongly on
how the rows and columns are ordered. The standard orderings:

  • Minimum degree: repeatedly eliminate the row/column with fewest
    non-zeros in its row
  • Nested dissection: recursively partition the graph into two halves,
    ordering separator vertices last
  • Approximate minimum fill: a cheaper approximation of minimum degree
  • Reverse Cuthill-McKee: minimizes bandwidth (good for structured grids)

The choice of ordering can change factorization time and memory by
orders of magnitude. In sparse solvers, the ordering is often the
most consequential algorithmic decision after the matrix structure
itself.

────────────────────────────────────────────────────────────────────────────────

Sparse triangular solves and iterative methods

Sparse triangular solves (forward and back substitution on sparse L
and U) are O(nnz(L) + nnz(U)) operations. This is much cheaper than
the O(n²) dense case, but still requires care because the sparsity
patterns of L and U are not always known in advance.

Iterative methods on sparse matrices:
  • Each iteration is O(nnz) one matrix-vector product
  • Convergence depends on the spectral properties, not nnz
  • For very large sparse systems, this is often the only viable approach

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. DIRECT METHODS VS. ITERATIVE METHODS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Numerical Linear Algebra methods can be broadly classified into direct and iterative methods. Direct methods compute the solution in a fixed number of operations, typically based on matrix factorisations, and are guaranteed to produce the result (up to round-off) after that many steps. They are robust and predictable, making them suitable for small to medium-sized problems or dense matrices. Iterative methods, on the other hand, generate a sequence of approximations that converge to the solution. They are often the only practical choice for very large sparse systems because they can be stopped when sufficient accuracy is achieved and per-iteration cost is low. The choice between them depends on factors such as matrix size, sparsity, conditioning, and available computational resources. Hybrid approaches, where direct methods are used as preconditioners for iterative ones, are common in advanced solvers.

Numerical Linear Algebra methods can generally be divided into two major categories.

────────────────────────────────────────────────────────────────────────────────

Direct Methods

Direct methods attempt to obtain the solution through a fixed sequence of operations.

Examples include:
  • Gaussian Elimination
  • LU Decomposition
  • QR Decomposition
  • Cholesky Decomposition

For an ideal exact-arithmetic setting, these methods produce the solution after a finite sequence of operations.

────────────────────────────────────────────────────────────────────────────────

Iterative Methods

Iterative methods start with an approximation and repeatedly improve it.

Examples include:
  • Jacobi Method
  • Gauss-Seidel Method
  • Conjugate Gradient Method
  • GMRES

These methods are particularly useful for very large or sparse systems.

────────────────────────────────────────────────────────────────────────────────

The trade-off table

  Criterion              Direct                    Iterative
  ──────────────────────────────────────────────────────────────────────────
  Cost                   O(n³) (dense)             O(k · nnz)
  Predictability         Deterministic             Depends on convergence
  Memory                 O(n²) (dense factors)     O(nnz) + a few vectors
  Accuracy               High, backward stable    Depends on tol
  Large sparse systems   Often infeasible          The only option
  Multiple RHS           Very efficient (reuse)    Also efficient
  Hardness (ill-cond)    May still work            May not converge
  Implementing           Well understood           Requires tuning
  Parallelism            Good, but serial steps    Depends on method

────────────────────────────────────────────────────────────────────────────────

When to choose which

  Dense n < 10,000:              Direct (LU, Cholesky, QR)
  Dense n > 10,000:              Iterative or specialized direct
  Sparse 2D n < 10⁶:             Direct (sparse LU, Cholesky)
  Sparse 2D n > 10⁶:             Iterative + preconditioner
  Sparse 3D n < 10⁵:             Direct
  Sparse 3D n > 10⁵:             Iterative + preconditioner
  Multiple right-hand sides:     Direct (factor once)
  Single right-hand side, huge:  Iterative

These thresholds are rough; the actual choice depends on hardware,
available memory, and the specific problem.

────────────────────────────────────────────────────────────────────────────────

Preconditioning: bridging the gap

The key idea: transform A x = b into an equivalent system that is
easier to solve iteratively:

  M⁻¹ A x = M⁻¹ b

where M ≈ A is easier to invert than A. If M is close to A in some
sense, the transformed system has a much smaller condition number,
and iterative methods converge much faster.

Common preconditioners:

  • Diagonal (Jacobi): M = diag(A). Cheap, modest improvement.
  • Incomplete LU (ILU): approximate LU factorization dropping small
    entries. Very effective for many problems.
  • Incomplete Cholesky: SPD analogue of ILU.
  • Algebraic multigrid: builds a hierarchy of coarse problems.
  • Domain decomposition: splits the problem spatially.

Preconditioning often makes the difference between an iterative method
that takes 10,000 iterations and one that takes 50. The choice of
preconditioner is usually more important than the choice of iterative
method.

────────────────────────────────────────────────────────────────────────────────

The hybrid approach

Even in iterative solvers, direct factorizations appear as
preconditioners:

  • Solve A x = b iteratively, using an incomplete factorization of A
    as the preconditioner
  • Or: use a direct factorization on a coarse grid, interpolate to a
    fine grid, and iterate

This is common in multigrid methods and in high-performance scientific
simulation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. CONJUGATE GRADIENT METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Conjugate Gradient (CG) method is a powerful iterative technique specifically designed for solving systems A x = b where A is symmetric positive-definite. It is a Krylov subspace method that, in exact arithmetic, converges to the exact solution in at most n iterations, where n is the matrix size. In practice, it often converges much faster, especially when the matrix has a clustered spectrum. CG is particularly efficient for large sparse systems because each iteration requires only one matrix-vector product and a few vector operations. It is widely used in computational mechanics, image processing, and machine learning. The method is also the basis for many preconditioned variants, which greatly accelerate convergence for ill-conditioned problems. Understanding CG is essential for anyone working with large-scale linear systems.

The Conjugate Gradient Method is an important iterative method for solving systems of the form:

  A x = b

when A is symmetric positive-definite.

Instead of directly eliminating variables, the method searches for the solution through a sequence of carefully chosen directions.

It is especially useful for large sparse systems where direct factorization would require too much memory or computation.

────────────────────────────────────────────────────────────────────────────────

The algorithm

Given A (SPD), b, initial guess x⁽⁰⁾ (often 0):

  r⁽⁰⁾ = b - A x⁽⁰⁾
  p⁽⁰⁾ = r⁽⁰⁾

  for k = 0, 1, 2, ...:
    αₖ = (r⁽ᵏ⁾ᵀ r⁽ᵏ⁾) / (p⁽ᵏ⁾ᵀ A p⁽ᵏ⁾)
    x⁽ᵏ⁺¹⁾ = x⁽ᵏ⁾ + αₖ p⁽ᵏ⁾
    r⁽ᵏ⁺¹⁾ = r⁽ᵏ⁾ - αₖ A p⁽ᵏ⁾

    if ||r⁽ᵏ⁺¹⁾|| < tol:  stop

    βₖ = (r⁽ᵏ⁺¹⁾ᵀ r⁽ᵏ⁺¹⁾) / (r⁽ᵏ⁾ᵀ r⁽ᵏ⁾)
    p⁽ᵏ⁺¹⁾ = r⁽ᵏ⁺¹⁾ + βₖ p⁽ᵏ⁾

Key properties:

  • Each iteration costs one matrix-vector product (O(nnz)) and a few
    vector operations (O(n))
  • Directions p⁽ᵏ⁾ are A-conjugate: p⁽ᵏ⁾ᵀ A p⁽ʲ⁾ = 0 for j ≠ k
  • This conjugation ensures no wasted work each direction produces
    independent progress
  • In exact arithmetic, CG converges in at most n iterations
  • In floating point, convergence depends on the spectrum of A

────────────────────────────────────────────────────────────────────────────────

Why A-conjugacy matters

Standard gradient descent reuses the same information repeatedly. CG
chooses search directions that are orthogonal in the A-inner product,
which guarantees that once a direction is used, it is not needed again.
This is what makes CG terminate in n steps instead of needing many
more.

The A-inner product is ⟨u, v⟩_A = uᵀ A v. For SPD A, this is a valid
inner product, and the conjugate directions are orthonormal in this
inner product.

────────────────────────────────────────────────────────────────────────────────

Convergence rate

The classic convergence bound for CG (for A SPD with condition number κ):

  ||x⁽ᵏ⁾ - x*||_A / ||x⁽⁰⁾ - x*||_A ≤ 2 ((√κ - 1)/(√κ + 1))ᵏ

So the number of iterations to reach relative error ε is roughly:

  k ≈ (1/2) √κ · log(2/ε)

This is much better than the O(κ) bound for gradient descent. The
square root comes from the conjugate directions.

Example: for κ = 100 and ε = 10⁻⁶:

  CG:           k ≈ 0.5 · 10 · 6 = 30 iterations
  Gradient:     k ≈ 100 · 6 = 600 iterations

CG is dramatically faster for ill-conditioned SPD systems.

────────────────────────────────────────────────────────────────────────────────

Preconditioned CG (PCG)

Replacing the residual norm with a preconditioned norm:

  r⁽ᵏ⁾ = b - A x⁽ᵏ⁾
  z⁽ᵏ⁾ = M⁻¹ r⁽ᵏ⁾
  p⁽ᵏ⁾ = z⁽ᵏ⁾ + βₖ p⁽ᵏ⁻¹⁾

with βₖ = (z⁽ᵏ⁾ᵀ r⁽ᵏ⁾) / (z⁽ᵏ⁻¹⁾ᵀ r⁽ᵏ⁻¹⁾).

The preconditioner M is chosen SPD and easy to invert (e.g., diagonal
or incomplete Cholesky). The convergence bound now depends on the
condition number of M⁻¹ A, which is much smaller than κ(A) when M is
a good approximation.

────────────────────────────────────────────────────────────────────────────────

Limitations of CG

  • Requires SPD A. For general systems, use GMRES, BiCGSTAB, or other
    Krylov methods.
  • Convergence can be slow for poorly conditioned systems without
    preconditioning.
  • Floating-point loss of orthogonality can cause the method to
    require more than n iterations (though in practice it usually
    behaves well).

────────────────────────────────────────────────────────────────────────────────

Other Krylov methods

For non-SPD systems:

  • GMRES (Generalized Minimal Residual): minimizes the residual over
    the Krylov subspace. Works for any matrix but requires storing all
    previous vectors (memory grows with iterations).
  • BiCGSTAB: cheaper memory, works for general matrices, sometimes
    less reliable than GMRES.
  • MINRES: for symmetric indefinite matrices.
  • LSQR: for least-squares problems.

All these methods have the same skeleton as CG: build a Krylov subspace
and extract an approximate solution. The differences are in which
norm is minimized and what storage is required.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. COMPUTATIONAL COMPLEXITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Computational complexity measures the amount of resources (typically time and memory) required by an algorithm as a function of the input size. In numerical linear algebra, the most common measure is the number of floating-point operations (flops). For dense matrix operations, the complexity is often O(n³) for factorisations and O(n²) for triangular solves. Understanding these complexities is crucial for predicting the scalability of algorithms. For example, doubling the matrix size increases the cost of Gaussian elimination by a factor of eight, which can quickly become prohibitive. This is why sparse and iterative methods are essential for very large problems. Complexity analysis also guides the selection of algorithms: for small n, a simpler method may suffice, while for large n, more sophisticated algorithms are necessary.

Numerical Linear Algebra also studies how much computational work an algorithm requires.

For example, solving a dense n×n system using standard Gaussian Elimination requires approximately:

  O(n³)

operations.

This means that if the size of the matrix doubles, the computational work can increase by roughly a factor of eight.

This is why algorithm efficiency becomes extremely important for large matrices.

────────────────────────────────────────────────────────────────────────────────

Example of Computational Growth

Suppose a method requires approximately n³ operations.

  For n = 10:    10³ = 1,000
  For n = 100:   100³ = 1,000,000
  For n = 1,000: 1,000³ = 1,000,000,000

This demonstrates why numerical algorithms must be designed carefully when dealing with large matrices.

────────────────────────────────────────────────────────────────────────────────

The standard complexity table

  Operation                       Flops             Memory
  ──────────────────────────────────────────────────────────────────────
  Matrix-vector product (dense)   ~2n²              O(n)
  Matrix-matrix product (dense)   ~2n³              O(n²)
  LU factorization                ~(2/3)n³          O(n²)
  Cholesky factorization          ~(1/3)n³          O(n²)/2
  QR factorization                ~2n³              O(n²)
  SVD (thin)                      ~4n³              O(n²)
  Triangular solve                ~n²               O(n)
  Power iteration (k steps)       ~k·n²             O(n)
  CG (k steps, dense A)           ~k·n²             O(n)
  CG (k steps, sparse A)          ~k·nnz            O(n)
  Jacobi/Gauss-Seidel (k steps)   ~k·nnz            O(n)

All costs are for square n×n or general m×n with m ≈ n. Dense
matrix-matrix multiplication can be faster in practice via Strassen's
algorithm (O(n^2.81)) or cache-optimized BLAS, but the cubic leading
term is the standard measure.

────────────────────────────────────────────────────────────────────────────────

Why this matters

  • n = 100:   most methods are instant
  • n = 1000:  LU takes about 0.1 second
  • n = 10000: LU takes about 10 seconds and 800 MB of memory
  • n = 100000: LU would take about 10⁴ seconds and 80 GB infeasible

This is why the threshold for "direct vs iterative" exists. The cubic
scaling means that a 10× increase in n costs 1000× more work.

────────────────────────────────────────────────────────────────────────────────

The role of sparse structure

For sparse matrices with nnz non-zeros (nnz ≪ n²):

  • Matrix-vector product: O(nnz), not O(n²)
  • Iterative methods: O(k · nnz), where k is the iteration count
  • Sparse direct methods: O(nnz · fill), where fill depends on ordering

For structured problems (2D/3D PDEs), the sparsity is so extreme that
the iterative cost can be millions of times lower than the dense cost.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. NUMERICAL LINEAR ALGEBRA IN COMPUTER SCIENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Numerical Linear Algebra is integral to many areas of Computer Science. In machine learning, training algorithms involve massive matrix operations, from weight updates to backpropagation. Computer graphics relies on matrix transformations for rendering 3D scenes, and computer vision uses linear algebra for image processing and feature extraction. Data science uses SVD and PCA to reduce dimensionality and uncover patterns. Even in artificial intelligence, optimisation algorithms like gradient descent often require solving linear systems or performing matrix factorisations. As hardware accelerators (GPUs) become more common, efficient numerical linear algebra implementations are critical for performance. Thus, a solid understanding of numerical methods is essential for computer scientists working at the intersection of software and mathematics.

Numerical Linear Algebra has many applications in Computer Science.

Machine Learning
  • Neural networks perform enormous numbers of matrix and vector operations

Computer Graphics
  • Matrices are used for transformations such as rotation, scaling, and projection

Computer Vision
  • Images and visual data are represented using matrices and processed using numerical algorithms

Data Science
  • Large datasets are represented as matrices and analyzed using methods such as SVD and PCA

Artificial Intelligence
  • Optimization algorithms frequently require solving systems involving matrices

Scientific Computing
  • Computers use numerical Linear Algebra to simulate physical and mathematical systems

────────────────────────────────────────────────────────────────────────────────

Why BLAS and LAPACK matter

The performance of almost every scientific Python, Julia, MATLAB, or
R program depends on the underlying BLAS (Basic Linear Algebra
Subprograms) and LAPACK (Linear Algebra Package) libraries:

  • BLAS: level-1 (vector), level-2 (matrix-vector), level-3
    (matrix-matrix) operations
  • LAPACK: factorizations and solvers built on top of BLAS

Because these libraries are heavily optimized for cache locality and
SIMD instructions, a single matrix-matrix multiply can be 100× faster
through BLAS than through naive code.

This is why code like:

  # Slow (naive Python loop)
  for i in range(n):
    for j in range(n):
      C[i, j] = sum(A[i, k] * B[k, j] for k in range(n))

is dramatically slower than:

  # Fast (calls BLAS)
  C = A @ B

The library call is not just more concise; it is orders of magnitude
faster because it uses cache-blocked, vectorized implementations.

────────────────────────────────────────────────────────────────────────────────

The GPU effect

Modern machine learning is built on GPUs because matrix-matrix
multiplication is embarrassingly parallel: the (i, j) entry of C only
depends on row i of A and column j of B, so all entries can be
computed simultaneously. A single GPU can achieve 10–100 TFLOPs for
matrix-matrix multiply, compared to ~100 GFLOPs for a CPU.

This has reshaped numerical linear algebra in practice: algorithms
that are "GPU-friendly" (e.g., block operations, minimal sequential
dependencies) are often preferred over algorithms that are optimal
in flops, because the GPU makes flops cheap.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. NUMERICAL LINEAR ALGEBRA IN ENGINEERING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Engineering disciplines rely heavily on numerical linear algebra to model and simulate physical systems. Structural engineers use it to determine stresses and displacements in buildings and bridges. Electrical engineers solve circuit equations and power flow problems. Mechanical engineers analyse vibrations and control systems. In all these cases, the governing equations are often linear or linearised, resulting in large sparse systems that must be solved efficiently. Numerical methods like finite element analysis (FEA) generate matrices that are solved using LU, Cholesky, or iterative methods. The accuracy and speed of these simulations directly impact design decisions, safety assessments, and cost optimisation. Consequently, engineers must understand the principles of numerical linear algebra to use simulation software effectively and to interpret its results correctly.

Engineers frequently encounter systems such as:

  A x = b

Examples:
  • Structural engineering: calculating unknown forces in a structure
  • Electrical engineering: solving circuit equations
  • Mechanical engineering: simulations of physical systems
  • Civil engineering: structural models with thousands of variables

Numerical Linear Algebra allows these problems to be solved efficiently using computers.

────────────────────────────────────────────────────────────────────────────────

The finite element pipeline

A typical finite element simulation proceeds as:

  1. Discretize the domain into elements (triangles, tetrahedra, ...)
  2. Assemble the stiffness matrix K (sparse) and load vector f
  3. Apply boundary conditions (modifying rows of K and f)
  4. Solve K u = f for displacements u
  5. Post-process: compute stresses, strains, etc.

Step 4 is where numerical linear algebra lives. For a 3D mesh with
10⁶ nodes:

  • K is 10⁶ × 10⁶
  • K is sparse (about 10⁷ non-zeros for typical meshes)
  • Direct solver: sparse Cholesky with nested dissection ordering,
    O(n^1.5) to O(n²) cost, feasible up to a few million unknowns
  • Iterative solver: conjugate gradient with algebraic multigrid
    preconditioner, O(n) to O(n log n) cost, feasible for much larger
    problems

The choice between direct and iterative depends on the specific problem
and hardware. Most commercial FEA packages offer both.

────────────────────────────────────────────────────────────────────────────────

Circuit simulation

For a circuit with N nodes, nodal analysis gives a linear system:

  G v = i

where G is the conductance matrix (sparse, often symmetric positive
definite) and i is the vector of injected currents. Modern circuit
simulators use sparse LU (with pivoting) because the matrices are
typically nonsymmetric (due to dependent sources). The sparsity comes
from the fact that each node is connected to only a few other nodes.

Transient analysis adds a time dimension: the system is solved at each
time step with a slightly modified matrix, so the matrix changes but
its sparsity pattern stays the same. Sparse LU is recomputed at each
step (or updated incrementally).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. NUMERICAL LINEAR ALGEBRA IN REAL-WORLD SIMULATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Real-world simulations, such as weather forecasting, climate modelling, and aerodynamics, involve solving systems with millions of unknowns derived from discretised partial differential equations. These systems are typically sparse and require sophisticated numerical linear algebra techniques to be solved within reasonable time and memory limits. Direct methods are often infeasible; instead, preconditioned iterative methods are used. The choice of preconditioner, which is often based on incomplete factorisations or domain decomposition, greatly affects convergence. The development of efficient solvers is a field of active research, with applications in many areas of science and engineering. The example of temperature distribution in a building illustrates how a physical domain is divided into small cells, leading to a linear system that can be solved numerically. This approach is the essence of computational science.

Suppose engineers want to simulate the temperature distribution across a building.

The building can be divided into many small regions.

Each region has an unknown temperature.

The relationships between neighboring regions produce a large system:

  A x = b

If the building is divided into thousands of regions, the resulting matrix may have thousands of rows and columns.

A numerical Linear Algebra algorithm can solve the system and determine the approximate temperature at each location.

This demonstrates how a mathematical matrix problem can represent a real physical system.

────────────────────────────────────────────────────────────────────────────────

The discretization-to-solve pipeline

  1. Physics: write down the governing PDE (e.g., heat equation)
  2. Discretize: divide the domain into cells and approximate derivatives
  3. Assemble: build the sparse matrix A and vector b
  4. Solve: choose direct or iterative method, with or without preconditioning
  5. Interpret: the solution vector x gives the temperature at each cell

Each stage has its own numerical concerns:

  • Discretization: introduces truncation error (order of accuracy)
  • Assembly: introduces round-off error (from integrals and combinations)
  • Solve: introduces round-off error and (for iterative) truncation error
  • Interpretation: amplifies errors if the problem is ill-conditioned

The total error budget combines all four, and the weakest link
determines the achievable accuracy.

────────────────────────────────────────────────────────────────────────────────

Weather forecasting by numbers

A global weather model might involve:

  • Grid points on the globe:       10⁷ to 10⁸
  • Variables per point:            5 to 20 (temperature, pressure, ...)
  • Time steps per forecast:        100 to 1000
  • Solve per time step:            implicit methods (large linear systems)

The total computational cost is enormous. Modern forecasting centers
run on supercomputers with thousands of cores and use specialized
algorithms:

  • Semi-implicit schemes: avoid solving large systems directly by
    combining explicit and implicit steps
  • Spectral methods: transform to Fourier space, where the Poisson
    equation becomes diagonal
  • Domain decomposition: split the globe into regions, solve in
    parallel

This illustrates that numerical linear algebra is not just a supporting
tool but a fundamental design constraint in large-scale simulation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. PRACTICAL WORKFLOW FOR A NUMERICAL SOLVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A useful checklist for solving a linear system numerically, put together from the principles above.

────────────────────────────────────────────────────────────────────────────────

Step 1: Understand the matrix

  • Size (n): how large is the system?
  • Structure: symmetric? positive definite? triangular? banded?
  • Sparsity: what fraction of entries are non-zero?
  • Conditioning: estimate cond(A), or at least note whether A is
    likely ill-conditioned (e.g., from singular values or pivots)

────────────────────────────────────────────────────────────────────────────────

Step 2: Choose the method

  • SPD and moderate size:                Cholesky
  • General square and moderate size:      LU with partial pivoting
  • Overdetermined least squares:          QR (or SVD)
  • Rank-deficient or near-singular:       SVD
  • Very large sparse:                     iterative (CG for SPD, GMRES
                                           for general) + preconditioner
  • Many right-hand sides:                 factor once, solve many

────────────────────────────────────────────────────────────────────────────────

Step 3: Implement and verify

  • Build A and b carefully (watch for typos and units)
  • Factorize or set up the iteration
  • Compute the residual r = b - A x̂
  • Check ||r|| / (||A|| ||x̂|| + ||b||) is it small (≈ eps)?
  • Check the backward error estimate

────────────────────────────────────────────────────────────────────────────────

Step 4: Diagnose problems

  • Large residual:                  the algorithm may not have converged
                                     or the system may be inconsistent
  • Small residual but wrong answer: ill-conditioned matrix (large
                                     condition number)
  • Iterative method doesn't converge: bad preconditioner, or the
                                     matrix is indefinite for CG
  • Factors fail or produce NaN:     zero pivot, division by zero,
                                     singular matrix

────────────────────────────────────────────────────────────────────────────────

Step 5: Refine if needed

  • Iterative refinement for accuracy
  • Higher precision (float128 or arbitrary precision) for extreme
    ill-conditioning
  • Regularization for nearly singular problems
  • Reformulation (e.g., rescale rows/columns) for poorly scaled
    problems

────────────────────────────────────────────────────────────────────────────────

The scaling example

If the matrix has entries ranging from 10⁻¹⁰ to 10¹⁰, the algorithm
may lose accuracy even if it is stable. Rescaling each row by its
largest entry (row equilibration) can often restore accuracy.

  A x = b  →  D A x = D b

where D is diagonal with Dᵢᵢ = 1 / maxⱼ |Aᵢⱼ|. This is cheap and
often dramatically improves conditioning.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. IMPORTANT CONCEPTS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Mastering numerical linear algebra requires familiarity with a core set of concepts that underpin all algorithms and analyses. Floating-point arithmetic and round-off error are the starting points, as they define the environment in which computations take place. Truncation error arises when infinite processes are approximated. The condition number characterises the sensitivity of the problem itself, while stability describes the algorithm's behaviour under perturbations. Residuals provide a practical check on the quality of a computed solution. Understanding these concepts is essential for interpreting results and diagnosing potential issues. Additionally, knowledge of the major algorithms Gaussian elimination, LU, QR, Cholesky, iterative methods, eigenvalue algorithms, and SVD and their applications is fundamental. Finally, awareness of computational complexity and sparse matrix techniques is crucial for handling large-scale problems efficiently. Together, these concepts form the bedrock of practical computational linear algebra.

The major concepts in Numerical Linear Algebra include:

  • Floating-Point Arithmetic
  • Round-Off Error
  • Truncation Error
  • Conditioning
  • Stability
  • Residuals
  • Gaussian Elimination
  • LU Decomposition
  • QR Decomposition
  • Cholesky Decomposition
  • Iterative Methods
  • Eigenvalue Algorithms
  • Singular Value Decomposition
  • Sparse Matrices
  • Computational Complexity

These concepts form the foundation of computational Linear Algebra.

────────────────────────────────────────────────────────────────────────────────

The five numbers every practitioner should know

  1. eps ≈ 2.22 × 10⁻¹⁶       machine epsilon for double precision
  2. cond(A)                    condition number of your problem
  3. ||r||                      residual of your computed solution
  4. n and nnz                  size and sparsity of your matrix
  5. k (iterations or flops)    cost of your method

These five quantities summarize the numerical situation of almost any
linear algebra computation. Knowing them together is often enough to
predict whether an answer is trustworthy.

────────────────────────────────────────────────────────────────────────────────

The core inequality again

  forward error  ≤  cond(A)  ×  backward error

Every numerical decision should be evaluated against this inequality.
If the backward error is at the level of machine epsilon (which is the
best possible for a stable algorithm in double precision), then the
forward error is determined entirely by cond(A). If cond(A) is 10⁸,
you have at most 8 digits of accuracy regardless of how clever the
algorithm is. If you need more, you need either a better-conditioned
formulation of the problem or higher precision arithmetic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

31. COMMON PITFALLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A small set of mistakes recur constantly in numerical linear algebra. Knowing them in advance saves debugging.

  1. Trusting the residual without checking conditioning

     A small residual does not guarantee a small error when the matrix
     is ill-conditioned. Always check cond(A) if you need more than
     the residual can tell you.

  2. Using normal equations for least squares

     Forming AᵀA squares the condition number. Use QR or SVD instead.
     This is one of the most common and most damaging mistakes.

  3. Forgetting to pivot in LU

     Unpivoted LU can fail or produce inaccurate results when a pivot
     is tiny. Use partial pivoting by default unless you have proven
     the leading principal minors are non-zero.

  4. Forgetting to permute b with P

     With pivoted LU, P A = L U, so the system becomes L U x = P b.
     Forgetting P is a common bug that produces plausible-looking
     wrong answers.

  5. Assuming CG works for any matrix

     Conjugate Gradient requires symmetric positive definite A. For
     general systems, use GMRES or BiCGSTAB. Running CG on a
     non-SPD matrix may diverge or stall.

  6. Trusting the iteration count without checking convergence

     A method may reach its maximum iteration limit without actually
     converging. Always check the residual at the end, not just the
     iteration count.

  7. Using a tight tolerance with inadequate precision

     Asking for 15 digits of accuracy when the problem has
     cond(A) = 10⁸ and the arithmetic is double precision is futile.
     Match the tolerance to what the problem allows.

  8. Ignoring catastrophic cancellation

     Computing differences of nearly equal quantities (in residuals,
     in dot products, in quadratic forms) can lose most of the
     digits. Reformulate to avoid cancellation, or use extended
     precision.

  9. Misjudging whether a matrix is singular

     "The determinant is tiny" does not mean "the matrix is singular."
     The determinant is scale-dependent and misleading for large
     matrices. Use cond(A) or the singular values instead.

  10. Solving normal equations for overdetermined systems

      Another facet of pitfall 2. For A (m×n, m > n), forming AᵀA
      (n×n) seems attractive for a small system, but the condition
      number is squared. Use QR.

  11. Using the wrong iterative method for the matrix structure

      CG for SPD, GMRES for general, MINRES for symmetric indefinite,
      LSQR for least squares. The wrong choice can converge slowly or
      not at all.

  12. Ignoring scaling

      If rows or columns of A have very different magnitudes,
      conditioning can be artificially bad. Row equilibration (divide
      each row by its max entry) often helps enormously and is cheap.

  13. Not checking the size before choosing a method

      For n = 10,000 a direct method is fine; for n = 10⁸ it is
      completely infeasible. Size alone can determine the method.

  14. Treating double precision as "infinite"

      Double precision has ~16 digits. Problems with cond(A) = 10¹⁶
      are essentially hopeless in double precision; you need higher
      precision (float128, arbitrary precision) or reformulation.

  15. Confusing "the algorithm converged" with "the answer is right"

      Convergence means the iteration stopped. Rightness means the
      answer is close to the true solution. The two are related only
      through the residual and condition number. Check both.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In summary, Numerical Linear Algebra is the study of computational methods for solving problems involving vectors and matrices.

It becomes especially important when the problems are too large or complicated to solve manually.

Instead of focusing only on exact symbolic solutions, Numerical Linear Algebra considers:

  • How to solve problems efficiently
  • How computers represent numbers
  • How much error is introduced
  • How stable an algorithm is
  • How sensitive a problem is to input changes
  • How much computational time and memory are required

Key Methods:

  Direct Methods:
    • Gaussian Elimination
    • LU Decomposition
    • QR Decomposition
    • Cholesky Decomposition

  Iterative Methods:
    • Jacobi Method
    • Gauss-Seidel Method
    • Conjugate Gradient Method
    • GMRES, BiCGSTAB, MINRES, LSQR

  Factorizations:
    • SVD
    • Eigenvalue Decomposition

Key Concepts:

  • Round-off error: finite precision arithmetic
  • Truncation error: finite approximation of infinite processes
  • Catastrophic cancellation: subtraction of nearly equal numbers
  • Condition number: sensitivity to input changes, κ(A) = ||A||·||A⁻¹||
  • Stability: robustness to numerical errors
  • Forward error: ||x̂ - x||
  • Backward error: perturbation that makes x̂ exact
  • Residual: how well the solution satisfies the system, r = b - A x̂
  • Sparse matrices: efficient storage (COO, CSR, CSC) and computation
  • Spectral radius: determines iterative method convergence, ρ(T) < 1

Key Inequalities:

  • forward error ≤ cond(A) × backward error
  • cond(Aᵀ A) = cond(A)²
  • ||r|| / ||b|| small is necessary but not sufficient for accuracy
  • CG convergence: k ≈ (1/2) √κ · log(2/ε) for SPD A

Key Cost Table:

  Cholesky         (1/3) n³
  LU               (2/3) n³
  QR               ~2 n³
  SVD              ~4 n³
  Matrix-vector    ~2 n²      (dense), O(nnz) (sparse)
  Triangular solve ~n²
  Iterative step   O(nnz)

The key idea to remember:

  Numerical Linear Algebra uses algorithms and computers to obtain accurate and efficient solutions to large-scale problems involving matrices and vectors while carefully managing numerical errors.

It connects theoretical Linear Algebra with practical computing and is fundamental to Computer Science, Artificial Intelligence, Machine Learning, Data Science, Engineering, Scientific Computing, Computer Graphics, and Numerical Simulation.
  `,
  examples: [
    "Floating-point: 1/3 ≈ 0.3333333333333333",
    "Round-off error vs truncation error",
    "Forward error: e = x̂ - x",
    "Condition number: κ(A) = ||A||·||A⁻¹||",
    "Gaussian Elimination: A x = b → U x = c",
    "LU Decomposition: A = L U",
    "Pivoting: exchange rows when pivot is zero",
    "Jacobi Method: iterative approximation",
    "Gauss-Seidel Method: uses updated values immediately",
    "Residual: r = b - A x̂",
    "QR Decomposition: A = Q R",
    "Cholesky: A = L Lᵀ",
    "SVD: A = U Σ Vᵀ",
    "Sparse matrices: store only non-zero entries",
    "Conjugate Gradient: for symmetric positive-definite matrices",
    "O(n³) complexity for dense Gaussian Elimination",
    "Explain round-off vs truncation error",
    "Apply the Jacobi method to solve Ax=b.",
    "Machine epsilon for double precision: eps ≈ 2.22 × 10⁻¹⁶",
    "Forward error ≤ cond(A) × backward error",
    "cond₂(A) = σ_max / σ_min (singular value ratio)",
    "cond(AᵀA) = cond(A)², why normal equations lose precision",
    "Catastrophic cancellation: (10²⁰ + 1) - 10²⁰ = 0 not 1",
    "Backward stable: Householder QR, LU with partial pivoting, SVD",
    "Jacobi iteration matrix: T_J = -D⁻¹(L + U), need ρ(T_J) < 1",
    "Gauss-Seidel: ρ(T_GS) = ρ(T_J)² for SPD matrices",
    "SOR with ω > 1 can accelerate convergence further",
    "CG convergence: k ≈ (1/2)√κ · log(2/ε)",
    "CG algorithm: αₖ = rᵀr / pᵀAp, βₖ = r_newᵀr_new / rᵀr",
    "Sparse CSR format: values + indices + indptr",
    "Fill-in in sparse LU: choose minimum degree ordering",
    "CG is for SPD; GMRES is for general matrices",
    "Iterative refinement: solve A δx = b - A x̂, update x̂",
    "Numerical rank: count σᵢ > tol · σ_max",
    "Five numbers: eps, cond(A), ||r||, n/nnz, k",
    "Row equilibration: divide each row by max |entry|",
    "Common pitfall: residual small but answer wrong (ill-conditioned)",
    "Common pitfall: forgetting P on b in pivoted LU",
  ],
};

export default topic;