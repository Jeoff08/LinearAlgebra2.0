const topic = {
  id: "diagonalization",
  title: "Diagonalization",
  summary:
    "Diagonalizable matrices, eigenbasis, similarity transforms and applications to matrix powers.",
  details: `
Diagonalization is an important concept in Linear Algebra that involves rewriting a square matrix as a product of three matrices, where the middle matrix is a diagonal matrix. The main purpose of diagonalization is to transform a complicated matrix into a simpler form that is much easier to analyze and calculate with. This simplification is achieved by changing the coordinate system to one that aligns with the matrix's natural directions its eigenvectors. In this new coordinate system, the matrix acts independently on each coordinate direction, scaling each one by its corresponding eigenvalue. This decoupling makes many computations, such as raising the matrix to high powers or computing exponentials, drastically simpler. Diagonalization is not just a theoretical tool; it has profound practical applications in differential equations, dynamical systems, quantum mechanics, and data science, where it enables efficient analysis and computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THE CENTRAL IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A is diagonalizable ⟺ A = P D P⁻¹ for some invertible P and diagonal D. There are four equivalent ways to say the same thing:

  1. A has n linearly independent eigenvectors (they are the columns of P).
  2. A has an EIGENBASIS a basis of the space consisting entirely of eigenvectors.
  3. For every eigenvalue, geometric multiplicity = algebraic multiplicity.
  4. A is similar to a diagonal matrix.

The single most useful identity to remember is the equivalent form of A = P D P⁻¹:

  A P = P D

Read column by column this says:  A vᵢ = λᵢ vᵢ for every i.

That is the whole theorem in one line multiplying P on the right by D scales each column i of P by λᵢ, so AP = PD holds precisely when the columns of P are eigenvectors of A and D's diagonal entries are the matching eigenvalues. The ORDER MATTERS: column i of P must correspond to the (i, i) entry of D. Permuting the eigenvalues on the diagonal and the eigenvectors in P simultaneously gives the same A.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF DIAGONALIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A matrix A is said to be diagonalizable if it can be written as A = P D P⁻¹, where P is an invertible matrix whose columns are linearly independent eigenvectors of A, and D is a diagonal matrix containing the corresponding eigenvalues. This decomposition is a special case of a similarity transformation, meaning that A and D represent the same linear transformation but in different bases. The matrix P serves as a change-of-basis matrix, and D is the representation of the same transformation in the eigenvector basis. The existence of such a decomposition is not guaranteed for every matrix; it requires that the matrix has a full set of linearly independent eigenvectors, which is equivalent to the geometric multiplicity of each eigenvalue equalling its algebraic multiplicity. When a matrix is diagonalizable, its behaviour becomes transparent: it simply scales each eigenvector direction independently.

The derivation, three lines. Assume Avᵢ = λᵢvᵢ for i = 1,…,n, and let P = [v₁ … vₙ], D = diag(λ₁,…,λₙ). Then:

  A P = [A v₁  A v₂  …  A vₙ]        (multiply column by column)
      = [λ₁ v₁  λ₂ v₂  …  λₙ vₙ]
      = P D                            (D scales column i by λᵢ)

If the vᵢ are independent, P is invertible, so multiply on the right by P⁻¹:

  A = P D P⁻¹

That is the entire proof. Everything else in this topic is a consequence.

What is NOT unique:
  • The ORDER of the columns of P (any permutation, with D permuted the same way).
  • The SCALING of each eigenvector (any nonzero multiple is still an eigenvector; P changes, D unchanged).
  • Which SPECIFIC eigenvectors are chosen, when an eigenspace is > 1-dimensional any basis of the eigenspace works.
What IS unique:
  • The set of eigenvalues on the diagonal of D (as a multiset) they are the roots of the characteristic polynomial.
  • The number of times each appears (algebraic multiplicity).
  • Whether A is diagonalizable at all.

A matrix A is said to be diagonalizable if it can be written as:

  A = P D P⁻¹

where:
  • A is the original square matrix
  • P is an invertible matrix whose columns are eigenvectors of A
  • D is a diagonal matrix containing the corresponding eigenvalues
  • P⁻¹ is the inverse of P

The important idea is that diagonalization changes the representation of a matrix into a simpler coordinate system.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHAT IS A DIAGONAL MATRIX?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A diagonal matrix is a square matrix in which all entries outside the main diagonal are zero. This simple structure makes diagonal matrices exceptionally easy to work with. Multiplication of two diagonal matrices is performed element-wise on the diagonal, and powers of a diagonal matrix are obtained by raising each diagonal entry to the desired power independently. This means that functions of diagonal matrices, such as exponentials or polynomials, can be computed by applying the function to each diagonal entry individually. The determinant of a diagonal matrix is simply the product of its diagonal entries, and it is invertible if and only if all diagonal entries are nonzero. Because of these properties, diagonal matrices serve as the "gold standard" of simplicity in matrix analysis.

The full list of diagonal-matrix shortcuts:

  MULTIPLICATION   diag(a₁,…,aₙ) · diag(b₁,…,bₙ) = diag(a₁b₁, …, aₙbₙ)
  POWERS           diag(a₁,…,aₙ)^k = diag(a₁^k, …, aₙ^k)
  ANY FUNCTION     f(diag(a₁,…,aₙ)) = diag(f(a₁), …, f(aₙ))
                   e.g. exp(D), sin(D), D + cI, D⁻¹, p(D) for any polynomial p
  DETERMINANT      det(D) = a₁ a₂ ⋯ aₙ
  TRACE            tr(D) = a₁ + a₂ + ⋯ + aₙ
  INVERTIBLE       ⟺ every aᵢ ≠ 0, and D⁻¹ = diag(1/a₁, …, 1/aₙ)
  EIGENVALUES      are just the diagonal entries themselves
  COMMUTATION      diagonal matrices all commute with each other

Commutativity is the "decoupling" property that makes diagonalization valuable: in the diagonal basis, all the different directions are independent, so the components of the dynamics evolve separately. A non-diagonal A generally has non-commuting components and its coordinates are entangled.

A diagonal matrix is a square matrix in which all entries outside the main diagonal are zero.

Example:

  D = [2  0  0]
      [0  5  0]
      [0  0  7]

Diagonal matrices are easy to work with because multiplication and powers are much simpler.

For example:

  D² = [2²  0   0  ] = [4  0  0]
       [0   5²  0  ]   [0 25  0]
       [0   0   7² ]   [0  0 49]

In general:

  Dⁿ = [λ₁ⁿ   0    ⋯    0  ]
       [ 0   λ₂ⁿ   ⋯    0  ]
       [ ⋮    ⋮    ⋱    ⋮  ]
       [ 0    0    ⋯   λₙⁿ ]

This simplicity is one of the main reasons diagonalization is useful.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONNECTION BETWEEN DIAGONALIZATION AND EIGENVALUES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Diagonalization is closely connected to eigenvalues and eigenvectors. The eigenvalues of A appear on the diagonal of D, and the eigenvectors of A form the columns of P. This is because the equation A v = λ v, which defines eigenvalues and eigenvectors, is precisely what allows us to diagonalize the matrix. When we apply A to an eigenvector, the result is simply a scalar multiple of that vector, meaning that the transformation acts independently on each eigenvector direction. If we have enough linearly independent eigenvectors to form a basis, we can express any vector as a combination of eigenvectors, and the transformation becomes diagonal in that basis.

The mechanism from the linear-transformation viewpoint: take any x and expand it in the eigenbasis, x = c₁v₁ + ⋯ + cₙvₙ = P c where c = P⁻¹x. Then

  A x = A(P c) = P D c = c₁λ₁v₁ + c₂λ₂v₂ + ⋯ + cₙλₙvₙ

The transformation READS the coordinates c = P⁻¹x in the eigenbasis, scales component i by λᵢ (that is D), and WRITES the result back in the standard basis (that is P). So A = P D P⁻¹ is literally:

  x  ──P⁻¹──▶  coordinates in eigenbasis  ──D──▶  scaled coordinates  ──P──▶  new vector

Reading that arrow diagram is the single fastest way to remember the order of the three matrices.

Diagonalization is closely connected to eigenvalues and eigenvectors.

An eigenvector v of a matrix A satisfies:

  A v = λ v

where λ is the corresponding eigenvalue.

  The eigenvectors are used to construct the matrix P.
  The eigenvalues are placed along the diagonal of D.

The basic process is:

  Matrix A → Eigenvalues → Eigenvectors → P → D

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EXAMPLE OF DIAGONALIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The process of diagonalization involves several systematic steps: finding the characteristic polynomial, solving for eigenvalues, determining the corresponding eigenvectors, assembling the eigenvector matrix P, and constructing the diagonal matrix D. This example demonstrates each step in detail. By working through a concrete case, we can see how the abstract theory translates into actual computation. The matrix chosen has distinct eigenvalues, which guarantees diagonalizability. The eigenvectors found form a basis, and the resulting diagonal matrix D contains the eigenvalues. Verifying the diagonalization by multiplying P D P⁻¹ confirms that the decomposition is correct.

Consider the matrix:

  A = [4  1]
      [2  3]

We want to determine whether A can be diagonalized.

────────────────────────────────────────────────────────────────────────────────

Step 1: Find the Eigenvalues

Eigenvalues are found using the characteristic equation:

  det(A - λI) = 0

First:

  A - λI = [4-λ   1  ]
           [ 2   3-λ]

Calculate the determinant:

  det(A - λI) = (4-λ)(3-λ) - (1)(2)
              = 12 - 4λ - 3λ + λ² - 2
              = λ² - 7λ + 10

Set equal to zero:

  λ² - 7λ + 10 = 0

Factoring gives:

  (λ - 5)(λ - 2) = 0

Therefore, the eigenvalues are:

  λ₁ = 5    and    λ₂ = 2

Sanity checks that cost nothing (and catch most arithmetic errors):

  tr(A) = 4 + 3 = 7    and    λ₁ + λ₂ = 5 + 2 = 7  ✓
  det(A) = 4·3 − 1·2 = 10    and    λ₁λ₂ = 5·2 = 10  ✓

Trace = sum of eigenvalues and det = product of eigenvalues always hold, and are the first things to check when the characteristic polynomial looks suspicious.

────────────────────────────────────────────────────────────────────────────────

Step 2: Find the Eigenvectors

For λ = 5:

  (A - 5I)v = 0

  [4-5    1  ] [x] = [0]
  [ 2   3-5 ] [y]   [0]

  [-1   1] [x] = [0]
  [ 2  -2] [y]   [0]

This gives: -x + y = 0, so y = x

Choose x = 1, y = 1

Therefore, one eigenvector is:

  v₁ = [1]
       [1]

For λ = 2:

  (A - 2I)v = 0

  [4-2   1  ] [x] = [0]
  [ 2   3-2 ] [y]   [0]

  [2   1] [x] = [0]
  [2   1] [y]   [0]

This gives: 2x + y = 0, so y = -2x

Choose x = 1, y = -2

Therefore, the second eigenvector is:

  v₂ = [ 1]
       [-2]

Note that the two rows of each (A − λI) are always dependent once λ is a genuine eigenvalue that is exactly what makes the determinant zero. So after reading off one row's equation you can (and should) confirm the other row gives the same relation. Two independent rows would mean λ was NOT an eigenvalue (a computation error).

────────────────────────────────────────────────────────────────────────────────

Step 3: Construct P

The columns of P are the eigenvectors:

  P = [1   1 ]
      [1  -2 ]

────────────────────────────────────────────────────────────────────────────────

Step 4: Construct D

The corresponding eigenvalues are placed on the main diagonal in the same order as their eigenvectors:

  D = [5  0]
      [0  2]

────────────────────────────────────────────────────────────────────────────────

Step 5: Verify the Diagonalization

Compute P⁻¹ explicitly:

  det(P) = (1)(−2) − (1)(1) = −3

  P⁻¹ = 1/(−3) · [−2  −1] = [ 2/3   1/3]
                  [−1   1]   [ 1/3  −1/3]

Now check P D P⁻¹:

  D P⁻¹ = [5  0] [ 2/3   1/3] = [10/3   5/3 ]
          [0  2] [ 1/3  −1/3]   [ 2/3  −2/3 ]

  P (D P⁻¹) = [1   1] [10/3   5/3 ] = [12/3   3/3 ] = [4  1]
              [1  −2] [ 2/3  −2/3]   [ 6/3  −9/3]   [2  3]

  = A  ✓

Therefore, the diagonalization is:

  A = P D P⁻¹

  [4  1] = [1   1 ] [5  0] [1   1 ]⁻¹
  [2  3]   [1  -2 ] [0  2] [1  -2 ]

The original matrix A = [4 1; 2 3] has been represented using the simpler diagonal matrix D = [5 0; 0 2].

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WHY IS DIAGONALIZATION USEFUL?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the biggest advantages of diagonalization is that it makes matrix powers much easier to calculate. Without diagonalization, computing Aⁿ for large n involves repeated multiplication, which is computationally expensive and error‑prone. With diagonalization, we simply compute Dⁿ by raising the diagonal entries to the n-th power, then multiply P Dⁿ P⁻¹. This method is not only faster but also provides insight into the long‑term behaviour of the matrix: the largest eigenvalue dominates as n grows. Similarly, matrix exponentials and other functions can be computed efficiently using diagonalization.

Why Aⁿ = P Dⁿ P⁻¹: multiply out the chain and the middle factors cancel,

  A² = (P D P⁻¹)(P D P⁻¹) = P D (P⁻¹ P) D P⁻¹ = P D² P⁻¹
  A³ = A²·A = (P D² P⁻¹)(P D P⁻¹) = P D³ P⁻¹
  ⋮
  Aⁿ = P Dⁿ P⁻¹

The cancellation telescopes because P⁻¹P = I. The same trick computes any function:

  exp(A) = P exp(D) P⁻¹       with   exp(D) = diag(e^{λ₁}, …, e^{λₙ})
  cos(A) = P cos(D) P⁻¹       with   cos(D) = diag(cos λ₁, …, cos λₙ)
  A⁻¹    = P D⁻¹ P⁻¹          with   D⁻¹ = diag(1/λ₁, …, 1/λₙ)   (requires all λᵢ ≠ 0)

Long-term behaviour: since Dⁿ = diag(λ₁ⁿ,…,λₙⁿ), the entries are dominated by the largest |λᵢ|. If |λ_max| > |λ_j| for all other j, the n → ∞ direction of Aⁿ x (after normalising) is the eigenvector of λ_max (the "dominant eigenvector") the basis of the power iteration method for finding eigenvalues.

Choosing P and D from the example and n = 10:

  D¹⁰ = [5¹⁰   0  ] = [9 765 625  0]
        [ 0   2¹⁰]   [        0  1024]

  A¹⁰ = P D¹⁰ P⁻¹ three 2×2 multiplications instead of ten.

Computational comparison for large n: direct repeated multiplication is O(n·N³) for an N×N matrix; diagonalization is a ONE-TIME O(N³) factorization (eigen-decomposition), plus O(N²) per power if you only need Aⁿ x you never have to form Aⁿ explicitly. Repeated squaring (A → A², A⁴, A⁸, …) achieves O(log n · N³) without diagonalization, but still requires A to be built; diagonalization additionally gives you the eigenvectors, and therefore the geometry of the long-term behaviour, not just the number.

Suppose we need to calculate A¹⁰. Directly multiplying A by itself ten times would be tedious.

But if A = P D P⁻¹, then:

  A¹⁰ = P D¹⁰ P⁻¹

Since D is diagonal:

  D¹⁰ = [5¹⁰   0  ]
        [ 0   2¹⁰]

This is much easier to calculate than multiplying the original matrix ten times.

  Aⁿ = P Dⁿ P⁻¹

This is one of the most important benefits of diagonalization.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WHEN IS A MATRIX DIAGONALIZABLE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A matrix is diagonalizable when it has enough linearly independent eigenvectors to form a basis for the vector space. For an n×n matrix, we need n linearly independent eigenvectors. A sufficient condition for diagonalizability is that the matrix has n distinct eigenvalues, because distinct eigenvalues always yield linearly independent eigenvectors. However, having repeated eigenvalues does not necessarily preclude diagonalizability; it depends on whether the geometric multiplicity (the dimension of the eigenspace) equals the algebraic multiplicity (the multiplicity of the eigenvalue as a root of the characteristic polynomial). If for every eigenvalue these multiplicities match, the matrix is diagonalizable. If not, the matrix is defective and cannot be diagonalized.

The two multiplicities, defined precisely:

  ALGEBRAIC multiplicity  a(λ) = multiplicity of λ as a root of det(A − λI) = 0
  GEOMETRIC multiplicity  g(λ) = dim(ker(A − λI)) = number of free variables
                                = n − rank(A − λI)

  Always:  1 ≤ g(λ) ≤ a(λ)
  Diagonalizable ⟺ g(λ) = a(λ) for EVERY eigenvalue λ
  Defective (not diagonalizable) ⟺ some λ has g(λ) < a(λ)

Always true: distinct eigenvalues imply diagonalizability. Proof: suppose λ₁ ≠ λ₂ and Av₁ = λ₁v₁, Av₂ = λ₂v₂. If c₁v₁ + c₂v₂ = 0, apply A: c₁λ₁v₁ + c₂λ₂v₂ = 0, and subtract λ₁ times the first equation to get c₂(λ₂ − λ₁)v₂ = 0, hence c₂ = 0 (since λ₂ ≠ λ₁ and v₂ ≠ 0), hence c₁ = 0. So the eigenvectors are independent. This argument generalises by induction to any number of distinct eigenvalues.

Repeated eigenvalues the two sub-cases:

  DIAGONALIZABLE      A = [2  0]  →  λ = 2 twice, but g(2) = 2 = a(2)
                           [0  2]     (it is already diagonal; 2I has full 2D eigenspace)

  DIAGONALIZABLE      A = [2  1]  →  λ = 2 twice, g(2) = 1 < 2 = a(2)
                           [0  2]     DEFECTIVE not diagonalizable over ℝ or ℂ

The defective example's eigenspace: (A − 2I) = [[0,1],[0,0]], ker = span{[1,0]ᵀ} only one independent eigenvector, so there is no eigenbasis, so no P can exist.

The structural guarantee for symmetric matrices (SPECTRAL THEOREM): if A = Aᵀ (real symmetric) then A is ALWAYS diagonalizable, and moreover with an ORTHONORMAL eigenbasis so P can be chosen orthogonal, P⁻¹ = Pᵀ, and A = Q Λ Qᵀ. This is the reason PCA, covariance analysis, and the finite-element stiffness matrices always diagonalize cleanly. More generally, normal matrices (AA† = A†A) satisfy the same over ℂ.

What to do when A IS defective the JORDAN FORM. Every square matrix has a "best possible" form:

  A = P J P⁻¹       with J block-diagonal, blocks of the form
                    [λ 1 0]
                    [0 λ 1]  = Jordan block J_k(λ)
                    [0 0 λ]

J is diagonal iff A is diagonalizable. The Jordan form is the replacement theorem for defective matrices: powers, exponentials, and ODEs still work, but λⁿ gets multiplied by polynomial-in-n factors and e^{λt} by polynomials-in-t.

A matrix is diagonalizable when it has enough linearly independent eigenvectors to form a basis for the vector space.

For an n×n matrix, we need n linearly independent eigenvectors.

  A 2×2 matrix needs 2 linearly independent eigenvectors.
  A 3×3 matrix needs 3 linearly independent eigenvectors.

Key Rules:

  • If a matrix has n distinct eigenvalues, it is diagonalizable.
  • If a matrix has repeated eigenvalues, it may or may not be diagonalizable.
  • The important requirement is whether there are enough linearly independent eigenvectors.

Example - Diagonalizable (Distinct Eigenvalues):

  A = [4  1]  →  λ₁ = 5, λ₂ = 2 (distinct) → Diagonalizable
      [2  3]

Example - Not Diagonalizable (Repeated Eigenvalue, Insufficient Eigenvectors):

  A = [1  1]  →  λ = 1 (repeated), only 1 eigenvector → Not diagonalizable
      [0  1]

Example - Diagonalizable Despite Repeated Eigenvalues:

  B = [3  0]  →  λ = 3 twice, geometric multiplicity 2 → Diagonalizable
      [0  3]     (B is already diagonal, so P = I works)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. GEOMETRIC MEANING OF DIAGONALIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Diagonalization can also be understood geometrically. A matrix represents a linear transformation on a vector space. In the standard basis, this transformation may mix the coordinate directions in a complicated way, rotating, shearing, and scaling vectors simultaneously. However, if we use the eigenvectors as our basis, the transformation becomes much simpler. In this eigenbasis, each direction is scaled independently by its corresponding eigenvalue, with no mixing between directions. This means that the transformation acts as a pure scaling along each eigenvector direction. The diagonal matrix D represents these scaling factors. Thus, diagonalization reveals the intrinsic, basis‑independent structure of the transformation.

Geometric classification by eigenvalue pattern (2×2 case, over ℝ):

  λ₁, λ₂ real, distinct, same sign  →  anisotropic scaling; stretches two directions
  λ₁, λ₂ real, opposite signs        →  saddle: stretch one direction, flip the other
  λ = ±1                             →  reflection (one sign negative)
  λ = 1, 1 (diagonalizable)         →  identity on the plane
  λ complex conjugate pair a ± bi    →  NOT diagonalizable over ℝ; a rotation-scale
                                        (the matrix is similar to a scaling-and-rotation)
  one eigenvector only (defective)  →  a shear: scaling plus a "sliding" of the plane

The last row is why the defective case matters: a matrix with a single eigenvector shears the plane along the eigenvector direction rather than merely scaling it, and there is no basis in which that shear disappears. Shear is the canonical non-diagonalizable behaviour.

For the matrix in Section 4, the two eigenvectors are [1,1]ᵀ (the diagonal line y = x) and [1,−2]ᵀ (the line y = −2x). In the standard basis the picture looks like a mix of rotation and stretching; in the eigenbasis it is pure stretching by 5 along y = x and by 2 along y = −2x. The two eigenvector directions are preserved SETWISE by A every vector on one of these lines stays on it, just gets longer or shorter.

Example:

  A v₁ = 5 v₁  →  The transformation stretches v₁ by a factor of 5
  A v₂ = 2 v₂  →  The transformation stretches v₂ by a factor of 2

This is essentially what the diagonal matrix D represents.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. DIAGONALIZATION AND CHANGE OF BASIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Diagonalization is closely related to Change of Basis. When we diagonalize a matrix, we are essentially choosing a new basis made up of the matrix's eigenvectors. In the original coordinate system, the transformation is represented by A. After changing to the eigenvector basis, the same transformation is represented by D. This is exactly what the formula A = P D P⁻¹ expresses: P is the change‑of‑basis matrix from the eigenvector basis to the standard basis, and P⁻¹ is the inverse change of basis. The diagonal matrix D is the representation of the transformation in the eigenvector basis. Thus, diagonalization is a change of basis that simplifies the matrix as much as possible.

The correspondence with the general similarity formula, stated explicitly:

  General similarity:  A_B = P_B⁻¹ A P_B      (representation of A in basis B)
  Here B = eigenbasis, and P_B = P, so:
  A_eigenbasis = P⁻¹ A P = D

and going back: A = P D P⁻¹. So diagonalization is not a new operation; it is exactly "compute the representation in the eigenbasis, which happens to come out diagonal".

Two invariants that confirm the "same transformation, different basis" reading:
  • det(A) = det(D) = λ₁ λ₂ ⋯ λₙ    (the volume scale is basis-independent)
  • tr(A) = tr(D) = λ₁ + λ₂ + ⋯ + λₙ (the sum of eigenvalues is basis-independent)

Trace and determinant are preserved by EVERY change of basis; the characteristic polynomial det(A − λI) is itself invariant under similarity, which is why the eigenvalues don't depend on which basis you chose that is the basis-independent content of the word "eigen".

When the eigenbasis is orthonormal (symmetric/normal matrices), P is orthogonal, so P⁻¹ = Pᵀ and A = Q Λ Qᵀ. This is the special case where changing basis doesn't even require an inverse computation just a transpose.

Diagonalization is closely related to Change of Basis.

When we diagonalize a matrix, we are essentially choosing a new basis made up of the matrix's eigenvectors.

  • In the original coordinate system, the transformation is represented by A.
  • After changing to the eigenvector basis, the same transformation is represented by D.

Therefore:

  A = P D P⁻¹

can be understood as:

  Original basis → Eigenvector basis → Simple diagonal transformation

This is why Change of Basis and Diagonalization are strongly connected.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. APPLICATIONS OF DIAGONALIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Diagonalization has many applications in mathematics, science, and computer science.

Mechanisms per field:

  • DIFFERENTIAL EQUATIONS & DYNAMICAL SYSTEMS for the linear ODE ẋ = A x with x(0) = x₀, the solution is x(t) = e^{At} x₀ = P e^{Dt} P⁻¹ x₀. Each eigen-direction evolves as e^{λᵢ t} (times its constant eigenvector), so the solution decouples into independent scalar exponential equations. The eigenbasis IS the set of modes; the eigenvalues ARE the growth/decay rates. Stability is read off directly: the system is stable iff every Re(λᵢ) < 0. Discrete-time systems x_{k+1} = A x_k have solutions x_k = P D^k P⁻¹ x₀ and stability iff every |λᵢ| < 1. This is the single richest application and the reason diagonalization is a cornerstone of control theory and physics.

  • MARKOV CHAINS the transition matrix T has eigenvalue 1 (the steady state) and other eigenvalues with |λ| < 1. The stationary distribution is the eigenvector of λ = 1, and the mixing rate is governed by the second-largest |λ| the "spectral gap". Hence diagonalization tells you BOTH the long-run distribution and how fast the chain converges to it.

  • PCA & DATA SCIENCE the covariance matrix is symmetric, hence orthogonally diagonalizable: C = Q Λ Qᵀ. The eigenvectors are the principal components, the eigenvalues are the variances captured, and projecting onto the top-k eigenvectors is optimal dimensionality reduction (the truncation error equals the sum of discarded eigenvalues). Diagonalization is not an application here it IS the algorithm.

  • QUANTUM MECHANICS observables are Hermitian, hence unitarily diagonalizable: H = U Λ U†. The eigenvalues are the possible measurement outcomes (real, guaranteed), and the eigenvectors are the corresponding states. Time evolution multiplies each eigenstate by e^{−iEₙt/ℏ}, so the spectrum encodes all the dynamics.

  • CONTROL THEORY modal decomposition: diagonalize the state matrix A to obtain the modes, and design controllers that act on the modes individually. Controllability/observability of each mode is a statement about the corresponding entries of B and C in the diagonal basis; failure to control a mode appears as a zero in the diagonal form.

  • COMPUTER GRAPHICS the sign and magnitude of eigenvalues determine the behaviour of a transformation (det = product of eigenvalues; reflections have a −1 eigenvalue; degenerate scalings have a 0 eigenvalue). Iterated transforms (e.g. interpolating positions across frames with a constant transformation) are computed as Aⁿ via diagonalization.

  • COMPUTER SCIENCE / ALGORITHMS faster matrix powers (exponentiation O(n³ log n) via repeated squaring, or O(n³) one-time factorization + O(n²) per vector application), graph algorithms via the adjacency-matrix spectrum (see network analysis), and Krylov-subspace methods that approximate A^n x by diagonalization-free projections on the dominant eigenvectors.

  1. Differential Equations
     • Simplifies systems of equations
     • Makes them easier to solve
     • Solutions: x(t) = P e^{Dt} P⁻¹ x₀, decoupled modes e^{λᵢt}

  2. Computer Science & Algorithms
     • Makes repeated matrix calculations more efficient
     • Reduces computational complexity
     • Aⁿ = P Dⁿ P⁻¹

  3. Machine Learning & Data Science
     • Principal Component Analysis (PCA)
     • Analyzing the structure of datasets
     • Covariance diagonalization C = Q Λ Qᵀ

  4. Physics
     • Simplifies mathematical models
     • Analyzes physical systems
     • Hermitian observables, quantum measurement outcomes

  5. Computer Graphics
     • Scaling, rotation, and movement transformations
     • Understanding eigenstructure of transformations

  6. Dynamical Systems
     • Repeated application of transformations
     • Matrix powers represent system evolution
     • Stability from Re(λᵢ) < 0 (continuous) or |λᵢ| < 1 (discrete)

  7. Markov Chains
     • Finding steady-state distributions (eigenvector of λ = 1)
     • Analyzing long-term behavior via the spectral gap

  8. Control Systems
     • Stability analysis
     • System response analysis
     • Modal decomposition of the state matrix

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Diagonalization is the process of representing a matrix in a simpler diagonal form using its eigenvalues and eigenvectors.

  A = P D P⁻¹

  • P contains the linearly independent eigenvectors
  • D contains the corresponding eigenvalues

The main steps are:

  1. Find the eigenvalues
  2. Find the eigenvectors
  3. Place the eigenvectors into P
  4. Place the corresponding eigenvalues into D
  5. Verify that A = P D P⁻¹

The biggest advantage is that complicated calculations, especially matrix powers, become much easier:

  Aⁿ = P Dⁿ P⁻¹

The key idea to remember:

  Diagonalization changes a complicated matrix into a simpler diagonal matrix by using the matrix's eigenvectors as a new basis.
  `,
  examples: [
    "Diagonalize A = [[4,1],[2,3]] with eigenvalues λ₁=5, λ₂=2",
    "Eigenvector for λ=5: v₁ = [1,1]ᵀ",
    "Eigenvector for λ=2: v₂ = [1,-2]ᵀ",
    "P = [[1,1],[1,-2]], D = [[5,0],[0,2]]",
    "Compute A¹⁰ using diagonalization: A¹⁰ = P D¹⁰ P⁻¹",
    "D¹⁰ = [[5¹⁰,0],[0,2¹⁰]]",
    "2×2 matrix with distinct eigenvalues → diagonalizable",
    "2×2 matrix with repeated eigenvalues → may not be diagonalizable",
    "Diagonalize a matrix with distinct eigenvalues",
    "Compute A^10 using diagonalization.",
    "Equivalent form: A P = P D ⇒ A vᵢ = λᵢ vᵢ; the derivation of the whole theorem",
    "Ordering rule: column i of P pairs with diagonal entry (i,i) of D; permuting both is fine",
    "Non-uniqueness: eigenvalue order, eigenvector scaling, and choice of basis within an eigenspace are free",
    "Diagonal-matrix toolkit: f(D) = diag(f(λᵢ)); det(D) = Π λᵢ; tr(D) = Σ λᵢ",
    "Trace and determinant checks: tr(A) = Σ λᵢ, det(A) = Π λᵢ free sanity checks after finding eigenvalues",
    "Characteristic polynomial p(λ) = det(A − λI); its roots are the eigenvalues; p(0) = det(A)",
    "Why AP = PD: right-multiplying P by D scales column i by λᵢ, so PD has columns λᵢvᵢ",
    "Arrow picture: x → P⁻¹x (eigenbasis coords) → D(P⁻¹x) (scale) → P(...) (back to standard basis)",
    "Powers telescoping: A² = (PDP⁻¹)(PDP⁻¹) = P D² P⁻¹; induction gives Aⁿ = P Dⁿ P⁻¹",
    "Matrix functions: exp(A) = P exp(D) P⁻¹, cos(A) = P cos(D) P⁻¹, A⁻¹ = P D⁻¹ P⁻¹",
    "Long-term behaviour: |λ_max| dominates ⇒ Aⁿx aligns with the dominant eigenvector (power iteration)",
    "Computational cost: direct repeated multiplication O(n·N³) vs one-time O(N³) factorization + O(N²) per vector application",
    "Repeated squaring without diagonalization: O(log n · N³) faster to compute Aⁿ but gives no eigenvectors",
    "Algebraic multiplicity a(λ) = multiplicity of root; geometric multiplicity g(λ) = n − rank(A − λI); always 1 ≤ g ≤ a",
    "Diagonalizable ⟺ g(λ) = a(λ) for every eigenvalue",
    "Distinct eigenvalues ⇒ diagonalizable (proof: eigenvectors for distinct eigenvalues are independent)",
    "Repeated eigenvalue, diagonalizable example: 2I has a(2) = g(2) = 2",
    "Defective example: [[1,1],[0,1]] has a(1) = 2 but g(1) = 1 ⇒ not diagonalizable",
    "Spectral theorem: real symmetric A = Aᵀ ⇒ always diagonalizable, with ORTHONORMAL eigenbasis Q, A = Q Λ Qᵀ",
    "Normal matrices (AA† = A†A) are unitarily diagonalizable over ℂ",
    "Jordan form: A = P J P⁻¹ with Jordan blocks J_k(λ) replaces diagonalization for defective matrices",
    "Geometric classification: complex pair a ± bi ⇒ rotation-scale; defective ⇒ shear; λ = ±1 ⇒ reflection",
    "For A = [[4,1],[2,3]]: eigenvectors [1,1]ᵀ and [1,−2]ᵀ define the invariant lines y = x and y = −2x",
    "Verification arithmetic: det(P) = −3, P⁻¹ = (1/−3)[[−2,−1],[−1,1]], and P D P⁻¹ reproduces A",
    "Similarity correspondence: A_eigenbasis = P⁻¹ A P = D, i.e. diagonalization = representation in the eigenbasis",
    "Basis-independent invariants: det and trace and the characteristic polynomial are preserved by similarity",
    "Symmetric case: P orthogonal ⇒ P⁻¹ = Pᵀ ⇒ A = Q Λ Qᵀ (no inverse computation needed)",
    "ODE solution: ẋ = A x ⇒ x(t) = P e^{Dt} P⁻¹ x₀ = Σᵢ cᵢ e^{λᵢt} vᵢ; modes are the eigenvectors",
    "Stability: continuous-time stable ⟺ all Re(λᵢ) < 0; discrete-time stable ⟺ all |λᵢ| < 1",
    "Markov chain: stationary distribution = eigenvector of λ = 1; mixing rate governed by the spectral gap (second-largest |λ|)",
    "PCA: covariance C = Q Λ Qᵀ; eigenvalues = variances; truncation error = sum of discarded eigenvalues",
    "Quantum: Hermitian H = U Λ U†; eigenvalues = measurement outcomes (real); time evolution multiplies eigenstate n by e^{−iEₙt/ℏ}",
    "Control: modal decomposition of A; modes that cannot be actuated appear as zeros in the diagonal basis",
  ],
};

export default topic;