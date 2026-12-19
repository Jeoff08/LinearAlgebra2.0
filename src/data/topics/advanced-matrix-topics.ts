// filename: advanced-matrix-topics.ts

const topic = {
  id: "advanced-matrix-topics",
  title: "Advanced Matrix Topics",
  summary:
    "Block matrices, matrix functions, norms, condition numbers and sparse matrix considerations.",
  details: `
Advanced Matrix Topics are concepts that go beyond basic matrix operations such as
addition, subtraction, scalar multiplication, and ordinary matrix multiplication.
These topics focus on understanding the deeper properties of matrices and how
matrices can be used to solve complex mathematical and real-world problems. They
are important in Linear Algebra because matrices are not only collections of
numbers; they can also represent transformations, systems of equations,
relationships, and computational processes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MATRIX INVERSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse of a matrix is analogous to the reciprocal of a scalar. For a square
matrix A, if there exists another matrix A⁻¹ such that A A⁻¹ = A⁻¹ A = I (the
identity matrix), then A is said to be invertible or nonsingular. Not all
matrices have inverses; a matrix is invertible if and only if its determinant is
nonzero. Matrix inversion is a fundamental tool for solving systems of linear
equations: multiplying both sides of A x = b by A⁻¹ yields x = A⁻¹ b. However,
computing an inverse is computationally expensive, so in practice we often use
decompositions like LU or QR instead of explicitly inverting large matrices.
Still, the concept of the inverse provides deep insight into the algebraic
structure of matrices and is essential for theoretical developments in linear
algebra.

Example: Consider

  A = [2  1]
      [1  1]

Its inverse is:

  A⁻¹ = [ 1  -1]
        [-1   2]

Therefore:

  A A⁻¹ = [2  1] [ 1  -1] = [1  0]
          [1  1] [-1   2]   [0  1]

The identity matrix acts like the number 1 in ordinary multiplication. Matrix
inverses are particularly useful when solving systems of linear equations.

ADDITIONAL PROPERTIES

  - (A⁻¹)⁻¹ = A.
  - (AB)⁻¹ = B⁻¹ A⁻¹ (the order reverses).
  - (Aᵀ)⁻¹ = (A⁻¹)ᵀ.
  - det(A⁻¹) = 1/det(A).
  - The inverse is unique: if B and C both satisfy AB = BA = I and AC = CA = I,
    then B = C.

THE 2×2 INVERSE FORMULA

  For A = [a b; c d] with det(A) = ad − bc ≠ 0:

    A⁻¹ = 1/(ad − bc) · [ d  −b]
                       [−c   a]

THE IMPORTANT WARNING

  Never compute A⁻¹ explicitly to solve Ax = b for a large system. Instead, use
  LU or QR decomposition, which is faster and numerically more stable. The
  inverse is a theoretical tool and a convenience for small problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. MATRIX RANK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The rank of a matrix is the maximum number of linearly independent rows or
columns. Equivalently, it is the dimension of the column space (or row space) of
the matrix. Rank reveals the amount of independent information captured by the
matrix. For a linear system A x = b, the rank determines whether the system is
consistent and whether the solution is unique: if rank(A) equals the number of
unknowns, the solution is unique; if rank(A) is less than the number of unknowns
and the system is consistent, there are infinitely many solutions; if
rank(A) < rank([A|b]), the system has no solution. The rank–nullity theorem
states that rank(A) + nullity(A) = number of columns. Understanding rank is
crucial in data analysis, where it indicates the intrinsic dimensionality of
data, and in control theory, where it tests controllability and observability.

Example:

  A = [1  2]
      [2  4]

The second row is simply two times the first row:

  [2, 4] = 2[1, 2]

Therefore, the rows are not independent, and the matrix has rank 1.

Rank is especially useful when determining whether a system of equations has a
unique solution, infinitely many solutions, or no solution.

ADDITIONAL PROPERTIES

  - rank(A) ≤ min(m, n) for an m×n matrix.
  - rank(A) = rank(Aᵀ).
  - rank(AB) ≤ min(rank(A), rank(B)).
  - rank(A + B) ≤ rank(A) + rank(B).
  - A is invertible (square) iff rank(A) = n.

THE RANK–NULLITY THEOREM

  For an m×n matrix A:

    rank(A) + nullity(A) = n,

  where nullity(A) = dim(null space of A) = number of free variables in the
  solution of Ax = 0.

THE SYSTEM CLASSIFICATION

  - rank(A) = rank([A|b]) = n  →  unique solution.
  - rank(A) = rank([A|b]) < n  →  infinitely many solutions.
  - rank(A) < rank([A|b])      →  no solution.

THE WARNING

  Rank is NOT the number of nonzero entries. The all-ones matrix has rank 1
  despite having no zero entries.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. MATRIX MULTIPLICATION & COMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Matrix multiplication is not just a mechanical operation; it represents the
composition of linear transformations. When we apply a transformation represented
by matrix B and then another represented by matrix A, the combined transformation
is given by the product A B. Matrix multiplication is associative but not
commutative: A B is generally not equal to B A. The product exists only if the
number of columns of the first matrix matches the number of rows of the second.
Each entry of the product is the dot product of a row from the first matrix and a
column from the second. This operation is central to virtually all applications
of linear algebra, including graphics (combining rotations, scaling, and
translations), machine learning (neural network layers), and systems theory
(state-space models). Understanding matrix multiplication as composition helps us
reason about complex transformations by breaking them into simpler steps.

Example:

  A = [1  2]    B = [2  0]
      [0  1]        [1  3]

The product AB is obtained by multiplying each row of A by each column of B:

  AB = [1·2 + 2·1    1·0 + 2·3] = [4  6]
       [0·2 + 1·1    0·0 + 1·3]   [1  3]

This becomes particularly useful when several matrix transformations need to be
performed one after another.

ADDITIONAL PROPERTIES

  - Associative: (AB)C = A(BC).
  - Distributive: A(B + C) = AB + AC.
  - (AB)ᵀ = Bᵀ Aᵀ.
  - det(AB) = det(A) det(B).
  - AI = IA = A.
  - The product AB can be zero even when A ≠ 0 and B ≠ 0 (e.g., [1 0; 0 0] ·
    [0 0; 0 1] = 0).

THE COMPOSITION INTERPRETATION

  If T_B is the transformation of B and T_A is the transformation of A, then
  AB represents "apply T_B first, then apply T_A": (AB)x = A(Bx).

THE WARNING

  Order matters. In graphics, rotating then translating is different from
  translating then rotating. In quantum mechanics, operators do not commute.
  Confusing the order produces wrong results.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DETERMINANTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The determinant is a scalar value that can be computed from a square matrix. It
encodes many essential properties of the matrix: the determinant is nonzero if
and only if the matrix is invertible; its absolute value gives the scaling factor
by which the matrix transformation changes area (in 2D) or volume (in 3D); its
sign indicates whether the orientation is preserved (positive) or reversed
(negative). For a 2×2 matrix, the determinant is simply ad - bc. For larger
matrices, it can be computed via expansion by minors or by row reduction. The
determinant also appears in the characteristic polynomial of a matrix, which is
used to find eigenvalues. In geometry, determinants are used to compute cross
products and to test linear dependence. In engineering, the determinant of a
system matrix determines stability (e.g., in control theory). Although
computationally expensive for large matrices, the determinant remains a
fundamental concept in theoretical linear algebra.

For a 2×2 matrix:

  A = [a  b]
      [c  d]

the determinant is:

  det(A) = ad - bc

Example:

  A = [3  2]
      [1  4]

Then:

  det(A) = (3)(4) - (2)(1) = 12 - 2 = 10

Because the determinant is not zero, the matrix is invertible. If the determinant
were zero, the matrix would be singular and would not have an ordinary inverse.

THE 3×3 FORMULA

  For A = [a b c; d e f; g h i]:

    det(A) = a(ei − fh) − b(di − fg) + c(dh − eg).

ADDITIONAL PROPERTIES

  - det(I) = 1.
  - det(AB) = det(A) det(B).
  - det(Aᵀ) = det(A).
  - det(A⁻¹) = 1/det(A).
  - det(cA) = cⁿ det(A) for an n×n matrix.
  - Swapping two rows changes the sign.
  - Adding a multiple of one row to another does not change the determinant.
  - If two rows (or columns) are equal, or one is a linear combination of the
    others, the determinant is zero.

THE GEOMETRIC MEANING

  |det(A)| is the area scaling factor in 2D and the volume scaling factor in 3D.
  The sign indicates orientation.

THE WARNING

  Determinants are O(n³) to compute by row reduction (the naive expansion is
  O(n!)). For large matrices, use LU decomposition: det(A) = det(L)det(U).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. MATRIX DECOMPOSITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Matrix decompositions (or factorizations) express a given matrix as a product of
simpler matrices that reveal its structure and make computations more efficient
and numerically stable. Common decompositions include LU (lower–upper) for
solving linear systems, QR (orthogonal–triangular) for least‑squares problems and
eigenvalue algorithms, and the Singular Value Decomposition (SVD) which is a
cornerstone of modern data science. These factorizations are not only theoretical
tools; they are the workhorses of numerical linear algebra. For example, LU
decomposition reduces the cost of solving multiple systems with the same
coefficient matrix. SVD provides the best low‑rank approximation of a matrix,
enabling dimensionality reduction and noise filtering. Diagonalization (covered
next) is a special case of decomposition. Understanding these decompositions
gives us the ability to tackle large‑scale problems in science and engineering
that would otherwise be intractable.

Example - LU Decomposition: Expresses a matrix as:

  A = LU

where L is a lower triangular matrix and U is an upper triangular matrix. This
technique can make solving systems of equations more efficient, especially when
solving many systems involving the same coefficient matrix.

THE MAIN DECOMPOSITIONS

  - LU DECOMPOSITION: A = LU. Used to solve Ax = b via two triangular solves.
    Cost O(n³) once, then O(n²) per additional system.

  - QR DECOMPOSITION: A = QR, Q orthogonal, R upper triangular. Used for
    least-squares and eigenvalue algorithms. Exists for any matrix.

  - CHOLESKY DECOMPOSITION: A = LLᵀ for symmetric positive definite A. About
    half the cost of LU.

  - EIGENDECOMPOSITION: A = PDP⁻¹ (diagonalization). Applies to diagonalizable
    matrices.

  - SVD: A = UΣVᵀ. Applies to any matrix; reveals rank, range, nullspace, and
    best low-rank approximations.

THE EXAMPLE: LU DECOMPOSITION

  For A = [2 1; 4 3]:

    L = [1  0]    U = [2  1]
        [2  1]        [0  1]

  Check: LU = [1 0; 2 1][2 1; 0 1] = [2 1; 4 3] = A. ✓

THE WARNING

  Sparsity can be destroyed by decompositions (fill-in). For sparse matrices,
  reordering (minimum degree, nested dissection) reduces fill-in, or iterative
  methods are used instead.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. DIAGONALIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A square matrix A is diagonalizable if it can be written as A = P D P⁻¹, where D
is a diagonal matrix whose diagonal entries are the eigenvalues of A, and P is a
matrix whose columns are corresponding eigenvectors. Diagonalization simplifies
many operations: computing powers (Aᵏ = P Dᵏ P⁻¹) and exponentials becomes trivial
because diagonal matrices are easy to raise to powers. Moreover, diagonalization
reveals the intrinsic scaling behaviour of the transformation along invariant
directions. Not every matrix is diagonalizable (e.g., defective matrices with
repeated eigenvalues and insufficient eigenvectors), but all symmetric matrices
and most matrices with distinct eigenvalues are. Diagonalization is the starting
point for many advanced topics, including systems of differential equations,
principal component analysis, and spectral clustering. It connects the algebraic
properties of a matrix directly to its geometric action.

Example: If

  D = [2  0]
      [0  3]

then:

  D³ = [2³   0 ] = [8   0 ]
       [0   3³]   [0  27]

This illustrates why diagonalization can simplify complicated matrix calculations.

THE DIAGONALIZATION CRITERION

  An n×n matrix A is diagonalizable iff it has n linearly independent
  eigenvectors. Sufficient conditions: n distinct eigenvalues, or A symmetric.

THE EXAMPLE: DIAGONALIZING A 2×2 MATRIX

  For A = [4 1; 2 3]:

  - Eigenvalues: λ = 2, 5 (from λ² − 7λ + 10 = 0).
  - Eigenvectors: [1, −2]ᵀ for λ = 2, [1, 1]ᵀ for λ = 5.

    P = [1   1]    D = [2  0]    P⁻¹ = (1/3)[1  −1]
        [−2  1]        [0  5]              [2   1]

  Check: AP = PD. ✓

THE WARNING

  Defective matrices (e.g., [1 1; 0 1]) are not diagonalizable; they require the
  Jordan canonical form, which is beyond the scope of this topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. EIGENVALUES & EIGENVECTORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An eigenvector of a square matrix A is a nonzero vector v such that A v = λ v,
where λ is the corresponding eigenvalue. Geometrically, the transformation
represented by A acts on an eigenvector by merely stretching or compressing it (or
reversing its direction if λ is negative), but does not change its direction. The
eigenvalues are found by solving the characteristic equation det(A - λ I) = 0.
Eigenvalues and eigenvectors are fundamental because they reveal the intrinsic
modes of a system: in physics, they give natural frequencies; in machine
learning, they correspond to principal components; in graph theory, they relate
to connectivity and centrality. The set of eigenvalues, called the spectrum,
encodes stability (real parts for dynamical systems) and provides a compact
summary of the matrix's behaviour. Computing eigenvalues is a central task in
numerical linear algebra, with algorithms like the QR iteration and power method.

Example:

  A = [2  0]
      [0  3]

For v = [1], we have:
        [0]

  A v = [2  0] [1] = [2] = 2[1] = 2v
        [0  3] [0]   [0]   [0]

Therefore, [1] is an eigenvector with eigenvalue 2.
         [0]

Similarly, [0] is an eigenvector with eigenvalue 3.
         [1]

ADDITIONAL PROPERTIES

  - Sum of eigenvalues = trace(A).
  - Product of eigenvalues = det(A).
  - Eigenvalues of Aᵏ are λᵏ (same eigenvectors).
  - Eigenvalues of A⁻¹ are 1/λ (same eigenvectors).
  - Eigenvalues of Aᵀ equal those of A.
  - Real symmetric matrices have real eigenvalues.
  - Orthogonal matrices have eigenvalues with |λ| = 1.

THE EXAMPLE: NON-DIAGONAL MATRIX

  For A = [4 1; 2 3]:

  - Characteristic polynomial: λ² − 7λ + 10 = (λ − 2)(λ − 5).
  - Eigenvalues: 2, 5. Trace = 7 = 2 + 5. Det = 10 = 2·5. ✓
  - Eigenvectors: [1, −2]ᵀ and [1, 1]ᵀ.

THE EXAMPLE: COMPLEX EIGENVALUES

  For the rotation matrix [0 −1; 1 0], the characteristic polynomial is
  λ² + 1 = 0, so λ = ±i. Complex eigenvalues, as expected for a rotation.

THE WARNING

  Eigenvalues of a real non-symmetric matrix can be complex (conjugate pairs).
  For symmetric matrices, all eigenvalues are real.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. ORTHOGONAL MATRICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An orthogonal matrix Q is a square matrix whose columns (and rows) are
orthonormal vectors that is, they are mutually perpendicular and each has unit
length. This property is equivalent to Qᵀ Q = I, which means Qᵀ = Q⁻¹. Orthogonal
matrices preserve the Euclidean inner product: for any vectors u and v,
(Q u)ᵀ (Q v) = uᵀ v, so lengths and angles are unchanged. Consequently, they
represent rigid transformations such as rotations and reflections. In numerical
computations, orthogonal matrices are prized for their excellent stability
properties; they do not amplify errors. They are used in QR decomposition, in the
singular value decomposition, and in algorithms for solving least‑squares
problems. In computer graphics, rotation matrices are orthogonal, allowing
accurate manipulation of 3D objects. Understanding orthogonal matrices is
essential for anyone working with geometric transformations or numerical linear
algebra.

Example: A rotation matrix can transform a vector by changing its direction while
preserving its magnitude. This connects matrices to geometry and computer
graphics.

ADDITIONAL PROPERTIES

  - Qᵀ is also orthogonal; Q⁻¹ = Qᵀ.
  - det(Q) = ±1 (+1 for rotations, −1 for reflections).
  - The product of orthogonal matrices is orthogonal.
  - ‖Qx‖ = ‖x‖ for all x (lengths preserved).
  - (Qu)ᵀ(Qv) = uᵀv (inner products preserved).

THE EXAMPLE: 2D ROTATION MATRIX

  Q(θ) = [cos θ  −sin θ]
         [sin θ   cos θ]

  Check: QᵀQ = I, det(Q) = cos²θ + sin²θ = 1. ✓

THE IMPORTANT NOTE

  Orthogonal matrices are always invertible, with inverse Qᵀ, but not every
  invertible matrix is orthogonal (e.g., [2 0; 0 2] is invertible but not
  orthogonal).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. SYMMETRIC MATRICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A symmetric matrix is one that equals its own transpose: A = Aᵀ. This means the
entries are symmetric about the main diagonal. Symmetric matrices have several
remarkable properties: all their eigenvalues are real, and eigenvectors
corresponding to distinct eigenvalues are orthogonal; moreover, they are always
diagonalizable via an orthogonal matrix (the spectral theorem). These properties
make symmetric matrices ubiquitous in applications. For example, covariance
matrices in statistics are symmetric and positive semidefinite; Hessian matrices
in optimization are symmetric; adjacency matrices of undirected graphs are
symmetric. The fact that symmetric matrices have an orthonormal eigenbasis
simplifies many computations, enabling techniques like principal component
analysis and spectral graph theory. In numerical methods, symmetric matrices
allow efficient algorithms for eigenvalue problems (e.g., the symmetric QR
algorithm) and are more stable to work with.

Example:

  A = [2  3]
      [3  5]

is symmetric because its entries mirror each other across the main diagonal.

Symmetric matrices have important properties, especially concerning eigenvalues
and eigenvectors.

THE SPECTRAL THEOREM

  Every real symmetric matrix A can be diagonalized by an orthogonal matrix:

    A = Q D Qᵀ,

  where Q is orthogonal and D is diagonal with real eigenvalues.

THE CONSEQUENCES

  - All eigenvalues of a real symmetric matrix are real.
  - Eigenvectors for distinct eigenvalues are orthogonal.
  - There is an orthonormal eigenbasis.
  - Symmetric matrices are always diagonalizable (no defective symmetric
    matrices).
  - The diagonalization is numerically stable (orthogonal Q).

THE EXAMPLE: SYMMETRIC MATRIX DIAGONALIZATION

  For A = [2 1; 1 2]:

  - Eigenvalues: 1, 3.
  - Orthonormal eigenvectors: (1/√2)[1, −1]ᵀ and (1/√2)[1, 1]ᵀ.

    Q = (1/√2)[1   1]    D = [1  0]
             [−1  1]        [0  3]

  Check: QDQᵀ = A. ✓

THE WARNING

  Symmetry is a strong condition. General square matrices can have complex
  eigenvalues and non-orthogonal eigenvectors; the spectral theorem is special to
  symmetric (and Hermitian) matrices.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. OTHER ADVANCED TOPICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Beyond the fundamental concepts discussed above, advanced matrix analysis includes
a rich set of topics that are essential for cutting‑edge applications. Positive
definite matrices generalize the notion of positive numbers; they have all
positive eigenvalues and are used in optimization, statistics (covariance
matrices), and finite element methods. Matrix norms provide a way to measure the
size of a matrix and are crucial for analyzing convergence and stability of
iterative methods. The condition number, derived from matrix norms, quantifies
the sensitivity of a system to perturbations in input data a low condition number
indicates a well‑conditioned problem. Singular Value Decomposition (SVD) deserves
special mention as it works for any matrix (not just square) and reveals the
range, nullspace, and rank, while also providing low‑rank approximations. SVD is
the foundation of many machine learning algorithms, including latent semantic
analysis and recommendation systems. Block matrices, matrix functions (like the
matrix exponential), and sparse matrix techniques are also part of this advanced
toolkit, enabling efficient computation on large‑scale data.

These concepts are used in areas such as:

  ✓ Computer Graphics
  ✓ Machine Learning
  ✓ Statistics
  ✓ Optimization
  ✓ Image Processing
  ✓ Engineering
  ✓ Scientific Computing

POSITIVE DEFINITE MATRICES

  A symmetric matrix A is positive definite if xᵀAx > 0 for all x ≠ 0.
  Equivalently: all eigenvalues are positive, or all leading principal minors are
  positive (Sylvester's criterion), or A = RᵀR for an invertible R.

  Example: A = [2 1; 1 2] has eigenvalues 1 and 3, both positive, so it is
  positive definite. The matrix [1 0; 0 −1] is symmetric but indefinite.

MATRIX NORMS

  - Frobenius norm: ‖A‖_F = √(Σ |A_(ij)|²) = √(tr(AᵀA)).
  - Spectral norm: ‖A‖₂ = σ_max(A) (largest singular value).
  - 1-norm: ‖A‖₁ = max column sum.
  - ∞-norm: ‖A‖_∞ = max row sum.

  Example: For A = [1 −2; 3 4]: ‖A‖_F = √30 ≈ 5.477, ‖A‖₁ = 6, ‖A‖_∞ = 7.

CONDITION NUMBERS

  κ(A) = ‖A‖ · ‖A⁻¹‖. For the spectral norm, κ₂(A) = σ_max/σ_min.

  - κ(A) ≥ 1 (with equality iff A is a scalar multiple of an orthogonal matrix).
  - Low κ: well-conditioned (stable); high κ: ill-conditioned (sensitive).
  - Perturbation bound: ‖δx‖/‖x‖ ≤ κ(A) · ‖δb‖/‖b‖.

  Example: A = diag(1, 1000) has κ₂ = 1000 (ill-conditioned).

SINGULAR VALUE DECOMPOSITION (SVD)

  For any m×n matrix A, there exist orthogonal U (m×m) and V (n×n) and a
  diagonal m×n matrix Σ with nonnegative entries σ₁ ≥ σ₂ ≥ … ≥ 0 such that:

    A = UΣVᵀ.

  Properties:

    - rank(A) = number of nonzero singular values.
    - ‖A‖₂ = σ₁.
    - Best rank-k approximation: A_k = U_kΣ_kV_kᵀ, error = σ_(k+1).
    - Pseudoinverse: A⁺ = VΣ⁺Uᵀ.

  Example: A = [3 0; 0 2] has SVD with U = V = I, Σ = diag(3, 2).

BLOCK MATRICES

  A block matrix is a matrix partitioned into rectangular blocks. Block
  multiplication follows the same rules as ordinary matrix multiplication,
  provided the block sizes are compatible.

  Example: For a block diagonal matrix A = diag(A₁, A₂):
    det(A) = det(A₁)det(A₂), A⁻¹ = diag(A₁⁻¹, A₂⁻¹),
    eigenvalues = union of eigenvalues of the blocks.

  The Schur complement of A in M = [A B; C D] is S = D − CA⁻¹B, and it gives the
  block inverse formula.

MATRIX FUNCTIONS

  The matrix exponential is defined by e^A = Σₙ₌₀^∞ Aⁿ/n!. It converges for every
  square matrix A.

  Properties: e^(PAP⁻¹) = P e^A P⁻¹, det(e^A) = e^(tr(A)), d/dt e^(tA) = A e^(tA).

  Example: For diagonal D = diag(λ₁, λ₂), e^D = diag(e^λ₁, e^λ₂).

  Warning: e^A is NOT entrywise (e^A ≠ [e^(A_(ij))]).

SPARSE MATRICES

  A sparse matrix has mostly zero entries. Storing and operating on sparse
  matrices with specialized data structures (CSR, CSC, COO) and algorithms
  reduces cost from O(n²) to O(nnz) for matrix-vector products.

  Example: A tridiagonal Laplacian matrix has 3n − 2 nonzeros in an n×n matrix.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WORKED EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 1 (INVERSE OF A 2×2 MATRIX)

  Find the inverse of A = [3 2; 1 4].

  det(A) = 12 − 2 = 10.

  A⁻¹ = 1/10 · [ 4  −2] = [ 2/5  −1/5]
               [−1   3]   [−1/10  3/10]

  Check: A A⁻¹ = I. ✓

EXAMPLE 2 (RANK OF A 3×3 MATRIX)

  Find the rank of A = [1 2 3; 2 4 6; 1 1 1].

  Row 2 = 2 × row 1, so row 2 is redundant. Row-reduce: R3 ← R3 − R1 gives
  [0, −1, −2]. The reduced matrix has two nonzero rows, so rank(A) = 2. ✓

EXAMPLE 3 (DETERMINANT OF A 3×3 MATRIX)

  Compute det([2 1 3; 4 5 6; 7 8 9]).

  det = 2(45 − 48) − 1(36 − 42) + 3(32 − 35)
      = 2(−3) − 1(−6) + 3(−3)
      = −6 + 6 − 9 = −9. ✓

EXAMPLE 4 (LU DECOMPOSITION)

  Decompose A = [2 1 1; 4 3 3; 6 1 4].

  Step 1: R2 ← R2 − 2R1, R3 ← R3 − 3R1. Multipliers: l₂₁ = 2, l₃₁ = 3.
  Step 2: R3 ← R3 + 2R2. Multiplier: l₃₂ = −2.

    L = [1  0  0]    U = [2  1  1]
        [2  1  0]        [0  1  1]
        [3 −2  1]        [0  0  3]

  Check: LU = A. ✓

EXAMPLE 5 (EIGENVALUES AND EIGENVECTORS)

  Find the eigenvalues and eigenvectors of A = [4 1; 2 3].

  Characteristic polynomial: λ² − 7λ + 10 = (λ − 2)(λ − 5).
  Eigenvalues: 2, 5.

  Eigenvector for λ = 2: [1, −2]ᵀ. Eigenvector for λ = 5: [1, 1]ᵀ.

  Check: Av = λv for both. ✓

EXAMPLE 6 (DIAGONALIZATION)

  Diagonalize A = [4 1; 2 3].

    P = [1   1]    D = [2  0]    P⁻¹ = (1/3)[1  −1]
        [−2  1]        [0  5]              [2   1]

  Check: AP = PD. ✓

EXAMPLE 7 (ORTHOGONAL MATRIX CHECK)

  Is Q = [1/√2 1/√2; 1/√2 −1/√2] orthogonal?

  QᵀQ = I, so yes. det(Q) = −1 (a reflection). ✓

EXAMPLE 8 (SYMMETRIC MATRIX DIAGONALIZATION)

  Diagonalize A = [2 1; 1 2] by an orthogonal matrix.

  Eigenvalues: 1, 3. Orthonormal eigenvectors: (1/√2)[1, −1]ᵀ and
  (1/√2)[1, 1]ᵀ.

    Q = (1/√2)[1   1]    D = [1  0]
             [−1  1]        [0  3]

  Check: QDQᵀ = A. ✓

EXAMPLE 9 (POSITIVE DEFINITENESS)

  Is A = [2 1; 1 2] positive definite?

  Eigenvalues 1 and 3 are both positive; leading principal minors 2 > 0 and
  det = 3 > 0. Yes. ✓

EXAMPLE 10 (MATRIX NORMS)

  Compute ‖A‖_F, ‖A‖₁, ‖A‖_∞ for A = [1 −2; 3 4].

  ‖A‖_F = √(1 + 4 + 9 + 16) = √30 ≈ 5.477.
  ‖A‖₁ = max(1 + 3, 2 + 4) = max(4, 6) = 6.
  ‖A‖_∞ = max(1 + 2, 3 + 4) = max(3, 7) = 7. ✓

EXAMPLE 11 (CONDITION NUMBER)

  Compute κ₂(A) for A = diag(2, 0.5).

  σ_max = 2, σ_min = 0.5, so κ₂ = 2/0.5 = 4. ✓

EXAMPLE 12 (BLOCK MATRIX SCHUR COMPLEMENT)

  For M = [A B; C D] with A = [1], B = [2], C = [3], D = [4]:

  S = D − CA⁻¹B = 4 − 3·1·2 = −2.

  The block inverse formula gives M⁻¹ = [−2 1; 3/2 −1/2]. ✓

EXAMPLE 13 (MATRIX EXPONENTIAL)

  Compute e^A for A = [0 1; 0 0] (nilpotent, A² = 0).

  e^A = I + A = [1 1; 0 1]. ✓

EXAMPLE 14 (SVD OF A 2×2 MATRIX)

  Find the SVD of A = [3 0; 0 2].

  U = I, V = I, Σ = diag(3, 2). ✓

EXAMPLE 15 (LOW-RANK APPROXIMATION)

  For A = [1 2; 2 4] (rank 1), the SVD has σ₁ = 5, σ₂ = 0. The best rank-1
  approximation is A itself. ✓

EXAMPLE 16 (SPARSE MATRIX-VECTOR PRODUCT)

  For A = tridiag(−1, 2, −1) (n×n) and x = [1, 1, …, 1]ᵀ, Ax = [1, 0, …, 0, 1]ᵀ.
  Cost: O(n) operations. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Advanced Matrix Topics focus on understanding the deeper structure, properties,
and applications of matrices. Important topics include:

  ✓ Matrix Inverses
  ✓ Matrix Rank
  ✓ Determinants
  ✓ Matrix Multiplication
  ✓ Matrix Decompositions (LU, QR, SVD)
  ✓ Diagonalization
  ✓ Eigenvalues & Eigenvectors
  ✓ Orthogonal Matrices
  ✓ Symmetric Matrices
  ✓ Positive Definite Matrices
  ✓ Matrix Norms
  ✓ Singular Value Decomposition

These topics build upon the basic matrix operations learned earlier and prepare
students for more advanced areas of Linear Algebra. Understanding them is
especially important because matrices are widely used in computer science,
artificial intelligence, machine learning, graphics, data analysis, engineering,
and optimization.

THE BIG IDEA

  A matrix is more than a rectangular array of numbers. It is a linear
  transformation, a system of equations, a graph, a covariance structure, and a
  computational object. The advanced topics are the tools for reading those
  interpretations: the inverse tells us when a transformation can be undone; the
  rank tells us how much independent information the matrix carries; the
  determinant tells us how volumes are scaled; the eigenvalues and eigenvectors
  reveal the intrinsic directions; the decompositions factor the matrix into
  simpler pieces; the norms and condition numbers measure size and sensitivity;
  and the SVD exposes the geometry of any matrix, square or rectangular.
`,
  examples: [
    "Matrix Inverse: Find A⁻¹ for A = [[2,1],[1,1]]",
    "Matrix Rank: Determine rank of [[1,2],[2,4]] → rank = 1",
    "Determinant: det([[3,2],[1,4]]) = 10",
    "LU Decomposition: Factor a matrix into L and U",
    "Eigenvalues & Eigenvectors: Find λ and v for A = [[2,0],[0,3]]",
    "Estimate the condition number of a matrix.",
    "Partition a block matrix and compute its inverse",
    "2×2 inverse: [a b; c d]⁻¹ = 1/(ad−bc)[d −b; −c a]",
    "Rank–nullity: rank(A) + nullity(A) = number of columns",
    "System classification: rank(A) = rank([A|b]) = n → unique solution",
    "AB ≠ BA in general (non-commutativity)",
    "det(AB) = det(A)det(B), det(Aᵀ) = det(A)",
    "QR decomposition: A = QR, Q orthogonal, R upper triangular",
    "SVD: A = UΣVᵀ, works for any matrix",
    "Diagonalization: A = PDP⁻¹, Aᵏ = PDᵏP⁻¹",
    "Eigenvalues of [[4,1],[2,3]]: λ = 2, 5",
    "Trace = sum of eigenvalues, det = product of eigenvalues",
    "Orthogonal matrix: QᵀQ = I, Q⁻¹ = Qᵀ, det = ±1",
    "Symmetric matrix: A = Aᵀ, real eigenvalues, orthogonal eigenvectors",
    "Spectral theorem: A = QDQᵀ for symmetric A",
    "Positive definite: xᵀAx > 0, all eigenvalues > 0",
    "Matrix norms: ‖A‖_F = √30 ≈ 5.477 for [[1,−2],[3,4]]",
    "Condition number: κ(A) = ‖A‖‖A⁻¹‖ = σ_max/σ_min",
    "Block diagonal: det = det(A₁)det(A₂), inverse = diag(A₁⁻¹, A₂⁻¹)",
    "Schur complement: S = D − CA⁻¹B for M = [A B; C D]",
    "Matrix exponential: e^A = Σ Aⁿ/n!",
    "e^A = [1 1; 0 1] for nilpotent A = [0 1; 0 0]",
    "SVD of [[3,0],[0,2]]: U = V = I, Σ = diag(3, 2)",
    "Best rank-k approximation: A_k = U_kΣ_kV_kᵀ, error = σ_(k+1)",
    "Pseudoinverse: A⁺ = VΣ⁺Uᵀ",
    "Sparse matrix-vector product: O(nnz) operations",
    "Tridiagonal Laplacian: 3n − 2 nonzeros in n×n matrix",
    "Schur complement example: M = [2 1; 1 3], S = 5/2",
    "Condition number of diag(1, 1000): κ₂ = 1000",
    "Sylvester criterion: positive definite iff leading principal minors > 0",
    "Cholesky: half the cost of LU for SPD matrices",
    "SVD: rank = number of nonzero singular values",
    "PCA via SVD: top right singular vectors are principal components",
    "Image compression: truncate SVD to top singular values",
    "Pseudoinverse solves least squares: x = A⁺b",
    "Rank-deficient least squares: pseudoinverse handles it",
    "Defective matrix: [1 1; 0 1] is not diagonalizable",
    "Normal matrix: AᵀA = AAᵀ, orthogonally diagonalizable",
    "Orthogonal matrices do not amplify errors: ‖Qx‖ = ‖x‖",
    "Sparse LU fill-in: reordering reduces fill-in",
    "Iterative methods: conjugate gradient for SPD systems",
    "Kronecker product: block matrix structure in tensor computations",
    "Low-rank matrix completion: Netflix prize, recommendation",
  ],
};

export default topic;