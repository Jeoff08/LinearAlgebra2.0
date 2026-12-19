const topic = {
  id: "determinants",
  title: "Determinants",
  summary:
    "How to compute determinants, properties, and applications to volume and invertibility.",
  details: `
Determinants are numerical values that can be calculated from square matrices. A determinant provides important information about a matrix, such as whether the matrix has an inverse, whether a system of linear equations has a unique solution, and how a matrix transformation affects area or volume. Determinants are therefore one of the fundamental concepts in Linear Algebra.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THE CENTRAL IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The determinant of an n×n matrix A is a SINGLE real (or complex) number with three equivalent meanings:

  1. MULTILINEAR FORM: det is the unique alternating n-linear function of the rows (or columns) that equals 1 on the identity. This is the formal definition, and every property below follows from it.

  2. VOLUME SCALE: |det(A)| = the factor by which A scales n-dimensional volume. The sign records orientation (positive = preserves handedness, negative = reverses).

  3. SIGN OF INVERTIBILITY: det(A) ≠ 0 ⟺ A is invertible ⟺ the columns are linearly independent ⟺ rank n ⟺ A x = 0 has only the trivial solution.

Everything you need to know about determinants is a consequence of one of these three facts plus the algebraic rules in Section 6.

The Laplace / Leibniz formula, the formal definition:

  det(A) = Σ_{σ ∈ Sₙ} sgn(σ) · Πᵢ a_{i,σ(i)}

It is a signed sum over all n! permutations of {1,…,n}, where sgn(σ) = ±1 is the parity of the permutation. For n = 2 the two permutations give ad − bc; for n = 3 there are 6 terms; for n = 10 it is 3.6 million terms which is exactly why nobody computes determinants this way and why we use cofactor expansion or row reduction instead (see Sections 2 and 8).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DETERMINANT OF A 2×2 MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The determinant of a 2×2 matrix is the simplest non‑trivial determinant and serves as the building block for larger matrices. For a matrix [[a, b], [c, d]], the determinant is defined as ad − bc. This single number captures the essence of the linear transformation: it tells us whether the transformation is invertible (non‑zero determinant) and how it scales areas. Geometrically, if you take the two column vectors of the matrix, the absolute value of the determinant equals the area of the parallelogram they span; the sign indicates orientation (positive if the vectors are counter‑clockwise, negative if clockwise). This formula is easy to remember and is the basis for cofactor expansions used in higher dimensions. Mastering the 2×2 determinant is essential because it appears repeatedly in eigenvalue problems, Cramer's rule, and in the computation of cross products in 2D.

The parallelogram interpretation: if u = [a, c]ᵀ and v = [b, d]ᵀ are the two columns, the area of the parallelogram they span is

  ‖u‖ ‖v‖ sin θ = |u × v| = |ad − bc| = |det A|

where in 2D the cross product is a scalar. The sign of ad − bc is the sign of sin θ, i.e. it detects whether u and v are in counter-clockwise or clockwise order. This is why det = 0 means the parallelogram is degenerate (u and v are collinear) the matrix collapses the plane onto a line and is not invertible.

A related consistency check: the 2×2 inverse formula is

  A⁻¹ = (1/det A) [ d  -b]
                  [-c   a]

which requires det A ≠ 0 the earliest concrete appearance of the "det ≠ 0 ⟺ invertible" rule.

For a 2×2 matrix:

  A = [a  b]
      [c  d]

The determinant is:

  det(A) = ad - bc

Example:

  A = [3  2]
      [1  4]

  det(A) = (3)(4) - (2)(1) = 12 - 2 = 10

  det(A) = 10

The determinant is not another matrix. It is a single number, also called a scalar.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DETERMINANT OF A 3×3 MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For 3×3 matrices, the determinant is computed using cofactor expansion, which breaks the problem into smaller 2×2 determinants. The expansion can be done along any row or column; choosing a row with many zeros simplifies the calculation. The determinant of a 3×3 matrix has a geometric meaning: its absolute value equals the volume of the parallelepiped spanned by its three column vectors. The sign indicates whether the three vectors form a right‑handed or left‑handed coordinate system. This determinant is fundamental in 3D geometry, computer graphics (for calculating volumes and normals), and physics (for computing scalar triple products). Learning the 3×3 determinant also prepares you for larger matrices, as the same cofactor expansion principle applies recursively. It is also the first step toward understanding the characteristic polynomial used to find eigenvalues.

The cofactor expansion formula, stated precisely. For an n×n matrix A, define the (i, j)-minor M_{ij} as the determinant of A with row i and column j deleted, and the cofactor as C_{ij} = (−1)^{i+j} M_{ij}. Then for ANY row i:

  det(A) = Σ_{j=1}^{n} a_{ij} C_{ij}

or for ANY column j:

  det(A) = Σ_{i=1}^{n} a_{ij} C_{ij}

The (−1)^{i+j} signs form a checkerboard:

  +  −  +  −  ...
  −  +  −  +  ...
  +  −  +  −  ...

Why the expansion is valid regardless of row: this is the "Laplace expansion theorem," which follows directly from the alternating-multilinear definition. Crucially, you should always expand along the row or column with the MOST ZEROS to minimize arithmetic the (1,1) entry of the example matrix is 1, but expanding along column 1 would skip the 0 at row 2.

The scalar triple product: for three vectors a, b, c in ℝ³, the volume of the parallelepiped they span is

  |det [a | b | c]| = |a · (b × c)|

This is the geometric meaning of the 3×3 determinant and the reason it shows up in calculating normals (via cross products) and signed volumes in 3D physics.

For a 3×3 matrix:

  A = [a  b  c]
      [d  e  f]
      [g  h  i]

The determinant can be calculated using cofactor expansion along the first row:

  det(A) = a·det[e  f] - b·det[d  f] + c·det[d  e]
                   [h  i]        [g  i]        [g  h]

The signs follow the pattern:  +  -  +  across the first row.

Example:

  A = [1  2  3]
      [0  4  5]
      [1  0  6]

Expanding along the first row:

  det(A) = 1·det[4  5] - 2·det[0  5] + 3·det[0  4]
                 [0  6]        [1  6]        [1  0]

Calculate each 2×2 determinant:

  det[4  5] = (4)(6) - (5)(0) = 24
     [0  6]

  det[0  5] = (0)(6) - (5)(1) = -5
     [1  6]

  det[0  4] = (0)(0) - (4)(1) = -4
     [1  0]

Therefore:

  det(A) = 1(24) - 2(-5) + 3(-4)
         = 24 + 10 - 12
         = 22

  det(A) = 22

A cheaper equivalent: expand along column 1, which has one zero, to skip the 2×2 computation of the term with a_{21} = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DETERMINANT & INVERTIBILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most immediate use of the determinant is as a criterion for invertibility. A square matrix is invertible (non‑singular) if and only if its determinant is non‑zero. This is because the determinant measures the scaling factor of the linear transformation; if it is zero, the transformation collapses at least one dimension, so it cannot be reversed uniquely. Conversely, a non‑zero determinant means the transformation is one‑to‑one and onto, so an inverse exists. This connection is central to solving systems of equations, as a system A x = b has a unique solution exactly when det(A) ≠ 0. The determinant also appears in the formula for the inverse: A⁻¹ = (1/det(A)) · adj(A), where adj(A) is the adjugate matrix. Thus, the determinant not only tells us whether an inverse exists but also appears in its construction.

The adjugate construction, stated fully: the adjugate adj(A) is the TRANSPOSE of the cofactor matrix, i.e. adj(A)_{ij} = C_{ji} = (−1)^{i+j} M_{ji}. Then

  A⁻¹ = (1/det A) · adj(A)

The (i, j) entry of the product A·adj(A) is Σ_k a_{ik} C_{jk}. For i = j this is det(A) by Laplace expansion; for i ≠ j it is the determinant of a matrix with two equal rows, hence 0. So A·adj(A) = det(A) · I, and dividing by det(A) gives the inverse. This is the cleanest proof that det(A) ≠ 0 ⟺ A is invertible.

A useful consequence: the magnitude |det A| = 1/|det A⁻¹| tells you how much area/volume gets stretched by A versus by A⁻¹ inverse transformations undo the scaling exactly.

One of the most important uses of a determinant is determining whether a matrix has an inverse.

  det(A) ≠ 0  →  A is invertible (non-singular)
  det(A) = 0  →  A is NOT invertible (singular)

Example - Invertible Matrix:

  A = [2  3]
      [1  2]

  det(A) = (2)(2) - (3)(1) = 4 - 3 = 1

Since det(A) ≠ 0, the matrix is invertible (in fact A⁻¹ = A here, since A² = I).

Example - Singular Matrix (Not Invertible):

  B = [1  2]
      [2  4]

  det(B) = (1)(4) - (2)(2) = 4 - 4 = 0

Since det(B) = 0, the matrix does NOT have an inverse.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DETERMINANT & SYSTEMS OF EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The determinant provides a direct way to analyse the solution set of a linear system A x = b. If det(A) ≠ 0, the system has exactly one solution, which can be found via Cramer's rule or by matrix inversion. If det(A) = 0, the system either has no solution or infinitely many solutions, depending on whether b lies in the column space of A. This classification is crucial in engineering and physics, where we often need to know if a system is uniquely solvable. Cramer's rule expresses each variable as a ratio of determinants, offering a closed‑form solution for small systems. However, for large systems, Gaussian elimination is more efficient. Nevertheless, the determinant remains a powerful theoretical tool for proving existence and uniqueness theorems.

Cramer's rule, stated completely. Write A x = b where A is n×n and b is the right-hand side. Let A_i be A with column i replaced by b. Then:

  x_i = det(A_i) / det(A)

This is exact for any det(A) ≠ 0. For a 2×2 system that's 3 determinant computations; for a 100×100 system it would be 101 determinant computations of 100×100 matrices, each costing O(n!) if done by cofactor expansion hence "theoretically clean, computationally terrible." Gaussian elimination solves the same system in O(n³) with no determinants computed explicitly.

The three cases of A x = b when A is square:

  det(A) ≠ 0           →  exactly one solution, x = A⁻¹ b
  det(A) = 0, b ∈ Col(A)   →  infinitely many solutions (b in the range; free variables)
  det(A) = 0, b ∉ Col(A)   →  no solution (inconsistent system)

Which case (b ∈ Col(A) vs. not) is detected by the AUGMENTED matrix [A | b] det(A) alone tells you which world you're in (unique vs. not), but not which side of the det = 0 fork you're on. That requires checking rank[A | b] against rank[A], i.e. Gaussian elimination.

Determinants can help determine whether a system of linear equations has a unique solution.

Consider the system:

  2x + y = 5
  x + 3y = 6

The coefficient matrix is:

  A = [2  1]
      [1  3]

  det(A) = (2)(3) - (1)(1) = 6 - 1 = 5

Since det(A) ≠ 0, the system has a unique solution.

Cramer's rule on the same system:

  x = det[5  1] / 5 = (15 − 6)/5 = 9/5
         [6  3]

  y = det[2  5] / 5 = (12 − 5)/5 = 7/5
         [1  6]

Check: 2·(9/5) + (7/5) = 18/5 + 7/5 = 25/5 = 5 ✓.

This connection between determinants and systems of equations is also used in Cramer's Rule, which uses determinants to solve systems of linear equations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. GEOMETRIC MEANING OF A DETERMINANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The determinant has a vivid geometric interpretation: it measures the scaling factor of area (in 2D) or volume (in 3D) induced by the linear transformation represented by the matrix. For example, if a 2×2 matrix has determinant 3, any shape's area is multiplied by 3 under the transformation. The sign of the determinant indicates whether the orientation is preserved (positive) or reversed (negative). This interpretation is fundamental in computer graphics, where scaling, rotation, and reflection are represented by matrices whose determinants tell us how objects are distorted. It also appears in calculus when changing variables in multiple integrals; the determinant of the Jacobian matrix is the factor that adjusts the infinitesimal area or volume element. Understanding this geometric meaning helps bridge the gap between abstract matrix algebra and spatial intuition.

The geometric behaviour for common transformation families:

  SCALING  diag(s₁, …, sₙ)   det = s₁ ⋯ sₙ    volume multiplied by product of scales
  ROTATION R(θ)               det = 1           preserves volume, preserves orientation
  REFLECTION                  det = −1          preserves volume, REVERSES orientation
  SHEAR                       det = 1           preserves area/volume and orientation
  PROJECTION onto a subspace  det = 0           collapses a dimension (not invertible)

Note the pattern: rotations, shears, and any composition of them have det = 1 (the volume-preserving group, SL(n, ℝ)); reflections flip the sign; projections must vanish because they lose at least one dimension.

The Jacobian determinant in calculus: for a change of variables x = φ(u), the volume element transforms as

  dx₁ dx₂ … dxₙ = |det J_φ(u)| · du₁ du₂ … duₙ

so the change-of-variables formula in multiple integrals carries a |det J| factor. For polar coordinates (r, θ) the Jacobian is diag(1, r) in the (r, θ) → (x, y) map, so |det J| = r, giving the familiar dx dy = r dr dθ. For a linear change of variables, J is constant and the Jacobian factor is just |det A| the "volume scaling" of the matrix.

The determinant has an important geometric interpretation:

  • For a 2×2 matrix: |det(A)| = factor by which area changes
  • For a 3×3 matrix: |det(A)| = factor by which volume changes
  • Sign of det(A): Positive = preserves orientation, Negative = reverses orientation

Example - Area Scaling:

  A = [2  0]
      [0  3]

  det(A) = (2)(3) - (0)(0) = 6

This means the transformation multiplies areas by a factor of 6.

If a shape originally has an area of 5, after applying this transformation its area becomes:

  5 × 6 = 30

Example - Orientation Reversal:

  F = [1  0]
      [0 -1]

  det(F) = −1 → reflection across the x-axis: preserves area, flips orientation.

Example - Projection (Rank Collapse):

  P = [1  0]
      [0  0]

  det(P) = 0 → collapses the y-axis onto the x-axis: 2D area becomes 0, not invertible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. IMPORTANT PROPERTIES OF DETERMINANTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Determinants obey a set of algebraic rules that make them predictable and powerful. These properties are essential for simplifying computations and for proving theoretical results. For instance, the determinant of a product equals the product of determinants, which reflects the composition of linear transformations. The determinant of an inverse is the reciprocal of the original determinant, provided it is non‑zero. The determinant is invariant under transposition, which means we can work with rows or columns interchangeably. Swapping two rows changes the sign, while multiplying a row by a scalar multiplies the determinant by that scalar. Adding a multiple of one row to another leaves the determinant unchanged, which is the basis for row reduction. These properties are not mere curiosities; they underpin algorithms like Gaussian elimination and are used to derive the characteristic polynomial and to compute areas and volumes efficiently.

The COMPLETE list, with derived identities:

  MULTIPLICATIVITY       det(AB) = det(A) det(B)
  INVERSE                det(A⁻¹) = 1/det(A)  (requires det A ≠ 0)
  TRANSPOSE              det(Aᵀ) = det(A)
  IDENTITY               det(I) = 1
  SCALAR MULTIPLICATION det(cA) = cⁿ det(A)  (n = matrix size)
  ROW SWAP               det(PA) = −det(A)   where P = permutation matrix of the swap
  ROW SCALING            multiplying one row by c → det × c
  ROW ADDITION           adding multiple of one row to another → det unchanged
  TRIANGULAR             det of triangular matrix = product of diagonal entries
  POWER                  det(Aᵏ) = det(A)ᵏ
  SIMILARITY             det(P⁻¹ A P) = det(A) (basis independent!)
  DETERMINANT OF BLOCK   det[[A, B], [0, D]] = det(A)·det(D)

Row-reduction algorithm for computing determinants (the practical method):

  1. Use row ops to reduce A to an upper-triangular matrix U.
     • Row addition (add c·row_i to row_j) → det unchanged.
     • Row swap → flip the sign of det.
     • Row scaling by c → multiply det by c.
  2. Once U is triangular, det(U) = product of diagonal entries.
  3. det(A) = (product of diagonal entries) × (−1)^{# swaps}.

For n ≥ 4 this is O(n³) and vastly faster than cofactor expansion's O(n!), which is why every numerical linear algebra library uses it (LU decomposition = Gaussian elimination that records the row ops).

Below is a summary table of the key properties of determinants, followed by detailed explanations with examples for each property.

PROPERTY                                  EXAMPLE
---------                                 -------
det(I) = 1                                det([1 0; 0 1]) = 1
det(AB) = det(A) · det(B)                 det(AB) = det(A) × det(B)
det(A⁻¹) = 1/det(A)                       det(A) = 2 → det(A⁻¹) = 1/2
det(Aᵀ) = det(A)                          det(Aᵀ) = det(A)
Swapping 2 rows changes sign              det = 5 → swap → det = -5
Row/column of zeros → det = 0             det([1 2; 0 0]) = 0
Equal rows/columns → det = 0              det([1 2; 1 2]) = 0
Linearly dependent rows → det = 0         det([1 2; 2 4]) = 0
det(cA) = cⁿ det(A)                       det(2I₂) = 4
det(triangular) = Π diag                  det([3 5; 0 7]) = 21

────────────────────────────────────────────────────────────────────────────────
PROPERTY 1: det(I) = 1
────────────────────────────────────────────────────────────────────────────────

The determinant of the identity matrix is always 1.

Explanation: The identity matrix represents the "do nothing" transformation that leaves all vectors unchanged. Since it doesn't change any areas or volumes, the scaling factor is exactly 1.

Example:

  I = [1  0]  →  det(I) = (1)(1) - (0)(0) = 1
      [0  1]

────────────────────────────────────────────────────────────────────────────────
PROPERTY 2: det(AB) = det(A) · det(B)
────────────────────────────────────────────────────────────────────────────────

The determinant of a product of two matrices equals the product of their individual determinants.

Explanation: When applying two transformations sequentially (first B, then A), the total scaling of area/volume is the product of the individual scalings. This is analogous to multiplying scaling factors.

Proof sketch: use det(A) = Π λ_i (product of eigenvalues, with algebraic multiplicity). Products AB and BA have the same eigenvalues (not necessarily the same eigenvectors), so det(AB) = det(BA). Since det is multiplicative, "the determinant is a group homomorphism GL_n(ℝ) → ℝ*" this is the formal statement.

Example:

  If det(A) = 3 and det(B) = 4, then det(AB) = 3 × 4 = 12

Consequence: det(A) is invariant under similarity det(P⁻¹ A P) = det(P)⁻¹ det(A) det(P) = det(A). This is why det is a basis-independent property of a linear transformation, not just of a matrix.

────────────────────────────────────────────────────────────────────────────────
PROPERTY 3: det(A⁻¹) = 1 / det(A)
────────────────────────────────────────────────────────────────────────────────

The determinant of the inverse of a matrix is the reciprocal of the determinant of the original matrix.

Explanation: Since A · A⁻¹ = I, we have det(A) · det(A⁻¹) = det(I) = 1. Therefore, det(A⁻¹) = 1/det(A). This only works when det(A) ≠ 0 (i.e., A is invertible).

Example:

  If det(A) = 5, then det(A⁻¹) = 1/5

Consequence: |det A| < 1 means the map is area-contracting, |det A| > 1 means area-expanding. det A = 1 means volume-preserving (the special linear group SL_n).

────────────────────────────────────────────────────────────────────────────────
PROPERTY 4: det(Aᵀ) = det(A)
────────────────────────────────────────────────────────────────────────────────

The determinant of a matrix and its transpose are equal.

Explanation: Transposing a matrix (swapping rows with columns) does not change the determinant. This is because the determinant can be computed using either rows or columns, and transposition simply exchanges them.

Proof: the Leibniz formula det(A) = Σ_σ sgn(σ) Π a_{i,σ(i)} is invariant under the relabeling i ↦ σ(i) because it sums over the same set of permutations.

Example:

  A = [2  3]  →  det(A) = (2)(4) - (3)(1) = 8 - 3 = 5
      [1  4]

  Aᵀ = [2  1]  →  det(Aᵀ) = (2)(4) - (1)(3) = 8 - 3 = 5
       [3  4]

Consequence: "row" and "column" properties of det are interchangeable e.g. "column of zeros → det = 0" follows from "row of zeros → det = 0".

────────────────────────────────────────────────────────────────────────────────
PROPERTY 5: Swapping two rows changes the sign of the determinant
────────────────────────────────────────────────────────────────────────────────

If two rows of a matrix are exchanged, the determinant changes sign (multiplies by -1).

Explanation: Swapping rows reverses the orientation of the transformation. A positive determinant becomes negative, and a negative determinant becomes positive. The absolute value (magnitude) stays the same.

This is the "alternating" part of the alternating-multilinear definition. Formally, for a permutation matrix P_{ij} corresponding to the transposition (i, j): det(P_{ij}) = −1, so det(P_{ij} A) = −det(A).

Example:

  A = [1  2]  →  det(A) = (1)(4) - (2)(3) = 4 - 6 = -2
      [3  4]

  Swap rows → [3  4]  →  det = (3)(2) - (4)(1) = 6 - 4 = 2
              [1  2]

  Notice: det changes from -2 to +2 (sign flipped, magnitude same)

Consequence: an ODD number of row swaps flips the sign; an EVEN number leaves it unchanged. This is why the LU decomposition with pivoting must track the number of swaps.

────────────────────────────────────────────────────────────────────────────────
PROPERTY 6: A row or column of zeros → det = 0
────────────────────────────────────────────────────────────────────────────────

If a matrix contains an entire row or column of zeros, its determinant is 0.

Explanation: A transformation that maps some vector to zero (or collapses a dimension) cannot be invertible. Since area/volume becomes zero in the collapsed dimension, the determinant is zero.

Multilinearity: det is linear in each row SEPARATELY, and the zero row makes it 0 (the zero vector contributes 0 to the wedge product).

Example:

  A = [1  2]  →  det(A) = (1)(0) - (2)(0) = 0
      [0  0]

────────────────────────────────────────────────────────────────────────────────
PROPERTY 7: Equal rows (or columns) → det = 0
────────────────────────────────────────────────────────────────────────────────

If two rows or two columns of a matrix are identical, the determinant is 0.

Explanation: If two rows are equal, they are linearly dependent, meaning the matrix does not have full rank. This implies the transformation collapses area/volume, so the determinant is zero.

Formal proof via Property 5: swap the equal rows → the matrix is unchanged, but det must flip sign → det = −det → det = 0.

Example:

  A = [1  2]  →  det(A) = (1)(2) - (2)(1) = 2 - 2 = 0
      [1  2]

────────────────────────────────────────────────────────────────────────────────
PROPERTY 8: Linearly dependent rows (or columns) → det = 0
────────────────────────────────────────────────────────────────────────────────

If the rows (or columns) of a matrix are linearly dependent, the determinant is 0.

Explanation: Linear dependence means at least one row can be expressed as a combination of others. This implies the matrix does not have full rank and the transformation reduces dimension, making the determinant zero.

Formal proof via Properties 5 and 6: if row_j = Σ_{i≠j} c_i row_i, replace row_j by row_j − Σ c_i row_i via row addition (det unchanged) → row_j becomes 0 → det = 0 by Property 6.

Example:

  A = [1  2]  →  Row 2 = 2 × Row 1, so rows are dependent
      [2  4]

  det(A) = (1)(4) - (2)(2) = 4 - 4 = 0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. DETERMINANTS & LINEAR DEPENDENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The determinant is a direct indicator of linear dependence among the columns (or rows) of a square matrix. If the determinant is zero, the columns are linearly dependent, meaning at least one column can be expressed as a linear combination of the others. This condition is equivalent to the matrix having a non‑trivial null space. Conversely, a non‑zero determinant guarantees that the columns are independent and thus form a basis for the space. This connection is crucial in many areas: in data science, it helps detect multicollinearity among features; in differential equations, it determines whether a set of solutions is linearly independent (via the Wronskian). The determinant also underpins the concept of rank: for an n×n matrix, rank n ⇔ det ≠ 0.

The equivalence, stated as a chain of "the same thing" for an n×n matrix:

  det(A) ≠ 0  ⟺  A is invertible  ⟺  columns of A are linearly independent
              ⟺  rows of A are linearly independent  ⟺  rank(A) = n
              ⟺  Null(A) = {0}  ⟺  A x = b has a unique solution for every b
              ⟺  λ = 0 is NOT an eigenvalue of A

And the failure mode (det A = 0):

  det(A) = 0  ⟺  A is singular  ⟺  columns are dependent  ⟺  rank(A) < n
              ⟺  Null(A) ≠ {0}  ⟺  some b has no solution or many
              ⟺  λ = 0 IS an eigenvalue of A

The Wronskian is the determinant criterion applied to function space: given functions f₁, …, fₙ, the Wronskian is W(f₁, …, fₙ) = det M where M_{ij} = f_j^{(i−1)} (the matrix of derivatives). If W ≠ 0 at some point (for analytic functions, on an interval), the functions are linearly independent as solutions of a common linear ODE.

Determinants can tell us whether the columns or rows of a square matrix are linearly independent.

  det(A) ≠ 0  →  Columns are linearly independent
  det(A) = 0  →  Columns are linearly dependent

Example:

  A = [1  2]
      [2  4]

The second column is twice the first:

  2[1] = [2]
    [2]   [4]

Therefore, the columns are linearly dependent, and det(A) = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. APPLICATIONS OF DETERMINANTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Determinants are not just theoretical constructs; they have widespread practical applications. In linear algebra, they are used in Cramer's rule for solving small systems, in the adjugate method for computing inverses, and in the characteristic equation for finding eigenvalues. In geometry, they compute areas, volumes, and cross products. In calculus, the Jacobian determinant is essential for change of variables in multiple integrals. In engineering, determinants are used to check the stability of control systems (via the Routh–Hurwitz criterion) and to analyse electrical networks. In computer graphics, they are used to detect whether a transformation is orientation‑preserving. Moreover, determinants appear in the definition of the Wronskian for solving differential equations and in statistical tests for covariance matrices.

Mechanisms per field:

  • COMPUTER GRAPHICS the sign of det(M) for a model matrix distinguishes a proper rotation (det = 1) from a reflection (det = −1), which is why winding order (clockwise vs. counter-clockwise triangle orientation) can be inferred from the sign of a determinant and why back-face culling works. Scaling det = s_x · s_y · s_z tells you the volume change of a mesh.

  • CALCULUS / CHANGE OF VARIABLES the change-of-variables formula for integrals is ∫ f(x) dx = ∫ f(φ(u)) |det J_φ(u)| du. The |det J| is literally the determinant computed in Section 5. Polar coordinates give |det J| = r; spherical coordinates give |det J| = r² sin φ; linear maps give the constant |det A|.

  • EIGENVALUE PROBLEMS the characteristic polynomial is p(λ) = det(A − λ I). Its roots are the eigenvalues, and det(A) = p(0) = product of eigenvalues. This is why det and trace together give you two of the eigenvalues' invariants for free.

  • CONTROL THEORY / STABILITY the Routh–Hurwitz criterion expresses stability (all Re(λ) < 0) as a sequence of sign conditions on determinants of a matrix built from the characteristic polynomial coefficients. Similarly the Lyapunov function test involves determinant of the observability/controllability matrices.

  • DATA SCIENCE a covariance matrix with det = 0 means features are linearly dependent (multicollinearity); the Mahalanobis distance uses 1/√det(Σ); Gaussian multivariate density has det(Σ) in the normalising factor.

  • DIFFERENTIAL EQUATIONS the Wronskian test for linear independence of solutions; phase-space volume preservation under Hamiltonian flow (Liouville's theorem) is literally det(J) = 1 for the flow map.

  • GEOMETRY / PHYSICS area and volume formulas, scalar triple product for normals, orientation detection, Jacobian of coordinate transformations.

Determinants are used in many areas:

  1. Solving Systems of Equations (Cramer's Rule)
  2. Finding Matrix Inverses (using adjugate method)
  3. Studying Linear Transformations
  4. Calculating Areas and Volumes
  5. Analyzing Geometric Transformations
  6. Understanding Eigenvalues

Eigenvalues are found by solving the characteristic equation:

  det(A - λI) = 0

This makes determinants an important part of studying eigenvalues and eigenvectors.

Additional applications:

  • Computer Graphics (scaling, rotation, reflection)
  • Engineering (system analysis, transformations)
  • Physics (coordinate transformations)
  • Differential Equations
  • Calculus (change of variables in multiple integrals)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A determinant is a scalar value associated with a square matrix that provides important information about the matrix.

Key Formulas:

  • 2×2:  det[a b] = ad - bc
              [c d]

  • Invertibility:  det(A) ≠ 0  ↔  A is invertible

  • Linear Independence:  det(A) ≠ 0  ↔  Columns are linearly independent

  • Geometric: |det(A)| = scaling factor for area (2D) or volume (3D)

  det(A) ≠ 0  →  A is invertible
  det(A) = 0  →  A is singular (not invertible)

Determinants are not simply calculations used to obtain a number. They provide valuable information about the structure, behavior, and geometric effect of a matrix, making them an essential topic in Linear Algebra.
  `,
  examples: [
    "Compute det([[1,2],[3,4]]) = (1)(4) - (2)(3) = 4 - 6 = -2",
    "Compute det([[3,2],[1,4]]) = (3)(4) - (2)(1) = 12 - 2 = 10",
    "Compute det([[1,2,3],[0,4,5],[1,0,6]]) = 22",
    "Invertible check: det([[2,3],[1,2]]) = 1 ≠ 0 → invertible",
    "Singular check: det([[1,2],[2,4]]) = 0 → not invertible",
    "Area scaling: det([[2,0],[0,3]]) = 6 → area multiplied by 6",
    "det(I) = 1: det([[1,0],[0,1]]) = 1",
    "det(AB) = det(A)·det(B): Product property",
    "det(A⁻¹) = 1/det(A): Inverse determinant property",
    "det(Aᵀ) = det(A): Transpose property",
    "Swapping rows: det changes sign",
    "Row of zeros: det = 0",
    "Equal rows: det = 0",
    "Linearly dependent rows: det = 0",
    "Cramer's Rule: Solve system using determinants",
    "Characteristic equation: det(A - λI) = 0 for eigenvalues",
    "Use the determinant to check if a matrix is invertible.",
    "Leibniz formula: det(A) = Σ_σ sgn(σ) Π_i a_{i,σ(i)} a signed sum over all n! permutations",
    "Parallelogram area: |det [u | v]| = |u × v| in 2D, sign = orientation (CCW vs CW)",
    "Cofactor: C_{ij} = (−1)^{i+j} M_{ij}; checkerboard of +,− signs; expand along the row/column with most zeros",
    "Laplace expansion theorem: det(A) = Σ_j a_{ij} C_{ij} for ANY row i (or column j)",
    "Scalar triple product: |det [a|b|c]| = |a · (b × c)| volume of parallelepiped",
    "Adjugate inverse: A⁻¹ = (1/det A) · adj(A), where adj(A)_{ij} = C_{ji}; proof: A·adj(A) = det(A)·I",
    "Cramer's rule: x_i = det(A_i)/det(A), where A_i has column i replaced by b",
    "Three cases of A x = b: det≠0 ⇒ unique; det=0 and b∈Col(A) ⇒ infinitely many; det=0 and b∉Col(A) ⇒ none",
    "Jacobian change of variables: ∫f(x) dx = ∫f(φ(u)) |det J_φ(u)| du; polar gives |det J| = r",
    "Reflection: det = −1 (reverses orientation); rotation: det = +1 (preserves); projection: det = 0 (collapses)",
    "Row-reduction algorithm: reduce to triangular U, then det(A) = Π diag(U) × (−1)^{# swaps}",
    "det(cA) = cⁿ · det(A); det of triangular matrix = product of diagonal entries",
    "det(AB) = det(A)det(B) ⇒ det(P⁻¹ A P) = det(A) (basis-independent); det is a homomorphism GL_n → ℝ*",
    "Rank criterion: rank(A) = n ⟺ det(A) ≠ 0 ⟺ null space is trivial ⟺ 0 is not an eigenvalue",
    "det(A) = Π eigenvalues (with algebraic multiplicity) = p(0) for characteristic polynomial p(λ) = det(A − λI)",
    "Wronskian test: functions f_1,…,f_n are linearly independent if det of derivative matrix is nonzero",
    "Winding order / back-face culling: sign of det of a triangle's edge matrix distinguishes CW vs CCW orientation",
  ],
};

export default topic;