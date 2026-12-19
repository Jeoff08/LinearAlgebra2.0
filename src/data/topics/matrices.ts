const topic = {
  id: "matrices",
  title: "Matrices",
  summary:
    "Matrix notation, types, arithmetic, transpose and trace, and special properties.",
  details: `
A Matrix is a rectangular arrangement of numbers, symbols, or expressions organized into rows and columns. Matrices are one of the most important objects in Linear Algebra because they provide an efficient way to organize and manipulate mathematical information.

A matrix is usually represented by a capital letter such as A, B, or C and its entries are written inside brackets.

Example:

  A = [1  2  3]
      [4  5  6]

This matrix has 2 rows and 3 columns, so it is called a 2×3 matrix.

Matrices are used to represent systems of equations, linear transformations, data, relationships between variables, and many other mathematical structures.

Two complementary ways to view a matrix:

  • A table of numbers, indexed by row and column
  • A linear map from one vector space to another, written T(x) = A x

Both views are correct, and the most useful reasoning comes from
switching between them. When you want to compute, think of the table.
When you want to understand what a calculation means, think of the map.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. ELEMENTS OF A MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The individual numbers inside a matrix are called entries or elements. Each entry is identified by its position using two subscripts: the first denotes the row, the second the column. This systematic indexing is essential because it allows us to reference specific pieces of data and perform operations that depend on position, such as matrix addition and multiplication. The notation aᵢⱼ is standard in mathematics and provides a clear way to describe algorithms and proofs. For example, when we talk about the diagonal of a square matrix, we refer to entries where the row and column indices are equal. Understanding how to locate and interpret entries is the first step in working with any matrix, whether it represents a dataset, a system of equations, or a linear transformation.

Consider:

  A = [2  5  7]
      [1  4  9]

The entry in the first row and first column is:

  a₁₁ = 2

The entry in the first row and second column is:

  a₁₂ = 5

The entry in the second row and third column is:

  a₂₃ = 9

In general, aᵢⱼ represents the entry located in the i-th row and j-th column.

The first subscript identifies the row, while the second identifies the column.

────────────────────────────────────────────────────────────────────────────────

Index ranges

For an m×n matrix, the indices range over:

  1 ≤ i ≤ m     (row index)
  1 ≤ j ≤ n     (column index)

The main diagonal of a square matrix is the set:

  { a₁₁, a₂₂, ..., aₙₙ }

The trace is the sum of these diagonal entries (see section 38).

────────────────────────────────────────────────────────────────────────────────

Matrix as a function of two indices

A matrix can be thought of as a function from pairs (i, j) to scalars:

  A : {1,...,m} × {1,...,n} → ℝ

This view is useful when defining operations uniformly. For example,
matrix addition is simply:

  (A + B)ᵢⱼ = Aᵢⱼ + Bᵢⱼ

and matrix multiplication is:

  (AB)ᵢⱼ = Σₖ Aᵢₖ Bₖⱼ

Writing operations at the level of individual indices is the cleanest
way to prove properties like associativity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. ORDER OR DIMENSION OF A MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The order or dimension of a matrix describes the number of rows and columns it contains, typically written as m × n (read "m by n"). The order determines the size of the matrix and is crucial for defining whether operations like addition or multiplication are possible. For addition, two matrices must have the same order; for multiplication, the number of columns of the first must match the number of rows of the second. The order also affects the shape of the output: for example, the product of an m×n matrix and an n×p matrix is m×p. In applications, the order often reflects the structure of the data rows may correspond to observations, columns to variables. Knowing the order is therefore the first thing to check before performing any matrix operation, and it is a fundamental aspect of matrix notation.

If a matrix has m rows and n columns, its order is m × n.

Example:

  A = [1  2]
      [3  4]
      [5  6]

has 3 rows and 2 columns.

Therefore, A is a 3×2 matrix.

────────────────────────────────────────────────────────────────────────────────

The dimension compatibility checklist

  Operation        Requirement                     Result size
  ─────────────────────────────────────────────────────────────────────
  A + B            A and B same order (m×n)        m×n
  A - B            A and B same order (m×n)        m×n
  c A              any A (m×n)                     m×n
  A B              A is m×n, B is n×p              m×p
  Aᵀ               any A (m×n)                     n×m
  A⁻¹              A is n×n and det(A) ≠ 0         n×n
  det(A)           A is n×n                        scalar
  tr(A)            A is n×n                        scalar
  rank(A)          any A (m×n)                     ≤ min(m, n)

A quick mnemonic for multiplication: the inner dimensions must match
and the outer dimensions give the result. If you write (m×n)(n×p),
the n's cancel and you are left with m×p.

────────────────────────────────────────────────────────────────────────────────

Square vs rectangular

  • Square: m = n. Supports determinant, trace, inverse, eigenvalues.
  • Rectangular: m ≠ n. Supports transpose, rank, and one-sided
    operations, but not determinant or inverse.

The distinction matters constantly. Most of the "big" theorems in
linear algebra (invertible matrix theorem, eigenvalue decomposition,
Cayley-Hamilton) are statements about square matrices only.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ROW MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A row matrix is a matrix that consists of a single row. It is also called a row vector because it can be used to represent a vector in row form. Row matrices are often used to store a list of values, such as the coefficients of a linear equation or the features of a single data point. In linear algebra, row matrices are sometimes used in inner products and in the construction of linear combinations when we multiply a row matrix by a column matrix. Although they are less common than column vectors in some contexts, they play an important role in matrix multiplication, where the product of a row matrix and a column matrix yields a scalar (the dot product). Row matrices are also used to represent the rows of a larger matrix, and their linear independence determines the row rank.

Example:

  A = [2  4  6  8]

It has dimension 1×4.

A useful observation: the transpose of a row matrix is a column
matrix, and vice versa. So row vectors and column vectors are the same
underlying objects, differing only in how they are written down.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. COLUMN MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A column matrix has only one column. In linear algebra, column matrices are the standard representation for vectors, as they align naturally with the convention of writing a linear system as A x = b, where x and b are column vectors. Column matrices are used extensively in physics and engineering to represent quantities like position, velocity, and force. They are also the building blocks of matrices: a matrix can be viewed as a collection of column vectors placed side by side. Operations like matrix-vector multiplication are defined in terms of columns, and the column space of a matrix is the set of all linear combinations of its column vectors. Understanding column matrices is therefore essential for grasping many core concepts of linear algebra.

Example:

  B = [2]
      [4]
      [6]
      [8]

It has dimension 4×1.

Column matrices are particularly important because vectors are commonly represented as column matrices.

────────────────────────────────────────────────────────────────────────────────

Why column vectors are the default

In the equation A x = b:

  • x and b are column vectors
  • A x is a linear combination of the columns of A
  • The coefficients are the entries of x

Writing vectors as columns makes this column picture (see section 37)
immediately visible. Row vectors still appear, but typically as linear
functionals acting on column vectors via a dot product.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. SQUARE MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A square matrix has the same number of rows and columns, i.e., m = n. Square matrices are especially important because they are the only type for which concepts like determinant, trace, eigenvalues, and inverses are defined. Many fundamental results in linear algebra, such as the invertible matrix theorem, apply only to square matrices. They represent linear transformations from a vector space to itself, which allows the study of properties like rotation, scaling, and eigen-decomposition. Square matrices also arise naturally in systems of linear equations where the number of equations equals the number of unknowns. Their algebraic structure is rich and includes special classes like symmetric, skew-symmetric, orthogonal, and diagonal matrices.

Example:

  A = [1  2]
      [3  4]

It has two rows and two columns, so it is a 2×2 square matrix.

Square matrices are especially important because concepts such as determinants, eigenvalues, eigenvectors, inverses, and diagonalization are primarily associated with square matrices.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. ZERO MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A zero matrix is a matrix in which every entry is zero. It is the additive identity for matrix addition: adding it to any compatible matrix leaves that matrix unchanged. The zero matrix is denoted by O or 0, and it can have any dimensions. In linear algebra, the zero matrix is used to represent the zero transformation, which maps every vector to the zero vector. It also plays a central role in homogeneous systems of equations (A x = 0) and in defining the null space of a matrix. In numerical computations, the zero matrix is often used as an initialisation for accumulating sums or products. Despite its simplicity, it is a fundamental object that appears in many theoretical results, such as the fact that a matrix is invertible iff its null space contains only the zero vector.

Example:

  0 = [0  0]
      [0  0]

The zero matrix acts similarly to the number 0.

For compatible matrices:

  A + 0 = A

A subtlety: there is a zero matrix of every dimension, and they are all
different objects. "The zero matrix" means the one with the dimension
required by the context.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. IDENTITY MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The identity matrix is the multiplicative identity for matrix multiplication. It is a square matrix with ones on the main diagonal and zeros elsewhere. Multiplying any compatible matrix by the identity matrix on the left or right leaves the matrix unchanged. The identity matrix is denoted by I, and its size is often indicated by a subscript (e.g., I₃ for a 3×3 identity matrix). It plays a central role in defining matrix inverses, as a matrix A has inverse A⁻¹ iff A A⁻¹ = I. The identity matrix also appears in the definition of linear independence, in the construction of elementary matrices, and in many proofs involving matrix equations. Its simple structure makes it a powerful tool for both theoretical and computational work.

A 2×2 identity matrix is:

  I₂ = [1  0]
       [0  1]

A 3×3 identity matrix is:

  I₃ = [1  0  0]
       [0  1  0]
       [0  0  1]

When a matrix is multiplied by the appropriate identity matrix, it remains unchanged:

  A I = I A = A

The identity matrix is especially important when studying matrix inverses.

Note carefully: the identity used on the left and on the right may
have different dimensions for a rectangular A. If A is m×n, then:

  I_m A = A I_n = A

Both products equal A, but they use different identity matrices.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. DIAGONAL MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A diagonal matrix is a square matrix in which all entries outside the main diagonal are zero. The diagonal entries can be any scalars. Diagonal matrices are among the simplest to work with because their multiplication and powers are performed element-wise on the diagonal. They are also easy to invert (if all diagonal entries are nonzero) and their determinant is simply the product of the diagonal entries. In linear algebra, diagonal matrices are important because they represent scaling transformations along the coordinate axes. Many matrices can be diagonalised (expressed as P D P⁻¹) if they have a complete set of eigenvectors, which simplifies many computations. Diagonal matrices are also used in statistics, where covariance matrices are often diagonalised through principal component analysis.

Example:

  A = [2  0  0]
      [0  5  0]
      [0  0  7]

The entries 2, 5, 7 form the main diagonal.

An identity matrix is a special type of diagonal matrix where every diagonal entry is 1.

────────────────────────────────────────────────────────────────────────────────

Algebra of diagonal matrices

If D = diag(d₁, d₂, ..., dₙ) and E = diag(e₁, e₂, ..., eₙ), then:

  D + E    = diag(d₁+e₁, ..., dₙ+eₙ)
  D E      = diag(d₁e₁, ..., dₙeₙ)          (note: diagonal matrices commute)
  Dᵏ       = diag(d₁ᵏ, ..., dₙᵏ)
  D⁻¹      = diag(1/d₁, ..., 1/dₙ)          (if all dᵢ ≠ 0)
  det(D)   = d₁ d₂ ... dₙ
  tr(D)    = d₁ + d₂ + ... + dₙ

These formulas are what makes diagonalization such a powerful
simplification: once a matrix is diagonal, every computation becomes
trivial.

────────────────────────────────────────────────────────────────────────────────

Multiplication by a diagonal matrix

For a general m×n matrix A:

  D A   scales row i of A by dᵢ         (D is m×m on the left)
  A D   scales column j of A by dⱼ      (D is n×n on the right)

This is a useful mental model: left-multiplication by a diagonal
matrix rescales rows, right-multiplication rescales columns.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. SCALAR MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A scalar matrix is a diagonal matrix in which all the diagonal entries are equal to the same scalar. It can be written as c I, where c is the scalar and I is the identity matrix. Multiplying any matrix by a scalar matrix is equivalent to multiplying the matrix by the scalar c, which commutes with any matrix. Scalar matrices appear frequently in eigenvalue problems, where a scalar matrix represents uniform scaling. They are also used in defining the centre of the matrix algebra, as they commute with all matrices of the same size. In physics, scalar matrices represent isotropic scaling, which does not depend on direction. Their simplicity makes them useful for constructing examples and counterexamples in proofs.

Example:

  A = [4  0  0]
      [0  4  0]
      [0  0  4]

This can be written as:

  A = 4I

The key property: (c I) B = c B = B (c I) for every compatible B. So
scalar matrices are the matrices that commute with everything.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. UPPER TRIANGULAR MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An upper triangular matrix is a square matrix where all entries below the main diagonal are zero. This structure arises naturally in Gaussian elimination, where the coefficient matrix is transformed into row echelon form. Upper triangular matrices are easy to solve by back-substitution, and their determinant is the product of the diagonal entries. They are also closed under multiplication and inversion (if the diagonal is nonzero). In numerical linear algebra, many algorithms rely on triangular forms for efficiency and stability. The LU decomposition factors a matrix into lower and upper triangular parts. Upper triangular matrices also appear in eigenvalue algorithms, such as the Schur decomposition, which reduces any matrix to an upper triangular form while preserving eigenvalues.

Example:

  A = [2  3  4]
      [0  5  6]
      [0  0  7]

Upper triangular matrices are important in Gaussian Elimination, LU Decomposition, and solving systems of equations.

────────────────────────────────────────────────────────────────────────────────

Properties

  • Product of two upper triangular matrices is upper triangular
  • Inverse of an invertible upper triangular matrix is upper triangular
  • det(U) = u₁₁ u₂₂ ... uₙₙ
  • The eigenvalues of U are its diagonal entries (since U is triangular)
  • Solving U x = y is immediate by back substitution

Note the eigenvalue fact: triangular matrices have eigenvalues exactly
on the diagonal. This is one of the few cases where eigenvalues can be
read off directly without any computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. LOWER TRIANGULAR MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A lower triangular matrix is a square matrix where all entries above the main diagonal are zero. Like upper triangular matrices, they are easy to solve (by forward substitution) and their determinant is the product of the diagonal entries. Lower triangular matrices are often used in LU decomposition, where they represent the lower part of the factorisation. They also appear in the Cholesky decomposition for symmetric positive definite matrices. Many iterative methods in numerical analysis use triangular matrices to improve convergence. The set of lower triangular matrices with nonzero diagonal forms a group under multiplication. They are also used in signal processing and control theory to represent causal systems.

Example:

  A = [2  0  0]
      [3  5  0]
      [4  6  7]

Lower triangular matrices are also important in LU Decomposition and forward substitution.

────────────────────────────────────────────────────────────────────────────────

Properties (mirroring upper triangular)

  • Product of two lower triangular matrices is lower triangular
  • Inverse of an invertible lower triangular matrix is lower triangular
  • det(L) = l₁₁ l₂₂ ... lₙₙ
  • The eigenvalues of L are its diagonal entries
  • Solving L y = b is immediate by forward substitution

The transpose of an upper triangular matrix is lower triangular, and
vice versa. This is a handy way to convert between the two forms when
working with factorizations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. OTHER IMPORTANT MATRIX TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Beyond the basic types above, a handful of special classes recur constantly in linear algebra, and recognizing them is often the key to solving a problem.

────────────────────────────────────────────────────────────────────────────────

Skew-Symmetric Matrix

A square matrix A is skew-symmetric if:

  Aᵀ = -A

This means aᵢⱼ = -aⱼᵢ for all i, j. In particular, the diagonal entries
must be zero, since aᵢᵢ = -aᵢᵢ implies aᵢᵢ = 0.

Example:

  A = [ 0   2  -3]
      [-2   0   1]
      [ 3  -1   0]

Skew-symmetric matrices have purely imaginary eigenvalues (or zero),
and their quadratic form xᵀ A x is identically zero. They appear in
rotations and in cross-product operations.

────────────────────────────────────────────────────────────────────────────────

Orthogonal Matrix

A square matrix Q is orthogonal if:

  Qᵀ Q = Q Qᵀ = I

Equivalently, Q⁻¹ = Qᵀ, and the columns (equally, the rows) of Q form an
orthonormal basis.

Examples include rotation matrices and reflection matrices. Orthogonal
matrices preserve lengths and angles:

  ||Q x|| = ||x||
  (Q x)ᵀ (Q y) = xᵀ y

Their determinant is always ±1: +1 for rotations, -1 for reflections.
The set of all orthogonal matrices forms a group under multiplication.
They are the backbone of QR decomposition, SVD, and every numerical
method that needs stable coordinate transformations.

A concrete rotation:

  Q = [cos θ  -sin θ]
      [sin θ   cos θ]

Its columns are unit vectors and orthogonal to each other, so QᵀQ = I.

────────────────────────────────────────────────────────────────────────────────

Idempotent Matrix

A square matrix P is idempotent if:

  P² = P

Such a matrix represents a projection: applying it twice does nothing
further because the vector is already in the target subspace.

Example:

  P = [1  0]
      [0  0]

  P² = P, and P projects onto the x-axis.

The eigenvalues of an idempotent matrix are only 0 or 1, and the rank
equals the trace (number of 1 eigenvalues). Projection matrices in
least squares are idempotent.

────────────────────────────────────────────────────────────────────────────────

Nilpotent Matrix

A square matrix N is nilpotent if some power is the zero matrix:

  Nᵏ = 0   for some positive integer k

Example:

  N = [0  1]
      [0  0]

  N² = [0  0]
       [0  0]

Nilpotent matrices have all eigenvalues equal to zero. They appear in
Jordan canonical form and in the study of defective (non-diagonalizable)
matrices.

────────────────────────────────────────────────────────────────────────────────

Involutory Matrix

A square matrix A is involutory if:

  A² = I

Such a matrix is its own inverse: A⁻¹ = A. Reflections are the classic
example: flipping twice returns the original vector.

Example:

  A = [1   0]
      [0  -1]

  A² = I

A non-trivial example (reflection across the line y = x):

  A = [0  1]
      [1  0]

  A² = I

────────────────────────────────────────────────────────────────────────────────

Normal Matrix

A square matrix A is normal if it commutes with its transpose:

  A Aᵀ = Aᵀ A

Symmetric, skew-symmetric, and orthogonal matrices are all normal. The
spectral theorem for normal matrices says they are unitarily
diagonalizable: A = U D U*, with U unitary and D diagonal. This is the
deepest generalization of "nice matrix" and underlies many results in
linear algebra and quantum mechanics.

────────────────────────────────────────────────────────────────────────────────

Summary of special types

  Type             Condition                Diagonal entries
  ────────────────────────────────────────────────────────────────────
  Symmetric        Aᵀ = A                   arbitrary
  Skew-symmetric   Aᵀ = -A                  all zero
  Orthogonal       QᵀQ = I                  ±1 (in abs value)
  Idempotent       P² = P                   0 or 1
  Nilpotent        Nᵏ = 0                   all zero
  Involutory       A² = I                   ±1
  Normal           AAᵀ = AᵀA                complex in general
  Diagonal         off-diagonals = 0        arbitrary
  Triangular       one side zero            eigenvalues on diagonal

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. MATRIX EQUALITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two matrices are equal if they have the same dimensions and every corresponding entry is identical. This definition is straightforward but essential because it allows us to compare matrices and to set up equations involving matrices. Matrix equality is used in solving matrix equations, such as A X = B, where we compare entries to determine X. It also underpins the concept of matrix addition and scalar multiplication, as these operations are defined entry-wise. In proofs, we often show that two matrices are equal by showing that their entries match. Equality of matrices is also the basis for defining the zero matrix and the identity matrix, which are unique given their dimensions. Understanding this definition is fundamental to manipulating matrices algebraically.

Example:

  A = [1  2]    B = [1  2]
      [3  4]        [3  4]

are equal.

Therefore:

  A = B

However:

  [1  2]    and    [1  2  3]
  [3  4]           [4  5  6]

cannot be equal because they have different dimensions.

────────────────────────────────────────────────────────────────────────────────

The entry-wise proof technique

To show A = B, the standard method is:

  1. Check dimensions are equal
  2. For arbitrary (i, j), show the (i, j) entry of the left side equals
     the (i, j) entry of the right side

Because matrix equality is defined entry-by-entry, almost every matrix
identity in linear algebra is proven this way. For example, the proof
that (A + B)ᵀ = Aᵀ + Bᵀ:

  ((A + B)ᵀ)ᵢⱼ = (A + B)ⱼᵢ = Aⱼᵢ + Bⱼᵢ = (Aᵀ)ᵢⱼ + (Bᵀ)ᵢⱼ = (Aᵀ + Bᵀ)ᵢⱼ

This pattern, moving the operation inside the indices, is the workhorse
of linear algebra proofs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. MATRIX ADDITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Matrix addition is performed element-wise, adding corresponding entries of two matrices of the same dimensions. This operation is commutative and associative, making it similar to scalar addition but extended to arrays. Matrix addition is used to combine data sets, add linear transformations, or accumulate updates in iterative algorithms. It is also the basis for defining the zero matrix as the additive identity. In applications like image processing, adding matrices can represent combining images or applying filters. In statistics, adding covariance matrices may model the combination of independent sources of variance. Matrix addition is a simple yet powerful tool that allows us to merge information from multiple sources.

Suppose:

  A = [1  2]    B = [5  6]
      [3  4]        [7  8]

Add corresponding entries:

  A + B = [1+5  2+6] = [6   8]
          [3+7  4+8]   [10 12]

Therefore:

  A + B = [6   8]
          [10 12]

────────────────────────────────────────────────────────────────────────────────

Properties of matrix addition

For m×n matrices A, B, C and the m×n zero matrix 0:

  Commutative:    A + B = B + A
  Associative:    (A + B) + C = A + (B + C)
  Identity:       A + 0 = A
  Inverse:        A + (-A) = 0

These four properties are exactly the vector space axioms for addition.
They mean that the set of m×n matrices forms an abelian group under
addition.

────────────────────────────────────────────────────────────────────────────────

Why dimensions must match

There is no natural way to add a 2×2 matrix to a 2×3 matrix. The
entries do not correspond to each other, and there is no convention for
"padding" the missing entries. This is why matrix addition is only
defined for matrices of identical size, and why dimension mismatches
in code are a common source of bugs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. MATRIX SUBTRACTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Matrix subtraction is the element-wise difference of two matrices of the same dimensions. It follows the same rules as addition and is used to compute residuals, differences, or deviations. For example, in linear regression, subtracting predicted values from actual values yields the residual vector. In image processing, subtracting two images can highlight differences. Matrix subtraction is also used in defining the linear combination operation, where we may subtract a multiple of one vector from another during Gaussian elimination. As with addition, commutativity does not hold for subtraction, but it is anticommutative (A - B = -(B - A)). It is a fundamental operation that allows us to quantify changes and errors.

Using the same matrices:

  A - B = [1-5  2-6] = [-4  -4]
          [3-7  4-8]   [-4  -4]

Therefore:

  A - B = [-4  -4]
          [-4  -4]

Again, the matrices must have the same dimensions.

A useful identity: A - B = A + (-1) B, so subtraction is just addition
of the negation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. SCALAR MULTIPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Scalar multiplication involves multiplying every entry of a matrix by a single scalar. This operation scales the matrix, which corresponds to scaling a linear transformation or scaling all features in a dataset. It is distributive over matrix addition and associative with matrix multiplication. Scalar multiplication is used in normalising matrices, adjusting weights in neural networks, and in many optimisation algorithms. It also plays a role in computing the inverse of a scalar multiple of a matrix. In geometry, scalar multiplication uniformly scales objects represented by matrices. It is one of the two operations that define a vector space of matrices, together with matrix addition.

Example:

  A = [1  2]
      [3  4]

Multiplying by 3:

  3A = 3[1  2] = [3   6]
       [3  4]   [9  12]

Therefore:

  3A = [3   6]
       [9  12]

────────────────────────────────────────────────────────────────────────────────

Properties of scalar multiplication

For scalars c, d and compatible matrices A, B:

  c (A + B)   = c A + c B
  (c + d) A   = c A + d A
  (c d) A     = c (d A)
  1 A         = A
  0 A         = 0
  c (A B)     = (c A) B = A (c B)

The last identity is particularly useful: scalars can slide freely
through matrix products. This is why the product of a scaled matrix
with another matrix is well-defined regardless of where the scalar sits.

────────────────────────────────────────────────────────────────────────────────

The vector space of matrices

Matrices of a fixed size m×n, together with matrix addition and scalar
multiplication, form a vector space of dimension m·n. This is why
concepts like linear independence, span, and basis apply to matrices
as vectors. Many theorems about vector spaces have direct analogues
for matrices simply because matrices of a fixed size are vectors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. MATRIX MULTIPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Matrix multiplication is a binary operation that combines two matrices to produce a third matrix. It is defined only when the number of columns of the first matrix equals the number of rows of the second. The entry in the i-th row and j-th column of the product is the dot product of the i-th row of the first matrix and the j-th column of the second. This operation represents the composition of linear transformations, making it central to linear algebra. Matrix multiplication is associative but not commutative. It is used extensively in computer graphics (composing rotations, scaling), in machine learning (forward propagation in neural networks), and in solving systems of equations. Efficient algorithms for matrix multiplication are a major topic in numerical computing.

Two matrices A and B can be multiplied when the number of columns of A equals the number of rows of B.

If A is m×n and B is n×p, then AB will have dimension m×p.

Example:

  A = [1  2]    B = [5  6]
      [3  4]        [7  8]

Calculate the first entry:

  (1)(5) + (2)(7) = 19

The second entry is:

  (1)(6) + (2)(8) = 22

The third entry is:

  (3)(5) + (4)(7) = 43

The fourth entry is:

  (3)(6) + (4)(8) = 50

Therefore:

  AB = [19 22]
       [43 50]

Matrix multiplication follows the row-by-column rule.

────────────────────────────────────────────────────────────────────────────────

The general formula

For A (m×n) and B (n×p), the product C = AB is m×p with entries:

  cᵢⱼ = Σₖ₌₁ⁿ aᵢₖ bₖⱼ

The index k ranges over the shared dimension n. Every entry of the
product is a dot product of a row of A and a column of B.

────────────────────────────────────────────────────────────────────────────────

The row-by-column picture

  A:  row i  →  [aᵢ₁  aᵢ₂  ...  aᵢₙ]
  B:  col j  →  [b₁ⱼ]
                [b₂ⱼ]
                [ ⋮ ]
                [bₙⱼ]

  cᵢⱼ = (row i of A) · (column j of B)

A handy way to remember the rule: "the i-th row walks across, the j-th
column walks down, and they meet at the entry cᵢⱼ."

────────────────────────────────────────────────────────────────────────────────

A non-square example

  A = [1  2  3]        B = [7   8]
      [4  5  6]            [9  10]
                           [11 12]

A is 2×3, B is 3×2, so AB is 2×2:

  c₁₁ = 1·7 + 2·9 + 3·11 = 7 + 18 + 33 = 58
  c₁₂ = 1·8 + 2·10 + 3·12 = 8 + 20 + 36 = 64
  c₂₁ = 4·7 + 5·9 + 6·11 = 28 + 45 + 66 = 139
  c₂₂ = 4·8 + 5·10 + 6·12 = 32 + 50 + 72 = 154

So:

  AB = [ 58   64]
       [139  154]

Meanwhile BA is 3×3 and completely different     when AB and BA both
exist, they generally have different sizes.

────────────────────────────────────────────────────────────────────────────────

The column picture of multiplication

There is a second, equally important way to read AB. The j-th column
of AB is:

  (AB) col j = A · (B col j)

That is: to compute the j-th column of the product, multiply A by the
j-th column of B. This view is often more useful for interpretation:
each column of AB is a linear combination of the columns of A, with
coefficients given by the corresponding column of B.

For the example above:

  column 1 of AB = [ 58]  = A · [7]
                   [139]       [9]
                               [11]

  = 7·[1] + 9·[4] + 11·[3]... (a combination of columns of A)

Both views (row-by-column and column-by-column) are equivalent; which
one to use depends on what you are trying to prove or understand.

────────────────────────────────────────────────────────────────────────────────

Why the rule is row-by-column

The definition of matrix multiplication is chosen so that:

  (A B) x = A (B x)

for every vector x. In other words, multiplying by AB has the same
effect as applying B first and then A. This composition property is
the reason the row-by-column rule is defined the way it is, not just
an arbitrary choice. If the rule had been element-wise multiplication,
this composition property would fail and matrices would not represent
compositions of maps.

────────────────────────────────────────────────────────────────────────────────

Powers of a square matrix

For a square matrix A:

  A⁰ = I
  A¹ = A
  A² = A A
  A³ = A A A
  ⋮
  Aᵏ = A · A · ... · A   (k factors)

Powers only make sense when A is square (otherwise the products stop
being defined). For diagonal matrices, powers act entry-wise; for
general matrices, they generally grow quickly and are the reason
eigenvalues matter (see section 41).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. PROPERTIES OF MATRIX MULTIPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Matrix multiplication satisfies a set of algebraic laws that distinguish it from ordinary arithmetic. Knowing these laws is essential for manipulating expressions correctly.

────────────────────────────────────────────────────────────────────────────────

Associativity

  (A B) C = A (B C)

This holds for all compatible A, B, C. The proof is a direct
entry-wise computation:

  ((AB)C)ᵢⱼ = Σₗ (Σₖ aᵢₖ bₖₗ) cₗⱼ = Σₖ aᵢₖ (Σₗ bₖₗ cₗⱼ) = (A(BC))ᵢⱼ

Associativity is why expressions like A B C are unambiguous (no
parentheses needed) and why matrix powers Aᵏ are well-defined.

────────────────────────────────────────────────────────────────────────────────

Distributivity

  A (B + C) = A B + A C
  (A + B) C = A C + B C

Both hold for compatible matrices. The entry-wise proof is similar to
the associativity proof.

────────────────────────────────────────────────────────────────────────────────

Identity

  A I = A      (I is the n×n identity if A is m×n)
  I A = A      (I is the m×m identity if A is m×n)

────────────────────────────────────────────────────────────────────────────────

Not commutative

  A B ≠ B A   in general

This is the single biggest difference from ordinary arithmetic. It is
covered in detail in section 19.

────────────────────────────────────────────────────────────────────────────────

Zero product property fails

In ordinary arithmetic, ab = 0 implies a = 0 or b = 0. In matrices:

  A B = 0   does NOT imply   A = 0 or B = 0

Example:

  A = [1  0]    B = [0  0]
      [0  0]        [0  1]

  A B = [0  0]   (even though neither A nor B is the zero matrix)
        [0  0]

This "no zero divisors" failure is a recurring theme in matrix algebra
and is the reason many scalar identities do not carry over.

────────────────────────────────────────────────────────────────────────────────

Other useful identities

  (A B)ᵀ = Bᵀ Aᵀ               (see section 21)
  (A B)⁻¹ = B⁻¹ A⁻¹            (when both inverses exist)
  det(A B) = det(A) det(B)      (for square matrices)
  tr(A B) = tr(B A)             (for compatible square matrices)
  A B = A C does not imply B = C (unless A is invertible)
  A B = 0 does not imply B = 0 (unless A is invertible)
  (A + B)² = A² + AB + BA + B²  (NOT A² + 2AB + B²!)
  (A - B)(A + B) = A² + AB - BA - B²  (NOT A² - B²!)

The last two are the classic traps: binomial identities only hold
when the matrices commute.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. MATRIX MULTIPLICATION IS NOT COMMUTATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Unlike scalar multiplication, matrix multiplication is not commutative: in general, AB ≠ BA. This is a fundamental difference that must be respected when manipulating matrix expressions. Even when both products are defined (which requires A and B to be square of the same size), the order matters. For example, rotations in 3D do not commute: rotating an object around the x-axis and then around the y-axis yields a different result than the reverse order. This non-commutativity reflects the composition of linear transformations, where the order of application affects the final outcome. In algorithms, care must be taken to maintain the correct order when multiplying matrices, especially when inverses are involved. This property also affects the solving of matrix equations and the derivation of many theoretical results.

For ordinary numbers:

  ab = ba

However, for matrices, this is generally not true.

In general:

  AB ≠ BA

This is one of the most important differences between ordinary arithmetic and matrix arithmetic.

Sometimes AB exists while BA does not even exist because of incompatible dimensions.

────────────────────────────────────────────────────────────────────────────────

A concrete numerical example

  A = [1  2]    B = [0  1]
      [3  4]        [1  0]

  AB = [1·0+2·1  1·1+2·0]  =  [2  1]
       [3·0+4·1  3·1+4·0]     [4  3]

  BA = [0·1+1·3  0·2+1·4]  =  [3  4]
       [1·1+0·3  1·2+0·4]     [1  2]

Clearly AB ≠ BA. The entries are the same numbers, just rearranged    
a common pattern with permutation-like matrices.

────────────────────────────────────────────────────────────────────────────────

Geometric interpretation

Consider two transformations:

  R = 90° rotation counterclockwise
  S = reflection across the x-axis

Applying S then R gives a different result than applying R then S.
Because transformations compose from right to left (the rightmost
matrix acts first), the order of multiplication is the order of
application. Different orders mean different combined transformations.

────────────────────────────────────────────────────────────────────────────────

Matrices that DO commute

Certain pairs of matrices do commute:

  • Diagonal matrices commute with each other
  • Scalar matrices (c I) commute with everything
  • Powers of the same matrix commute: Aᵐ Aⁿ = Aᵐ⁺ⁿ = Aⁿ Aᵐ
  • A matrix commutes with its inverse (when invertible)
  • A matrix commutes with any polynomial in itself
  • Symmetric matrices that share an orthonormal eigenbasis commute

The condition for two matrices to commute is subtle and generally
requires checking AB = BA directly. When matrices do commute, many
scalar identities become valid; when they do not, they typically fail.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. TRANSPOSE OF A MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The transpose of a matrix is obtained by flipping it over its main diagonal: rows become columns and columns become rows. This operation is denoted by Aᵀ. The transpose changes the dimensions of the matrix; for example, an m×n matrix becomes n×m. The transpose has several important properties: (Aᵀ)ᵀ = A, (A + B)ᵀ = Aᵀ + Bᵀ, (cA)ᵀ = cAᵀ, and (AB)ᵀ = Bᵀ Aᵀ. The transpose is used to define symmetric matrices (Aᵀ = A) and in many applications, such as solving least-squares problems (normal equations) and computing covariance matrices. In geometry, the transpose corresponds to the adjoint of a linear transformation with respect to the standard inner product. It is also the basis for the concept of orthogonal matrices.

The transpose of a matrix is obtained by changing its rows into columns and its columns into rows.

The transpose of A is written as Aᵀ.

Example:

  A = [1  2  3]
      [4  5  6]

Then:

  Aᵀ = [1  4]
       [2  5]
       [3  6]

A 2×3 matrix becomes a 3×2 matrix after transposition.

────────────────────────────────────────────────────────────────────────────────

The index rule

The transpose is defined by swapping the indices:

  (Aᵀ)ᵢⱼ = Aⱼᵢ

This is the single most useful fact about the transpose. Every
transpose identity can be derived from it in one or two lines.

────────────────────────────────────────────────────────────────────────────────

Double transpose

  (Aᵀ)ᵀ = A

The proof: ((Aᵀ)ᵀ)ᵢⱼ = (Aᵀ)ⱼᵢ = Aᵢⱼ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. PROPERTIES OF THE TRANSPOSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The transpose obeys a small set of algebraic rules, and knowing them lets you move transposes around expressions without confusion.

  (Aᵀ)ᵀ = A
  (A + B)ᵀ = Aᵀ + Bᵀ
  (c A)ᵀ = c Aᵀ
  (A B)ᵀ = Bᵀ Aᵀ
  (A⁻¹)ᵀ = (Aᵀ)⁻¹      (when A is invertible)
  det(Aᵀ) = det(A)
  rank(Aᵀ) = rank(A)
  tr(Aᵀ) = tr(A)

────────────────────────────────────────────────────────────────────────────────

Proof of (AB)ᵀ = Bᵀ Aᵀ

This is the one that surprises people, because the order reverses.
The proof is entry-wise:

  ((AB)ᵀ)ᵢⱼ = (AB)ⱼᵢ
            = Σₖ Aⱼₖ Bₖᵢ
            = Σₖ (Aᵀ)ₖⱼ (Bᵀ)ᵢₖ
            = Σₖ (Bᵀ)ᵢₖ (Aᵀ)ₖⱼ
            = (Bᵀ Aᵀ)ᵢⱼ

Every step is just the definitions of transpose and multiplication.
The reversal happens because the indices swap roles.

The general rule: (A₁ A₂ ... Aₖ)ᵀ = Aₖᵀ ... A₂ᵀ A₁ᵀ. So when you
transpose a product, you reverse the order and transpose each factor.

────────────────────────────────────────────────────────────────────────────────

Why this matters

The reversal rule is what makes the normal equations in least squares
work out as AᵀA x = Aᵀb. If you tried to keep the order, the derivation
would not close. It also explains why the product of symmetric matrices
need not be symmetric:

  (AB)ᵀ = Bᵀ Aᵀ = B A

which equals AB only if A and B commute.

────────────────────────────────────────────────────────────────────────────────

Transpose in quadratic forms

For a vector x and matrix A:

  xᵀ A x  is a scalar

Its transpose is itself (a scalar equals its transpose):

  xᵀ A x = (xᵀ A x)ᵀ = xᵀ Aᵀ x

So only the symmetric part (A + Aᵀ)/2 of A contributes to the quadratic
form. The skew-symmetric part (A - Aᵀ)/2 contributes zero. This is why
quadratic forms are always analysed via symmetric matrices.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. SYMMETRIC MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A square matrix A is symmetric if it is equal to its own transpose: Aᵀ = A. This condition implies that the entries are symmetric about the main diagonal (aᵢⱼ = aⱼᵢ). Symmetric matrices have many desirable properties: all their eigenvalues are real, eigenvectors corresponding to distinct eigenvalues are orthogonal, and they are always diagonalisable by an orthogonal matrix. These properties make symmetric matrices central in applications like principal component analysis, quadratic forms, and optimisation. Covariance matrices in statistics are symmetric, as are Hessian matrices in calculus. The spectral theorem for symmetric matrices is one of the most important results in linear algebra, providing a foundation for many numerical methods.

A square matrix is symmetric if:

  Aᵀ = A

Example:

  A = [1  2  3]
      [2  4  5]
      [3  5  6]

Taking the transpose gives the same matrix.

Therefore:

  A is symmetric.

Symmetric matrices appear frequently in optimization, statistics, geometry, and many areas of applied Linear Algebra.

────────────────────────────────────────────────────────────────────────────────

The spectral theorem (informally)

Every symmetric matrix A can be written:

  A = Q D Qᵀ

where Q is orthogonal (Qᵀ = Q⁻¹) and D is diagonal with real entries.
This says symmetric matrices are diagonalizable by an orthogonal change
of basis. The eigenvalues are real, and the eigenvectors can be chosen
orthonormal.

This is a much stronger statement than general diagonalizability, which
requires only a diagonalizing matrix P with no orthogonality guarantee.

────────────────────────────────────────────────────────────────────────────────

Every matrix splits into symmetric and skew-symmetric parts

For any square matrix A:

  A = (A + Aᵀ)/2  +  (A - Aᵀ)/2
      └─ symmetric ─┘  └─ skew-symmetric ─┘

The symmetric part is (A + Aᵀ)/2 and the skew-symmetric part is
(A - Aᵀ)/2. Both halves are always well-defined, and this decomposition
is unique. It is the matrix analogue of splitting a complex number into
real and imaginary parts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. SKEW-SYMMETRIC MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A square matrix A is skew-symmetric if Aᵀ = -A. As noted in section 12, this forces the diagonal to be zero and gives aᵢⱼ = -aⱼᵢ.

A few additional facts:

  • For any vector x, xᵀ A x = 0 (a skew-symmetric quadratic form is zero)
  • The eigenvalues of a real skew-symmetric matrix are purely imaginary
    or zero
  • In 2×2, skew-symmetric matrices have the form [0 a; -a 0], which is a
    rotation scaled by a
  • In 3×3, every skew-symmetric matrix corresponds to a cross product
    with a vector

The cross-product connection: for any vector a = (a₁, a₂, a₃)ᵀ, the
matrix

  [ 0   -a₃   a₂]
  [ a₃   0   -a₁]
  [-a₂   a₁   0 ]

satisfies Ax = a × x for all x. This is why skew-symmetric matrices
appear throughout physics, especially in angular momentum and
electromagnetism.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. ORTHOGONAL MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An orthogonal matrix Q is a square matrix whose columns (equivalently, rows) form an orthonormal set. Formally:

  Qᵀ Q = Q Qᵀ = I

The equivalent statements are:

  • Qᵀ = Q⁻¹
  • ||Q x|| = ||x|| for all x
  • (Q x)ᵀ (Q y) = xᵀ y for all x, y
  • det(Q) = ±1
  • The columns of Q are an orthonormal basis

────────────────────────────────────────────────────────────────────────────────

Geometric meaning

Every orthogonal matrix represents either a rotation (det = +1) or a
reflection (det = -1). It preserves all lengths and angles, which is
why orthogonal transformations are the "rigid motions" of linear algebra.

The two types in 2D:

  Rotation by θ:
    [cos θ  -sin θ]
    [sin θ   cos θ]   det = +1

  Reflection across a line through the origin at angle θ:
    [cos 2θ   sin 2θ]
    [sin 2θ  -cos 2θ]  det = -1

────────────────────────────────────────────────────────────────────────────────

Why orthogonality is so useful

  • Numerically stable: multiplying by an orthogonal matrix does not
    amplify errors, because lengths and angles are preserved
  • It preserves inner products, so least squares residuals are unaffected
  • It has a trivial inverse: Q⁻¹ = Qᵀ, which is cheap to compute
  • Products of orthogonal matrices are orthogonal
  • Every QR decomposition splits a matrix into an orthogonal Q and an
    upper triangular R, which is more stable than LU for least squares

Orthogonal matrices are the backbone of numerical linear algebra, and
many algorithms are designed to use orthogonal transformations rather
than general ones precisely because of these stability properties.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. DETERMINANT OF A MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The determinant is a scalar value that can be computed from a square matrix. It provides important information about the matrix: it is zero if and only if the matrix is singular (non-invertible); its absolute value gives the scaling factor of the linear transformation on area or volume; its sign indicates whether the orientation is preserved or reversed. The determinant is used in Cramer's rule for solving systems of linear equations, in computing eigenvalues via the characteristic polynomial, and in checking linear independence. For 2×2 matrices, it is simple: ad - bc. For larger matrices, it can be computed by expansion (cofactor expansion) or by row reduction. The determinant is a fundamental invariant of a matrix and is essential in many theoretical proofs.

The determinant is a scalar value associated with a square matrix.

For a 2×2 matrix:

  A = [a  b]
      [c  d]

the determinant is:

  det(A) = ad - bc

Example:

  A = [2  3]
      [1  4]

Then:

  det(A) = (2)(4) - (3)(1) = 8 - 3 = 5

Therefore:

  det(A) = 5

The determinant is important for determining whether a square matrix has an inverse.

If det(A) ≠ 0, then A is invertible.

If det(A) = 0, then A is singular and does not have an inverse.

────────────────────────────────────────────────────────────────────────────────

Geometric meaning

For a 2×2 matrix A, |det(A)| is the area scale factor of the
transformation T(x) = A x. The sign indicates orientation:

  • det = +2  →  areas doubled, orientation preserved
  • det = -1  →  areas preserved, orientation flipped (reflection)
  • det = 0   →  space collapsed to a line or point (rank deficient)

The same principle holds in higher dimensions: |det(A)| is the volume
scale factor of the transformation, and the sign is the orientation
factor.

────────────────────────────────────────────────────────────────────────────────

The 3×3 determinant

  A = [a  b  c]
      [d  e  f]
      [g  h  i]

  det(A) = a(ei - fh) - b(di - fg) + c(dh - eg)

The signs alternate + − +, and each term is a product of three entries
drawn one per row and one per column (cofactor expansion along the
first row).

Example:

  A = [1  2  3]
      [4  5  6]
      [7  8  10]

  det(A) = 1(50 - 48) - 2(40 - 42) + 3(32 - 35)
         = 1(2) - 2(-2) + 3(-3)
         = 2 + 4 - 9
         = -3

Since det(A) ≠ 0, A is invertible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. PROPERTIES OF DETERMINANTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Determinants satisfy a compact set of rules that make them manageable even for large matrices.

────────────────────────────────────────────────────────────────────────────────

Basic properties

  det(I) = 1
  det(Aᵀ) = det(A)
  det(A⁻¹) = 1 / det(A)              (if det(A) ≠ 0)
  det(c A) = cⁿ det(A)               (n is the matrix size)
  det(A B) = det(A) · det(B)         (for square A, B)
  det(A + B) ≠ det(A) + det(B)       (determinant is not additive!)

The scaling rule det(c A) = cⁿ det(A) reflects the fact that scaling
every row by c multiplies the volume factor by c in each dimension.

────────────────────────────────────────────────────────────────────────────────

Row operations and the determinant

Each elementary row operation changes the determinant in a predictable way:

  • Swap two rows:       det flips sign
  • Multiply row by c:   det multiplies by c
  • Add multiple of row to another: det unchanged

These rules are the basis for computing determinants by row reduction:
reduce to triangular form, and multiply the diagonal entries, adjusting
the sign for every row swap. This is usually faster than cofactor
expansion for n ≥ 4.

────────────────────────────────────────────────────────────────────────────────

Triangular matrices

For an upper or lower triangular matrix:

  det(U) = u₁₁ u₂₂ ... uₙₙ

The determinant is just the product of the diagonal entries. This is
why LU decomposition makes determinant computation cheap: once you
have A = L U with L unit lower triangular (Doolittle), det(A) = det(U),
and det(U) is a simple product.

────────────────────────────────────────────────────────────────────────────────

Determinant and eigenvalues

The determinant equals the product of the eigenvalues (counted with
multiplicity):

  det(A) = λ₁ λ₂ ... λₙ

This is one of the most useful connections between determinants and
eigenvalues, and it immediately explains why det(A) = 0 iff some
eigenvalue is zero. Together with the trace (which equals the sum of
the eigenvalues), the determinant gives the first two coefficients of
the characteristic polynomial.

────────────────────────────────────────────────────────────────────────────────

Cofactor expansion in general

For an n×n matrix, expanding along row i:

  det(A) = Σⱼ (-1)^(i+j) Aᵢⱼ Mᵢⱼ

where Mᵢⱼ is the (i, j) minor (the determinant of the submatrix after
removing row i and column j). The signed quantity (-1)^(i+j) Mᵢⱼ is
called the cofactor.

This works along any row or any column. In practice, choose a row with
many zeros to minimise computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. MATRIX INVERSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse of a square matrix A, denoted A⁻¹, is the matrix such that A A⁻¹ = A⁻¹ A = I. It exists only if det(A) ≠ 0. The inverse is the matrix analogue of the reciprocal of a number and is used to solve systems of linear equations (x = A⁻¹ b). It also appears in many algebraic simplifications and in theoretical work. However, computing the inverse explicitly for large matrices is often avoided in numerical practice due to stability and efficiency concerns; instead, factorisations like LU or QR are preferred. The concept of the inverse is central to the definition of invertibility and to many properties of matrices, including the characterisation of invertible matrices through rank, null space, and determinant.

The inverse of a square matrix A is written as A⁻¹.

It satisfies:

  A A⁻¹ = A⁻¹ A = I

Example:

  A = [2  1]
      [3  2]

Its inverse is:

  A⁻¹ = [2  -1]
        [-3  2]

Multiplying them gives:

  [2  1] [2  -1] = [1  0] = I
  [3  2] [-3  2]   [0  1]

Matrix inverses are useful for solving systems of equations:

  A x = b

If A⁻¹ exists:

  x = A⁻¹ b

────────────────────────────────────────────────────────────────────────────────

The 2×2 inverse formula

For A = [a b; c d] with det(A) = ad - bc ≠ 0:

  A⁻¹ = (1 / (ad - bc)) · [ d  -b]
                          [-c   a]

The pattern: swap the diagonal entries, negate the off-diagonal
entries, and divide by the determinant. This is worth memorizing.

Example: A = [2 1; 3 2], det = 4 - 3 = 1, so:

  A⁻¹ = [ 2  -1]
        [-3   2]

which matches the earlier example.

────────────────────────────────────────────────────────────────────────────────

The 3×3 inverse via the adjugate

For a 3×3 matrix A, the inverse can be computed as:

  A⁻¹ = (1 / det(A)) · adj(A)

where adj(A) is the transpose of the cofactor matrix. In practice, this
formula is rarely used beyond 3×3 because the algebra becomes
prohibitive; larger inverses are computed via row reduction (Gauss-Jordan)
or via factorizations (LU, QR).

────────────────────────────────────────────────────────────────────────────────

Why explicit inverses are avoided

In numerical linear algebra, the rule of thumb is "solve, do not invert".

  • Cost: explicitly forming A⁻¹ costs roughly 2n³ flops, three times
    the cost of a single LU factorization
  • Accuracy: the inverse has the same condition number as A, and
    computing it can amplify errors
  • Stability: multiplying by a computed inverse A⁻¹ b is usually less
    accurate than solving A x = b directly

So in practice, when you see x = A⁻¹ b, the algorithm solves A x = b by
factorization rather than forming A⁻¹ explicitly.

────────────────────────────────────────────────────────────────────────────────

Existence of the inverse

The inverse exists iff det(A) ≠ 0. Equivalently, A has the following
properties (see the invertible matrix theorem in section 28):

  • rank(A) = n
  • The columns of A are linearly independent
  • The rows of A are linearly independent
  • The only solution to A x = 0 is x = 0
  • For every b, A x = b has a unique solution

If any of these fail, the determinant is zero and A is singular.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. PROPERTIES OF THE INVERSE AND THE INVERTIBLE MATRIX THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse has a small set of algebraic rules, and knowing them lets
you manipulate inverse expressions confidently.

  (A⁻¹)⁻¹ = A
  (A B)⁻¹ = B⁻¹ A⁻¹
  (Aᵀ)⁻¹ = (A⁻¹)ᵀ
  (c A)⁻¹ = (1/c) A⁻¹
  det(A⁻¹) = 1 / det(A)

The reversal rule (AB)⁻¹ = B⁻¹A⁻¹ mirrors the reversal in the transpose
rule (AB)ᵀ = BᵀAᵀ, and for the same reason: composing and undoing
operations reverses their order.

────────────────────────────────────────────────────────────────────────────────

The invertible matrix theorem

For an n×n matrix A, the following are all equivalent:

  • A is invertible
  • det(A) ≠ 0
  • rank(A) = n
  • nullity(A) = 0
  • The columns of A are linearly independent
  • The columns of A span ℝⁿ
  • The rows of A are linearly independent
  • The rows of A span ℝⁿ
  • A x = 0 has only the trivial solution x = 0
  • A x = b has exactly one solution for every b
  • The linear map x ↦ A x is one-to-one
  • The linear map x ↦ A x is onto
  • 0 is not an eigenvalue of A
  • A can be reduced to I by row operations

This is one of the most important results in linear algebra: it says
that a large collection of properties, which on the surface seem
unrelated, are actually all equivalent for square matrices. Knowing
any one of them implies all the others.

────────────────────────────────────────────────────────────────────────────────

Why the equivalence holds (sketch)

The key connection is through rank and the Rank-Nullity Theorem:

  rank(A) + nullity(A) = n

If nullity(A) = 0 (so A x = 0 has only the zero solution), then
rank(A) = n, so the columns of A span ℝⁿ and the map is onto.
Conversely, if rank(A) = n, then nullity(A) = 0 and the map is
injective. Both conditions force det(A) ≠ 0 and existence of A⁻¹.
The remaining statements follow by similar equivalences.

The failure mode is equally informative: if any one fails, all fail.
For example, if A x = 0 has a non-trivial solution, then nullity(A) > 0,
so rank(A) < n, det(A) = 0, and A is not invertible.

────────────────────────────────────────────────────────────────────────────────

A useful corollary

If A and B are invertible, then AB is invertible, and:

  (A B)⁻¹ = B⁻¹ A⁻¹

Also, if A is invertible, then the linear system A x = b has a unique
solution x = A⁻¹ b for any b. This is the mathematical guarantee behind
"solvable systems" and "unique solutions".

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. MATRICES AND SYSTEMS OF LINEAR EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the most powerful uses of matrices is to represent and solve systems of linear equations. A system of m equations in n unknowns can be written compactly as A x = b, where A is the m×n coefficient matrix, x is the n×1 vector of unknowns, and b is the m×1 vector of constants. This abstraction allows us to apply matrix methods such as Gaussian elimination, LU decomposition, and matrix inversion to find solutions. The matrix form also reveals the structure of the system: the columns of A correspond to variables, and the rows correspond to equations. The solvability of the system is determined by the rank of A and the augmented matrix. This matrix representation is the foundation of linear algebra and is used in countless applications.

Consider:

  2x + y = 5
  3x + 2y = 8

This can be written as:

  [2  1] [x] = [5]
  [3  2] [y]   [8]

In compact form:

  A x = b

This representation allows us to use techniques such as:
  • Gaussian Elimination
  • Gauss-Jordan Elimination
  • Matrix Inverses
  • LU Decomposition
  • Cramer's Rule
  • Least Squares

to solve systems efficiently.

────────────────────────────────────────────────────────────────────────────────

Solvability classification

For a system A x = b with A of size m×n, there are exactly three
possibilities:

  1. No solution (inconsistent): rank(A) < rank([A|b])
  2. Exactly one solution:        rank(A) = rank([A|b]) = n
  3. Infinitely many solutions:   rank(A) = rank([A|b]) < n

The number of free variables in case 3 equals n - rank(A). Each free
variable gives a parameter, and the solution set is an affine
subspace of dimension n - rank(A).

────────────────────────────────────────────────────────────────────────────────

Homogeneous vs inhomogeneous

  Homogeneous:     A x = 0
    Always has the trivial solution x = 0
    Has non-trivial solutions iff nullity(A) > 0
    Solution set is a subspace (the null space)

  Inhomogeneous:   A x = b with b ≠ 0
    May or may not have solutions
    If it has one solution x₀, the full solution set is:
      { x₀ + z : z ∈ null(A) }
       an affine subspace parallel to the null space

This structure is fundamental: every solution of an inhomogeneous
system is a particular solution plus a homogeneous solution.

────────────────────────────────────────────────────────────────────────────────

A concrete solvability check

Take the system:

  x + y = 3
  2x + 2y = 7

Matrix form:

  [1  1] [x] = [3]
  [2  2] [y]   [7]

The second row of the coefficient matrix is twice the first, so
rank(A) = 1. But the augmented matrix:

  [1  1 | 3]
  [2  2 | 7]

still has rank 2 (the right side is inconsistent with the left). Since
rank(A) = 1 < 2 = rank([A|b]), the system has no solution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. AUGMENTED MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An augmented matrix is a compact representation of a system of linear equations that combines the coefficient matrix A and the constant vector b into a single matrix, separated by a vertical bar. This form is used in Gaussian elimination to apply row operations simultaneously to both sides of the equations. The augmented matrix notation makes it easy to perform row reduction without explicitly writing variables, which simplifies the process and reduces errors. The consistency of the system can be checked by comparing the rank of the coefficient matrix with the rank of the augmented matrix. The augmented matrix is a practical tool that streamlines the solution process and is used in many numerical algorithms.

For:

  2x + y = 5
  3x + 2y = 8

the augmented matrix is:

  [2  1 | 5]
  [3  2 | 8]

The vertical line separates the coefficient matrix from the constants.

Row operations can then be applied to solve the system.

────────────────────────────────────────────────────────────────────────────────

Why the augmented form works

Each row of the augmented matrix encodes one equation. Row operations
on the augmented matrix correspond exactly to algebraic operations on
the equations (adding one equation to another, scaling, swapping). The
solution set is unchanged by these operations, so reducing the
augmented matrix to a canonical form reveals the solution set directly.

────────────────────────────────────────────────────────────────────────────────

Reading the reduced form

After Gauss-Jordan elimination, the augmented matrix reaches reduced
row echelon form (RREF). For a consistent system:

  • Each pivot column corresponds to a basic variable
  • Each non-pivot column corresponds to a free variable
  • A row like [0 0 ... 0 | c] with c ≠ 0 signals inconsistency

The RREF of the augmented matrix is unique, so two different
elimination paths give the same final answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

31. ROW OPERATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Elementary row operations are the three fundamental transformations that can be applied to a matrix without changing the solution set of the associated linear system. They are: (1) swapping two rows, (2) multiplying a row by a nonzero scalar, and (3) adding a multiple of one row to another row. These operations are used in Gaussian elimination to reduce a matrix to row echelon form and later to reduced row echelon form. They also form the basis for finding matrix inverses and computing determinants. Each row operation corresponds to left-multiplication by an elementary matrix, which itself is invertible. Understanding row operations is crucial for mastering the algorithmic aspects of linear algebra.

There are three elementary row operations:

  1. Row Swap: Exchange two rows
     R₁ ↔ R₂

  2. Row Scaling: Multiply a row by a nonzero scalar
     R₁ → cR₁

  3. Row Replacement: Add a multiple of one row to another
     R₂ → R₂ + cR₁

These operations form the foundation of Gaussian Elimination and Gauss-Jordan Elimination.

────────────────────────────────────────────────────────────────────────────────

Why each operation preserves the solution set

Each operation is reversible:

  • Swapping two equations is trivially reversible (swap back)
  • Scaling by c ≠ 0 is reversible (scale by 1/c)
  • Adding c times row i to row j is reversible (subtract c times row i
    from row j)

Because each operation is reversible and each step is logically
equivalent to the previous step, the solution set is unchanged. This
is the mathematical justification for the entire elimination process.

────────────────────────────────────────────────────────────────────────────────

Row echelon form vs reduced row echelon form

  Row echelon form (REF):
    • Zero rows at the bottom
    • Each leading entry (pivot) is in a column to the right of the pivot
      in the row above
    • Entries below each pivot are zero

  Reduced row echelon form (RREF):
    • In REF, and
    • Each pivot is 1
    • Each pivot is the only nonzero entry in its column

RREF is unique, so it provides a canonical form for a matrix. Gaussian
elimination produces REF; Gauss-Jordan produces RREF.

────────────────────────────────────────────────────────────────────────────────

Computing the inverse by row reduction

To find A⁻¹ for an invertible A:

  1. Form the augmented matrix [A | I]
  2. Perform row operations until the left side becomes I
  3. The right side is then A⁻¹

This works because the row operations, when applied to I, produce the
same sequence of elementary matrices that transforms A into I. The
product of those elementary matrices is A⁻¹.

────────────────────────────────────────────────────────────────────────────────

A small example

  [2  1 | 1  0]
  [3  2 | 0  1]

R₂ ← R₂ - (3/2) R₁:

  [2    1   | 1     0]
  [0  1/2   | -3/2  1]

R₁ ← R₁ - 2 R₂:

  [2   0  | 4   -2]
  [0  1/2 | -3/2 1]

R₁ ← R₁/2 and R₂ ← 2R₂:

  [1  0 |  2  -1]
  [0  1 | -3   2]

So A⁻¹ = [2 -1; -3 2], matching section 27.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

32. ELEMENTARY MATRICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An elementary matrix is a matrix obtained from the identity by a single elementary row operation. Its key property: left-multiplying any matrix A by an elementary matrix E performs the corresponding row operation on A.

────────────────────────────────────────────────────────────────────────────────

The three types

  Row swap Rᵢ ↔ Rⱼ:
    E is I with rows i and j swapped

  Row scaling Rᵢ → c Rᵢ:
    E is I with the (i, i) entry replaced by c

  Row replacement Rⱼ → Rⱼ + c Rᵢ:
    E is I with a c in position (j, i)

────────────────────────────────────────────────────────────────────────────────

Why elementary matrices matter

  • Every elementary matrix is invertible, and its inverse is another
    elementary matrix (of the same type)
  • Any invertible matrix is a product of elementary matrices
  • Row reduction is exactly left-multiplication by elementary matrices
  • The determinant of an elementary matrix is ±1 or c, which is why
    the determinant of a product is easy to track through elimination

────────────────────────────────────────────────────────────────────────────────

The product view of elimination

If E₁, E₂, ..., Eₖ are the elementary matrices used to reduce A to
RREF, then:

  Eₖ ... E₂ E₁ A = R

If A is invertible, R = I, and:

  Eₖ ... E₂ E₁ = A⁻¹

So the row operations themselves, encoded as elementary matrices,
multiply out to the inverse. This is the deepest reason row reduction
computes the inverse.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

33. RANK OF A MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The rank of a matrix is the maximum number of linearly independent rows or columns. Equivalently, it is the dimension of the column space (or row space) of the matrix. The rank reveals the amount of independent information in the matrix and determines the solution set of the system A x = b: a system is consistent iff rank(A) = rank([A|b]), and if consistent, it has a unique solution iff rank(A) equals the number of unknowns. The rank-nullity theorem states that rank(A) + nullity(A) = number of columns. Rank is also used in data analysis to determine the intrinsic dimensionality of data, and in numerical linear algebra to assess the condition of a matrix. Computing the rank is typically done via row reduction.

The rank of a matrix is the maximum number of linearly independent rows or columns.

It can also be described as the dimension of the matrix's column space:

  rank(A) = dim(Col(A))

Example:

  A = [1  2]
      [2  4]

The second row is twice the first:

  [2  4] = 2[1  2]

Therefore, there is only one independent row.

Thus:

  rank(A) = 1

Rank provides important information about whether a system has unique solutions, infinitely many solutions, or no solutions.

────────────────────────────────────────────────────────────────────────────────

How to compute the rank

Row reduce the matrix to echelon form. The number of pivot columns
(equivalently, the number of nonzero rows) is the rank.

Example:

  A = [2  4  6]
      [1  2  3]
      [3  6  9]

All rows are multiples of [1, 2, 3], so after row reduction only one
pivot remains. Rank = 1. The matrix has 3 columns but only one
independent direction.

────────────────────────────────────────────────────────────────────────────────

Rank of products and sums

For compatible matrices:

  rank(A B) ≤ min(rank(A), rank(B))
  rank(A + B) ≤ rank(A) + rank(B)
  rank(A) = rank(Aᵀ)
  rank(A) = rank(Aᵀ A)          (for real A)

The last identity is the mathematical foundation for least squares: the
normal equations AᵀA x = Aᵀb are solvable for any A, and the rank of
AᵀA equals the rank of A.

────────────────────────────────────────────────────────────────────────────────

Rank and the shape of the matrix

  • rank(A) ≤ min(m, n)
  • If rank(A) = min(m, n), the matrix has full rank
  • If rank(A) < min(m, n), the matrix is rank deficient
  • A square matrix has full rank iff it is invertible

────────────────────────────────────────────────────────────────────────────────

How rank appears in data analysis

In a data matrix where rows are observations and columns are features,
the rank is the number of independent linear combinations of features.
If the rank is less than the number of columns, there is redundancy:
some features are linear combinations of others. This is exactly what
PCA addresses: it finds the directions (singular vectors) ranked by how
much variance they capture, and the number of nonzero singular values
equals the rank.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

34. RANK-NULLITY THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Rank-Nullity Theorem is one of the deepest results in linear algebra. For a matrix A of size m×n:

  rank(A) + nullity(A) = n

where nullity(A) is the dimension of the null space (the set of
solutions to A x = 0), and n is the number of columns.

────────────────────────────────────────────────────────────────────────────────

Geometric meaning

The map x ↦ A x takes the n-dimensional input space and "flattens"
the null space directions to zero. The rank is the number of
dimensions that survive, and the nullity is the number that are lost.
The total is conserved: input dimensions = surviving + lost. This is
a dimension conservation law.

────────────────────────────────────────────────────────────────────────────────

Consequences

  • nullity(A) = 0  ⟺  rank(A) = n  ⟺  A is injective
  • rank(A) = m  ⟺  A is surjective onto ℝᵐ
  • For square A: injective ⟺ surjective ⟺ invertible
  • For any A: rank(A) = rank(Aᵀ), so nullity(A) + rank(A) = n
    and nullity(Aᵀ) + rank(A) = m
  • If m < n, then nullity(A) ≥ n - m > 0, so A cannot be injective
  • If m > n, then rank(A) ≤ n < m, so A cannot be surjective

────────────────────────────────────────────────────────────────────────────────

Example

Consider the projection onto the x-axis in ℝ²:

  A = [1  0]
      [0  0]

  rank(A) = 1       (only the x-direction survives)
  nullity(A) = 1    (the y-axis is killed)
  n = 2             (the input space is 2-dimensional)

  1 + 1 = 2 ✓

The projection loses exactly one dimension, the y-direction, and the
theorem confirms the accounting.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

35. MATRICES AS LINEAR TRANSFORMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Matrices are not just arrays of numbers; they represent linear transformations between vector spaces. Given a matrix A, the mapping T(x) = A x is linear, meaning it preserves addition and scalar multiplication. This viewpoint connects algebra with geometry: a matrix can rotate, scale, shear, reflect, or project vectors. The columns of the matrix are the images of the standard basis vectors, and the transformation is fully determined by its action on these basis vectors. Understanding matrices as transformations allows us to interpret operations like composition (matrix multiplication) and invertibility (reversibility). This perspective is fundamental in computer graphics, robotics, and physics, where we manipulate objects in space using transformation matrices.

Matrices are not only tables of numbers. They can also represent linear transformations.

If:

  A = [2  0]
      [0  3]

then:

  T(x, y) = (2x, 3y)

This transformation stretches the x-direction by 2 and the y-direction by 3.

Therefore:

  T(x) = A x

provides a connection between matrices and geometry.

────────────────────────────────────────────────────────────────────────────────

The geometric vocabulary

Every matrix A of size m×n defines a linear map T: ℝⁿ → ℝᵐ. The map's
behaviour is described by a handful of geometric and algebraic notions:

  • Image of a vector x:      T(x) = A x
  • Image of the whole space: Col(A), the column space
  • Kernel:                   Nul(A), the set of x with A x = 0
  • Injective:                T(x) = T(y) implies x = y (trivial kernel)
  • Surjective:               every b in ℝᵐ is some A x
  • Invertible:               injective and surjective (square A)
  • Rank:                     dimension of the image

Each of these is a fact about the matrix A, but the transformation view
makes them intuitive.

────────────────────────────────────────────────────────────────────────────────

Composition and multiplication

If S(x) = B x and T(x) = A x, then the composition T ∘ S (S first, then
T) has matrix:

  T(S(x)) = A(B x) = (A B) x

So matrix multiplication corresponds exactly to composition of linear
maps. This is the deepest reason the row-by-column rule is defined the
way it is, and why the order of multiplication matters: A(B x) applies
B first then A, which is not the same as applying A first then B.

────────────────────────────────────────────────────────────────────────────────

The columns as basis images

If e₁, ..., eₙ are the standard basis vectors of ℝⁿ, then:

  A eⱼ = j-th column of A

So the j-th column of A is the image of the j-th standard basis vector.
This means that knowing the columns of A is equivalent to knowing the
action of the transformation on the entire space, because every vector
is a linear combination of the basis vectors and the map is linear.

────────────────────────────────────────────────────────────────────────────────

The determinant as a volume scale

For a square matrix A, the determinant gives the volume scaling factor
of T(x) = A x. Geometrically:

  • |det(A)| = volume of the image of the unit hypercube
  • det(A) > 0: orientation preserved
  • det(A) < 0: orientation flipped
  • det(A) = 0: the map collapses space into a lower-dimensional subset

This is why det(A) ≠ 0 is equivalent to invertibility: only a
transformation that does not collapse volume can be undone.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

36. MATRIX AND VECTOR RELATIONSHIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Vectors can be seen as special cases of matrices: a column vector is an n×1 matrix, and a row vector is a 1×n matrix. This unifies the concepts of vectors and matrices and allows us to use matrix multiplication to transform vectors. The product A x computes a linear combination of the columns of A, where the coefficients are the components of x. This perspective is central to many applications: in machine learning, a dataset is often a matrix where each row is a feature vector; in physics, a force vector is multiplied by a rotation matrix to change coordinates. Understanding the matrix-vector product is key to interpreting how matrices act on data and how systems of equations are solved.

A vector can be represented as a column matrix:

  x = [x₁]
      [x₂]
      [⋮ ]
      [xₙ]

When a matrix multiplies a vector, A x, the matrix transforms the vector.

Example:

  A = [1  2]    x = [2]
      [3  4]        [1]

Then:

  A x = [1(2) + 2(1)] = [4]
        [3(2) + 4(1)]   [10]

Therefore:

  A x = [4 ]
        [10]

────────────────────────────────────────────────────────────────────────────────

The general formula

For A (m×n) and x (n×1):

  (A x)ᵢ = Σⱼ aᵢⱼ xⱼ

So (A x)ᵢ is the dot product of row i of A with x. This is the row
picture (see section 37).

────────────────────────────────────────────────────────────────────────────────

Dimension rules

  • A (m×n) times x (n×1) gives a vector of size m×1
  • The output vector has the same size as the number of rows of A
  • Dimension mismatch (n ≠ length of x) is a common error to check
    immediately

────────────────────────────────────────────────────────────────────────────────

The matrix-vector product as a linear combination

There are two equivalent readings of A x:

  1. Row picture:  each component is a dot product of a row with x
  2. Column picture: A x is a linear combination of the columns of A,
     with coefficients given by the entries of x

For the example above:

  Column picture:
    [1] [2]       [2]   [2]       [4]
    [3][1] = 1·[3] + 2·[4] = [10]

  Row picture:
    (row 1) · x = [1 2] · [2 1]ᵀ = 1·2 + 2·1 = 4
    (row 2) · x = [3 4] · [2 1]ᵀ = 3·2 + 4·1 = 10

Both give the same answer, as they must. The column picture is often
more useful for interpretation, the row picture for computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

37. THE COLUMN PICTURE AND THE ROW PICTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The matrix A can be viewed from two complementary perspectives, and understanding both is essential to reading linear algebra fluently.

────────────────────────────────────────────────────────────────────────────────

The row picture

Each row of A is a vector in ℝⁿ. The equation A x = b, viewed row by
row, is a system of m equations, one per row:

  (row i of A) · x = bᵢ

Each equation defines a hyperplane in ℝⁿ. Solving A x = b means
finding points where all m hyperplanes intersect simultaneously. This
is the familiar "intersection of lines" picture, generalized to n
dimensions.

────────────────────────────────────────────────────────────────────────────────

The column picture

Each column of A is a vector in ℝᵐ. The equation A x = b asks:

  Is b a linear combination of the columns of A?
  If so, with what coefficients?

The coefficients are exactly the entries of x. So A x = b means:

  x₁ (col 1) + x₂ (col 2) + ... + xₙ (col n) = b

Solving means finding the coefficients that produce b. The set of all
possible b is the column space, and b must lie in it for a solution
to exist.

────────────────────────────────────────────────────────────────────────────────

Why both views matter

The column picture connects directly to:

  • The column space (Col(A))
  • Rank (dimension of Col(A))
  • Least squares (projecting b onto Col(A))
  • Invertibility (columns independent ⟺ full column rank)

The row picture connects directly to:

  • Gaussian elimination (row operations)
  • Consistency (rank(A) vs rank([A|b]))
  • The geometric interpretation of equations as hyperplanes

Most linear algebra problems are easier from one view than the other,
and fluency means switching between them as needed.

────────────────────────────────────────────────────────────────────────────────

A concrete illustration

  A x = b with A = [1  2], b = [5]
                    [3  4]      [11]

Row picture: solve the two equations

  x₁ + 2x₂ = 5
  3x₁ + 4x₂ = 11

This is the intersection of two lines in ℝ².

Column picture: find x₁, x₂ such that

  x₁ [1] + x₂ [2] = [5]
     [3]       [4]   [11]

This is: express [5, 11]ᵀ as a combination of [1, 3]ᵀ and [2, 4]ᵀ.

Both views agree on the solution:

  x = [1]
      [2]

Since 1·[1,3] + 2·[2,4] = [1+4, 3+8] = [5, 11]. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

38. TRACE OF A MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The trace of a square matrix A, written tr(A), is the sum of its diagonal entries:

  tr(A) = Σᵢ aᵢᵢ

Example:

  A = [1  2  3]
      [4  5  6]
      [7  8  9]

  tr(A) = 1 + 5 + 9 = 15

────────────────────────────────────────────────────────────────────────────────

Properties of the trace

  tr(A + B)   = tr(A) + tr(B)
  tr(c A)     = c tr(A)
  tr(Aᵀ)      = tr(A)
  tr(A B)     = tr(B A)         (for compatible square matrices)
  tr(P⁻¹ A P) = tr(A)           (similarity invariance)

The cyclic property tr(AB) = tr(BA) is the most useful. It implies
that the trace of a product of several matrices is invariant under
cyclic permutations:

  tr(A B C) = tr(B C A) = tr(C A B)

but NOT under arbitrary reordering. This cyclicity is behind many
identities involving traces.

────────────────────────────────────────────────────────────────────────────────

Trace and eigenvalues

The trace equals the sum of the eigenvalues (counted with multiplicity):

  tr(A) = λ₁ + λ₂ + ... + λₙ

Together with det(A) = λ₁ λ₂ ... λₙ, this gives the first two
coefficients of the characteristic polynomial:

  p(λ) = λⁿ - tr(A) λⁿ⁻¹ + ... + (-1)ⁿ det(A)

This connection is why the trace is invariant under similarity: similar
matrices have the same eigenvalues, so they have the same trace.

────────────────────────────────────────────────────────────────────────────────

Why the trace is useful

  • It provides a scalar summary of a matrix without changing under
    similarity, making it a natural invariant
  • It appears in derivatives (the derivative of tr(A X) with respect to
    X is Aᵀ) and is central to matrix calculus
  • It is used in statistics (the trace of a covariance matrix is the
    total variance)
  • In machine learning, trace norms and trace regularizers appear in
    many losses and penalties
  • In quantum mechanics, the trace of a density matrix is 1, encoding
    probability conservation

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

39. BLOCK MATRICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A block matrix is a matrix partitioned into rectangular submatrices, called blocks. Partitioning is written with horizontal and vertical lines:

  A = [ A₁₁ | A₁₂ ]
      [------+------]
      [ A₂₁ | A₂₂ ]

where each Aᵢⱼ is itself a matrix. Block matrices allow large problems
to be decomposed into smaller ones, and many algorithms are organized
in blocks (that is exactly how modern matrix libraries achieve speed).

────────────────────────────────────────────────────────────────────────────────

Block multiplication

If the block sizes are compatible, block matrix multiplication works
just like ordinary matrix multiplication, treating each block as a
single entry:

  [A₁₁ A₁₂] [B₁₁ B₁₂]   [A₁₁B₁₁ + A₁₂B₂₁    A₁₁B₁₂ + A₁₂B₂₂]
  [A₂₁ A₂₂] [B₂₁ B₂₂] = [A₂₁B₁₁ + A₂₂B₂₁    A₂₁B₁₂ + A₂₂B₂₂]

The requirement is that the block column sizes of the left matrix
match the block row sizes of the right matrix. This is the same
compatibility rule as ordinary multiplication, lifted to blocks.

────────────────────────────────────────────────────────────────────────────────

Block diagonal matrices

A block diagonal matrix has the form:

  A = [A₁  0   0 ]
      [0   A₂  0 ]
      [0   0   A₃]

Its properties:

  • det(A) = det(A₁) det(A₂) det(A₃)
  • rank(A) = rank(A₁) + rank(A₂) + rank(A₃)
  • A⁻¹ = diag(A₁⁻¹, A₂⁻¹, A₃⁻¹)
  • Powers act block by block: Aᵏ = diag(A₁ᵏ, A₂ᵏ, A₃ᵏ)

Many factorization algorithms reduce a general matrix to a block
diagonal form (or triangular block form) as an intermediate step.

────────────────────────────────────────────────────────────────────────────────

Solving block triangular systems

If A is block upper triangular:

  A = [A₁₁  A₁₂]
      [0    A₂₂]

then solving A x = b reduces to two smaller systems:

  First:   A₂₂ x₂ = b₂           (bottom block)
  Then:    A₁₁ x₁ = b₁ - A₁₂ x₂  (top block)

This is the block analogue of back substitution and is used in
structured algorithms for control systems, PDEs, and optimization.

────────────────────────────────────────────────────────────────────────────────

Block matrices in practice

  • Numerical libraries process matrices in "tiles" or "blocks" of
    roughly 64×64 entries to exploit cache locality and SIMD instructions
  • The Schur complement, which appears in solving partitioned systems,
    is a block-matrix construction
  • Finite element assembly produces block-sparse systems where most
    blocks are zero, enabling huge speedups
  • Graph adjacency matrices are often block-structured (e.g., bipartite
    graphs split into two diagonal blocks of zeros)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

40. MATRIX NORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A matrix norm is a function that assigns a non-negative scalar to a matrix, measuring its "size" in a way compatible with the matrix operations. The basic axioms are:

  ||A|| ≥ 0, with ||A|| = 0 iff A = 0
  ||c A|| = |c| ||A||
  ||A + B|| ≤ ||A|| + ||B||        (triangle inequality)
  ||A B|| ≤ ||A|| ||B||            (submultiplicativity)

The submultiplicativity axiom is what makes a matrix norm useful for
analysis: it says the norm of a product is controlled by the norms of
the factors.

────────────────────────────────────────────────────────────────────────────────

Common matrix norms

  Frobenius norm:   ||A||_F = sqrt(Σᵢⱼ aᵢⱼ²)
                    (the Euclidean norm of the vectorised matrix)

  1-norm:           ||A||₁ = max over columns j of Σᵢ |aᵢⱼ|
                    (maximum absolute column sum)

  ∞-norm:           ||A||_∞ = max over rows i of Σⱼ |aᵢⱼ|
                    (maximum absolute row sum)

  2-norm (spectral):||A||₂ = largest singular value of A
                    (the largest singular value σ_max)

────────────────────────────────────────────────────────────────────────────────

Interpretation

  • The 1-norm measures how much the transformation can stretch a unit
    1-ball (the set of vectors with ||x||₁ = 1)
  • The ∞-norm measures how much it can stretch a unit ∞-ball (a cube)
  • The 2-norm measures how much it can stretch a unit Euclidean ball
    (a sphere)
  • The Frobenius norm is the Euclidean distance in the space of
    matrices, useful for measuring the "difference" between matrices

────────────────────────────────────────────────────────────────────────────────

Why matrix norms matter

  • Conditioning: the condition number κ(A) = ||A|| ||A⁻¹|| measures how
    sensitive the solution of A x = b is to perturbations in b; using
    the 2-norm gives the ratio σ_max/σ_min of singular values
  • Convergence: iterative algorithms often require ||A|| < 1 for the
    iteration to converge
  • Regularization: many optimization problems add a norm penalty such
    as λ ||x||₂² (ridge) or λ ||x||₁ (lasso) to control the solution
  • Error analysis: the norm of a residual tells you how accurate a
    numerical solution is

────────────────────────────────────────────────────────────────────────────────

A concrete example

  A = [3   4]
      [0   0]

  ||A||_F = sqrt(9 + 16 + 0 + 0) = 5
  ||A||₁  = max(col 1 sum, col 2 sum) = max(3, 4) = 4
  ||A||_∞ = max(row 1 sum, row 2 sum) = max(7, 0) = 7
  ||A||₂  = largest singular value of A = 5

Different norms give different numbers, and which one is useful depends
on the context. The 2-norm is the most geometric; the 1-norm and ∞-norm
are the easiest to compute and bound.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

41. MATRICES AND EIGENVALUES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Eigenvalues and eigenvectors are fundamental properties of square matrices. An eigenvector v of a matrix A is a nonzero vector that, when transformed by A, is only scaled by a scalar λ (the eigenvalue): A v = λ v. This equation means that the direction of v is unchanged by the transformation. Eigenvalues and eigenvectors are critical in many applications: they determine the stability of dynamical systems, they are used in principal component analysis to reduce dimensionality, they appear in the solution of differential equations, and they form the basis of spectral graph theory. The set of eigenvalues is called the spectrum, and it provides deep insight into the matrix's behaviour, such as whether it is invertible (zero not in spectrum) and its rate of growth (spectral radius).

Matrices also play an important role in eigenvalues and eigenvectors.

An eigenvector v of a matrix A satisfies:

  A v = λ v

where λ is the eigenvalue.

This means that applying the matrix to an eigenvector changes its magnitude but does not change its fundamental direction.

Eigenvalues and eigenvectors are important in:
  • Differential equations
  • Physics
  • Data science
  • Machine learning
  • Stability analysis
  • Principal Component Analysis
  • Quantum mechanics

────────────────────────────────────────────────────────────────────────────────

How to find eigenvalues

Eigenvalues are the solutions of the characteristic equation:

  det(A - λ I) = 0

For a 2×2 matrix, this is a quadratic equation; for larger matrices, it
is a polynomial of degree n. Once the eigenvalues are found, the
eigenvectors are the nonzero solutions of the homogeneous system:

  (A - λ I) v = 0

────────────────────────────────────────────────────────────────────────────────

A complete 2×2 example

  A = [3  1]
      [0  2]

Characteristic polynomial:

  det(A - λI) = det [3-λ  1]  = (3-λ)(2-λ)
                   [ 0  2-λ]

Setting to zero gives λ₁ = 3, λ₂ = 2.

Eigenvector for λ = 3:

  (A - 3I) v = [0  1] v = 0  ⟹  v₂ = 0  ⟹  v = [1]
               [0 -1]                           [0]

Eigenvector for λ = 2:

  (A - 2I) v = [1  1] v = 0  ⟹  v₁ + v₂ = 0  ⟹  v = [1]
               [0  0]                               [-1]

So the eigenpairs are (3, [1, 0]ᵀ) and (2, [1, -1]ᵀ).

────────────────────────────────────────────────────────────────────────────────

Why eigenvalues matter

  • Stability: in x(t) = e^{A t} x₀ (a linear dynamical system), the
    eigenvalues determine whether solutions grow or decay
  • Powers: Aᵏ becomes trivial in the eigenbasis: it acts as λᵏ
  • Determinant: det(A) = product of eigenvalues (so det = 0 iff zero
    is an eigenvalue)
  • Trace: tr(A) = sum of eigenvalues
  • Rank: rank(A) equals the number of nonzero eigenvalues counted with
    multiplicity (for diagonalizable matrices)
  • Symmetric matrices: all eigenvalues are real (spectral theorem)
  • Orthogonal matrices: all eigenvalues have absolute value 1 (they
    lie on the unit circle in the complex plane)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

42. MATRICES AND DIAGONALIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Diagonalisation is the process of expressing a square matrix A as A = P D P⁻¹, where D is a diagonal matrix and P is an invertible matrix whose columns are eigenvectors of A. This decomposition is possible only if A has a complete set of linearly independent eigenvectors. Diagonalisation simplifies many computations: powers of A become Aᵏ = P Dᵏ P⁻¹, and functions of A (like the exponential) can be computed easily. It also reveals the eigenstructure of the transformation, showing the independent scaling factors along the eigenvectors. Diagonalisation is a cornerstone of linear algebra and is used in solving systems of differential equations, in statistical analysis (e.g., PCA), and in many numerical algorithms.

Some matrices can be expressed in the form:

  A = P D P⁻¹

where D is a diagonal matrix.

This process is called diagonalization.

Diagonal matrices are much easier to work with than general matrices, which is why diagonalization is useful for simplifying matrix powers and many other calculations.

────────────────────────────────────────────────────────────────────────────────

When is A diagonalizable?

A is diagonalizable iff it has n linearly independent eigenvectors (for
an n×n matrix). In particular:

  • Matrices with n distinct eigenvalues are always diagonalizable
  • Symmetric matrices are always diagonalizable (by an orthogonal P)
  • Repeated eigenvalues may or may not yield diagonalizability; it
    depends on whether the eigenvectors span the full space
  • A non-diagonalizable matrix is called defective; the Jordan canonical
    form is the next best thing

────────────────────────────────────────────────────────────────────────────────

Worked example

  A = [3  1]
      [0  2]

From the previous section, the eigenpairs are (3, [1, 0]ᵀ) and
(2, [1, -1]ᵀ). So:

  P = [1   1]      D = [3  0]
      [0  -1]          [0  2]

Check:

  P D P⁻¹ = A

Then powers are easy:

  A⁵ = P D⁵ P⁻¹

where D⁵ = diag(3⁵, 2⁵) = diag(243, 32). Computing A⁵ directly by
multiplication would require five matrix products; computing it this
way requires only diagonal powers and two multiplications.

────────────────────────────────────────────────────────────────────────────────

The spectral theorem for symmetric matrices

For symmetric matrices, diagonalization is especially clean:

  A = Q D Qᵀ

where Q is orthogonal (Qᵀ = Q⁻¹). This means A can be written as a
weighted sum of rank-1 projections:

  A = λ₁ q₁ q₁ᵀ + λ₂ q₂ q₂ᵀ + ... + λₙ qₙ qₙᵀ

This is the form used in PCA: the covariance matrix's eigendecomposition
gives principal directions and variance magnitudes. It is also the form
behind many kernel methods in machine learning.

────────────────────────────────────────────────────────────────────────────────

The many uses of diagonalization

  • Powers: Aᵏ = P Dᵏ P⁻¹ (cheap once you have the factorization)
  • Exponentials: e^A = P e^D P⁻¹ (diagonal exponential is entrywise)
  • Differential equations: x' = A x is solved by x(t) = e^{A t} x₀
  • Positive definiteness: symmetric A is positive definite iff all
    eigenvalues are positive
  • Stability: eigenvalues with negative real part ⟹ decaying solutions
  • Conditional numbers: κ(A) ≈ |λ_max| / |λ_min| (for symmetric A)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

43. APPLICATIONS OF MATRICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Matrices are ubiquitous in modern science and engineering. They are used to solve systems of equations, model physical systems, compress data, and enable machine learning. In computer graphics, matrices represent rotations, translations, and perspective projections. In robotics, they describe the position and orientation of links. In image processing, an image is a matrix of pixel intensities; operations like filters and transformations are matrix operations. In statistics, covariance matrices describe relationships between variables. In machine learning, weight matrices in neural networks store learned parameters. The versatility of matrices comes from their ability to represent linear relations compactly and to enable fast computation using linear algebra libraries. Almost every field that uses quantitative data or mathematical models relies on matrices.

Matrices are used in many fields.

Computer Graphics
  • Rotation, scaling, reflection, projection
  • Translation using homogeneous coordinates
  • Transforming images and 3D objects efficiently

Computer Science
  • Algorithms, graphs, image processing
  • Artificial intelligence and computer vision

Machine Learning
  • Data represented as matrices
  • Large numbers of matrix operations during training and prediction

Engineering
  • Modeling forces, circuits, structures
  • Control systems and physical systems

Economics
  • Representing relationships between industries
  • Resources, prices, and economic variables

Statistics
  • Covariance matrices, regression
  • Data analysis and multivariate statistics

Robotics
  • Describing position, orientation, and movement of robotic components

Image Processing
  • Digital image as a matrix of pixel values

────────────────────────────────────────────────────────────────────────────────

A short "which tool" guide

  Problem                                    Tool
  ───────────────────────────────────────────────────────────────────
  Solve A x = b (one system)                 LU factorization
  Solve many systems with the same A         LU factorization, reused
  Overdetermined system (least squares)      QR or SVD
  Rank-deficient system                      SVD, pseudoinverse
  Symmetric positive definite system         Cholesky
  Find eigenvalues                           QR algorithm, power iteration
  Compress data, find directions             SVD (PCA)
  Change coordinate systems                  Change-of-basis matrix
  Analyze stability                          Eigenvalues
  Compute uncertainty propagation            Covariance matrices, condition numbers

The choice of tool is often the difference between a fast, stable
answer and a slow or inaccurate one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

44. IMPORTANT MATRIX CONCEPTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To become proficient in matrices, one must master a set of core concepts that are frequently used throughout linear algebra. These include the dimensions and types of matrices, the basic operations (addition, subtraction, scalar multiplication, and multiplication), the transpose, the determinant, the inverse, and the rank. Additionally, understanding how matrices relate to linear transformations, systems of equations, and eigenvalues is essential. These concepts are interconnected: for example, the determinant determines invertibility, which in turn determines whether a system has a unique solution. The rank reveals the dimension of the column space, which is related to the number of independent equations. A solid grasp of these fundamentals enables you to tackle more advanced topics like matrix decompositions, numerical methods, and applications in data science and engineering.

When studying matrices, it is important to understand the following concepts:

  • Matrix Dimensions
  • Matrix Addition
  • Scalar Multiplication
  • Matrix Multiplication
  • Transpose
  • Determinant
  • Inverse
  • Rank
  • Row Reduction
  • Matrix Factorization
  • Linear Transformations
  • Eigenvalues and Eigenvectors

These concepts form the foundation for more advanced topics in Linear Algebra.

────────────────────────────────────────────────────────────────────────────────

How the concepts connect

A useful map of the relationships:

  Dimensions ── determine compatibility of operations
      │
      ▼
  Operations (add, multiply, transpose, inverse)
      │
      ▼
  Structure (rank, determinant, null space, column space)
      │
      ▼
  Transformation view (linear maps, composition, invertibility)
      │
      ▼
  Spectral theory (eigenvalues, diagonalization)
      │
      ▼
  Applications (least squares, differential equations, PCA, ...)

Each layer rests on the ones above it. Weakness in any layer tends to
show up as confusion in the next.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

45. COMMON PITFALLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A small number of mistakes recur frequently when working with matrices. Knowing them in advance saves a lot of debugging.

  1. Forgetting the order of multiplication

     AB and BA are generally different. When a formula comes from
     composition of maps, the rightmost matrix acts first. Swap the
     order and the answer changes.

  2. Using binomial identities without commutativity

     (A + B)² = A² + AB + BA + B², not A² + 2AB + B². The
     simplification only works if A and B commute.

  3. Assuming AB = 0 means A = 0 or B = 0

     There are non-zero matrices that multiply to zero. This is one of
     the biggest differences between matrix algebra and scalar algebra.

  4. Confusing the transpose of a product

     (AB)ᵀ = BᵀAᵀ, not AᵀBᵀ. Reversal is mandatory.

  5. Confusing the inverse of a product

     (AB)⁻¹ = B⁻¹A⁻¹, not A⁻¹B⁻¹. Again, reversal is mandatory.

  6. Multiplying entries element-wise when matrix multiplication is meant

     The matrix product AB is row-by-column, not element-by-element.
     Element-wise multiplication has its own name (Hadamard product,
     often written A ⊙ B) and is a different operation.

  7. Adding matrices of different sizes

     This is undefined. Many bugs come from accidentally mixing sizes
     without checking.

  8. Treating det(A + B) as det(A) + det(B)

     Determinants are not additive. det(A + B) is a complicated
     function of the entries of both matrices.

  9. Computing the inverse when you only need to solve

     In numerical code, form LU (or QR) and solve directly. Explicit
     inverses are slower and less accurate.

  10. Forgetting that rank(A) = rank(Aᵀ) but Col(A) ≠ Col(Aᵀ)

      The column space of A lives in the codomain space, while the
      column space of Aᵀ lives in the domain space. They are spaces of
      the same dimension (the rank) but generally different subspaces.

  11. Confusing the trace and the determinant

      Trace is the sum of diagonal entries (also the sum of eigenvalues).
      Determinant is the product of eigenvalues (also the volume scale).
      Both are invariant under similarity but they encode different
      information.

  12. Using a formula that requires full rank without checking

      Many theorems assume the matrix is invertible. If it is rank
      deficient, those theorems do not apply and the results are
      meaningless. Always check invertibility before applying an
      inverse-based formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In summary, a Matrix is a rectangular arrangement of numbers, symbols, or expressions organized into rows and columns.

A matrix can be used to represent mathematical information and perform operations efficiently.

Example:

  A = [1  2]
      [3  4]

is a 2×2 matrix.

Matrices can be:
  • Added and subtracted
  • Multiplied by scalars
  • Multiplied by other matrices
  • Transposed
  • Inverted, when possible
  • Reduced using row operations
  • Used to calculate determinants
  • Used to represent linear transformations
  • Used to solve systems of equations
  • Used to study eigenvalues and eigenvectors

Common Matrix Types:

  • Row Matrix:   1 × n
  • Column Matrix: m × 1
  • Square Matrix: m = n
  • Zero Matrix:  all entries are 0
  • Identity Matrix: I (diagonal entries = 1)
  • Diagonal Matrix: non-diagonal entries = 0
  • Scalar Matrix: diagonal entries all equal
  • Upper Triangular: zeros below diagonal
  • Lower Triangular: zeros above diagonal
  • Symmetric Matrix: Aᵀ = A
  • Skew-Symmetric Matrix: Aᵀ = -A
  • Orthogonal Matrix: QᵀQ = I
  • Idempotent Matrix: P² = P
  • Nilpotent Matrix: Nᵏ = 0
  • Involutory Matrix: A² = I

Key Formulas:

  • Determinant 2×2:        det([a b; c d]) = ad - bc
  • Determinant 3×3:        expansion along a row or column
  • Inverse 2×2:            A⁻¹ = (1/det) [d -b; -c a]
  • Product rule:           (AB)ᵀ = Bᵀ Aᵀ and (AB)⁻¹ = B⁻¹ A⁻¹
  • Matrix multiplication:  (AB)ᵢⱼ = Σₖ Aᵢₖ Bₖⱼ
  • Rank-Nullity:           rank(A) + nullity(A) = n
  • Trace:                  tr(A) = Σᵢ aᵢᵢ = Σᵢ λᵢ
  • Determinant:            det(A) = Πᵢ λᵢ
  • Invertibility:          A invertible ⟺ det(A) ≠ 0 ⟺ rank(A) = n

Key Theorems:

  • Invertible matrix theorem: many equivalent conditions
  • Rank-Nullity: dim(Col) + dim(Nul) = n
  • Spectral theorem: symmetric A = Q D Qᵀ with Q orthogonal
  • det(AB) = det(A) det(B)
  • tr(AB) = tr(BA)

The key idea to remember:

  A matrix is more than just an arrangement of numbers; it is a powerful mathematical tool for representing data, solving systems of equations, and describing transformations between vector spaces.

Matrices form one of the central foundations of Linear Algebra and connect directly to vectors, systems of equations, linear transformations, determinants, inverses, LU Decomposition, eigenvalues, diagonalization, least squares, and many real-world applications.
  `,
  examples: [
    "Matrix addition: A + B = [[1+5,2+6],[3+7,4+8]] = [[6,8],[10,12]]",
    "Scalar multiplication: 3A = [[3,6],[9,12]]",
    "Matrix multiplication: [[1,2],[3,4]] × [[5,6],[7,8]] = [[19,22],[43,50]]",
    "Transpose: Aᵀ = [[1,4],[2,5],[3,6]] for A = [[1,2,3],[4,5,6]]",
    "Symmetric matrix: A = [[1,2,3],[2,4,5],[3,5,6]]",
    "Determinant: det([[2,3],[1,4]]) = 5",
    "Inverse: A⁻¹ = [[2,-1],[-3,2]] for A = [[2,1],[3,2]]",
    "Rank: rank([[1,2],[2,4]]) = 1",
    "Identity matrix: I₂ = [[1,0],[0,1]]",
    "Zero matrix: 0 = [[0,0],[0,0]]",
    "Diagonal matrix: [[2,0,0],[0,5,0],[0,0,7]]",
    "Upper triangular: [[2,3,4],[0,5,6],[0,0,7]]",
    "Lower triangular: [[2,0,0],[3,5,0],[4,6,7]]",
    "Multiply 2x2 matrices",
    "Identify an example of a symmetric matrix.",
    "Skew-symmetric example: [[0,2,-3],[-2,0,1],[3,-1,0]]",
    "Orthogonal example: Q = [[cos θ,-sin θ],[sin θ,cos θ]]",
    "Idempotent example: P = [[1,0],[0,0]], P² = P",
    "Involutory example: A = [[0,1],[1,0]], A² = I",
    "Non-commutativity: AB ≠ BA for A=[[1,2],[3,4]], B=[[0,1],[1,0]]",
    "(AB)ᵀ = BᵀAᵀ, order reverses",
    "(AB)⁻¹ = B⁻¹A⁻¹, order reverses",
    "det(AB) = det(A)·det(B), det(A+B) ≠ det(A)+det(B)",
    "tr(AB) = tr(BA), trace is cyclically invariant",
    "A invertible ⟺ det(A) ≠ 0 ⟺ rank(A) = n",
    "Rank-Nullity: rank(A) + nullity(A) = n",
    "Column picture: A x = linear combination of columns of A",
    "Row picture: A x = b is m intersecting hyperplanes",
    "Block matrix multiplication treats blocks as entries",
    "Frobenius norm: ||A||_F = sqrt(Σ aᵢⱼ²)",
    "2-norm = largest singular value of A",
    "Common pitfalls: (A+B)² ≠ A²+2AB+B² unless A,B commute",
  ],
};

export default topic;