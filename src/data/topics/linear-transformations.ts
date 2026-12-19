const topic = {
  id: "linear-transformations",
  title: "Linear Transformations",
  summary:
    "Definition, properties, kernels, ranges, and matrix representations of linear maps.",
  details: `
A Linear Transformation is a function between vector spaces that preserves the two fundamental operations of Linear Algebra: vector addition and scalar multiplication. In simple terms, a linear transformation takes a vector as an input and produces another vector as an output while maintaining the basic structure of the vector space. This preservation of structure is what makes linear transformations so powerful: they allow us to model a wide variety of phenomena, from geometric operations like rotation and scaling to abstract mappings between function spaces. The linearity conditions ensure that the transformation respects the linear combinations of vectors, which means that the image of any linear combination is the linear combination of the images. This property is the cornerstone of nearly every application of linear algebra, including computer graphics, machine learning, and engineering. Understanding linear transformations is essential for grasping how matrices encode linear maps and how to analyse their properties.

A linear transformation is commonly written as:

  T: V → W

where V is the domain and W is the codomain.

The transformation takes a vector v from V and maps it to another vector T(v) in W.

The two conditions that must be satisfied are:

  1. T(u + v) = T(u) + T(v)  (preserves addition)
  2. T(c v) = c T(v)         (preserves scalar multiplication)

for all vectors u, v and scalars c.

These properties mean that a linear transformation preserves the structure of vector operations.

A useful equivalent formulation is the superposition principle:

  T(c₁v₁ + c₂v₂ + ... + cₖvₖ) = c₁T(v₁) + c₂T(v₂) + ... + cₖT(vₖ)

If a function satisfies this for all vectors and scalars, it is linear.
Checking just the two basic conditions is enough to imply this for any
finite linear combination, by induction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. SIMPLE EXAMPLE OF A LINEAR TRANSFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A simple linear transformation is the scaling operation that multiplies every component of a vector by a constant factor. This transformation is linear because it satisfies both the addition and scalar multiplication properties, which can be verified directly. Such transformations are fundamental in computer graphics where they are used to resize objects, and in physics where they represent uniform scaling of coordinates. The example T(x,y) = (2x, 2y) doubles both coordinates, effectively enlarging any shape by a factor of two without changing its orientation or shape. This operation is a special case of a diagonal matrix transformation and illustrates how linear transformations can be expressed as matrix multiplication. By examining such simple examples, we build intuition for more complex transformations like rotations, shears, and projections.

Consider the transformation:

  T(x, y) = (2x, 2y)

This transformation simply doubles every component of a vector.

Example:

  v = [2]
      [3]

Applying T:

  T(v) = [4]
         [6]

Therefore:

  T([2]) = [4]
    [3]    [6]

This is a linear transformation because it preserves vector addition and scalar multiplication.

────────────────────────────────────────────────────────────────────────────────

Checking the Addition Property

Suppose:

  u = [1]    v = [3]
      [2]        [4]

First:

  u + v = [4]
          [6]

Applying T:

  T(u + v) = [8]
             [12]

Now calculate them separately:

  T(u) = [2]    T(v) = [6]
         [4]          [8]

Therefore:

  T(u) + T(v) = [8]
                [12]

Thus:

  T(u + v) = T(u) + T(v)

The addition property is satisfied.

────────────────────────────────────────────────────────────────────────────────

Checking the Scalar Multiplication Property

Let:

  c = 3    and    v = [2]
                      [1]

First:

  c v = [6]
        [3]

Applying the transformation:

  T(c v) = [12]
           [6]

Now calculate:

  T(v) = [4]
         [2]

Then:

  c T(v) = [12]
           [6]

Therefore:

  T(c v) = c T(v)

The scalar multiplication property is also satisfied.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. HOW TO CHECK LINEARITY IN PRACTICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Linearity is not obvious just by looking at a formula. A reliable workflow is:

  Step 1. Is T(0) = 0?

  If not, the map is not linear. Any function of the form T(x) = Ax + b
  with b ≠ 0 fails immediately. These are affine maps, not linear ones.

  Step 2. Does every term mix the components of the input only with
          constants (no constant added, no product of components, no
          powers, no sin/cos/exp)?

  If yes, the map is probably linear.

  Step 3. Verify the two conditions directly when in doubt.

Examples that are NOT linear:

  T(x, y) = (x + 1, y)          →  T(0, 0) = (1, 0) ≠ (0, 0)
  T(x, y) = (xy, y)             →  T(1, 1) = (1, 1), T(2, 1) = (2, 1), not homogeneous
  T(x, y) = (x², y²)            →  T(2, 0) = (4, 0) ≠ 2 · T(1, 0)
  T(x, y) = (sin x, y)          →  sin(a + b) ≠ sin a + sin b in general
  T(x, y) = (|x|, y)            →  T(-1, 0) = (1, 0) ≠ -T(1, 0)

Examples that ARE linear:

  T(x, y) = (2x - y, 3x + 4y)   →  coefficients only, no constant term
  T(x, y, z) = (x + z, y - z)   →  a linear map ℝ³ → ℝ²
  T(p(x)) = p'(x)               →  differentiation on polynomials
  T(f) = ∫₀¹ f(t) dt            →  a scalar-valued linear functional

Notice the pattern: linear maps are built out of sums of input
components multiplied by constants. Differentiation, integration, and
matrix multiplication all fit this shape.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. MATRIX REPRESENTATION OF A LINEAR TRANSFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the most important facts about Linear Transformations is that many transformations can be represented using matrices. This connection is the bridge between abstract linear algebra and practical computation. Given a linear transformation T: ℝⁿ → ℝᵐ, there exists a unique m×n matrix A such that T(x) = A x. The columns of A are the images of the standard basis vectors. This representation allows us to perform transformations by simple matrix multiplication, which is efficient and amenable to numerical analysis. Conversely, any matrix defines a linear transformation. Thus, the study of linear transformations is essentially the study of matrices. This matrix viewpoint is central to nearly all applications, as it enables us to use algorithms like Gaussian elimination, eigenvalue decomposition, and singular value decomposition to analyse and manipulate transformations.

If T: ℝⁿ → ℝᵐ, then there is an m×n matrix A such that:

  T(x) = A x

This allows us to study transformations using matrix operations.

Example:

  T(x, y) = (2x + y, 3x + 4y)

This can be written as:

  [2x + y]  =  [2  1] [x]
  [3x + 4y]    [3  4] [y]

Therefore, the matrix representing T is:

  A = [2  1]
      [3  4]

────────────────────────────────────────────────────────────────────────────────

Why the columns of A are the images of the standard basis vectors

Let e₁, e₂, ..., eₙ be the standard basis of ℝⁿ. Any vector x can be
written as:

  x = x₁e₁ + x₂e₂ + ... + xₙeₙ

Because T is linear:

  T(x) = x₁T(e₁) + x₂T(e₂) + ... + xₙT(eₙ)

This is exactly the matrix-vector product A x where the columns of A are:

  A = [ T(e₁)  T(e₂)  ...  T(eₙ) ]

So the matrix is completely determined by where T sends the basis vectors.

────────────────────────────────────────────────────────────────────────────────

Why A is unique

Suppose A x = B x for all x. Then (A - B) x = 0 for all x, so A - B
must be the zero matrix. Hence A = B. The matrix representation of a
linear transformation (in a fixed choice of bases) is unique.

────────────────────────────────────────────────────────────────────────────────

Worked example: build the matrix from basis images

Suppose T: ℝ² → ℝ² satisfies:

  T(1, 0) = (2, 1)
  T(0, 1) = (-1, 3)

Then:

  A = [ 2  -1 ]
      [ 1   3 ]

Check with an arbitrary vector, say (4, 5):

  A [4]  =  [2·4 + (-1)·5]  =  [3]
    [5]     [1·4 + 3·5]        [19]

And directly from linearity:

  T(4, 5) = 4·T(1,0) + 5·T(0,1)
          = 4·(2, 1) + 5·(-1, 3)
          = (8, 4) + (-5, 15)
          = (3, 19)

The two agree, confirming the construction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. GEOMETRIC INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Linear transformations have a rich geometric interpretation: they can stretch, rotate, reflect, shear, or project vectors in space. Each transformation is defined by its effect on the coordinate axes, which is captured by the matrix. For instance, a scaling matrix expands or contracts along the axes, while a rotation matrix turns vectors around the origin by a fixed angle. Reflections flip vectors across a line, and shears slide one coordinate relative to another. These geometric operations are fundamental in computer graphics, where they are used to manipulate objects in 2D and 3D scenes. Understanding the geometry behind linear transformations helps us visualise abstract concepts like eigenvalues and eigenvectors, which indicate the directions in which a transformation acts purely by scaling. This visual intuition is invaluable for fields ranging from physics to animation.

Linear transformations can change the size, direction, and orientation of vectors and geometric objects.

Common linear transformations include:

  • Scaling
  • Rotation
  • Reflection
  • Shearing
  • Projection

────────────────────────────────────────────────────────────────────────────────

Scaling Transformation

A scaling transformation changes the size of a vector or geometric object.

A general two-dimensional scaling matrix is:

  A = [a  0]
      [0  b]

Example:

  A = [2  0]
      [0  3]

Then:

  T(x, y) = (2x, 3y)

The x-direction is scaled by 2, and the y-direction is scaled by 3.

────────────────────────────────────────────────────────────────────────────────

Rotation Transformation

A rotation transformation changes the direction of vectors while preserving their lengths.

The standard two-dimensional rotation matrix for an angle θ is:

  A = [cos(θ)  -sin(θ)]
      [sin(θ)   cos(θ)]

Example - 90° Counterclockwise Rotation:

  A = [0  -1]
      [1   0]

Consider:

  v = [1]
      [0]

Then:

  A v = [0]
        [1]

Therefore, the vector originally pointing to the right is rotated upward.

────────────────────────────────────────────────────────────────────────────────

Reflection Transformation

A reflection transformation flips a vector or geometric object across a line.

Example - Reflection across the x-axis:

  A = [1   0]
      [0  -1]

For:

  v = [2]
      [3]

We obtain:

  A v = [ 2]
        [-3]

The x-coordinate remains the same while the y-coordinate changes sign.

────────────────────────────────────────────────────────────────────────────────

Shearing Transformation

A shearing transformation shifts one coordinate depending on another coordinate.

Example - Horizontal Shear:

  A = [1  k]
      [0  1]

For k = 2 and:

  v = [1]
      [2]

We obtain:

  A v = [5]
        [2]

The vertical coordinate remains unchanged while the horizontal coordinate shifts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. ZERO VECTOR PROPERTY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every linear transformation must map the zero vector to the zero vector. This necessary condition follows directly from the linearity properties: T(0) = T(0 · v) = 0 · T(v) = 0. This simple test is often the first check to determine whether a function could be linear. For example, an affine function like T(x) = 2x + 3 fails this test because T(0) = 3 ≠ 0, so it cannot be linear. However, not every function that maps zero to zero is linear; additional checks for addition and scalar multiplication are required. The zero-vector property is also important for understanding the kernel: the zero vector is always in the kernel, but if there are other vectors as well, the transformation is not one-to-one. This property underlines the fact that linear transformations are homogeneous and additive, a trait that makes them so tractable.

Every linear transformation must map the zero vector to the zero vector.

That means:

  T(0) = 0

Why?

Because:

  T(0) = T(0 · v) = 0 · T(v) = 0

This is an important way to quickly determine whether a function could be a linear transformation.

Example:

  T(x) = 2x + 3

is not a linear transformation because:

  T(0) = 3 ≠ 0

Therefore:

  T(x) = 2x + 3 is not linear.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KERNEL OR NULL SPACE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The kernel (or null space) of a linear transformation is the set of all vectors that are mapped to the zero vector. It reveals the "redundancy" of the transformation: vectors in the kernel are collapsed to nothing. The kernel is a subspace of the domain, and its dimension is the nullity of the transformation. For a matrix transformation T(x) = A x, the kernel is the solution set of A x = 0, which is fundamental in understanding the solvability of linear systems. If the kernel contains only the zero vector, the transformation is injective (one-to-one). Otherwise, multiple inputs produce the same output, and the transformation loses information. The kernel is also crucial in the Rank-Nullity Theorem, which relates the dimensions of the kernel and the image to the dimension of the domain.

The kernel of a linear transformation is the set of all vectors that are mapped to the zero vector.

It is written as:

  ker(T) = {v ∈ V | T(v) = 0}

Example:

  T(x, y) = x + y

To find the kernel, set:

  T(x, y) = 0

Therefore:

  x + y = 0

So:

  y = -x

The kernel consists of vectors of the form:

  [ x]
  [-x]

Thus:

  ker(T) = span{ [1] }
                 [-1]

The kernel tells us which input vectors are completely collapsed to zero by the transformation.

────────────────────────────────────────────────────────────────────────────────

Why the kernel is a subspace

To check the subspace conditions:

  • 0 ∈ ker(T) since T(0) = 0.
  • If u, v ∈ ker(T), then T(u + v) = T(u) + T(v) = 0 + 0 = 0, so u + v ∈ ker(T).
  • If c is a scalar and v ∈ ker(T), then T(c v) = c T(v) = c · 0 = 0, so c v ∈ ker(T).

All three conditions hold, so ker(T) is a subspace of the domain V.

────────────────────────────────────────────────────────────────────────────────

How to compute the kernel of a matrix map

Given T(x) = A x, solve the homogeneous system:

  A x = 0

Row reduce A to reduced row echelon form (RREF). The free variables
parametrise the kernel. Its dimension equals the number of free
variables, which equals n - rank(A).

Example:

  A = [1  2  3]
      [2  4  6]

Row 2 = 2 · Row 1, so RREF is:

  [1  2  3]
  [0  0  0]

Free variables: x₂, x₃. Setting x₂ = s, x₃ = t:

  x₁ = -2s - 3t

So:

  ker(T) = span{ [-2] , [-3] }
                 [ 1]   [ 0]
                 [ 0]   [ 1]

Dimension 2 = 3 (columns) - 1 (rank). This matches Rank-Nullity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. RANGE OR IMAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The range (or image) of a linear transformation is the set of all possible output vectors that can be obtained by applying the transformation to some vector in the domain. It is a subspace of the codomain and its dimension is the rank of the transformation. For a matrix transformation T(x) = A x, the range is exactly the column space of A. The range tells us which outputs are achievable; if the range is the entire codomain, the transformation is surjective (onto). In applications, the range represents the set of all possible states or results that can be produced by a system. Understanding the range is essential for solving equations: the system A x = b has a solution if and only if b lies in the range of A. This concept is central to least-squares problems, where we seek the closest point in the range to a given b.

The range or image of a linear transformation is the set of all possible output vectors.

It is written as:

  Range(T) = {T(v) | v ∈ V}

For a matrix transformation:

  T(x) = A x

the range is the column space of A.

Therefore:

  Range(T) = Col(A)

The range tells us which output vectors can actually be produced by the transformation.

────────────────────────────────────────────────────────────────────────────────

Why the range is a subspace

  • 0 ∈ Range(T) since T(0) = 0.
  • If w₁ = T(u) and w₂ = T(v), then w₁ + w₂ = T(u) + T(v) = T(u + v),
    so the sum is in Range(T).
  • If w = T(v) and c is a scalar, then c w = c T(v) = T(c v), so the
    scalar multiple is in Range(T).

So Range(T) is a subspace of the codomain W.

────────────────────────────────────────────────────────────────────────────────

From the matrix point of view

The range of A is the span of its columns. So:

  rank(T) = dim(Range(T)) = dim(Col(A))

To find the range, row reduce A. The pivot columns of the original
matrix form a basis for the column space.

Example:

  A = [1  2  3]
      [2  4  6]

Column 1 is [1, 2]ᵀ. Column 2 is 2·Column 1. Column 3 is 3·Column 1.

So Range(T) = span{ [1] }  and  rank(T) = 1.
                     [2]

The transformation sends all of ℝ³ onto a single line in ℝ².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. ONE-TO-ONE LINEAR TRANSFORMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A linear transformation is one-to-one (injective) if distinct input vectors always produce distinct output vectors. This property ensures that no information is lost: the transformation preserves the identity of each vector. For linear transformations, injectivity is equivalent to the kernel being trivial (containing only the zero vector). If the kernel contains a nonzero vector, then that vector and the zero vector both map to zero, so the transformation is not one-to-one. In terms of matrices, a square matrix A is injective iff it is invertible (det(A) ≠ 0). For non-square matrices, injectivity means the number of columns is at most the number of rows and the columns are linearly independent. One-to-one transformations are essential in applications like coding theory, where unique decoding is required, and in solving systems where we want a unique solution.

A linear transformation is one-to-one if different input vectors always produce different output vectors.

Mathematically:

  T(u) = T(v)  implies  u = v

For a linear transformation, this is equivalent to having a trivial kernel:

  ker(T) = {0}

Therefore, if the only vector mapped to zero is the zero vector itself, the transformation is one-to-one.

────────────────────────────────────────────────────────────────────────────────

Proof of the equivalence

(⇒) Suppose T is one-to-one. If T(v) = 0, then T(v) = T(0), so v = 0
    by injectivity. Hence ker(T) = {0}.

(⇐) Suppose ker(T) = {0}. If T(u) = T(v), then T(u - v) = T(u) - T(v)
    = 0, so u - v ∈ ker(T) = {0}, giving u - v = 0, so u = v.

This is why checking the kernel is the standard test for injectivity.

────────────────────────────────────────────────────────────────────────────────

Dimension criterion for injectivity

If T: ℝⁿ → ℝᵐ has matrix A (m×n), then T is injective iff the columns
of A are linearly independent, which requires n ≤ m. In that case
rank(A) = n.

If n > m, injectivity is impossible: there are more input dimensions
than output dimensions, so some nonzero vector must collapse to zero.
This follows from Rank-Nullity: nullity = n - rank ≥ n - m > 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. ONTO LINEAR TRANSFORMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A linear transformation is onto (surjective) if every vector in the codomain is the image of at least one input vector. This means the range covers the entire target space. For a matrix transformation, onto means the columns of A span the codomain, i.e., the rank equals the number of rows. If the transformation is onto, then for any b in the codomain, the equation T(x) = b has at least one solution. Onto transformations are used in control systems where we need to reach any desired state, and in signal processing where we want to reconstruct signals from their transformed versions. When a linear transformation is both one-to-one and onto, it is a bijection and is invertible, which is the most desirable situation because it allows unique inversion.

A linear transformation is onto if every vector in the codomain can be produced by the transformation.

In other words:

  Range(T) = W

where W is the codomain.

For a matrix:

  A: ℝⁿ → ℝᵐ

the transformation is onto if the columns of A span ℝᵐ.

────────────────────────────────────────────────────────────────────────────────

Dimension criterion for surjectivity

T: ℝⁿ → ℝᵐ is surjective iff rank(A) = m. This requires n ≥ m.

If n < m, surjectivity is impossible: the range can have dimension at
most n < m, so it cannot fill the whole codomain.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. INVERTIBLE LINEAR TRANSFORMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A linear transformation is invertible if there exists another linear transformation that reverses its action. This inverse transformation, denoted T⁻¹, satisfies T⁻¹(T(v)) = v for all v in the domain. For matrix transformations, invertibility is equivalent to the matrix being square and having a non-zero determinant, which guarantees that A⁻¹ exists. Invertible transformations are bijections: they are both one-to-one and onto. They preserve the dimension of the space and are often used to change coordinates (change of basis) or to solve systems of equations. The existence of an inverse is crucial in many practical problems, such as cryptography (where we need to decode messages) and in computer graphics (where we need to undo transformations). Not all transformations are invertible; those that are not are said to be singular.

A linear transformation is invertible if there exists another transformation T⁻¹ that reverses it.

This means:

  T⁻¹(T(v)) = v

For matrix transformations:

  T(x) = A x

the transformation is invertible when A has an inverse:

  A⁻¹ A = A A⁻¹ = I

For a square matrix, this occurs when:

  det(A) ≠ 0

Thus, matrix inverses and linear transformations are closely connected.

────────────────────────────────────────────────────────────────────────────────

The invertibility theorem (square case)

For an n×n matrix A with transformation T(x) = A x, the following
statements are all equivalent:

  • A is invertible
  • det(A) ≠ 0
  • T is one-to-one
  • T is onto
  • ker(T) = {0}
  • Range(T) = ℝⁿ
  • rank(A) = n
  • nullity(A) = 0
  • The columns of A are linearly independent
  • The columns of A span ℝⁿ
  • The rows of A are linearly independent
  • A x = 0 has only the trivial solution
  • A x = b has exactly one solution for every b

For rectangular matrices (m ≠ n), "one-to-one" and "onto" are not
equivalent. The square case is the special situation where they
coincide.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. COMPOSITION OF LINEAR TRANSFORMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two or more linear transformations can be combined through composition, where the output of one transformation becomes the input of the next. Composition of linear transformations is itself linear, and its matrix representation is the product of the individual matrices. However, composition is not commutative: the order in which transformations are applied matters, which is why matrix multiplication is not commutative. Composition is associative, allowing us to group transformations in any way. In practice, composition is used to combine multiple operations, such as rotating then scaling an object in computer graphics, or applying a series of filters in signal processing. Understanding composition is essential for analysing complex systems that involve multiple sequential transformations.

Two or more linear transformations can be combined through composition.

Suppose:

  T(x) = A x    and    S(x) = B x

The composition S ∘ T means we apply T first and then S.

Therefore:

  (S ∘ T)(x) = S(T(x)) = S(A x) = B(A x)

So:

  (S ∘ T)(x) = (B A) x

This demonstrates why the order of matrix multiplication matters.

────────────────────────────────────────────────────────────────────────────────

Why composition is linear

If S: U → V and T: V → W are linear, then for any vectors u₁, u₂ in U
and scalar c:

  (T ∘ S)(u₁ + u₂) = T(S(u₁ + u₂)) = T(S(u₁) + S(u₂))
                    = T(S(u₁)) + T(S(u₂)) = (T ∘ S)(u₁) + (T ∘ S)(u₂)

  (T ∘ S)(c u₁) = T(S(c u₁)) = T(c S(u₁)) = c T(S(u₁)) = c (T ∘ S)(u₁)

So the composition of linear maps is again linear.

────────────────────────────────────────────────────────────────────────────────

Associativity and identity

  Associativity:  (R ∘ S) ∘ T = R ∘ (S ∘ T)
  Identity:       I(x) = x, with I ∘ T = T ∘ I = T

These properties mirror the corresponding matrix facts:

  (C B) A = C (B A)
  I A = A I = A

────────────────────────────────────────────────────────────────────────────────

Non-commutativity example

Let R be a 90° rotation and S be a scaling matrix:

  R = [0  -1]   S = [2  0]
      [1   0]       [0  1]

  R S = [0  -1] [2  0]  = [ 0  -1]
        [1   0] [0  1]    [ 2   0]

  S R = [2  0] [0  -1]  = [0  -2]
        [0  1] [1   0]    [1   0]

These are different matrices, so rotating then scaling is not the same
as scaling then rotating. Order matters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. LINEAR TRANSFORMATIONS AND BASIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A linear transformation is completely determined by its action on a basis of the domain. This is a powerful principle: instead of defining the transformation for every possible vector, we only need to specify its values on the basis vectors. The matrix of the transformation is constructed by placing the images of the basis vectors as columns (in the standard basis). This property is what makes matrices so useful: they encode the transformation's effect on the entire space in a compact form. Moreover, if we change the basis, the matrix representation changes via a similarity transformation, but the underlying linear map remains the same. This basis-independence is the foundation for diagonalisation and for understanding eigenvalues and eigenvectors.

A linear transformation is completely determined by what it does to the vectors in a basis.

Example - Standard basis for ℝ²:

  e₁ = [1]    e₂ = [0]
       [0]         [1]

Suppose:

  T(e₁) = [2]    T(e₂) = [1]
          [3]           [4]

Then the matrix representing T is constructed by placing these transformed basis vectors as columns:

  A = [2  1]
      [3  4]

Therefore:

  T(x) = A x

This is a very important principle:

  To understand a linear transformation, it is enough to know how it transforms the basis vectors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. CHANGE OF BASIS AND SIMILARITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The same linear map looks different depending on which basis you choose.
Suppose T has matrix A in the standard basis, and we switch to a basis
whose vectors form the columns of an invertible matrix P. Then the
matrix of T in the new basis is:

  A' = P⁻¹ A P

This operation is called a similarity transformation. A and A' are
called similar matrices. They represent the same linear map in
different coordinate systems.

Key properties of similarity:

  • A and A' have the same determinant
  • A and A' have the same trace
  • A and A' have the same eigenvalues
  • A and A' have the same rank and nullity
  • A and A' have the same characteristic polynomial

The goal of diagonalisation is to find a basis in which A' is diagonal:

  P⁻¹ A P = D

When this succeeds, the columns of P are the eigenvectors of A and the
diagonal entries of D are the eigenvalues. This is one of the most
useful simplifications in all of linear algebra: powers, exponentials,
and other functions of A become trivial to compute in the eigenbasis.

────────────────────────────────────────────────────────────────────────────────

A change of basis by itself is not a change of map

Be careful to distinguish two different things:

  • Change of basis: same map T, different coordinates → A' = P⁻¹ A P
  • Composition:    different maps, fixed coordinates → C = B A

They look similar algebraically but mean different things. Similarity
transforms describe one map in two coordinate systems. Matrix products
describe applying two maps in sequence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. PROJECTIONS AS IDEMPOTENT MAPS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A projection is a linear transformation P with the property:

  P² = P   (applying it twice is the same as applying it once)

Such a map is called idempotent. Geometrically, applying P collapses
the space onto some subspace, and then applying P again does nothing
further, because the vector is already in that subspace.

Example - Orthogonal projection onto the x-axis in ℝ²:

  P = [1  0]
      [0  0]

  P [x] = [x]     and    P [x] = [x]
    [y]   [0]              [0]   [0]

So P² = P. The kernel is the y-axis, and the range is the x-axis.

────────────────────────────────────────────────────────────────────────────────

Properties of projections

  • The kernel and the range intersect only at zero
  • V decomposes as a direct sum: V = ker(P) ⊕ Range(P)
  • Every vector v can be written uniquely as v = v_ker + v_range
  • P keeps the component in Range(P) and discards the component in ker(P)
  • For an orthogonal projection, ker(P) and Range(P) are orthogonal complements
  • An orthogonal projection matrix satisfies P = Pᵀ as well as P² = P

Least squares uses orthogonal projections: the least-squares fit A x̂ is
the orthogonal projection of b onto Col(A), and the residual is the
component discarded by the projection.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. AFFINE MAPS VS LINEAR MAPS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A map of the form T(x) = A x + b with b ≠ 0 is not linear, because
T(0) = b ≠ 0. Such maps are called affine. They preserve lines and
parallelism but not the origin. Translation is the classic example.

Every affine map in ℝⁿ can be turned into a linear map in ℝⁿ⁺¹ by
adding an extra coordinate and using homogeneous coordinates:

  [A  b] [x]  =  [A x + b]
  [0  1] [1]     [   1    ]

The augmented matrix is (n+1)×(n+1) and the resulting map is linear in
ℝⁿ⁺¹. This trick is exactly what GPUs and 3D graphics pipelines do:
they use 4×4 matrices for 3D affine transformations (rotation, scaling,
translation) so that all operations become matrix multiplications.

In linear regression, the model y ≈ mx + b can be written as a matrix
product by putting a column of ones in the design matrix:

  [x₁  1] [m]  ≈  [y₁]
  [x₂  1] [b]     [y₂]

That "1" column encodes the intercept. The map is affine in x, but
linear in (m, b), which is why least squares is still a linear problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. RANK-NULLITY THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Linear transformations are also connected to the Rank-Nullity Theorem. This theorem states that for a linear transformation T: V → W, the dimension of the domain V equals the sum of the dimension of the kernel and the dimension of the range. In matrix terms, nullity(A) + rank(A) = n, where n is the number of columns of A. This theorem is a fundamental conservation law: the "lost" dimensions (nullity) plus the "retained" dimensions (rank) account for the original dimension. It is used to determine the solvability of systems, to analyse the structure of linear maps, and to check for invertibility. The theorem also has practical implications in data science, where it helps in understanding the effective dimensionality of data after a transformation.

Linear transformations are also connected to the Rank-Nullity Theorem.

For a linear transformation:

  T: V → W

the theorem states:

  dim(ker T) + dim(Range T) = dim(V)

For a matrix A, this becomes:

  nullity(A) + rank(A) = n

where n is the number of columns of A.

This theorem tells us how the dimensions of the kernel and range are related.

────────────────────────────────────────────────────────────────────────────────

Intuition for the theorem

Pick a basis for ker(T): v₁, ..., vₖ. Extend it to a basis for V by
adding u₁, ..., uᵣ. Then every vector in V is uniquely a combination:

  x = c₁v₁ + ... + cₖvₖ + d₁u₁ + ... + dᵣuᵣ

Applying T kills the v-terms (they are in the kernel):

  T(x) = d₁T(u₁) + ... + dᵣT(uᵣ)

The vectors T(u₁), ..., T(uᵣ) span Range(T) and are linearly independent
(if a combination were zero, it would land in the kernel, contradicting
the basis construction). So they form a basis for Range(T), giving:

  dim(Range T) = r
  dim(V) = k + r = dim(ker T) + dim(Range T)

This is the complete proof in outline.

────────────────────────────────────────────────────────────────────────────────

Practical consequences

  • If nullity = 0 then rank = n and T is injective.
  • If rank = m (for T: ℝⁿ → ℝᵐ) then T is surjective.
  • For a square n×n matrix: invertible ⟺ rank = n ⟺ nullity = 0.
  • In data science, the rank of a data matrix tells you the effective
    number of independent features after a linear transformation.
  • In PCA, you look for the directions with the largest singular values,
    which are precisely the directions where the map does not lose
    information.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. EIGENVECTORS AS A PREVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Most linear transformations change the direction of nearly every vector.
But certain special vectors are only scaled, not rotated:

  T(v) = λ v

Such a vector v is called an eigenvector, and λ is the corresponding
eigenvalue. Geometrically, eigenvectors are the invariant directions of
the transformation.

Example:

  A = [3  0]
      [0  1]

  A [1]  =  [3]  = 3 [1]
    [0]     [0]      [0]

  A [0]  =  [0]  = 1 [0]
    [1]     [1]      [1]

So e₁ is an eigenvector with eigenvalue 3, and e₂ is an eigenvector
with eigenvalue 1. The map stretches the x-direction by 3 and leaves
the y-direction alone.

For a general matrix, eigenvalues satisfy the characteristic equation:

  det(A - λ I) = 0

Solving this polynomial for λ gives the eigenvalues. Each eigenvalue
then gives a system (A - λI) v = 0 whose solutions are the eigenvectors.

Finding the eigenbasis is the key to understanding what a transformation
"really does": in the eigenbasis, a diagonalisable transformation is
just independent scaling along each axis. This is the deepest geometric
statement about a linear map, and it connects directly to change of
basis, similarity, and diagonalisation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. APPLICATIONS OF LINEAR TRANSFORMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Linear Transformations are used throughout mathematics, science, and technology.

  1. Computer Graphics
     • Rotation, scaling, reflection, projection, and movement of objects

  2. Game Development
     • Transforming position and orientation of characters, cameras, and objects

  3. Robotics
     • Describing position and orientation of robotic arms and components

  4. Computer Vision
     • Manipulating images
     • Converting between coordinate systems

  5. Engineering
     • Modeling physical systems
     • Coordinate changes

  6. Machine Learning
     • Representing changes in feature spaces
     • Manipulating vectors and matrices

  7. Data Science
     • Changing data representations
     • Dimensionality reduction

  8. Physics
     • Describing changes in coordinate systems
     • Physical states

  9. Economics
     • Modeling relationships between variables
     • Input-output analysis

  10. Control Systems
     • System analysis
     • State-space representations

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In summary, a Linear Transformation is a function between vector spaces that preserves vector addition and scalar multiplication.

The two defining properties are:

  T(u + v) = T(u) + T(v)
  T(c v) = c T(v)

A linear transformation can often be represented using a matrix:

  T(x) = A x

The columns of A are the images of the standard basis vectors. This is
why knowing T on a basis is enough to know T everywhere.

Important concepts associated with linear transformations:

  • Kernel vectors mapped to zero
  • Range/Image all possible outputs
  • Rank dimension of the range
  • Nullity dimension of the kernel
  • One-to-one different inputs produce different outputs (ker = {0})
  • Onto every vector in the codomain can be reached (Range = W)
  • Invertible the transformation can be reversed (square, det ≠ 0)
  • Composition multiple transformations can be combined
  • Similarity same map in a different basis, A' = P⁻¹ A P
  • Projection idempotent map, P² = P
  • Affine map linear plus translation, T(x) = A x + b

Key Matrices for Transformations:

  • Scaling:    A = [a  0]
                    [0  b]

  • Rotation:   A = [cos(θ)  -sin(θ)]
                    [sin(θ)   cos(θ)]

  • Reflection: A = [1   0]
                    [0  -1]

  • Shear:      A = [1  k]
                    [0  1]

  • Projection: A = [1  0]
                    [0  0]

Key theorems to remember:

  • Rank-Nullity:     dim(ker T) + dim(Range T) = dim(V)
  • Injective test:   ker(T) = {0}
  • Surjective test:  Range(T) = W
  • Invertibility:    square ⟺ injective ⟺ surjective ⟺ det ≠ 0
  • Basis principle:  T is determined by its values on a basis
  • Similarity:       A' = P⁻¹ A P preserves det, trace, rank, eigenvalues

The key idea to remember:

  A Linear Transformation is a rule that transforms vectors while preserving the fundamental structure of addition and scalar multiplication. Matrices provide a powerful way to represent and study these transformations.

Understanding Linear Transformations provides a foundation for studying matrix representations, kernel and range, rank-nullity, change of basis, eigenvalues and eigenvectors, diagonalization, projections, and many real-world applications of Linear Algebra.
  `,
  examples: [
    "Linear transformation: T(x,y) = (2x,2y) doubles both components",
    "Matrix representation: T(x) = Ax",
    "Scaling: A = [[2,0],[0,3]] scales x by 2 and y by 3",
    "Rotation: A = [[cos(θ),-sin(θ)],[sin(θ),cos(θ)]]",
    "Reflection: A = [[1,0],[0,-1]] reflects across x-axis",
    "Shear: A = [[1,k],[0,1]] horizontal shear",
    "Kernel: ker(T) = {v | T(v) = 0}",
    "Range: Range(T) = Col(A)",
    "One-to-one iff ker(T) = {0}",
    "Onto iff Range(T) = W",
    "Invertible iff det(A) ≠ 0",
    "Composition: (S∘T)(x) = B A x",
    "Rank-Nullity: dim(ker T) + dim(Range T) = dim(V)",
    "Represent a rotation in R^2 with a matrix",
    "Find the kernel of a projection transformation.",
    "Check linearity: T(0) = 0 is necessary but not sufficient",
    "T(x) = 2x + 3 is not linear (affine)",
    "Build A from basis images: columns = T(e₁), T(e₂), ...",
    "Non-commutativity: R S ≠ S R for rotation and scaling",
    "Similarity: A' = P⁻¹ A P has same eigenvalues and rank",
    "Projection is idempotent: P² = P",
    "Affine map T(x) = Ax + b becomes linear in homogeneous coordinates",
    "Eigenvector: T(v) = λv; solve det(A - λI) = 0",
    "Invertibility theorem: square A invertible ⟺ injective ⟺ surjective",
  ],
};

export default topic;