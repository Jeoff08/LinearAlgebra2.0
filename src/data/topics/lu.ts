const topic = {
  id: "lu",
  title: "LU Decomposition",
  summary:
    "LU factorization methods (Doolittle, Crout), pivoting and solving triangular systems.",
  details: `
LU Decomposition is a method in Linear Algebra for breaking a matrix into the product of two simpler matrices: a lower triangular matrix (L) and an upper triangular matrix (U). This factorization is one of the most fundamental tools in numerical linear algebra because it transforms the problem of solving a general linear system into two much simpler problems involving triangular matrices. Triangular systems are easy to solve using forward and backward substitution, making LU decomposition highly efficient. The name LU comes from these two matrices: L for Lower triangular and U for Upper triangular. The basic idea is A = L U, where A is the original matrix. LU Decomposition is especially useful for solving systems of linear equations efficiently, particularly when the same coefficient matrix is used with different right-hand sides. It also forms the basis for many other numerical algorithms, including matrix inversion and determinant computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT ARE TRIANGULAR MATRICES?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Triangular matrices are square matrices where all entries on one side of the main diagonal are zero. A lower triangular matrix has zeros above the main diagonal, meaning all non-zero entries are on or below the diagonal. Conversely, an upper triangular matrix has zeros below the main diagonal, with all non-zero entries on or above the diagonal. These matrices are particularly important because they are easy to solve: lower triangular systems are solved by forward substitution (starting from the first equation), and upper triangular systems are solved by back substitution (starting from the last equation). This simplicity is what makes LU decomposition so powerful it reduces a general matrix problem to two triangular problems. Moreover, the determinant of a triangular matrix is simply the product of its diagonal entries, which makes determinant computation trivial once a matrix is factored into triangular form.

A lower triangular matrix has zeros above the main diagonal.

Example:

  L = [1  0  0]
      [2  1  0]
      [3  4  1]

The entries above the main diagonal are zero.

An upper triangular matrix has zeros below the main diagonal.

Example:

  U = [2  3  4]
      [0  5  6]
      [0  0  7]

The entries below the main diagonal are zero.

These matrices are easier to work with because they can be solved using forward substitution and back substitution.

Two special words are worth knowing:

  • Unit triangular: all diagonal entries equal 1
  • Strictly triangular: all diagonal entries equal 0

The Doolittle form uses a unit lower triangular L. The Crout form uses a
unit upper triangular U. That single choice is the main difference
between the two methods.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE BASIC IDEA OF LU DECOMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The core idea behind LU decomposition is to factor a matrix A into a lower triangular matrix L and an upper triangular matrix U such that A = L U. This factorization allows us to solve the linear system A x = b in two stages. First, we introduce an intermediate vector y and solve L y = b using forward substitution. Since L is lower triangular, this is straightforward and yields y. Then, we solve U x = y using back substitution, which is equally simple because U is upper triangular. This two-stage process is much more efficient than solving the original system directly, especially when we need to solve multiple systems with the same A but different b vectors. Once the LU decomposition is computed, each new right-hand side requires only O(n²) operations (the two triangular solves) instead of O(n³) operations for a full Gaussian elimination.

Suppose we have:

  A x = b

If we decompose A as:

  A = L U

then:

  L U x = b

Instead of solving the original system directly, we introduce an intermediate vector y:

  L y = b

After finding y, we solve:

  U x = y

Therefore, the entire process becomes:

  A x = b  →  L U x = b  →  L y = b  →  U x = y

This is the central idea behind LU Decomposition.

────────────────────────────────────────────────────────────────────────────────

Why the two-step trick works

The system L U x = b can be read as L (U x) = b. Treat the whole
parenthesised expression U x as a single unknown vector y. Then:

  L y = b      (lower triangular: easy)
  U x = y      (upper triangular: easy)

Because L is invertible, y is uniquely determined. Because U is
invertible, x is uniquely determined. So the pair of triangular
problems is completely equivalent to the original system, but each
half is trivial to solve by hand or by machine.

────────────────────────────────────────────────────────────────────────────────

A compact diagram

  A    =    L   ·   U
  ■■■       ■■■     ■■■
  ■■■       ■■■     ·■■
  ■■■       ■■■     ··■

  filled square = potentially non-zero
  dot           = guaranteed zero

The product of a lower and an upper triangular matrix is a general
matrix. This is why LU is a genuinely useful factorization rather
than a trivial observation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FORWARD AND BACK SUBSTITUTION IN DETAIL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Triangular solves are the workhorses of LU decomposition. Understanding them explicitly makes the whole method transparent.

────────────────────────────────────────────────────────────────────────────────

Forward substitution for L y = b

Let L be lower triangular with entries lᵢⱼ (j ≤ i) and b a given vector.

The equations are:

  l₁₁ y₁ = b₁
  l₂₁ y₁ + l₂₂ y₂ = b₂
  l₃₁ y₁ + l₃₂ y₂ + l₃₃ y₃ = b₃
  ⋮

Solve top to bottom. The general formula is:

  yᵢ = ( bᵢ - Σ_{j=1}^{i-1} lᵢⱼ yⱼ ) / lᵢᵢ

In the Doolittle form lᵢᵢ = 1, so no division is needed:

  yᵢ = bᵢ - Σ_{j=1}^{i-1} lᵢⱼ yⱼ

────────────────────────────────────────────────────────────────────────────────

Back substitution for U x = y

Let U be upper triangular with entries uᵢⱼ (j ≥ i) and y a given vector.

The equations are:

  u₁₁ x₁ + u₁₂ x₂ + ... + u₁ₙ xₙ = y₁
  u₂₂ x₂ + ... + u₂ₙ xₙ = y₂
  ⋮
  uₙₙ xₙ = yₙ

Solve bottom to top. The general formula is:

  xᵢ = ( yᵢ - Σ_{j=i+1}^{n} uᵢⱼ xⱼ ) / uᵢᵢ

Every division is by a diagonal entry of U. If any uᵢᵢ is zero, the
system is singular or the factorization has failed and pivoting is
needed.

────────────────────────────────────────────────────────────────────────────────

Worked forward-substitution check

Given the L from the main example:

  L = [ 1   0   0]
      [ 2   1   0]
      [-1  -1   1]

and b = [5, -2, 9]ᵀ:

  y₁ = 5

  y₂ = -2 - (2)(5) = -12

  y₃ = 9 - (-1)(5) - (-1)(-12)
     = 9 + 5 - 12
     = 2

So y = [5, -12, 2]ᵀ.

────────────────────────────────────────────────────────────────────────────────

Worked back-substitution check

Given the U from the main example:

  U = [2   1   1]
      [0  -8  -2]
      [0   0   1]

and y = [5, -12, 2]ᵀ:

  x₃ = 2 / 1 = 2

  x₂ = (-12 - (-2)(2)) / (-8)
     = (-12 + 4) / (-8)
     = (-8) / (-8)
     = 1

  x₁ = (5 - (1)(1) - (1)(2)) / 2
     = (5 - 1 - 2) / 2
     = 2 / 2
     = 1

So x = [1, 1, 2]ᵀ, matching the earlier result.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EXAMPLE OF LU DECOMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let's work through a complete example to illustrate the LU decomposition process. The method proceeds by applying Gaussian elimination to transform A into an upper triangular matrix U, while simultaneously recording the elimination multipliers in L. The multipliers mᵢⱼ represent the factor by which we multiply row j before subtracting it from row i to eliminate the entry below the pivot. These multipliers are stored in L below the diagonal, with the diagonal of L set to 1 (in the Doolittle variant). This process systematically reduces the matrix column by column until all entries below the diagonal are zero. The resulting U is the upper triangular matrix, and L is constructed from the multipliers. This decomposition is unique if no row swaps are required and the pivots are non-zero.

Consider the matrix:

  A = [2   1   1]
      [4  -6   0]
      [-2  7   2]

We want to decompose it into:

  A = L U

The goal is to use Gaussian elimination to transform A into an upper triangular matrix U.

The elimination steps are recorded in L.

────────────────────────────────────────────────────────────────────────────────

Step 1: Eliminate the First Column

Start with:

  A = [2   1   1]
      [4  -6   0]
      [-2  7   2]

To eliminate the 4 below the first pivot (2), calculate:

  m₂₁ = 4/2 = 2

Therefore:

  R₂ ← R₂ - 2R₁

Calculate:

  R₂ = [4, -6, 0] - 2[2, 1, 1] = [0, -8, -2]

Now eliminate the -2 below the first pivot:

  m₃₁ = -2/2 = -1

Thus:

  R₃ ← R₃ - (-1)R₁

This becomes:

  R₃ ← R₃ + R₁

Therefore:

  R₃ = [-2, 7, 2] + [2, 1, 1] = [0, 8, 3]

The matrix is now:

  [2   1   1]
  [0  -8  -2]
  [0   8   3]

────────────────────────────────────────────────────────────────────────────────

Step 2: Eliminate the Second Column

Now we need to eliminate the 8 below the second pivot (-8).

Calculate:

  m₃₂ = 8/(-8) = -1

Therefore:

  R₃ ← R₃ - (-1)R₂

So:

  R₃ ← R₃ + R₂

Calculate:

  [0, 8, 3] + [0, -8, -2] = [0, 0, 1]

Therefore, the resulting upper triangular matrix is:

  U = [2   1   1]
      [0  -8  -2]
      [0   0   1]

────────────────────────────────────────────────────────────────────────────────

Constructing the Lower Triangular Matrix

The multipliers used during Gaussian elimination are placed below the diagonal of L.

We found:

  m₂₁ = 2
  m₃₁ = -1
  m₃₂ = -1

Therefore:

  L = [1    0   0]
      [2    1   0]
      [-1  -1   1]

Thus:

  A = L U

where:

  L = [1    0   0]    U = [2   1   1]
      [2    1   0]        [0  -8  -2]
      [-1  -1   1]        [0   0   1]

────────────────────────────────────────────────────────────────────────────────

Why the multipliers go into L with a plus sign

The elimination step is:

  Rᵢ ← Rᵢ - mᵢⱼ Rⱼ

Inverting this operation is:

  Rᵢ ← Rᵢ + mᵢⱼ Rⱼ

So the matrix that performs the elimination (call it E) has +mᵢⱼ
below the diagonal in row i, column j. Its inverse has -mᵢⱼ there.
The product of the elimination inverses, in order, is L, and the
elementary inverses of this type add their off-diagonal entries
without interfering with each other. That is why the multipliers
can simply be written into L unchanged.

────────────────────────────────────────────────────────────────────────────────

The critical insight: L is a record, U is the result

  • U is the matrix you get from ordinary Gaussian elimination
  • L is the log of the row operations you performed

Reassembling them is the whole point: the multipliers live in exactly
the positions they helped to zero out, so multiplying L back recovers A.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. VERIFYING THE DECOMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

After performing the LU decomposition, it is always good practice to verify that the product L U indeed equals the original matrix A. This check confirms that the multipliers were correctly recorded and that the arithmetic is correct. The verification also reinforces the relationship between the elimination steps and the factors L and U. In practice, numerical errors can accumulate, especially with large matrices, so verification helps ensure accuracy. The product L U should match A exactly (up to rounding errors in floating-point arithmetic). This verification step is especially important when implementing LU decomposition in code, as it catches mistakes in the elimination process.

We can verify that L U = A.

Multiply:

  [1    0   0]   [2   1   1]   [2   1   1]
  [2    1   0] · [0  -8  -2] = [4  -6   0]
  [-1  -1   1]   [0   0   1]   [-2  7   2]

The first row becomes:  [2, 1, 1]
The second row becomes: [4, -6, 0]
The third row becomes:  [-2, 7, 2]

Therefore:

  L U = [2   1   1] = A
         [4  -6   0]
         [-2  7   2]

So the decomposition is correct.

────────────────────────────────────────────────────────────────────────────────

Row-by-row check, done explicitly

Row 1 of L U:  (1)(row 1 of U) = [2, 1, 1]             ✓
Row 2 of L U:  2(row 1 of U) + 1(row 2 of U)
             = [4, 2, 2] + [0, -8, -2]
             = [4, -6, 0]                              ✓
Row 3 of L U:  -1(row 1 of U) - 1(row 2 of U) + 1(row 3 of U)
             = [-2, -1, -1] + [0, 8, 2] + [0, 0, 1]
             = [-2, 7, 2]                              ✓

All three rows match. In a numerical implementation you would check
||L U - A|| relative to ||A|| rather than expecting exact equality.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. USING LU DECOMPOSITION TO SOLVE A SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Once we have the LU decomposition of A, solving A x = b becomes a straightforward two-step procedure. First, we solve L y = b by forward substitution. Because L is lower triangular, we can compute y₁, then y₂, then y₃, and so on, using previously computed values. Next, we solve U x = y by back substitution. Because U is upper triangular, we start with xₙ and work backwards. This process is efficient and numerically stable. Moreover, if we need to solve multiple systems with the same A but different b vectors, we only need to perform the LU decomposition once; then, for each b, we just do the two triangular solves, which are O(n²) each, instead of O(n³) for each system.

Suppose we want to solve:

  A x = b

where:

  A = [2   1   1]    b = [5]
      [4  -6   0]        [-2]
      [-2  7   2]        [9]

Since A = L U, we have:

  L U x = b

Introduce:

  y = U x

Then solve:

  L y = b

────────────────────────────────────────────────────────────────────────────────

Step 1: Forward Substitution

We have:

  [1    0   0] [y₁] = [5]
  [2    1   0] [y₂]   [-2]
  [-1  -1   1] [y₃]   [9]

This produces the equations:

  y₁ = 5
  2y₁ + y₂ = -2
  -y₁ - y₂ + y₃ = 9

Since y₁ = 5, we get:

  2(5) + y₂ = -2
  y₂ = -12

Now:

  -5 - (-12) + y₃ = 9
  7 + y₃ = 9
  y₃ = 2

Therefore:

  y = [5]
      [-12]
      [2]

────────────────────────────────────────────────────────────────────────────────

Step 2: Back Substitution

Now solve:

  U x = y

Therefore:

  [2   1   1] [x₁] = [5]
  [0  -8  -2] [x₂]   [-12]
  [0   0   1] [x₃]   [2]

This gives:

  2x₁ + x₂ + x₃ = 5
  -8x₂ - 2x₃ = -12
  x₃ = 2

Starting with the last equation:

  x₃ = 2

Then:

  -8x₂ - 2(2) = -12
  -8x₂ - 4 = -12
  -8x₂ = -8
  x₂ = 1

Finally:

  2x₁ + 1 + 2 = 5
  2x₁ + 3 = 5
  2x₁ = 2
  x₁ = 1

Thus:

  x = [1]
      [1]
      [2]

This is the solution of the original system.

────────────────────────────────────────────────────────────────────────────────

Final check: substitute back into A x

  A x = [2   1   1] [1]   = [2 + 1 + 2]   = [5]    ✓
        [4  -6   0] [1]     [4 - 6 + 0]     [-2]     ✓
        [-2  7   2] [2]     [-2 + 7 + 4]    [9]      ✓

The solution satisfies all three original equations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WHEN DOES LU EXIST? EXISTENCE AND UNIQUENESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Not every matrix has an LU decomposition without pivoting. The standard theorem is:

  A square matrix A has a unique LU factorization with a unit lower
  triangular L (Doolittle) if and only if all leading principal minors
  of A are non-zero.

The leading principal minors are the determinants of the top-left k×k
blocks:

  Δ₁ = a₁₁
  Δ₂ = det [a₁₁ a₁₂]
           [a₂₁ a₂₂]
  Δ₃ = det of the top-left 3×3 block
  ⋮

If any Δₖ = 0, a zero pivot will appear at step k and unpivoted
elimination will fail.

────────────────────────────────────────────────────────────────────────────────

Uniqueness

Given the existence of a Doolittle factorization, it is unique. The
proof is short: suppose L₁ U₁ = L₂ U₂ with both L unit lower
triangular. Then:

  L₂⁻¹ L₁ = U₂ U₁⁻¹

The left side is unit lower triangular (product of such matrices). The
right side is upper triangular. A matrix that is both unit lower and
upper triangular must be the identity. So L₁ = L₂ and U₁ = U₂.

────────────────────────────────────────────────────────────────────────────────

What to do when the theorem's condition fails

  • Use partial pivoting to avoid the zero pivot (see section 12)
  • Then the factorization becomes P A = L U
  • If A is singular, an LU factorization may still exist, but U will
    have a zero on its diagonal and back substitution will reveal the
    singularity

A caution: the condition on leading principal minors is sufficient for
unpivoted LU, but it is not necessary for the existence of *some*
factorization with row permutations. Pivoting broadens the range of
matrices that can be factored enormously.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. LU DECOMPOSITION VS. GAUSSIAN ELIMINATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LU Decomposition is closely related to Gaussian Elimination. In fact, Gaussian elimination is the engine that drives LU decomposition. When we perform Gaussian elimination on A, we transform it into an upper triangular matrix U. The same elimination steps, when applied to the right-hand side b, yield the solution. LU decomposition goes one step further by recording the elimination multipliers in the lower triangular matrix L. This allows us to reuse the elimination work for multiple right-hand sides. In essence, Gaussian elimination is the process of computing U and the transformation that produced it; LU decomposition explicitly stores that transformation as L. Thus, LU decomposition is not a new algorithm but rather a way of organizing and storing the results of Gaussian elimination for later use, making it more efficient for multiple systems.

LU Decomposition is closely related to Gaussian Elimination.

Gaussian Elimination transforms A into an upper triangular matrix U.

LU Decomposition goes one step further by recording the elimination multipliers in a lower triangular matrix L.

Therefore:

  A = L U

The relationship can be summarized as:

  Gaussian Elimination:  A → U
  LU Decomposition:      A → L and U

The U matrix contains the result of elimination, while L stores the information about the elimination operations.

────────────────────────────────────────────────────────────────────────────────

The product-of-elementary-matrices view

Each elimination step can be written as multiplication by an elementary
matrix Eₖ that adds a multiple of one row to another. After n-1 steps:

  E_{n-1} ... E₂ E₁ A = U

Rearranging:

  A = E₁⁻¹ E₂⁻¹ ... E_{n-1}⁻¹ U

The product of the inverses is exactly L, because each Eₖ⁻¹ is a unit
lower triangular matrix with one off-diagonal entry, and these
elementary inverses multiply together without interfering. This is
the formal reason the multipliers can be stored in place.

────────────────────────────────────────────────────────────────────────────────

Practical upshot

  • Solving one system: Gaussian elimination is fine
  • Solving many systems with the same A: LU is clearly better
  • Understanding the algorithm: thinking of LU as recorded elimination
    is the cleanest mental model

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. OPERATION COUNTS AND EFFICIENCY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Operation counts make the case for LU decomposition quantitatively. Counting multiply-add pairs as "flops":

  • LU factorization of an n×n matrix:  about (2/3) n³ flops
  • Forward substitution (L y = b):      about n² flops
  • Back substitution (U x = y):         about n² flops
  • Solving one system with LU:          about (2/3) n³ + 2n² flops
  • Solving k systems with the same A:   about (2/3) n³ + 2k n² flops
  • Solving k systems by naive elimination: k · (2/3) n³ flops

For large k, the difference is dramatic. With n = 1000 and k = 100:

  LU once + 100 solves:   ≈ 6.7 × 10⁸ + 2 × 10⁸  ≈ 8.7 × 10⁸ flops
  100 full eliminations:  ≈ 100 × 6.7 × 10⁸      ≈ 6.7 × 10¹⁰ flops

That is nearly two orders of magnitude of savings, from the same
underlying arithmetic.

────────────────────────────────────────────────────────────────────────────────

Memory considerations

  • Storing L and U separately needs n² extra space beyond A
  • In practice, L (strictly below diagonal) and U (on and above
    diagonal) can be packed into the same n×n array that originally
    held A, since the discarded entries are exactly the ones that
    elimination removed
  • This in-place storage is why libraries can do LU without doubling
    the memory footprint

────────────────────────────────────────────────────────────────────────────────

The scaling reality

The cubic factor dominates for large n. This is why direct LU
factorization becomes expensive for very large sparse systems, and why
iterative methods (conjugate gradient, GMRES) are preferred there.
For dense systems of moderate size (say n up to a few thousand), LU is
both fast and reliable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. LU DECOMPOSITION AND MULTIPLE SYSTEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the biggest advantages of LU Decomposition is that it is very efficient when solving multiple systems with the same coefficient matrix. In many applications, such as structural analysis, circuit simulation, and scientific computing, we often encounter the same A with many different b vectors. Without LU decomposition, each system would require a full Gaussian elimination, costing O(n³) operations each time. With LU decomposition, we factor A once (O(n³) operations) and then solve each system with two triangular solves (O(n²) operations each). This can lead to enormous savings when the number of right-hand sides is large. This efficiency is why LU decomposition is a standard tool in numerical linear algebra libraries.

Suppose we have:

  A x₁ = b₁
  A x₂ = b₂

and perhaps many more systems using the same A.

Instead of performing Gaussian Elimination repeatedly, we can calculate:

  A = L U

once.

Then for each new b, we solve:

  L y = b
  U x = y

This saves a significant amount of computation.

────────────────────────────────────────────────────────────────────────────────

A concrete simulation context

Consider a time-stepping simulation where the matrix A comes from
discretising a physical system and stays the same from step to step,
while the right-hand side b changes at every step because the state
evolves. This pattern is extremely common:

  • Heat and diffusion equations with constant coefficients
  • Structural dynamics with fixed stiffness matrices
  • Circuit analysis with fixed topology
  • Implicit time-stepping in ODE solvers

In such cases, the LU factorization is computed once at the start, and
the triangular solves are repeated at each step. The amortised cost per
step drops from O(n³) to O(n²).

────────────────────────────────────────────────────────────────────────────────

Multiple right-hand sides at once

If you have k right-hand sides forming the columns of a matrix B, you
can solve L Y = B and U X = Y in a single sweep, where Y and X are
n×k matrices. Each step of the substitution now does a vector operation
on k entries instead of one, which is much friendlier to modern
hardware than looping over the k systems separately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. LU DECOMPOSITION AND MATRIX INVERSES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LU Decomposition can also be used to calculate a matrix inverse. If A = L U, then A⁻¹ = (L U)⁻¹ = U⁻¹ L⁻¹. However, explicitly computing the inverse is generally not recommended for numerical reasons; it is more efficient and stable to use the LU factors directly to solve systems. In practice, if we need the inverse, we can solve A X = I column by column using LU decomposition, where each column of X is the corresponding column of the inverse. This approach avoids the expensive and often unstable process of explicitly computing the inverse matrix. In most applications, solving systems is preferred over computing inverses, and LU decomposition facilitates this.

Suppose:

  A = L U

Then:

  A⁻¹ = (L U)⁻¹

Using the inverse product rule:

  A⁻¹ = U⁻¹ L⁻¹

However, in numerical applications, we usually avoid explicitly calculating the inverse when we only need to solve a system.

Instead, we use the LU factors directly.

This is generally more efficient and numerically preferable.

────────────────────────────────────────────────────────────────────────────────

Why explicit inverses are avoided

  • Cost: forming A⁻¹ column by column costs about 2n³ flops, roughly
    three times the cost of the LU factorization alone
  • Accuracy: the inverse has a condition number equal to that of A, so
    computing it compounds the error from the factorization
  • Stability: multiplying by a computed inverse A⁻¹ b is less accurate
    than solving A x = b directly with the factors

The rule of thumb in numerical linear algebra: solve, do not invert.
Use the LU factors directly whenever you need A⁻¹ b, and only form an
explicit inverse if you genuinely need the entries of the inverse
matrix (rare).

────────────────────────────────────────────────────────────────────────────────

Using LU to form the inverse anyway

If the inverse is truly needed:

  1. Factor A = L U once
  2. For each standard basis vector eⱼ, solve A xⱼ = eⱼ using the factors
  3. Assemble the columns xⱼ into the inverse matrix

This is O(n³) overall but reuses the factorization, which keeps it
competitive with other approaches while preserving more accuracy than
the naive adjugate formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. LU DECOMPOSITION WITH PIVOTING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sometimes Gaussian Elimination encounters a zero or very small pivot. A zero pivot means the elimination cannot proceed directly, while a very small pivot can lead to numerical instability due to large multipliers. To handle this, we use pivoting: swapping rows (or columns) to bring a larger element into the pivot position. Partial pivoting, the most common form, involves row exchanges. The decomposition then becomes P A = L U, where P is a permutation matrix that records the row swaps. Pivoting is essential for numerical stability, especially for matrices that are not strictly diagonally dominant or positive definite. In practice, most LU implementations use partial pivoting to ensure reliable results, even though it adds some complexity to the decomposition.

Sometimes Gaussian Elimination encounters a zero or very small pivot.

Example:

  A = [0  2]
      [1  3]

The first pivot is zero, so ordinary elimination cannot proceed directly.

In these situations, we can exchange rows using a permutation matrix P.

The decomposition then becomes:

  P A = L U

rather than simply:

  A = L U

This is called LU Decomposition with partial pivoting.

It is commonly used in numerical computing because pivoting improves numerical stability.

────────────────────────────────────────────────────────────────────────────────

Solving the zero-pivot example step by step

Start with:

  A = [0  2]
      [1  3]

Step 1: the first pivot would be 0, which is unusable. Look down
column 1 for the largest absolute value. Row 2 has |1| > |0|, so swap
rows 1 and 2. The permutation matrix recording this swap is:

  P = [0  1]
      [1  0]

The permuted matrix is:

  P A = [1  3]
        [0  2]

Step 2: the pivot is now 1, and the entry below it is already zero, so
no further elimination is needed. The factors are:

  L = [1  0]
      [0  1]

  U = [1  3]
      [0  2]

Check: L U = U = P A, as required.

────────────────────────────────────────────────────────────────────────────────

Solving with the permutation

To solve A x = b:

  P A x = P b
  L U x = P b
  L y = P b
  U x = y

The extra step that people forget is applying P to b. Forgetting this
is one of the most common bugs when implementing pivoted LU. The
permutation must be applied to the right-hand side before forward
substitution.

────────────────────────────────────────────────────────────────────────────────

The partial pivoting algorithm at step k

  1. Among rows i = k, ..., n, find the row r with the largest |aᵢₖ|
  2. If r ≠ k, swap rows k and r of A, and swap the corresponding
     entries of the partially built L and the vector of row indices
  3. Compute the multipliers mᵢₖ = aᵢₖ / aₖₖ for i > k
  4. Store mᵢₖ in L(i, k)
  5. Perform the row operations on the remaining submatrix

Because step 1 guarantees |aₖₖ| is the largest magnitude in its
column, every multiplier satisfies |mᵢₖ| ≤ 1. This bounded-multiplier
property is the practical reason partial pivoting is so effective: it
prevents the explosive growth of intermediate entries.

────────────────────────────────────────────────────────────────────────────────

Why the multipliers stay bounded

Without pivoting, a small pivot such as 10⁻⁸ can produce a multiplier
of 10⁸, which amplifies rounding errors catastrophically. With partial
pivoting, the multiplier is always at most 1 in magnitude, so each
elimination step mixes rows with coefficients no larger than the
rows themselves. The result is a much better conditioned process.

────────────────────────────────────────────────────────────────────────────────

Other pivoting variants

  • Partial pivoting: row swaps only, chosen by largest column entry
  • Complete pivoting: row and column swaps, chosen by largest entry in
    the remaining submatrix; more stable but more expensive
  • Rook pivoting: a cheaper compromise; finds a pivot that is largest in
    both its row and its column

Complete pivoting is rarely used in practice because partial pivoting
already provides excellent stability at much lower cost.

────────────────────────────────────────────────────────────────────────────────

Permutation matrices: a quick note

A permutation matrix is a matrix with exactly one 1 in each row and
column, and zeros elsewhere. Multiplying on the left by P rearranges
the rows of a matrix. The key properties:

  Pᵀ P = P Pᵀ = I     (P is orthogonal)
  det(P) = ±1         (it only flips sign)
  P⁻¹ = Pᵀ

These properties make permutations cheap to apply and easy to track:
the whole pattern of row swaps can be stored as a list of integers,
with no multiplications required.

────────────────────────────────────────────────────────────────────────────────

Growth factor

Even with partial pivoting, entries can grow during elimination. The
growth factor is:

  ρ = max over all entries and steps of |aᵢⱼ^(k)| / max |aᵢⱼ|

For most matrices, ρ is modest (order 1 to 10). Pathological matrices
can produce exponential growth, but they are rare in practice.
Complete pivoting keeps ρ under tighter control, which is why it is
sometimes used when accuracy is paramount.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. DOOLITTLE METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Doolittle method is one of the most common algorithms for computing LU decomposition. In this method, the diagonal entries of L are set to 1, while the diagonal entries of U are determined by the elimination process. This choice simplifies the computation of the factors and is particularly convenient for hand calculations. The Doolittle method proceeds by eliminating entries column by column, storing the multipliers in L, and updating the remaining entries of U. It works well for matrices where the leading principal minors are non-zero (i.e., no row swaps are needed). Many textbooks use the Doolittle method as the standard introduction to LU decomposition because of its straightforward implementation.

One common method for calculating LU Decomposition is the Doolittle Method.

In the Doolittle method, the diagonal entries of L are set to 1:

  Lᵢᵢ = 1

Example:

  L = [1    0   0]
      [l₂₁  1   0]
      [l₃₁  l₃₂ 1]

The remaining entries of L and U are calculated so that:

  A = L U

This is one of the standard approaches for teaching and implementing LU Decomposition.

────────────────────────────────────────────────────────────────────────────────

The Doolittle formulas

For A = L U with lᵢᵢ = 1, the entries are computed in a specific order:
row by row through U, and column by column through L.

For each i = 1, ..., n:

  First compute row i of U, for j = i, ..., n:

    uᵢⱼ = aᵢⱼ - Σ_{k=1}^{i-1} lᵢₖ uₖⱼ

  Then compute column i of L, for j = i+1, ..., n:

    lⱼᵢ = ( aⱼᵢ - Σ_{k=1}^{i-1} lⱼₖ uₖᵢ ) / uᵢᵢ

The division by uᵢᵢ is the step that requires the pivot to be non-zero.

────────────────────────────────────────────────────────────────────────────────

Applying the formulas to the main example

Recall:

  A = [2   1   1]
      [4  -6   0]
      [-2  7   2]

Step i = 1:

  u₁₁ = a₁₁ = 2
  u₁₂ = a₁₂ = 1
  u₁₃ = a₁₃ = 1

  l₂₁ = a₂₁ / u₁₁ = 4 / 2 = 2
  l₃₁ = a₃₁ / u₁₁ = -2 / 2 = -1

Step i = 2:

  u₂₂ = a₂₂ - l₂₁ u₁₂ = -6 - 2(1) = -8
  u₂₃ = a₂₃ - l₂₁ u₁₃ = 0 - 2(1) = -2

  l₃₂ = (a₃₂ - l₃₁ u₁₂) / u₂₂
      = (7 - (-1)(1)) / (-8)
      = 8 / (-8)
      = -1

Step i = 3:

  u₃₃ = a₃₃ - l₃₁ u₁₃ - l₃₂ u₂₃
      = 2 - (-1)(1) - (-1)(-2)
      = 2 + 1 - 2
      = 1

Result:

  L = [ 1   0   0]    U = [2   1   1]
      [ 2   1   0]        [0  -8  -2]
      [-1  -1   1]        [0   0   1]

This matches the elimination-based construction exactly.

────────────────────────────────────────────────────────────────────────────────

Why the order matters

The recurrences are mutually dependent: to compute lⱼᵢ you need the
already-computed entries of U in column i, and to compute uᵢⱼ you need
the already-computed entries of L in row i. The standard implementation
interleaves the two loops so that every quantity is available before it
is used. This is the algorithmic reason for the Doolittle ordering.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. CROUT METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Crout method is an alternative approach to LU decomposition. In contrast to the Doolittle method, the Crout method sets the diagonal entries of U to 1, while the diagonal entries of L are determined by the elimination. This choice can be convenient in some implementations, particularly when solving systems where the right-hand side is updated frequently. The Crout method follows a similar elimination process, but the positions of the diagonal ones are swapped. Both methods produce valid LU decompositions, and the choice between them is often a matter of convention or numerical preference. The key difference is where the diagonal entries are normalized; the underlying mathematics is equivalent.

Another approach is the Crout Method.

Unlike the Doolittle method, Crout's method generally sets the diagonal entries of U equal to 1:

  Uᵢᵢ = 1

Example:

  U = [1  u₁₂  u₁₃]
      [0   1   u₂₃]
      [0   0    1]

Both Doolittle and Crout methods produce an LU factorization, but they organize the calculations differently.

────────────────────────────────────────────────────────────────────────────────

The Crout formulas

For A = L U with uᵢᵢ = 1:

For each j = 1, ..., n:

  First compute column j of L, for i = j, ..., n:

    lᵢⱼ = aᵢⱼ - Σ_{k=1}^{j-1} lᵢₖ uₖⱼ

  Then compute row j of U, for i = j+1, ..., n:

    uⱼᵢ = ( aⱼᵢ - Σ_{k=1}^{j-1} lⱼₖ uₖᵢ ) / lⱼⱼ

The division by lⱼⱼ is now the step that requires a non-zero pivot.

────────────────────────────────────────────────────────────────────────────────

Comparing Doolittle and Crout

  Doolittle:  L unit lower, U general upper
              diagonals of U are the pivots
              the natural output is the U from Gaussian elimination

  Crout:      L general lower, U unit upper
              diagonals of L are the pivots
              the natural output is the L of the elimination process

Both are valid, both produce the same product A = L U. The choice is
mostly a matter of convention, and in numerical libraries the Doolittle
form is more common because it aligns with standard elimination.

────────────────────────────────────────────────────────────────────────────────

Why the diagonal choice is a free choice

The factorization A = L U has one degree of freedom per row: you can
scale row i of L by any non-zero factor and divide column i of U by
the same factor without changing the product. Fixing the diagonal of
one of the two matrices is a way of removing this freedom and making
the factorization unique. Both Doolittle and Crout pick a different
convention for removing the freedom; the underlying matrix product is
identical.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. LDU DECOMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LDU decomposition is a refinement of LU decomposition that separates the diagonal entries into a separate diagonal matrix D. In this form, A = L D U, where L is a unit lower triangular matrix (diagonal entries all 1), D is a diagonal matrix containing the pivots (or other scaling factors), and U is a unit upper triangular matrix (diagonal entries all 1). This form can be useful for theoretical analysis, as it isolates the scaling factors from the triangular factors. The LDU decomposition is unique if A is invertible, and it is often used in proofs of matrix properties. It also relates to the Cholesky decomposition for symmetric positive definite matrices, where L and U are transposes of each other, and D contains the positive square roots.

LU Decomposition can sometimes be further separated into:

  A = L D U

where:
  • L is lower triangular
  • D is diagonal
  • U is upper triangular

This form is called LDU Decomposition.

It can be useful because separating the diagonal values can make certain matrix properties easier to analyze.

────────────────────────────────────────────────────────────────────────────────

How to obtain LDU from LU

Starting from the Doolittle form A = L U with lᵢᵢ = 1:

  Write U = D Ũ

where D = diag(u₁₁, u₂₂, ..., uₙₙ) and Ũ is U with each row divided
by its diagonal entry, so Ũ has a unit diagonal. Then:

  A = L (D Ũ) = L D Ũ

with L unit lower, D diagonal, Ũ unit upper.

────────────────────────────────────────────────────────────────────────────────

Applying LDU to the main example

From the earlier LU factors:

  U = [2   1   1]
      [0  -8  -2]
      [0   0   1]

The diagonal entries are 2, -8, 1. So:

  D = [2   0   0]
      [0  -8   0]
      [0   0   1]

Divide row 1 of U by 2, row 2 by -8, and row 3 by 1:

  Ũ = [1   1/2   1/2]
      [0     1   1/4]
      [0     0     1]

Then:

  A = L D Ũ

with:

  L = [ 1   0   0]
      [ 2   1   0]
      [-1  -1   1]

────────────────────────────────────────────────────────────────────────────────

Why LDU is useful

  • The diagonal D isolates all the scaling factors, so you can see
    the pivots at a glance
  • For symmetric positive definite A, the factorization becomes
    A = L D Lᵀ, which is the LDLᵀ form of Cholesky
  • The determinant is simply det(D), because det(L) = det(U) = 1
  • The inertia (number of positive, negative, and zero eigenvalues of
    a symmetric matrix) can be read off from D
  • Theoretical proofs become cleaner because the triangular factors
    are both unit triangular

────────────────────────────────────────────────────────────────────────────────

The relation to the main example's determinant

  det(A) = det(L) · det(D) · det(Ũ)
         = 1 · (2)(-8)(1) · 1
         = -16

Directly computing det of A:

  det(A) = 2((-6)(2) - (0)(7)) - 1((4)(2) - (0)(-2)) + 1((4)(7) - (-6)(-2))
         = 2(-12) - 1(8) + 1(28 - 12)
         = -24 - 8 + 16
         = -16

Agreement confirms the factorization.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. CHOLESKY: THE SYMMETRIC POSITIVE DEFINITE SPECIAL CASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When A is symmetric positive definite, the LU factorization acquires extra structure that can be exploited. In this case the LU factors satisfy:

  U = D Lᵀ

for some diagonal D, and the diagonal entries of D are all positive. Taking square roots of the diagonal entries lets you fold them into the factors:

  A = L D Lᵀ = (L D^{1/2})(L D^{1/2})ᵀ

This gives the Cholesky factorization:

  A = C Cᵀ

where C is lower triangular with positive diagonal entries. Cholesky has several practical advantages over general LU:

  • Roughly half the flops (about (1/3) n³ instead of (2/3) n³)
  • Half the storage, since you only store one triangular factor
  • No pivoting is ever required for positive definite matrices
  • The computation fails immediately if A is not positive definite
    (it tries to take the square root of a negative number)

The classic Cholesky recurrence is:

  cᵢⱼ = (aᵢⱼ - Σ_{k=1}^{j-1} cᵢₖ cⱼₖ) / cⱼⱼ   for i > j

  cⱼⱼ = sqrt( aⱼⱼ - Σ_{k=1}^{j-1} cⱼₖ² )

This makes Cholesky the go-to factorization in statistics (covariance
matrices), optimisation (Hessian matrices near a minimum), and
numerical PDEs (discretised elliptic operators).

The connection back to LU is clean: the Doolittle LU of a symmetric
positive definite matrix factors as A = L D Lᵀ with the same L, and
Cholesky is just the normalized version where D is folded into L.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. GEOMETRIC INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LU Decomposition is not primarily a geometric transformation like rotation or reflection. Instead, it provides an efficient way to represent the algebraic process of eliminating variables. The matrix U represents the simplified system obtained after elimination, while L records the elimination information needed to reconstruct the original matrix. The decomposition can be viewed as a way of breaking a complicated matrix problem into simpler triangular problems. Instead of directly solving A x = b, we solve L y = b and then U x = y. This two-step approach is the algebraic counterpart of the geometric idea of decomposing a transformation into simpler parts. Although LU decomposition does not have a direct geometric interpretation like rotations or scalings, it is a fundamental tool that enables many other geometric and computational algorithms.

LU Decomposition is not primarily a geometric transformation like rotation or reflection. Instead, it provides an efficient way to represent the algebraic process of eliminating variables.

The matrix U represents the simplified system obtained after elimination.

The matrix L records the elimination information needed to reconstruct the original matrix.

Therefore, LU Decomposition can be viewed as a way of breaking a complicated matrix problem into simpler triangular problems.

Instead of directly solving:

  A x = b

we solve:

  L y = b

and then:

  U x = y

────────────────────────────────────────────────────────────────────────────────

An "algorithmic" rather than "geometric" factorization

It is helpful to contrast LU with QR and SVD:

  • LU is algebraic: it records the sequence of row operations that
    reduce A to triangular form. There is no geometric picture of the
    map itself; the factors do not represent orthogonal rotations or
    scalings.
  • QR is geometric: Q is orthogonal (a rotation and possibly a
    reflection), and R is upper triangular (the "shear plus scale"
    part). Q has a clear geometric meaning.
  • SVD is the most geometric: it decomposes the map into a rotation
    (Vᵀ), an axis-aligned scaling (Σ), and another rotation (U).

This is not a weakness of LU, it is a design choice. LU's strength is
its direct connection to elimination, which makes it the cheapest
factorization to compute for general square matrices and the natural
one when the problem is "solve A x = b".

────────────────────────────────────────────────────────────────────────────────

Interpretation through the "y" vector

The intermediate vector y = U x has a natural interpretation: it is the
solution of the triangular system L y = b, that is, the right-hand side
after elimination. In the original problem, b has to be matched by a
combination of columns of A. After elimination, y is matched by a
combination of columns of U, which are simpler (they have zeros below
the diagonal). The mapping from x to y is invertible and is exactly
the triangular back-substitution step.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMPARISON WITH OTHER FACTORIZATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LU is one of several factorizations, and the choice depends on the structure of the problem:

  Factorization    Form            Requirements           Best for
  ─────────────────────────────────────────────────────────────────────
  LU               A = L U         square, non-singular   solving square systems
  LU with pivoting P A = L U       any square             general-purpose solve
  Cholesky         A = C Cᵀ        symmetric positive def symmetric systems
  LDLᵀ             A = L D Lᵀ      symmetric (indefinite) symmetric systems
  QR               A = Q R         any matrix             least squares, orthogonal
  SVD              A = U Σ Vᵀ      any matrix             rank deficiency, stability
  Schur            A = Q T Qᵀ      any square             eigenvalues
  Eigen            A = V Λ V⁻¹     diagonalisable         spectral analysis

The key trade-offs:

  • LU is the cheapest for general square systems
  • QR costs about twice as much but is much more stable for least squares
  • SVD is the most expensive and the most informative (it reveals rank)
  • Cholesky is the fastest when it applies, at half the cost of LU

The connection to the other factorizations: if you run QR on A and
notice R has negative diagonal entries, flipping the signs of the rows
of Q turns R into a form that resembles U. Similarly, for symmetric
matrices the SVD's singular values are the absolute values of the
eigenvalues, and LU's diagonal entries are the magnitudes of the pivots
before any sign changes. These relations make the factorizations a
coherent family rather than unrelated techniques.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. APPLICATIONS OF LU DECOMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LU Decomposition is widely used in computational Linear Algebra.

  1. Engineering
     • Solving systems involving forces, structures, electrical circuits, and physical models

  2. Scientific Computing
     • Solving large systems of equations efficiently

  3. Computer Simulations
     • Repeatedly solving systems that arise during simulations

  4. Computer Graphics
     • Matrix systems involving transformations and geometric calculations

  5. Data Science
     • Numerical optimization and matrix computations

  6. Numerical Analysis
     • One of the fundamental methods for solving linear systems

  7. Finite Element Analysis
     • Solving large systems of equations using matrix factorization techniques

  8. Economics
     • Input-output analysis
     • Economic modeling

────────────────────────────────────────────────────────────────────────────────

Two application sketches

Structural analysis: in a finite element model of a bridge or a building,
the stiffness matrix K is assembled once and stays fixed across many
load conditions. Each load case gives a different right-hand side, and
LU factorization computes the displacement vector for each case in
O(n²) after a single O(n³) factorization.

Circuit simulation: nodal analysis produces a linear system for the
node voltages. The matrix depends on the circuit topology and component
values, while the right-hand side is the vector of injected currents.
Sweeping the current sources or running a transient analysis with many
time steps reuses the same factorization.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. ADVANTAGES OF LU DECOMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LU Decomposition has several important advantages.

  1. Efficient for Multiple Right-Hand Sides
     • Once A = L U is calculated, different vectors b can be handled efficiently

  2. Uses Triangular Systems
     • Triangular systems are much easier to solve than general systems

  3. Related to Gaussian Elimination
     • LU Decomposition builds directly on a fundamental Linear Algebra technique

  4. Useful for Numerical Computation
     • Widely implemented in mathematical and scientific software

  5. Can Help Calculate Determinants
     • If A = L U, then det(A) = det(L) · det(U)
     • For triangular matrices, the determinant is the product of the diagonal entries
     • For Doolittle: det(A) = ∏ Uᵢᵢ (if no row permutations)

────────────────────────────────────────────────────────────────────────────────

Additional advantages

  6. In-place storage
     • L and U can be packed into the same n×n array that held A

  7. Clear connection to the elimination algorithm
     • The factors come out of the algorithm directly, with no extra work

  8. Determinant with a sign correction
     • With pivoting, det(A) = det(P)⁻¹ ∏ Uᵢᵢ
     • det(P) = ±1 tracks the parity of the row swaps
     • So determinants are computed in O(n³) alongside the solve

  9. Natural path to LDU and Cholesky
     • The diagonal-separation form reveals the structure of symmetric
       matrices, leading to the more efficient Cholesky factorization

  10. Foundation for iterative refinement
     • If the computed solution is not accurate enough, the factors can
       be used to refine it without recomputing the factorization

────────────────────────────────────────────────────────────────────────────────

Limitations to be aware of

  • Cubic cost in n, which is prohibitive for very large sparse systems
  • Without pivoting, can fail or be unstable on some matrices
  • Not ideal for rank-deficient problems (use SVD or QR with column
    pivoting instead)
  • Not suited to least squares problems (QR is the standard tool there)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMMON PITFALLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A handful of mistakes recur constantly when implementing or using LU. They are worth listing explicitly because each is easy to avoid once you have seen it.

  1. Forgetting to permute b

     When P A = L U, the system A x = b becomes P A x = P b. If you
     solve L y = b (without applying P) you will get a completely wrong
     answer that still looks plausible. Always permute the right-hand
     side with the same permutation used on A.

  2. Assuming LU exists without pivoting

     Many matrices have a zero pivot at the first step, for example
     any matrix whose top-left entry is zero. Never assume that
     unpivoted LU is safe; use partial pivoting by default unless you
     have proven that the leading principal minors are non-zero.

  3. Misplacing the multipliers

     The multiplier mᵢⱼ goes into L(i, j) with its original sign, not
     its negative. The confusion comes from writing the elimination
     step as Rᵢ ← Rᵢ - m Rⱼ and then trying to "undo" it. The inverse
     of the elementary operation has +m, and the stored entry in L
     carries that sign.

  4. Computing the inverse instead of solving

     The inverse is not the solution. Solving A x = b with the LU
     factors is both faster and more accurate than forming A⁻¹ and
     multiplying. Only form the inverse if you actually need its
     entries.

  5. Using LU for least squares problems

     When A is rectangular or when the system is overdetermined, QR is
     the standard tool. LU applies to square systems. Using LU on the
     normal equations AᵀA x = Aᵀb squares the condition number and
     loses accuracy; QR avoids this.

  6. Confusing Doolittle and Crout conventions

     Doolittle normalizes L, Crout normalizes U. When reading code or
     comparing results, always check which diagonal is unit. The
     product A = L U is the same, but the individual factors differ.

  7. Not checking the residual

     After solving, always verify A x ≈ b (or L U x ≈ b). A residual
     that is large relative to ||b|| indicates either a bug or
     ill-conditioning. In a numerical setting, also check the condition
     number, because a large residual can come from a stable solve of
     an ill-conditioned problem rather than from a coding error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In summary, LU Decomposition is a method of factoring a matrix into a lower triangular matrix and an upper triangular matrix:

  A = L U

The lower triangular matrix is:

  L = [1    0   0]
      [l₂₁  1   0]
      [l₃₁  l₃₂ 1]

in the common Doolittle form, while the upper triangular matrix has the form:

  U = [u₁₁  u₁₂  u₁₃]
      [0    u₂₂  u₂₃]
      [0     0   u₃₃]

To solve A x = b, we use A = L U and solve two simpler systems:

  L y = b    (forward substitution)
  U x = y    (back substitution)

If row exchanges are required, the decomposition is generally written as:

  P A = L U

and the right-hand side must be permuted as well:

  L y = P b
  U x = y

Key Methods:

  • Doolittle Method: Lᵢᵢ = 1
  • Crout Method: Uᵢᵢ = 1
  • LDU Decomposition: A = L D U
  • Cholesky (SPD case): A = C Cᵀ, half the cost

Key formulas:

  • Forward substitution:  yᵢ = (bᵢ - Σ_{j<i} lᵢⱼ yⱼ) / lᵢᵢ
  • Back substitution:     xᵢ = (yᵢ - Σ_{j>i} uᵢⱼ xⱼ) / uᵢᵢ
  • Doolittle U row:       uᵢⱼ = aᵢⱼ - Σ_{k<i} lᵢₖ uₖⱼ
  • Doolittle L column:    lⱼᵢ = (aⱼᵢ - Σ_{k<i} lⱼₖ uₖᵢ) / uᵢᵢ
  • Determinant:           det(A) = det(P)⁻¹ ∏ Uᵢᵢ
  • Operation counts:      factorization ≈ (2/3)n³, each solve ≈ 2n²

Key facts to remember:

  • LU exists uniquely (without pivoting) iff all leading principal
    minors are non-zero
  • Partial pivoting gives P A = L U and keeps |multipliers| ≤ 1
  • LU is the natural factorization for solving square systems;
    QR is for least squares; SVD is for rank-deficient problems
  • Factor once, solve many times: the core efficiency argument

The key idea to remember:

  LU Decomposition breaks a complicated matrix into two simpler triangular matrices, making systems of linear equations easier and more efficient to solve.

It is closely connected to Gaussian Elimination, forward substitution, back substitution, matrix inverses, determinants, numerical methods, and computational Linear Algebra.
  `,
  examples: [
    "Lower triangular matrix: L = [[1,0,0],[2,1,0],[3,4,1]]",
    "Upper triangular matrix: U = [[2,3,4],[0,5,6],[0,0,7]]",
    "LU decomposition: A = L U",
    "Example: A = [[2,1,1],[4,-6,0],[-2,7,2]] → L and U",
    "Forward substitution: L y = b",
    "Back substitution: U x = y",
    "Doolittle method: Lᵢᵢ = 1",
    "Crout method: Uᵢᵢ = 1",
    "LDU decomposition: A = L D U",
    "Pivoting: P A = L U when pivot is zero",
    "LU for multiple systems: compute once, solve many",
    "det(A) = det(L) · det(U) = ∏ Uᵢᵢ (Doolittle)",
    "Perform LU decomposition on a 3x3 matrix",
    "Use LU factors to solve Ax=b efficiently.",
    "Forward substitution formula: yᵢ = (bᵢ - Σ_{j<i} lᵢⱼ yⱼ) / lᵢᵢ",
    "Back substitution formula: xᵢ = (yᵢ - Σ_{j>i} uᵢⱼ xⱼ) / uᵢᵢ",
    "Existence: LU without pivoting iff all leading principal minors ≠ 0",
    "Operation count: factorization ≈ (2/3)n³, each solve ≈ 2n²",
    "Pivoting example: A = [[0,2],[1,3]] → swap rows → P = [[0,1],[1,0]]",
    "Remember to permute b: solve L y = P b, not L y = b",
    "Cholesky: A = C Cᵀ, half the cost, SPD matrices only",
    "LDLᵀ: symmetric A = L D Lᵀ, det(A) = det(D)",
    "Factor once, solve many: cost is (2/3)n³ + 2k n² for k systems",
    "Comparison: LU vs QR vs SVD vs Cholesky, when to use each",
  ],
};

export default topic;