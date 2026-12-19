const topic = {
  id: "inverses",
  title: "Matrix Inverses",
  summary:
    "Definition, conditions for invertibility, methods (Gauss-Jordan, cofactors) and properties.",
  details: `
A Matrix Inverse is a matrix that reverses the effect of another matrix. It is similar to the reciprocal of a number. For example, the reciprocal of 5 is 1/5 because:

  5(1/5) = 1

In the same way, a matrix A has an inverse A⁻¹ if multiplying the two matrices produces the identity matrix:

  A A⁻¹ = A⁻¹ A = I

The inverse of a matrix is therefore written as A⁻¹.

Not every matrix has an inverse. A matrix must satisfy certain conditions before its inverse exists.

Only square matrices can be invertible. A rectangular m×n matrix with m ≠ n cannot have a two-sided inverse, because the dimensions required by A A⁻¹ = I and A⁻¹ A = I cannot both be satisfied. Rectangular matrices have one-sided inverses and pseudoinverses instead, which are discussed later.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. IDENTITY MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before understanding matrix inverses, we need to understand the identity matrix. The identity matrix is the matrix equivalent of the number 1 in scalar arithmetic. Just as multiplying any number by 1 leaves it unchanged, multiplying any matrix by the identity matrix leaves it unchanged. The identity matrix is a square matrix with ones on the main diagonal and zeros elsewhere. It acts as the multiplicative identity for matrix multiplication. The size of the identity matrix must match the dimensions of the matrix it is multiplied with. For example, a 2×2 identity matrix has ones on the diagonal and zeros off-diagonal. The identity matrix is denoted by I, and it satisfies A I = I A = A for any conformable matrix A. This property is what makes the identity matrix so useful in defining inverses: we say a matrix A has an inverse A⁻¹ if A A⁻¹ = A⁻¹ A = I.

The identity matrix is the matrix equivalent of the number 1.

For a 2×2 matrix, the identity matrix is:

  I = [1  0]
      [0  1]

For a 3×3 matrix:

  I = [1  0  0]
      [0  1  0]
      [0  0  1]

When a matrix is multiplied by the identity matrix, it remains unchanged:

  A I = I A = A

Therefore, the inverse is defined using the identity matrix:

  A A⁻¹ = I

Useful facts about I:

  • I is diagonal with 1's on the main diagonal.
  • I is symmetric: Iᵀ = I.
  • I is invertible with I⁻¹ = I.
  • det(I) = 1.
  • rank(I) = n.
  • I acts as the identity element for matrix multiplication.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHAT DOES A MATRIX INVERSE DO?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The primary purpose of a matrix inverse is to "undo" the effect of a matrix transformation. In the context of solving systems of linear equations, the inverse provides a direct way to find the solution. Given a system A x = b, if we can multiply both sides by A⁻¹, we isolate x. This is analogous to solving 5x = 10 by multiplying both sides by 1/5. The inverse effectively "cancels" the matrix A, leaving the identity matrix times x, which simplifies to x. This algebraic simplicity is why inverses are so valuable theoretically. However, in practice, computing the inverse of large matrices is computationally expensive and can be numerically unstable, so alternative methods like Gaussian elimination or LU decomposition are often preferred. Nevertheless, the conceptual power of the inverse is immense: it shows that if a matrix is invertible, the linear transformation it represents is bijective and can be reversed uniquely.

Suppose we have:

  A x = b

If A has an inverse, we can multiply both sides by A⁻¹:

  A⁻¹ A x = A⁻¹ b

Since A⁻¹ A = I, we obtain:

  I x = A⁻¹ b

Therefore:

  x = A⁻¹ b

This makes matrix inverses extremely useful for solving systems of linear equations.

A practical warning

The formula x = A⁻¹ b is the clean theoretical answer, but in numerical work you should almost never form A⁻¹ explicitly for a large matrix. Solving A x = b directly by Gaussian elimination or LU factorization is roughly three times cheaper and numerically more accurate. If you must solve for many right-hand sides with the same A, factorize A once (LU, QR, or Cholesky) and reuse the factors. The only common exceptions are tiny matrices (2×2, 3×3) and situations where A⁻¹ is genuinely the object you want (covariance matrices, Kalman updates, etc.).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. INVERSE OF A 2×2 MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a 2×2 matrix, there is a simple closed-form formula for its inverse, provided the determinant is nonzero. The formula is easy to remember: swap the diagonal entries, negate the off-diagonal entries, and divide by the determinant. This formula is a direct consequence of solving the equation A A⁻¹ = I for the four unknown entries of A⁻¹. It is one of the few cases where an explicit inverse formula is practical. The determinant ad - bc appears in the denominator, which explains why the inverse fails when the determinant is zero. This formula is often taught early in linear algebra courses and serves as a concrete illustration of the connection between determinants and invertibility. For larger matrices, no such simple formula exists; instead, we use algorithms like Gauss-Jordan elimination or adjugate methods.

For a matrix:

  A = [a  b]
      [c  d]

the inverse is:

  A⁻¹ = (1/(ad-bc)) · [d  -b]
                      [-c  a]

provided that ad - bc ≠ 0.

The value ad - bc is the determinant of the matrix.

Therefore, det(A) ≠ 0 is required for the inverse to exist.

────────────────────────────────────────────────────────────────────────────────

Example: Finding a 2×2 Inverse

Consider:

  A = [2  1]
      [3  2]

First, calculate the determinant:

  det(A) = (2)(2) - (1)(3) = 4 - 3 = 1

Since det(A) ≠ 0, the matrix has an inverse.

Using the inverse formula:

  A⁻¹ = (1/1) · [2  -1]
                 [-3  2]

Therefore:

  A⁻¹ = [2  -1]
        [-3  2]

We can verify this by multiplying:

  A A⁻¹ = [2  1] [2  -1] = [1  0]
          [3  2] [-3  2]   [0  1]

Therefore, A A⁻¹ = I.

For a square matrix, checking either A A⁻¹ = I or A⁻¹ A = I is enough if one holds, both hold. This is a special fact about finite-dimensional square matrices that does not extend to infinite dimensions or to rectangular matrices.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WHEN DOES AN INVERSE EXIST?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Not every square matrix has an inverse. The fundamental criterion for invertibility is that the determinant of the matrix must be nonzero. This is a necessary and sufficient condition for a square matrix. The determinant encapsulates information about the volume scaling of the linear transformation and whether the transformation is one-to-one. If the determinant is zero, the transformation collapses space in at least one direction, making it impossible to invert uniquely. Such matrices are called singular or non-invertible. On the other hand, if the determinant is nonzero, the transformation preserves dimension and is bijective, so an inverse exists. In practice, checking the determinant is the first test for invertibility. For matrices larger than 2×2, computing the determinant can be cumbersome, so we often use Gaussian elimination to check if the matrix can be reduced to an identity matrix (i.e., has full rank).

A square matrix has an inverse if and only if its determinant is nonzero.

  det(A) ≠ 0  ⟺  A⁻¹ exists

A matrix with an inverse is called invertible or nonsingular.

A matrix without an inverse is called singular.

Example:

  A = [1  2]
      [2  4]

Its determinant is:

  det(A) = (1)(4) - (2)(2) = 4 - 4 = 0

Since det(A) = 0, the matrix does not have an inverse.

Therefore:

  A is singular

────────────────────────────────────────────────────────────────────────────────

The Invertible Matrix Theorem

For a square n×n matrix A, all of the following conditions are equivalent. If any one is true, all are true; if any one is false, all are false.

  Algebraic
    • A is invertible
    • det(A) ≠ 0
    • A is row-equivalent to I
    • A is a product of elementary matrices
    • A has n pivots in row-echelon form
    • rank(A) = n
    • Null(A) = {0}
    • The columns of A are linearly independent
    • The rows of A are linearly independent
    • The columns of A span ℝⁿ
    • A x = 0 has only the trivial solution
    • A x = b has a unique solution for every b ∈ ℝⁿ
    • 0 is not an eigenvalue of A

  Geometric
    • The map x ↦ A x is injective
    • The map x ↦ A x is surjective
    • The map x ↦ A x is bijective
    • The transformation maps no nonzero vector to 0
    • The transformation maps no two distinct points to the same point

  Spectral and decompositional
    • All singular values of A are positive
    • All eigenvalues of A are nonzero
    • Aᵀ A is invertible
    • A Aᵀ is invertible
    • A has a PLU factorization (PA = LU for some permutation matrix P) with
      U invertible
    • A has a QR factorization with R invertible

This theorem is a translation table. Any question about "does A have an inverse" can be reframed in any of these vocabularies, and proofs of the equivalences typically go in a cycle: for example, "independence of columns ⇒ trivial null space ⇒ unique solution ⇒ row-equivalence to I ⇒ product of elementary matrices ⇒ invertible ⇒ determinant nonzero ⇒ independence of columns."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WHY DOES A ZERO DETERMINANT PREVENT AN INVERSE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A determinant of zero indicates that the matrix has linearly dependent rows or columns. Geometrically, this means that the transformation associated with the matrix maps space into a lower-dimensional subspace. For example, a 2×2 matrix with determinant zero maps the entire plane onto a line or a single point. When this happens, multiple input vectors can produce the same output vector, so there is no unique way to reverse the transformation. In other words, the mapping is not one-to-one, and thus an inverse cannot exist. Algebraically, the system A x = b may have either no solution or infinitely many solutions when det(A) = 0, because the columns of A do not span the whole space. This loss of information is irreversible; you cannot recover the original input from the output. Hence, the determinant being zero is a definitive sign that the matrix is singular.

A determinant of zero means that the matrix transformation loses some information.

Example:

  A = [1  2]
      [2  4]

The second row is simply twice the first row:

  [2  4] = 2[1  2]

Therefore, the rows do not provide two independent directions.

The transformation effectively collapses the plane into a lower-dimensional space.

Because information has been lost, there is no unique operation that can reverse the transformation.

Therefore:

  det(A) = 0  →  A⁻¹ does not exist

The algebraic chain for det(A) = 0:

  • The columns of A are linearly dependent: some c ≠ 0 has A c = 0.
  • Null(A) is nontrivial, so A x = 0 has infinitely many solutions.
  • rank(A) < n, so the columns of A do not span ℝⁿ.
  • Some b lies outside Col(A), so A x = b is inconsistent for that b.
  • A is not injective and not surjective, hence not bijective.

The same chain read in reverse is the proof that det(A) ≠ 0 implies every one of these properties holds.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. FINDING AN INVERSE USING GAUSS-JORDAN ELIMINATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Gauss-Jordan elimination is a systematic algorithm for finding the inverse of any invertible matrix. The idea is to augment the matrix A with the identity matrix I, forming [A | I], and then perform elementary row operations to reduce the left side to the identity matrix. The right side then becomes the inverse A⁻¹. This method works for any size and is the standard approach in numerical linear algebra. It is based on the fact that row operations correspond to multiplying on the left by elementary matrices, and applying the same operations to both sides of [A | I] effectively multiplies A by a sequence of matrices that transform A into I, so the product of those matrices is A⁻¹. This method is more reliable than the adjugate formula for larger matrices because it is computationally stable and straightforward to implement. It also gives direct feedback if the matrix is singular: if at some point a row of zeros appears on the left, the matrix is not invertible.

Another important method for finding a matrix inverse is Gauss-Jordan elimination.

Suppose:

  A = [2  1]
      [3  2]

We create an augmented matrix by placing the identity matrix beside A:

  [2  1 | 1  0]
  [3  2 | 0  1]

The goal is to transform the left side into the identity matrix.

After performing elementary row operations, we obtain:

  [1  0 | 2  -1]
  [0  1 | -3  2]

The right side is therefore the inverse:

  A⁻¹ = [2  -1]
        [-3  2]

The general process is:

  [A | I]  →  [I | A⁻¹]

This method is especially useful for larger matrices because the 2×2 shortcut formula does not apply directly to 3×3, 4×4, and larger matrices.

────────────────────────────────────────────────────────────────────────────────

Worked 3×3 example

Invert:

  A = [1  2  1]
      [0  1  1]
      [1  0  1]

Form [A | I]:

  [1  2  1 | 1  0  0]
  [0  1  1 | 0  1  0]
  [1  0  1 | 0  0  1]

R₃ → R₃ − R₁:

  [1   2  1 |  1  0  0]
  [0   1  1 |  0  1  0]
  [0  -2  0 | -1  0  1]

R₃ → R₃ + 2R₂:

  [1  2  1 |   1  0  0]
  [0  1  1 |   0  1  0]
  [0  0  2 |  -1  2  1]

R₃ → R₃ / 2:

  [1  2  1 |    1   0    0 ]
  [0  1  1 |    0   1    0 ]
  [0  0  1 |  -1/2  1   1/2]

R₂ → R₂ − R₃:

  [1  2  1 |    1    0    0 ]
  [0  1  0 |   1/2   0  -1/2]
  [0  0  1 |  -1/2   1   1/2]

R₁ → R₁ − R₃:

  [1  2  0 |   3/2  -1  -1/2]
  [0  1  0 |   1/2   0  -1/2]
  [0  0  1 |  -1/2   1   1/2]

R₁ → R₁ − 2R₂:

  [1  0  0 |   1/2  -1   1/2]
  [0  1  0 |   1/2   0  -1/2]
  [0  0  1 |  -1/2   1   1/2]

Therefore:

  A⁻¹ = [ 1/2   -1   1/2]
        [ 1/2    0  -1/2]
        [-1/2    1   1/2]

Check: A A⁻¹ should be I. Row 1 of A is (1, 2, 1). Dot with column 1 of A⁻¹, (1/2, 1/2, −1/2): 1/2 + 1 − 1/2 = 1. Dot with column 2, (−1, 0, 1): −1 + 0 + 1 = 0. Dot with column 3, (1/2, −1/2, 1/2): 1/2 − 1 + 1/2 = 0. The other rows check the same way.

────────────────────────────────────────────────────────────────────────────────

How to read the outcome

  • If the left block reaches I with no zero rows, A is invertible and the right block is A⁻¹.
  • If a zero row appears on the left during the reduction, A is singular and the algorithm stops.
  • If the reduction gets stuck because a pivot column has zeros everywhere from the current row down, A is singular.

────────────────────────────────────────────────────────────────────────────────

Elementary matrices

Each row operation on [A | I] corresponds to multiplying on the left by an elementary matrix E:

  • Row swap:                 a permutation matrix
  • Scale a row by c ≠ 0:     a diagonal matrix with one entry c
  • Add c × row j to row i:   an identity with one off-diagonal entry c

The reduction [A | I] → [I | A⁻¹] is the same as finding E₁, E₂, ..., Eₖ such that

  Eₖ ⋯ E₂ E₁ A = I

so that A⁻¹ = Eₖ ⋯ E₂ E₁. The right-hand block is literally the product of the elementary matrices that undo A. This is why A is invertible if and only if it is a product of elementary matrices.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. USING THE INVERSE TO SOLVE A SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Once we have the inverse of a matrix, we can immediately solve any system of linear equations with that coefficient matrix. For a system A x = b, the solution is x = A⁻¹ b. This is particularly efficient when we need to solve many systems with the same A but different b vectors, because we can compute A⁻¹ once and then simply multiply it by each b. However, in practice, for a single system, Gaussian elimination is often faster and more stable than computing the inverse. Nonetheless, the inverse method provides a clean theoretical solution and is useful for small systems or when the inverse is already known. It also illustrates the direct connection between matrix algebra and equation solving. When using the inverse, we must ensure that A is indeed invertible; otherwise, the formula does not apply.

Consider the system:

  2x + y = 5
  3x + 2y = 8

We can write this as A x = b where:

  A = [2  1]    x = [x]    b = [5]
      [3  2]        [y]        [8]

We already know that:

  A⁻¹ = [2  -1]
        [-3  2]

Therefore:

  x = A⁻¹ b

Substitute:

  x = [2  -1] [5] = [2(5) - 1(8)] = [10 - 8] = [2]
      [-3  2] [8]   [-3(5) + 2(8)]   [-15 + 16]   [1]

Therefore:

  x = 2    and    y = 1

We can verify:

  2(2) + 1 = 5  ✓
  3(2) + 2(1) = 8  ✓

So the solution is correct.

────────────────────────────────────────────────────────────────────────────────

Cost comparison

  Forming A⁻¹ explicitly:         ~2n³ flops, plus n² for A⁻¹ b
  LU factorization + solves:      ~(2/3)n³ + 2n² flops for one b
  Gaussian elimination:           ~(2/3)n³ flops

For a single right-hand side, LU is roughly three times cheaper than forming A⁻¹. For many right-hand sides, factorize once (LU or QR) and solve repeatedly. Never do \`inv(A) * b\` in production code when you mean \`solve(A, b)\`.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. PROPERTIES OF MATRIX INVERSES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Matrix inverses obey several algebraic rules that are analogous to those for reciprocals of numbers, but with some important differences due to non‑commutativity. For instance, the inverse of a product reverses the order: (AB)⁻¹ = B⁻¹ A⁻¹. This is because when we multiply AB by its inverse, we need to cancel B first and then A, which is achieved by applying A⁻¹ after B⁻¹. Similarly, the inverse of a transpose is the transpose of the inverse, and the inverse of a scalar multiple scales the inverse appropriately. These properties are useful for simplifying matrix expressions and for proving theorems. They also show that the set of invertible matrices forms a group under multiplication, which is a fundamental structure in mathematics. Understanding these properties allows us to manipulate equations involving inverses with confidence, provided we respect the order of multiplication.

Matrix inverses have several important properties.

Property 1: Inverse of an inverse

  (A⁻¹)⁻¹ = A

Taking the inverse twice returns the original matrix.

Property 2: Inverse of a product

If A and B are invertible, then:

  (AB)⁻¹ = B⁻¹ A⁻¹

Notice that the order is reversed.

Property 3: Inverse of a transpose

  (Aᵀ)⁻¹ = (A⁻¹)ᵀ

Property 4: Inverse of a scalar multiple

For a nonzero scalar c:

  (cA)⁻¹ = (1/c) · A⁻¹

These properties are useful when simplifying complicated matrix expressions.

────────────────────────────────────────────────────────────────────────────────

Further properties worth knowing

Property 5: Inverse of a product of several matrices

  (A₁ A₂ ⋯ Aₖ)⁻¹ = Aₖ⁻¹ ⋯ A₂⁻¹ A₁⁻¹

The whole product reverses, in order. To undo "socks then shoes," take off "shoes then socks."

Property 6: Inverse of a power

  (Aᵏ)⁻¹ = (A⁻¹)ᵏ

For negative powers: A⁻ᵏ = (A⁻¹)ᵏ = (Aᵏ)⁻¹.

Property 7: Determinant of an inverse

  det(A⁻¹) = 1 / det(A)

From det(AB) = det(A) det(B) and det(I) = 1: if A has inverse A⁻¹ then det(A) det(A⁻¹) = 1.

Property 8: Inverse of a diagonal matrix

  diag(d₁, ..., dₙ)⁻¹ = diag(1/d₁, ..., 1/dₙ)

provided every dᵢ ≠ 0.

Property 9: Inverse of a block diagonal matrix

  [ A  0 ]⁻¹   [ A⁻¹  0   ]
  [ 0  B ]   = [  0   B⁻¹ ]

A block diagonal matrix is invertible exactly when each diagonal block is invertible.

Property 10: Inverse of a block triangular matrix

  [ A  C ]⁻¹   [ A⁻¹  -A⁻¹ C B⁻¹ ]
  [ 0  B ]   = [  0        B⁻¹    ]

Property 11: Gram matrix inverse

  (Aᵀ A)⁻¹ = A⁻¹ (A⁻¹)ᵀ

This is the inverse of the Gram matrix that appears in normal equations for least squares.

Property 12: Commutation

A and A⁻¹ commute: A A⁻¹ = A⁻¹ A = I. But A and B need not commute even if both are invertible, and in general (AB)⁻¹ ≠ A⁻¹ B⁻¹.

Property 13: Symmetry is preserved

If A is invertible and symmetric, then A⁻¹ is also symmetric:

  (A⁻¹)ᵀ = (Aᵀ)⁻¹ = A⁻¹

Property 14: The inverse of a 2×2 uses "swap and negate." There is no analogous mnemonic for 3×3; use cofactors or Gauss–Jordan instead.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. INVERSE AND LINEAR TRANSFORMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In linear algebra, a matrix can be viewed as the representation of a linear transformation. When the matrix is invertible, the corresponding linear transformation is bijectivit is both one‑to‑one (injective) and onto (surjective). This means that for every output vector there is exactly one input vector that maps to it. The inverse matrix then represents the inverse transformation, which undoes the original mapping. This perspective is central to many applications: in computer graphics, an invertible transformation can be reversed to return an object to its original state; in robotics, inverse kinematics uses the inverse of a Jacobian matrix to compute joint angles from a desired end‑effector position. The existence of an inverse ensures that no information is lost and that the transformation can be perfectly reversed, which is a crucial property in many physical and computational systems.

A matrix can represent a linear transformation:

  T(x) = A x

If A is invertible, then there is another transformation:

  T⁻¹(x) = A⁻¹ x

that reverses the original transformation.

Therefore:

  A⁻¹ reverses the transformation performed by A

For example, if A transforms an object by stretching it and rotating it, A⁻¹ can reverse those operations.

This is why matrix inverses are extremely important in computer graphics, robotics, geometry, and transformations.

────────────────────────────────────────────────────────────────────────────────

Composition and inverses

The inverse of a composition of linear maps reverses the order:

  (S ∘ T)⁻¹ = T⁻¹ ∘ S⁻¹

In matrix terms, if S has matrix B and T has matrix A, then S ∘ T has matrix B A and

  (BA)⁻¹ = A⁻¹ B⁻¹

which is property 2 viewed as a statement about composition of maps.

Change of basis

If P is the matrix whose columns are the basis vectors, then the coordinates of v in the new basis are

  [v]_B = P⁻¹ [v]_standard

When P is orthogonal, P⁻¹ = Pᵀ, so the change of coordinates is a simple transpose. This is one reason orthonormal bases are so convenient.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. INVERSE MATRIX AND LINEAR INDEPENDENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There is a deep connection between invertibility and linear independence. A square matrix is invertible if and only if its columns are linearly independent, which is also equivalent to its rows being linearly independent. This means that the vectors that form the columns of an invertible matrix span the entire space and do not have any redundancy. If the columns were dependent, the determinant would be zero and the matrix would be singular. This equivalence is powerful because it allows us to test invertibility by checking linear independence, which can often be done by row reduction. It also ties together the concepts of rank, null space, and invertibility: an invertible matrix has full rank (equal to its dimension) and a null space consisting only of the zero vector.

There is also a strong relationship between matrix inverses and linear independence.

For a square matrix A, the following statements are equivalent:

  • A is invertible
  • det(A) ≠ 0
  • The columns of A are linearly independent
  • The rows of A are linearly independent
  • rank(A) = n
  • A x = 0 has only the trivial solution

These are different ways of describing the same fundamental property of a square matrix.

Practical decision tree

Given an n×n matrix A:

  1. Is A row-equivalent to I?
     Row-reduce A. If yes, A is invertible. If a zero row appears, A is singular.

  2. Is det(A) ≠ 0?
     Fast for 2×2 and 3×3 by hand. For larger n, use LU: det is the product of
     the U diagonal entries times the sign of any row swaps.

  3. Are the columns independent?
     Compute rank(A). If rank = n, A is invertible.

  4. Does A x = 0 have only the trivial solution?
     Compute Null(A). If trivial, A is invertible.

Any of these is a valid test. In software, rank, LU with pivot check, or a condition number estimate are the standard routines.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. INVERSE AND THE NULL SPACE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The null space (or kernel) of a matrix is the set of all vectors that are mapped to the zero vector. For an invertible matrix, the only vector that maps to zero is the zero vector itself. This is a direct consequence of the fact that the columns are linearly independent. If A x = 0, multiplying both sides by A⁻¹ gives x = 0. Therefore, the null space of an invertible matrix is triviait contains only the zero vector. This property is central to the uniqueness of solutions: if the null space is trivial, then the system A x = b has at most one solution. Conversely, if a matrix has a nontrivial null space, it is not invertible, and there are infinitely many solutions (or none) for some b. The null space therefore provides a direct test for invertibility.

An invertible matrix has a very important property concerning its null space.

If A x = 0, we can multiply both sides by A⁻¹:

  A⁻¹ A x = A⁻¹ 0

Therefore:

  I x = 0

So:

  x = 0

Thus, an invertible matrix has a trivial null space:

  Null(A) = {0}

This is another way of understanding why invertible matrices do not lose information.

The solvability story for a square A ∈ ℝⁿˣⁿ:

  • If A is invertible, A x = b has exactly one solution for every b.
  • If A is not invertible, then Col(A) is a proper subspace, so:
      - Some b ∈ ℝⁿ have no solution (those outside Col(A)).
      - Every b ∈ Col(A) has infinitely many solutions (adding any null space vector
        yields another solution).

The dimension bookkeeping is rank(A) + nullity(A) = n. Invertible means rank = n and nullity = 0. Singular means rank < n and nullity > 0, and nullity is exactly the number of free parameters in the general solution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. GEOMETRIC INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Geometrically, an invertible matrix corresponds to a transformation that is a bijection on the space. For example, in two dimensions, such a transformation can stretch, rotate, shear, or reflect the plane, but it never collapses the plane onto a line or a point. The inverse transformation restores the original configuration. If you imagine a grid of points being transformed, an invertible matrix will map the grid to another grid with the same number of points (no points coalesce). A singular matrix, on the other hand, will map the grid into a lower-dimensional shapfor example, all points may be projected onto a single line. When this happens, multiple original points map to the same image point, so the transformation cannot be inverted uniquely. This visual interpretation reinforces the algebraic condition det(A) ≠ 0 and explains why invertible matrices are essential in applications where precise reversibility is required.

A matrix with an inverse represents a transformation that can be completely reversed.

For example, imagine a square or grid being transformed by a matrix.

If the transformation stretches, rotates, or shears the object without collapsing its dimension, an inverse transformation exists.

However, if the transformation squashes a two-dimensional object into a single line, information is lost.

That transformation cannot be reversed uniquely.

This is reflected mathematically by det(A) = 0.

Therefore:

  det(A) ≠ 0  →  transformation is reversible
  det(A) = 0  →  transformation is not reversible

Geometric meaning of det(A)

  • |det(A)| is the factor by which volumes are scaled.
  • sign(det A) tells you whether orientation is preserved (+) or reversed (−).
  • det(A) = 0 means the image has strictly lower dimension than the domain.

So a 2×2 with det = 0 collapses ℝ² into a line or point. A 3×3 with det = 0 collapses ℝ³ into a plane, line, or point. In each case, the dimension of the image equals rank(A).

Since det(A⁻¹) = 1/det(A), the inverse scales volumes by the reciprocal. Stretching by 2 is undone by compressing by 1/2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE ADJUGATE (COFACTOR) FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For any n×n matrix A, the inverse can be written in terms of cofactors:

  A⁻¹ = (1/det(A)) adj(A)

where adj(A) is the adjugate (or classical adjoint). If cofactor C_{ij} = (−1)^{i+j} det(M_{ij}), where M_{ij} is A with row i and column j deleted, then the cofactor matrix is C = (C_{ij}), and the adjugate is its transpose:

  adj(A) = Cᵀ

So entry (i, j) of adj(A) is C_{ji} = (−1)^{i+j} det(M_{ji}).

The cofactor expansion of the determinant is also the natural companion:

  det(A) = Σⱼ a_{ij} C_{ij}   for any fixed row i

The adjugate formula is conceptually elegant and works in any dimension, but it is computationally expensive (determinants of many submatrices), so it is practical only for 2×2, 3×3, and maybe 4×4 by hand. It does show that the inverse is a rational function of the entries with denominator det(A), which is a clean structural statement.

────────────────────────────────────────────────────────────────────────────────

Worked 3×3 example

Invert:

  A = [1  2  3]
      [0  1  4]
      [5  6  0]

Step 1. Determinant by cofactor expansion along row 1:

  det(A) = 1 · det[1 4; 6 0] − 2 · det[0 4; 5 0] + 3 · det[0 1; 5 6]
         = 1(1·0 − 4·6) − 2(0·0 − 4·5) + 3(0·6 − 1·5)
         = 1(−24) − 2(−20) + 3(−5)
         = −24 + 40 − 15
         = 1

Step 2. All nine cofactors:

  C₁₁ = +det[1 4; 6 0] = 0 − 24 = −24
  C₁₂ = −det[0 4; 5 0] = −(0 − 20) = 20
  C₁₃ = +det[0 1; 5 6] = 0 − 5 = −5
  C₂₁ = −det[2 3; 6 0] = −(0 − 18) = 18
  C₂₂ = +det[1 3; 5 0] = 0 − 15 = −15
  C₂₃ = −det[1 2; 5 6] = −(6 − 10) = 4
  C₃₁ = +det[2 3; 1 4] = 8 − 3 = 5
  C₃₂ = −det[1 3; 0 4] = −(4 − 0) = −4
  C₃₃ = +det[1 2; 0 1] = 1 − 0 = 1

Cofactor matrix:

  C = [−24   20   −5]
      [ 18  −15    4]
      [  5   −4    1]

Step 3. Adjugate = Cᵀ:

  adj(A) = [−24   18    5]
           [ 20  −15   −4]
           [ −5    4    1]

Step 4. Inverse:

  A⁻¹ = adj(A) / det(A) = adj(A) / 1

  A⁻¹ = [−24   18    5]
        [ 20  −15   −4]
        [ −5    4    1]

Check: row 1 of A is (1, 2, 3). Column 1 of A⁻¹ is (−24, 20, −5); dot product: −24 + 40 − 15 = 1. Column 2 is (18, −15, 4); dot product: 18 − 30 + 12 = 0. Column 3 is (5, −4, 1); dot product: 5 − 8 + 3 = 0. All three correct.

────────────────────────────────────────────────────────────────────────────────

When to use which method

  Method             2×2        3×3        4×4+        Singular check
  ---------------    --------   --------   --------    ----------------------
  2×2 formula        best       n/a        n/a         det = 0
  Adjugate/cofactor  slow       workable   terrible    det = 0 during cofactors
  Gauss–Jordan       fine       fine       standard    zero row appears
  LU factorization   overkill   overkill   best        zero pivot

In software, use a library routine (NumPy linalg.inv, MATLAB inv, LAPACK GETRF/GETRI). Hand-rolled Gauss–Jordan for large matrices is an exercise, not a production plan.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. LU FACTORIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LU factorization writes A as a product of a lower triangular matrix L and an upper triangular matrix U:

  A = L U

Usually L is unit lower triangular (1's on the diagonal) and U is upper triangular. The factorization exists (possibly with row swaps, giving PA = LU) whenever A is invertible.

Why LU is the workhorse of numerical linear algebra:

  • Once L and U are computed, solving A x = b is two triangular solves:
      L y = b   (forward substitution)
      U x = y   (back substitution)
  • The factorization is reused for every right-hand side.
  • det(A) is the product of the U diagonal entries times the parity of row swaps.
  • Invertibility is detected during factorization if a pivot is zero.

────────────────────────────────────────────────────────────────────────────────

Worked LU example

Factor:

  A = [2  1  1]
      [4  1  0]
      [2  2  1]

Step 1. Start with L = I and perform Gaussian elimination on A.

Row 2 minus 2 × Row 1:  L₂₁ = 2,  Row 2 becomes [0, −1, −2]
Row 3 minus 1 × Row 1:  L₃₁ = 1,  Row 3 becomes [0,  1,  0]

Step 2. Continue on the reduced matrix.

Row 3 minus (−1) × Row 2: L₃₂ = −1, Row 3 becomes [0, 0, −2]

Therefore:

  L = [1   0   0]      U = [2   1   1]
      [2   1   0]          [0  −1  −2]
      [1  −1   1]          [0   0  −2]

Check: L U should equal A.

Row 1 of L · U: [1, 0, 0] · U = [2, 1, 1]                          ✓
Row 2 of L · U: 2·[2, 1, 1] + 1·[0, −1, −2] = [4, 1, 0]            ✓
Row 3 of L · U: 1·[2, 1, 1] − 1·[0, −1, −2] + 1·[0, 0, −2] = [2, 2, 1]  ✓

Determinants:

  det(L) = 1 (unit lower triangular)
  det(U) = 2 · (−1) · (−2) = 4
  det(A) = 4

Direct check: det(A) = 2(1·1 − 0·2) − 1(4·1 − 0·2) + 1(4·2 − 1·2) = 2 − 4 + 6 = 4. ✓

And det(A) = 4 ≠ 0, so A is invertible.

To compute A⁻¹ with LU, solve A xⱼ = eⱼ for each standard basis vector eⱼ, using the same L and U. But for a single system A x = b, do not form A⁻¹: just solve L y = b and U x = y.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. LEFT AND RIGHT INVERSES; THE PSEUDOINVERSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rectangular matrices cannot have a two-sided inverse, but they can have one-sided inverses.

For A ∈ ℝᵐˣⁿ with m > n (tall, full column rank):

  • A has full column rank (rank = n).
  • Aᵀ A is invertible (it is n×n).
  • The left inverse is (Aᵀ A)⁻¹ Aᵀ, satisfying (Aᵀ A)⁻¹ Aᵀ A = I_n.
  • A x = b is overdetermined; a solution exists only for b ∈ Col(A).
  • The map is injective but not surjective.

For A ∈ ℝᵐˣⁿ with m < n (wide, full row rank):

  • A has full row rank (rank = m).
  • A Aᵀ is invertible (it is m×m).
  • The right inverse is Aᵀ (A Aᵀ)⁻¹, satisfying A Aᵀ (A Aᵀ)⁻¹ = I_m.
  • A x = b is underdetermined; it has infinitely many solutions for every b.
  • The map is surjective but not injective.

For a general matrix of any shape and rank, the Moore–Penrose pseudoinverse A⁺ is the best generalization of "inverse." It is the unique matrix satisfying

  A A⁺ A = A
  A⁺ A A⁺ = A⁺
  (A A⁺)ᵀ = A A⁺
  (A⁺ A)ᵀ = A⁺ A

For full column rank, A⁺ = (Aᵀ A)⁻¹ Aᵀ. For full row rank, A⁺ = Aᵀ (A Aᵀ)⁻¹. For a rank-deficient matrix, A⁺ is constructed via the SVD: if A = U Σ Vᵀ, then A⁺ = V Σ⁺ Uᵀ, where Σ⁺ replaces each nonzero singular value σᵢ by 1/σᵢ and leaves zeros as zeros.

A⁺ solves two problems at once:

  1. A⁺ b gives the least-squares solution of A x = b (best fit when the system is inconsistent).
  2. Among all least-squares solutions, it gives the one of minimum norm (relevant when there are infinitely many).

In libraries, use pinv(A) or lstsq, but for large problems avoid forming A⁺ and use a direct factorization-based solver instead.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. SHERMAN–MORRISON AND WOODBURY (LOW-RANK UPDATES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Many applications (Kalman filtering, quasi-Newton methods, online regression) need the
inverse of a matrix that differs from a previously inverted one by a low-rank update.
These formulas compute the new inverse from the old one in O(n²) instead of O(n³).

Sherman–Morrison formula (rank-1 update)

If A is invertible and 1 + vᵀ A⁻¹ u ≠ 0, then

  (A + u vᵀ)⁻¹ = A⁻¹ − (A⁻¹ u vᵀ A⁻¹) / (1 + vᵀ A⁻¹ u)

Woodbury formula (rank-k update)

  (A + U C V)⁻¹ = A⁻¹ − A⁻¹ U (C⁻¹ + V A⁻¹ U)⁻¹ V A⁻¹

The Sherman–Morrison formula is the special case k = 1, C = I, V = vᵀ. Woodbury is the
block generalization.

Why these matter

  • Kalman filtering updates the inverse covariance after each new observation by a
    rank-1 update, not a full re-inversion.
  • Sequential least squares and RLS (recursive least squares) rely on the same idea.
  • Numerical caution: repeated rank-1 updates can drift away from the true inverse
    because of accumulated rounding error. Periodic refactorization, or a Cholesky- or
    square-root-based formulation, keeps the error in check.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. NUMERICAL CONSIDERATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In exact arithmetic, det(A) ≠ 0 is enough for invertibility. In floating-point arithmetic, det(A) ≠ 0 is not enough for a reliable inverse. The relevant diagnostic is the condition number

  κ(A) = ||A|| · ||A⁻¹||

which measures the relative sensitivity of A x = b to perturbations in A and b. For the 2-norm,

  κ₂(A) = σ_max / σ_min

where the σᵢ are the singular values of A. Small κ (close to 1) means A is well-conditioned; large κ (10⁶, 10¹⁰, 10¹⁶) means A is nearly singular in floating-point terms, and many digits are lost in the inverse or in any solution.

Practical consequences:

  • A matrix can be mathematically invertible but numerically singular: κ ≈ 10¹⁶ or larger means double precision cannot reliably distinguish A from a singular matrix.
  • The determinant is not a condition number. det(A) can be tiny for a well-conditioned matrix when n is large, or moderate for a badly conditioned one.
  • Pivoting during Gaussian elimination is essential to keep numerical error under control.

Rules of thumb

  • Never compute A⁻¹ to solve A x = b; solve the system directly.
  • Use partial pivoting in Gaussian elimination (standard in any library).
  • For many right-hand sides with the same A, factor once (LU, QR, or Cholesky).
  • For symmetric positive definite A, use Cholesky it is twice as fast as LU and stable without pivoting.
  • For least-squares problems, use QR or SVD rather than normal equations Aᵀ A (which square the condition number).
  • Check cond(A) when in doubt; if the condition number is larger than 1/ε (ε ≈ 2.2 × 10⁻¹⁶ for double precision), the computed inverse carries no reliable digits.
  • For rank-deficient or nearly rank-deficient problems, prefer the pseudoinverse computed via SVD.

An illustrative example: the Hilbert matrix Hₙ with entries H_{ij} = 1/(i + j − 1) is invertible for every n, but κ₂(H₅) ≈ 4.8 × 10⁵ and κ₂(H₁₀) ≈ 1.6 × 10¹³. Even forming Hₙ to double precision can destroy its invertibility.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. APPLICATIONS OF MATRIX INVERSES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Matrix inverses are not just abstract mathematical objects; they have a wide range of practical applications across many fields. In solving systems of equations, the inverse provides a direct solution. In computer graphics, it is used to undo transformations such as rotations, translations, and scaling. In robotics, inverse matrices are used in coordinate transformations and in calculating inverse kinematics. Engineers use them to solve circuit problems, structural analysis, and control systems. In statistics and machine learning, inverses appear in regression (e.g., normal equations), covariance matrices, and optimization algorithms. In cryptography, invertible matrices are used for encoding and decoding messages. In physics, they appear in coordinate transformations and in the study of symmetries. The ability to compute and use inverses is therefore a fundamental skill for anyone working in quantitative fields.

Matrix inverses have many applications in mathematics, science, and technology.

  1. Systems of Equations
     • Solving A x = b using x = A⁻¹ b

  2. Computer Graphics
     • Reversing transformations (rotations, translations, scaling)

  3. Robotics
     • Converting between coordinate systems
     • Calculating robot movement

  4. Engineering
     • Solving mathematical models involving forces, circuits, structures, and systems

  5. Data Science & Statistics
     • Regression calculations
     • Covariance calculations
     • Optimization

  6. Machine Learning
     • Optimization algorithms
     • Linear regression
     • Transformations and numerical algorithms

  7. Cryptography
     • Encoding and decoding information
     • Invertible matrices allow original data to be recovered

  8. Physics
     • Reversing physical transformations
     • Coordinate transformations

More specific examples

  • Linear regression: normal equations (Xᵀ X) β = Xᵀ y give β = (Xᵀ X)⁻¹ Xᵀ y in theory. In practice, use QR or SVD instead of forming (Xᵀ X)⁻¹.
  • Kalman filtering: updating the inverse covariance after each observation is a rank-1 update; the Sherman–Morrison formula computes it in O(n²) instead of O(n³). (Section 16.)
  • Change of basis: the coordinate-change matrix P satisfies [v]_B = P⁻¹ [v]_standard. If P is orthogonal, P⁻¹ = Pᵀ.
  • Inverse kinematics in robotics: the Jacobian inverse maps desired end-effector velocities to joint velocities. When J is singular (kinematic singularity), the pseudoinverse is used.
  • Finite element analysis: assembling and inverting stiffness matrices for structural mechanics.
  • Electrical networks: admittance matrices and their inverses give voltage–current relationships.
  • Quantum mechanics: unitary operators and their inverses describe reversible evolution.
  • Cryptography: Hill ciphers use invertible matrices modulo 26 (or a larger prime) for symmetric encryption.
  • Differential equations: the fundamental matrix Φ(t) of a linear system satisfies dΦ/dt = A Φ, and Φ⁻¹ appears in variation of parameters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COMMON PITFALLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  • Trying to invert a rectangular matrix. Only square matrices have two-sided inverses.
  • Assuming (AB)⁻¹ = A⁻¹ B⁻¹. The order reverses: (AB)⁻¹ = B⁻¹ A⁻¹.
  • Assuming (A + B)⁻¹ = A⁻¹ + B⁻¹. This is false; inverses do not distribute over addition.
  • Assuming A and A⁻¹ commute with everything. They commute with each other but not with arbitrary matrices.
  • Thinking Aᵀ⁻¹ is something different from (A⁻¹)ᵀ. They are the same object.
  • Treating det(A) ≠ 0 as sufficient for a reliable numerical inverse. Condition number matters.
  • Writing \`inv(A) * b\` in production code instead of solving A x = b. This is slower and less accurate.
  • Using det(A) ≈ 0 as a numerical singularity test. The determinant can underflow or overflow for large n; use rank or condition number.
  • Confusing the adjugate (transpose of the cofactor matrix) with the cofactor matrix itself. adj(A) = Cᵀ, not C.
  • Believing (A⁻¹)ᵀ = Aᵀ⁻¹ only holds for symmetric matrices. It holds for every invertible matrix.
  • Forgetting that an invertible matrix has a trivial null space, while a singular matrix has a nontrivial null space (a common source of confusion when solving homogeneous systems).
  • Neglecting to check A A⁻¹ = I when you have computed an inverse by hand. This catches most arithmetic slips.
  • Confusing a left inverse with a right inverse. For a tall matrix, the left inverse satisfies BA = I but AB is a projection, not I.
  • Using det(A) to test invertibility when the entries have widely varying scales; the determinant is not scale-invariant.
  • Trying to invert AᵀA for a rank-deficient A. The Gram matrix is only invertible when A has full column rank.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. SELF-CHECK DIAGNOSTIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You have understood this topic if you can:

  1. State the definition of the inverse and verify A A⁻¹ = I for a given pair.
  2. Write down the 2×2 inverse formula and apply it correctly.
  3. Determine whether a given 3×3 matrix is invertible by computing det(A).
  4. Use Gauss–Jordan on [A | I] to compute the inverse of a 3×3 matrix.
  5. Use the adjugate (cofactor) formula for a 3×3 matrix and verify the result.
  6. Explain why det(A) = 0 means A is not invertible, in terms of null space, rank, and independence of the columns.
  7. Solve A x = b by x = A⁻¹ b when A is invertible, and verify the answer.
  8. Prove that (AB)⁻¹ = B⁻¹ A⁻¹ from the definition of inverse.
  9. List at least six equivalent conditions in the Invertible Matrix Theorem.
 10. Distinguish left inverse, right inverse, and pseudoinverse for rectangular matrices.
 11. Explain why you should usually solve A x = b directly rather than forming A⁻¹.
 12. State the condition number and explain what it measures.
 13. Give three examples of matrices whose inverses are especially simple (diagonal, orthogonal, unit triangular).
 14. Factor a 3×3 matrix into L and U and verify LU = A.
 15. State the Sherman–Morrison formula and say what problem it solves.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In summary, a Matrix Inverse is a matrix that reverses another matrix.

For a matrix A, its inverse A⁻¹ satisfies:

  A A⁻¹ = A⁻¹ A = I

For a 2×2 matrix:

  A = [a  b]
      [c  d]

the inverse is:

  A⁻¹ = (1/(ad-bc)) · [d  -b]
                      [-c  a]

when ad - bc ≠ 0.

The most important condition is:

  det(A) ≠ 0  ⟺  A is invertible

An invertible matrix has:
  • Linearly independent columns
  • Full rank
  • A trivial null space
  • A unique solution for every A x = b
  • A bijective linear transformation x ↦ A x

Key Properties:

  • (A⁻¹)⁻¹ = A
  • (AB)⁻¹ = B⁻¹ A⁻¹
  • (Aᵀ)⁻¹ = (A⁻¹)ᵀ
  • (cA)⁻¹ = (1/c) · A⁻¹
  • (A₁ A₂ ⋯ Aₖ)⁻¹ = Aₖ⁻¹ ⋯ A₂⁻¹ A₁⁻¹
  • (Aᵏ)⁻¹ = (A⁻¹)ᵏ
  • det(A⁻¹) = 1 / det(A)
  • diag(d₁, ..., dₙ)⁻¹ = diag(1/d₁, ..., 1/dₙ)
  • Orthogonal Q: Q⁻¹ = Qᵀ

Key Methods:

  • 2×2: formula (swap and negate, divide by determinant)
  • 3×3 by hand: adjugate/cofactor, or Gauss–Jordan
  • Larger: Gauss–Jordan [A | I] → [I | A⁻¹], or LU factorization and triangular solves
  • Rectangular / rank-deficient: pseudoinverse A⁺ via SVD
  • Low-rank update: Sherman–Morrison / Woodbury (Section 16)

Numerical notes:

  • Never form A⁻¹ to solve A x = b; use LU or QR solves directly.
  • Condition number κ(A) = ||A|| · ||A⁻¹|| measures the loss of accuracy.
  • det(A) ≠ 0 is not sufficient for reliable numerical inversion; check κ(A).

The key idea to remember:

  A matrix inverse reverses the effect of a matrix. If a matrix does not lose information, its transformation can be reversed, and its inverse exists.

Matrix inverses are therefore fundamental to systems of linear equations, determinants, linear transformations, Gaussian elimination, linear independence, rank, computer graphics, engineering, and many applications of Linear Algebra.
  `,
  examples: [
    "Identity matrix: I = [[1,0],[0,1]]",
    "2×2 inverse formula: A⁻¹ = (1/(ad-bc))·[[d,-b],[-c,a]]",
    "Find inverse of A = [[2,1],[3,2]] → A⁻¹ = [[2,-1],[-3,2]]",
    "Check: A A⁻¹ = I",
    "Singular matrix: A = [[1,2],[2,4]] → det = 0 → no inverse",
    "Solve system: 2x+y=5, 3x+2y=8 using inverse → x=2, y=1",
    "Property: (AB)⁻¹ = B⁻¹ A⁻¹",
    "Property: (A⁻¹)⁻¹ = A",
    "Property: (Aᵀ)⁻¹ = (A⁻¹)ᵀ",
    "Invertible ⟺ det(A) ≠ 0 ⟺ columns linearly independent",
    "Invertible matrix has trivial null space: Null(A) = {0}",
    "Compute the inverse of a 2x2 matrix [[a,b],[c,d]]",
    "Use the inverse to solve Ax=b when A is invertible.",
    "Invertible Matrix Theorem: 24 equivalent conditions for a square matrix",
    "3×3 Gauss–Jordan: [A | I] → [I | A⁻¹]",
    "3×3 inverse via cofactors: A⁻¹ = adj(A)/det(A)",
    "Adj(A) = Cᵀ where C is the cofactor matrix",
    "det(A⁻¹) = 1/det(A)",
    "LU factorization: A = LU, solve Ly=b, Ux=y",
    "PLU factorization: PA = LU with row pivoting",
    "Diagonal inverse: diag(d₁,…,dₙ)⁻¹ = diag(1/d₁,…,1/dₙ)",
    "Block diagonal inverse: diag(A,B)⁻¹ = diag(A⁻¹,B⁻¹)",
    "Block triangular inverse uses A⁻¹, B⁻¹ and −A⁻¹CB⁻¹",
    "Orthogonal matrix Q: Q⁻¹ = Qᵀ",
    "Left inverse for tall matrices: (AᵀA)⁻¹Aᵀ",
    "Right inverse for wide matrices: Aᵀ(AAᵀ)⁻¹",
    "Pseudoinverse A⁺ via SVD: V Σ⁺ Uᵀ",
    "Sherman–Morrison: (A + uvᵀ)⁻¹ in O(n²)",
    "Woodbury: (A + UCV)⁻¹ for rank-k updates",
    "Condition number κ(A) = ||A||·||A⁻¹||; large κ means unreliable numerics",
    "Do not compute A⁻¹ to solve Ax=b; solve directly with LU or QR",
    "GL(n,ℝ): invertible matrices form a group; det is a homomorphism",
    "det(A) ≈ 0 is not a reliable numerical singularity test",
    "Never invert a rectangular matrix; use pinv or one-sided inverse",
  ],
};

export default topic;