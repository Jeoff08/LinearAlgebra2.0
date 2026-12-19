const topic = {
  id: "change-of-basis",
  title: "Change of Basis",
  summary:
    "Coordinate vectors, transition matrices, similar matrices and coordinate transformations.",
  details: `
Change of Basis is a concept in Linear Algebra that involves representing the same vector using a different set of basis vectors. A basis provides a coordinate system for describing vectors in a vector space. Changing the basis does not change the actual vector; instead, it changes the way we describe or represent that vector. This is analogous to describing a location on Earth using different coordinate systems (e.g., latitude/longitude vs. UTM coordinates) – the physical location remains the same, but its numerical representation changes. In mathematics, choosing an appropriate basis can simplify computations, reveal structural properties, and lead to deeper insights about linear transformations and their representations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THE CENTRAL IDEA IN ONE EQUATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If B = {b₁, …, bₙ} is a basis and P_B is the matrix whose columns are the bᵢ, then any vector v satisfies:

  v = P_B · [v]ᴮ        and        [v]ᴮ = P_B⁻¹ · v

So P_B converts basis-B coordinates INTO standard coordinates, and P_B⁻¹ converts standard coordinates INTO basis-B coordinates. Every formula in this topic is a consequence of this one relationship.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A BASIS?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A basis of a vector space is a set of vectors that are linearly independent and span the entire space. Linear independence means that no vector in the set can be written as a linear combination of the others, ensuring that the representation of any vector in terms of the basis is unique. Spanning means that every vector in the space can be expressed as a linear combination of the basis vectors. The number of vectors in a basis is the dimension of the space. For example, in ℝ², any two linearly independent vectors form a basis. The standard basis consists of the unit vectors along the coordinate axes. When we choose a basis, we assign coordinates to each vector: the coefficients of the linear combination that produce the vector. These coordinates depend on the chosen basis; the same vector will have different coordinates in different bases.

Uniqueness is the key property: because the basis vectors are independent, the equation v = c₁b₁ + … + cₙbₙ has exactly ONE solution (c₁, …, cₙ). That uniqueness is what makes "coordinates relative to B" well-defined. Existence of a solution comes from spanning; uniqueness comes from independence.

Example - Standard Basis of ℝ²:

  E = { [1], [0] }
        [0]   [1]

Using this standard basis, the vector:

  v = [3]
      [2]

can be written as:

  3[1] + 2[0] = [3]
   [0]    [1]   [2]

Therefore, the coordinates of v relative to the standard basis are:

  [v]ₑ = [3]
         [2]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CREATING ANOTHER BASIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

We are not forced to use the standard basis; we can select any set of linearly independent vectors that span the space. For instance, in ℝ², the vectors [1,1]ᵀ and [1,-1]ᵀ are linearly independent and thus form a basis. This basis is often convenient because its vectors are orthogonal, which can simplify certain calculations. To represent a given vector in a new basis, we need to find the coefficients that express the vector as a linear combination of the basis vectors. This involves solving a system of linear equations, which can be done using the inverse of the basis matrix. The process of finding these coefficients is essentially a change of coordinates. It highlights that the same geometric vector can have many different numerical representations, each corresponding to a different coordinate system.

A shortcut for this particular basis: because the vectors are orthogonal and have equal length (√2), the basis is ORTHOGONAL up to scaling, and the coordinates can be read off by projection: c₁ = (v · b₁)/(b₁ · b₁), c₂ = (v · b₂)/(b₂ · b₂). For a fully ORTHONORMAL basis, P_B is orthogonal, so P_B⁻¹ = P_Bᵀ the inverse is just the transpose, and conversion is a single dot-product matrix multiply.

Example - Alternative Basis B for ℝ²:

  B = { [1], [ 1] }
        [1]   [-1]

These two vectors form a basis for ℝ² because they are linearly independent.

Now suppose we want to represent:

  v = [3]
      [1]

using basis B. We want to find numbers c₁ and c₂ such that:

  v = c₁[1] + c₂[ 1]
         [1]    [-1]

Expanding gives:

  [3] = [c₁ + c₂]
  [1]   [c₁ - c₂]

Therefore, we need to solve:

  c₁ + c₂ = 3
  c₁ - c₂ = 1

Adding the two equations gives:

  2c₁ = 4
  c₁ = 2

Substituting c₁ = 2 into the first equation:

  2 + c₂ = 3
  c₂ = 1

Therefore, the vector can be represented in basis B as:

  [v]ᴮ = [2]
         [1]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The fundamental concept is that changing the basis does not change the underlying vector; it only changes its coordinate representation. The vector exists independently of any basis, just as a point in space exists independently of the coordinate system used to label it. When we change the basis, we are simply re‑expressing the same vector in a new language of coordinates. This is not merely an academic exercise: different bases can make certain problems much easier to solve. For example, a matrix that is complicated in the standard basis may become diagonal in a basis of eigenvectors. Similarly, physical problems often benefit from choosing a coordinate system aligned with the symmetry of the system.

The invariance is formally expressed by the equality v = P_B [v]ᴮ, which holds for EVERY basis B. The vector v is the same object; only the bracketed coordinates change. This is the distinction between a tensor (basis-independent) and its components (basis-dependent) a distinction that becomes central in physics and differential geometry.

Notice that the actual vector has not changed:

  v = [3]  ← Same vector
      [1]

Only its coordinate representation has changed.

        SAME VECTOR, DIFFERENT COORDINATES

A useful analogy: A physical location on Earth does not change when we describe it using latitude and longitude instead of another coordinate system. The location is the same, but its numerical representation is different. Similarly, a vector remains the same even when we change the basis used to describe it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CHANGE-OF-BASIS MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A change‑of‑basis matrix (also called a transition matrix) is a matrix that converts coordinate vectors from one basis to another. Suppose we have two bases B and C for the same vector space. The change‑of‑basis matrix from B to C, denoted P_(C←B), has columns equal to the coordinates of the basis vectors of B expressed in the basis C. Then, for any vector v, we have [v]ᶜ = P_(C←B) · [v]ᴮ. This matrix is invertible, and its inverse P_(B←C) converts from C to B. The change‑of‑basis matrix is a powerful tool: it allows us to translate any linear algebra problem from one coordinate system to another. Moreover, if we have a matrix representing a linear transformation in one basis, we can compute its representation in another basis using the formula A_C = P_(C←B) · A_B · P_(B←C). This is the basis for similarity transformations, which are central to diagonalization and many theoretical results.

How to construct P_(C←B): take each basis vector bᵢ of B, express it in the C basis (solve C x = bᵢ), and place the resulting coordinate vector as column i. Equivalently:

  P_(C←B) = P_C⁻¹ · P_B

where P_B and P_C are the matrices whose columns are the B and C basis vectors in standard coordinates. When C is the standard basis, P_(C←B) = P_B directly.

A change-of-basis matrix is used to convert the coordinates of a vector from one basis to another.

Suppose we have two bases B and C. A change-of-basis matrix allows us to transform:

  [v]ᴮ → [v]ᶜ

The general relationship can be written as:

  [v]ᶜ = P_(C←B) · [v]ᴮ

Here, P_(C←B) is the matrix that converts coordinates from basis B to basis C.

Example: Using basis B:

  B = { [1], [ 1] }
        [1]   [-1]

We can construct the basis matrix:

  P_B = [1   1]
        [1  -1]

The columns of this matrix are the basis vectors.

If [v]ᴮ = [2], then multiplying by P_B gives the standard coordinates:
          [1]

  P_B · [v]ᴮ = [1   1] [2] = [2 + 1] = [3]
                [1  -1] [1]   [2 - 1]   [1]

So the coordinates [2] in basis B represent the same vector as [3] in the standard basis.
                  [1]                              [1]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WHY IS CHANGE OF BASIS IMPORTANT?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Change of basis is not just a theoretical curiosity; it is a practical tool that simplifies many problems. When a linear transformation is represented as a matrix in the standard basis, that matrix may be dense and difficult to analyze. However, if we choose a basis consisting of eigenvectors of the transformation, the matrix becomes diagonal, and its powers, exponentials, and inverses become trivial to compute. This is the essence of diagonalization. More generally, choosing an appropriate basis can reveal the structure of a linear transformation, such as its invariant subspaces, its rank, or its singular values. In numerical linear algebra, change of basis is used in algorithms like QR decomposition and the singular value decomposition (SVD) to improve stability and efficiency. In applied fields, it allows us to work in coordinates that are natural for the problem, such as using Fourier bases for signal processing or spherical harmonics for physics.

The general principle: similarity A' = P⁻¹ A P preserves all the basis-independent quantities of A its eigenvalues, determinant, trace, rank, and characteristic polynomial. So a change of basis can be chosen freely to make A convenient WITHOUT losing any information. This is why numerical algorithms routinely factor and re-express matrices in better bases (e.g. QR transforms a matrix to upper-triangular form via orthogonal basis changes).

Change of Basis is important because some problems become much easier when they are expressed using a suitable basis. A complicated matrix or transformation may become simpler when represented using a different coordinate system.

Applications include:

  1. Diagonalization
  2. Computer Graphics
  3. Physics
  4. Engineering
  5. Robotics
  6. Data Science
  7. Computer Science

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. DIAGONALIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Diagonalization is a prime example of the power of change of basis. Given a square matrix A, if it has n linearly independent eigenvectors, those eigenvectors form a basis for the space. In that eigenvector basis, the matrix representation becomes a diagonal matrix D, whose diagonal entries are the eigenvalues. The change‑of‑basis matrix P has the eigenvectors as columns, and we have A = P D P⁻¹. This decomposition is extremely useful: powers of A become Aᵏ = P Dᵏ P⁻¹, and functions like exp(A) can be computed efficiently. Moreover, diagonalization reveals the intrinsic scaling behaviour of the transformation along each eigenvector. In many applications, such as solving systems of differential equations or analysing the stability of dynamical systems, diagonalization transforms a complicated coupling problem into a set of independent scalar problems.

Why Aᵏ = P Dᵏ P⁻¹: A² = (P D P⁻¹)(P D P⁻¹) = P D (P⁻¹ P) D P⁻¹ = P D² P⁻¹, and the middle cancellation telescopes for any power. The same trick computes matrix exponentials: exp(A) = P exp(D) P⁻¹, where exp(D) is just the diagonal of e^{λᵢ}. For differential equations, ẋ = A x has solution x(t) = e^{At} x₀ = P e^{Dt} P⁻¹ x₀ each eigenvector direction evolves independently as e^{λᵢ t}. Non-diagonalizable (defective) matrices need the Jordan form instead, which is a change of basis to a near-diagonal (Jordan-block) form.

If a matrix has enough linearly independent eigenvectors, we can use those eigenvectors as a new basis. In that basis, the matrix can become diagonal:

  A = P D P⁻¹

The diagonal matrix D is often much easier to work with than the original matrix A.

Example: If D = [2  0]
                 [0  3]

calculating powers of D is simple:

  Dⁿ = [2ⁿ   0 ]
       [0   3ⁿ]

This is one reason Change of Basis is closely connected to eigenvalues, eigenvectors, and diagonalization.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. CHANGE OF BASIS IN ROBOTICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Robotics is a field where multiple coordinate systems are used simultaneously. A robot arm has joints that move relative to one another; the position of the end‑effector is often computed using a chain of transformations from the base coordinate system through each joint. Each joint has its own local coordinate system, and the transformations between these systems are change‑of‑basis operations. By representing the position of a point in different coordinate frames, we can compute how the arm moves and where the tool is in global space. Similarly, in mobile robotics, a robot's sensors (cameras, LIDAR) provide data in their own coordinate frames, which must be transformed to a common world frame. Change of basis matrices (often called transformation matrices) are the fundamental tool for these conversions, enabling the robot to build a consistent map of its environment and plan its actions.

Concretely, each joint contributes a 4x4 homogeneous transform T(θ) = rotation block R(θ) + translation block t. The chain T_base→tool = T₁ T₂ … Tₙ is a composition of change-of-basis matrices: each Tᵢ maps coordinates from link i's frame to link i−1's frame. The inverse T⁻¹ converts back, and for rigid transforms T⁻¹ = [Rᵀ, −Rᵀ t; 0, 1]. Localization (SLAM) is precisely the problem of estimating the unknown change-of-basis between sensor frame and world frame.

Different coordinate systems can make calculations easier depending on the problem.

Example: A robotics system may use:
  • One coordinate system for the robot's base
  • Another for the position of a robotic arm

Transformations between these coordinate systems allow the system to understand how objects are positioned relative to one another.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. CHANGE OF BASIS IN DATA SCIENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In data science, change of basis is central to dimensionality reduction techniques like Principal Component Analysis (PCA). PCA finds a new orthonormal basis (the principal components) ordered by the amount of variance they capture from the data. The original data, represented in the standard basis (e.g., pixel coordinates or raw features), is projected onto this new basis. The first few principal components capture most of the variance, so we can discard the rest, reducing dimensionality while preserving essential information. This new basis often reveals hidden structure in the data and improves the performance of machine learning algorithms. Similarly, in signal processing, the Fourier transform is a change of basis from the time domain to the frequency domain, which simplifies the analysis of signals.

PCA in change-of-basis language: the new basis is the eigenvector basis of the covariance matrix C = (1/n) Xᵀ X. The projection matrix is Pᵀ (or Pᵀ P with orthonormal columns), so the transformed data is Z = X P, and reconstructing from k components gives X̂ = Z_k P_kᵀ. The Fourier transform is likewise a basis change: it expresses a signal as a combination of complex exponentials e^{iωt}, which are the eigenfunctions of linear time-invariant systems that is why convolution in time becomes pointwise multiplication in the frequency basis.

Principal Component Analysis (PCA) is essentially a change of basis technique:

  • The original data is represented in the standard basis
  • PCA finds a new basis (principal components) that better captures the variance in the data
  • This new basis often requires fewer dimensions to represent the same information

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. CHANGE OF BASIS IN COMPUTER GRAPHICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Computer graphics heavily rely on change of basis to render 3D scenes. Objects are typically modelled in their own local coordinate systems (object space). To place them in a scene, they are transformed into world space using a model matrix. Then, a view matrix transforms them into camera space (the camera's coordinate system). Finally, a projection matrix projects them onto screen coordinates. Each of these steps is a change of basis, represented by a 4×4 transformation matrix. The ability to switch between these coordinate systems allows for efficient manipulation, viewing, and shading of objects. For example, lighting calculations are often performed in camera space or world space, depending on the algorithm.

The full pipeline for a vertex v is the matrix chain:

  v_screen = P_proj · V_view · M_model · v_object

Each factor is a change of basis between consecutive spaces (object → world → camera → clip → screen). Because these are 4x4 matrices in homogeneous coordinates, translation is folded into the same multiplication, and the whole chain collapses to one 4x4 matrix per object that the GPU applies per vertex. Normals (surface directions) transform by the inverse-transpose (M⁻¹)ᵀ so they stay perpendicular to surfaces under non-uniform scaling another place where the distinction between vectors and covectors (directions vs. functionals) matters.

Different coordinate systems are used in 3D graphics:

  • World coordinates (global scene)
  • Camera coordinates (view from camera)
  • Object coordinates (local to an object)
  • Screen coordinates (pixel positions)

Change of basis matrices transform between these different coordinate systems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

IMPORTANT IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most important thing to remember is:

    CHANGING THE BASIS DOES NOT CHANGE THE VECTOR ITSELF.
    It only changes the coordinates used to describe that vector.

Example:

  v = [3] in the standard basis can be represented as [v]ᴮ = [2] in another basis.
      [1]                                                  [1]

Both representations describe the same vector.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Change of Basis is the process of converting the coordinates of a vector from one basis to another while keeping the actual vector unchanged. It allows mathematicians, engineers, programmers, and scientists to choose coordinate systems that make calculations simpler and more meaningful.

Key concepts covered:

  ✓ What is a Basis?
  ✓ Coordinate Representations
  ✓ Change-of-Basis Matrix (Transition Matrix)
  ✓ Converting Between Bases
  ✓ Diagonalization
  ✓ Applications in Robotics, Graphics, Data Science

Change of Basis is especially important for understanding:

  • Coordinate Transformations
  • Change-of-Basis Matrices
  • Eigenvectors
  • Diagonalization
  • Linear Transformations
  • Applications involving different coordinate systems
  `,
  examples: [
    "Standard basis: E = {[1,0]ᵀ, [0,1]ᵀ} for ℝ²",
    "Alternative basis: B = {[1,1]ᵀ, [1,-1]ᵀ}",
    "Change coordinates from basis B to the standard basis: [v]ᴮ = [2,1]ᵀ → [3,1]ᵀ",
    "Compute the transition matrix P from one basis to another.",
    "Diagonalization: A = PDP⁻¹ using eigenvectors as basis",
    "PCA as a change of basis technique",
    "Robotics: Transform between base and arm coordinate systems",
    "Computer Graphics: World, camera, and screen coordinate systems",
    "Core identity: v = P_B [v]ᴮ and [v]ᴮ = P_B⁻¹ v",
    "Transition matrix construction: P_(C←B) = P_C⁻¹ P_B (columns = B vectors expressed in C)",
    "Orthonormal basis shortcut: P_B⁻¹ = P_Bᵀ (orthogonal matrix inverse is transpose)",
    "Similarity invariant: A' = P⁻¹ A P preserves eigenvalues, det, trace, rank, characteristic polynomial",
    "Powers via diagonalization: Aᵏ = P Dᵏ P⁻¹; matrix exponential exp(A) = P exp(D) P⁻¹",
    "ODE solution: ẋ = A x ⇒ x(t) = e^{At} x₀ = P e^{Dt} P⁻¹ x₀, modes e^{λᵢ t}",
    "Rigid transform inverse: T⁻¹ = [Rᵀ, −Rᵀ t; 0, 1]",
    "Graphics chain: v_screen = P_proj · V_view · M_model · v_object; normals transform by (M⁻¹)ᵀ",
    "PCA projection: Z = X P where columns of P are covariance eigenvectors",
    "Fourier transform as basis change to eigenfunctions e^{iωt}; convolution → pointwise product",
  ],
};

export default topic;