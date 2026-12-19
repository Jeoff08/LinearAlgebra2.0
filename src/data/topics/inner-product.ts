const topic = {
  id: "inner-product",
  title: "Inner Product Spaces",
  summary:
    "Inner products, norms, Cauchy–Schwarz, triangle inequality and orthogonality in abstract spaces.",
  details: `
Inner Product Spaces are vector spaces equipped with a special operation called an inner product. The inner product allows us to measure relationships between vectors, such as their length, angle, and orthogonality. In ordinary Euclidean space, the familiar dot product is an example of an inner product. The concept of an inner product generalizes the geometric notions we are accustomed to in two and three dimensions to arbitrary vector spaces, including spaces of functions, polynomials, and infinite-dimensional sequences. This generalization is what makes inner product spaces so powerful: they enable us to apply geometric intuition and reasoning to problems far beyond traditional geometry. Inner products form the foundation for many areas of mathematics and its applications, including Fourier analysis, quantum mechanics, signal processing, and machine learning. By equipping a vector space with an inner product, we can define lengths, angles, distances, and orthogonality, which are essential for optimization, approximation, and data analysis.

Inner Product Spaces are important because they extend the familiar ideas of geometry into more general vector spaces. They allow us to talk about concepts such as distance, angles, perpendicularity, projections, orthogonality, and orthonormal bases even when we are working with abstract vectors.

The inner product is commonly written as ⟨u,v⟩ and produces a scalar.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

0. THE AXIOMS: WHAT MAKES AN INNER PRODUCT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An inner product on a real vector space V is a function ⟨·,·⟩ : V × V → ℝ satisfying four axioms for all u, v, w ∈ V and c ∈ ℝ:

  (I1) Additivity in the first slot:
         ⟨u + v, w⟩ = ⟨u, w⟩ + ⟨v, w⟩

  (I2) Homogeneity in the first slot:
         ⟨c u, v⟩ = c ⟨u, v⟩

  (I3) Symmetry:
         ⟨u, v⟩ = ⟨v, u⟩

  (I4) Positive definiteness:
         ⟨v, v⟩ ≥ 0,  and  ⟨v, v⟩ = 0 ⟺ v = 0

(I1) and (I2) together are called linearity in the first argument. By symmetry, the inner product is then also linear in the second argument. An inner product that is symmetric and linear in each slot is called bilinear.

For a complex vector space, the axioms are the same except that symmetry is replaced by conjugate symmetry, and linearity is required in the first slot only:

  (I3') Conjugate symmetry: ⟨u, v⟩ = conjugate(⟨v, u⟩)
  (I4') Positive definiteness: ⟨v, v⟩ ≥ 0, with equality iff v = 0

Conjugate symmetry forces ⟨v, v⟩ to be a real number, which is what makes positive definiteness meaningful. It also forces the inner product to be conjugate-linear (not linear) in the second slot:

  ⟨u, c v⟩ = conjugate(c) ⟨u, v⟩

A vector space equipped with such an inner product is called an inner product space (or a pre-Hilbert space). If the space is complete with respect to the norm it defines, it is a Hilbert space. ℝⁿ and ℂⁿ with their standard inner products are the basic examples.

The payoff of the axioms is that everything in ordinary Euclidean geometry length, angle, distance, orthogonality, projection can be defined purely from ⟨·,·⟩ and will still obey the familiar rules, no matter what the underlying vector space is.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE STANDARD DOT PRODUCT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest example of an inner product is the dot product in ℝⁿ, which is the standard inner product on Euclidean space. It is defined as the sum of the products of corresponding components of two vectors. The dot product is the most familiar inner product because it directly generalizes the geometric notion of projection from two and three dimensions. It allows us to compute lengths (via the norm), angles (via the cosine formula), and to test orthogonality. In applications like machine learning, the dot product measures similarity between feature vectors; in physics, it computes work done by a force. The dot product is linear in each argument, symmetric, and positive definite, which makes it a simple but powerful tool. Understanding the dot product in ℝⁿ is the first step toward understanding inner products in more abstract spaces, as it illustrates all the essential properties without the added complexity of general vector spaces.

For two vectors:

  u = [u₁]    v = [v₁]
      [u₂]        [v₂]
      [⋮ ]        [⋮ ]
      [uₙ]        [vₙ]

their inner product is:

  ⟨u,v⟩ = u₁v₁ + u₂v₂ + ... + uₙvₙ

Example:

  u = [2]    v = [4]
      [3]        [1]

Their inner product is:

  ⟨u,v⟩ = (2)(4) + (3)(1) = 8 + 3 = 11

Therefore:

  ⟨u,v⟩ = 11

In matrix notation, the real dot product is

  ⟨u,v⟩ = uᵀ v

and the complex one is

  ⟨u,v⟩ = u* v

where u* = (ū)ᵀ is the conjugate transpose. Both are compact and convenient; the same quantity can be written ⟨u,v⟩, u·v, or uᵀv depending on context.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PROPERTIES OF AN INNER PRODUCT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An inner product must satisfy several important properties. For real vector spaces, these include linearity, symmetry, and positive definiteness. These axioms ensure that the inner product behaves like the familiar dot product in Euclidean space, capturing the essential geometric structure. Linearity means that the inner product distributes over addition and scales with scalar multiplication, which allows us to compute inner products by breaking vectors into components. Symmetry means that the inner product is commutative, which is natural for measuring the relationship between two vectors. Positive definiteness ensures that the inner product of a vector with itself is always non-negative, and is zero only for the zero vector, which is essential for defining lengths and distances. These properties are not arbitrary; they are precisely what is needed to make geometry work in any vector space.

────────────────────────────────────────────────────────────────────────────────

Linearity

The inner product behaves linearly with respect to vector addition and scalar multiplication.

  ⟨u + v, w⟩ = ⟨u,w⟩ + ⟨v,w⟩

  ⟨cu, v⟩ = c⟨u,v⟩

This means that we can distribute the inner product over vector operations.

For real spaces, symmetry extends linearity to the second slot:

  ⟨w, u + v⟩ = ⟨u, w⟩ + ⟨v, w⟩  = ... (by symmetry, also linear in the second slot)

The general distributive consequences:

  ⟨u + v, w + z⟩ = ⟨u,w⟩ + ⟨u,z⟩ + ⟨v,w⟩ + ⟨v,z⟩
  ⟨c u, d v⟩     = c d ⟨u,v⟩
  ⟨0, v⟩ = ⟨v, 0⟩ = 0
  ⟨u, v + c w⟩ = ⟨u,v⟩ + c ⟨u,w⟩   (real case)

────────────────────────────────────────────────────────────────────────────────

Symmetry

For real vector spaces:

  ⟨u,v⟩ = ⟨v,u⟩

Example:

  ⟨u,v⟩ = (1)(3) + (2)(4) = 3 + 8 = 11

Reversing the vectors gives the same result:

  ⟨v,u⟩ = (3)(1) + (4)(2) = 3 + 8 = 11

In the complex case, symmetry becomes conjugate symmetry: reversing the order conjugates the result, and ⟨v,v⟩ is always real.

────────────────────────────────────────────────────────────────────────────────

Positive Definiteness

For every vector v:

  ⟨v,v⟩ ≥ 0

and:

  ⟨v,v⟩ = 0  only when  v = 0

This property allows us to use the inner product to define the length of a vector.

────────────────────────────────────────────────────────────────────────────────

Consequences worth knowing

  • Uniqueness of the zero vector: the only vector orthogonal to everything is 0.
  • Nondegeneracy: if ⟨u,w⟩ = ⟨v,w⟩ for all w, then u = v.
  • Bilinearity lets you compute ⟨u,v⟩ from coordinates:
      If u = Σ aᵢ eᵢ and v = Σ bⱼ eⱼ, then
      ⟨u,v⟩ = Σᵢ Σⱼ aᵢ bⱼ ⟨eᵢ,eⱼ⟩.
    So an inner product is completely determined by its Gram matrix ⟨eᵢ,eⱼ⟩ on a basis.
  • ⟨v,v⟩ is a quadratic form in the coordinates of v. For the standard dot product it is
    simply the sum of squares.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. NORM OR LENGTH OF A VECTOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The norm of a vector represents its length. The norm is defined using the inner product: ||v|| = √⟨v,v⟩. This definition is a direct generalization of the Euclidean norm in ℝⁿ. The norm satisfies several important properties: it is always non-negative, it scales with scalar multiplication (||cv|| = |c| ||v||), and it satisfies the triangle inequality. The norm allows us to quantify the size of a vector, which is essential for measuring distances, errors, and magnitudes. In data science, the norm is used to regularize models and to measure the magnitude of feature vectors. In physics, the norm corresponds to the magnitude of a force or velocity. The ability to define a norm from an inner product is one of the key reasons why inner product spaces are so useful: they come with a built-in notion of length that is compatible with the vector space structure.

The norm of a vector represents its length.

The norm is defined using the inner product:

  ||v|| = √⟨v,v⟩

Example:

  v = [3]
      [4]

We calculate:

  ⟨v,v⟩ = 3² + 4² = 9 + 16 = 25

Therefore:

  ||v|| = √25 = 5

Thus:

  ||v|| = 5

This is the familiar Pythagorean theorem expressed using Linear Algebra.

────────────────────────────────────────────────────────────────────────────────

The four norm properties

  (N1) Positivity:         ||v|| ≥ 0, with ||v|| = 0 iff v = 0
  (N2) Absolute homogeneity: ||c v|| = |c| ||v||
  (N3) Triangle inequality: ||u + v|| ≤ ||u|| + ||v||
  (N4) Scaling of inner products follows: ||c v||² = c² ⟨v,v⟩ in the real case

The norm always comes from the inner product by ||v|| = √⟨v,v⟩, but not every norm comes from an inner product. The parallelogram law in section 13 is the exact test: a norm is induced by an inner product if and only if it satisfies that law.

A unit vector has norm 1. Every nonzero vector can be normalized:

  v̂ = v / ||v||

Normalization preserves direction and discards magnitude. It is the first step of Gram-Schmidt and is what orthonormal bases are made of.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DISTANCE BETWEEN VECTORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inner product can also be used to calculate the distance between two vectors. The distance between u and v is defined as the norm of their difference: d(u,v) = ||u - v||. This definition extends the usual Euclidean distance to any inner product space. Distance is a metric that measures how far apart two vectors are; it is symmetric, non-negative, and satisfies the triangle inequality. In machine learning, distance metrics are used in clustering and classification algorithms like k-nearest neighbors. In signal processing, distances measure the similarity between signals. In optimization, distances are used to measure the error between a prediction and an actual value. The ability to define distance from an inner product makes inner product spaces a natural setting for approximation and error analysis.

The distance between u and v is:

  d(u,v) = ||u - v||

Example:

  u = [5]    v = [2]
      [4]        [1]

First calculate:

  u - v = [3]
          [3]

Then:

  ||u - v|| = √(3² + 3²) = √18 = 3√2

Therefore:

  d(u,v) = 3√2

────────────────────────────────────────────────────────────────────────────────

Metric properties of d

  • d(u,v) ≥ 0, with d(u,v) = 0 iff u = v
  • d(u,v) = d(v,u)
  • d(u,w) ≤ d(u,v) + d(v,w)   (triangle inequality)

Because the norm comes from an inner product, the distance additionally satisfies the parallelogram law:

  d(u,v)² + d(u,w)² = 2 d((v+w)/2, u)² + 2 d((v-w)/2, u)²

for any u, v, w. So d is not just any metric; it is a Euclidean-type metric.

Translation invariance is another consequence:

  d(u + w, v + w) = d(u, v)

Distances in inner product spaces are unchanged by adding the same vector to both ends.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. ORTHOGONALITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the most important applications of inner products is determining whether two vectors are orthogonal, meaning perpendicular. Two vectors are orthogonal if their inner product is zero: u ⟂ v ⟺ ⟨u,v⟩ = 0. Orthogonality is a fundamental geometric concept that extends beyond Euclidean geometry to any inner product space. Orthogonal vectors are independent and do not share any component in each other's direction. In data analysis, orthogonal features are uncorrelated and provide independent information. In signal processing, orthogonal signals can be transmitted without interference. In linear algebra, orthogonal sets are automatically linearly independent (unless they contain the zero vector), which makes them ideal for constructing bases. The concept of orthogonality underpins the Gram-Schmidt process, QR decomposition, and many other algorithms.

Two vectors are orthogonal if their inner product is zero:

  u ⟂ v  ⟺  ⟨u,v⟩ = 0

Example:

  u = [1]    v = [ 2]
      [2]        [-1]

Calculate their inner product:

  ⟨u,v⟩ = (1)(2) + (2)(-1) = 2 - 2 = 0

Therefore:

  u ⟂ v

This means that the vectors are perpendicular.

────────────────────────────────────────────────────────────────────────────────

Notes on orthogonality

  • 0 is orthogonal to every vector, including itself.
  • Orthogonality depends on the inner product, not only on the coordinates. Two vectors
    that look perpendicular in the standard dot product may not be orthogonal under a
    different inner product.
  • Orthogonality in an inner product space is always relative to that inner product.
  • In ℝⁿ with the standard inner product, u ⟂ v means uᵀv = 0, which is the familiar
    perpendicularity condition.
  • Pythagorean theorem generalizes: if u ⟂ v, then
      ||u + v||² = ||u||² + ||v||².
    The cross terms vanish because ⟨u,v⟩ = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. ANGLE BETWEEN VECTORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inner product can also be used to find the angle between two nonzero vectors. The formula cos(θ) = ⟨u,v⟩ / (||u|| ||v||) relates the inner product to the cosine of the angle. This is a direct generalization of the formula from Euclidean geometry: the dot product of two vectors equals the product of their lengths times the cosine of the angle between them. This formula allows us to define angles in any inner product space, which is crucial for understanding the geometric relationship between abstract vectors. For example, if the inner product is zero, the angle is 90° (orthogonal); if the inner product equals the product of the norms, the angle is 0° (same direction); if the inner product is negative, the angle is obtuse. This concept is used in machine learning to compute the cosine similarity between document vectors, which measures the similarity of texts.

The formula is:

  cos(θ) = ⟨u,v⟩ / (||u|| ||v||)

Therefore:

  θ = cos⁻¹( ⟨u,v⟩ / (||u|| ||v||) )

Example:

  u = [1]    v = [1]
      [0]        [1]

Their inner product is:

  ⟨u,v⟩ = 1(1) + 0(1) = 1

Their norms are:

  ||u|| = 1    and    ||v|| = √2

Therefore:

  cos(θ) = 1 / (1 · √2) = 1/√2

Thus:

  θ = 45°

So the angle between the vectors is 45°.

────────────────────────────────────────────────────────────────────────────────

Is the formula well defined?

The cos formula requires that ⟨u,v⟩ / (||u|| ||v||) lie in [-1, 1], and the Cauchy-Schwarz inequality (section 11) guarantees exactly this. Without Cauchy-Schwarz, the inverse cosine could be undefined. This is one of the main reasons the inequality matters: it makes the geometric interpretation of the inner product legitimate.

Endpoint cases:

  ⟨u,v⟩ =  ||u|| ||v||   →  θ = 0      (same direction)
  ⟨u,v⟩ =  0             →  θ = 90°    (orthogonal)
  ⟨u,v⟩ = -||u|| ||v||   →  θ = 180°   (opposite directions)

Cosine similarity

Normalizing to remove magnitude yields

  cos_sim(u,v) = ⟨u,v⟩ / (||u|| ||v||)

which is the cosine of the angle. It is a similarity measure, not a distance: it ranges over [-1, 1], ignores magnitude, and does not satisfy the triangle inequality. Two vectors that point in the same direction get similarity 1 no matter how different their lengths are. This is why it is popular in text retrieval, where document length is largely irrelevant, and why it can be misleading when magnitude carries meaning.

In the complex case the angle formula uses the real part:

  cos θ = Re(⟨u,v⟩) / (||u|| ||v||)

since ⟨u,v⟩ need not be real.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. ORTHOGONAL SETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A set of vectors is called an orthogonal set if every pair of different vectors is orthogonal. Orthogonal sets are very useful because their vectors are automatically linearly independent as long as none of the vectors is the zero vector. This property makes orthogonal sets ideal for constructing bases. In an orthogonal basis, the coordinates of a vector can be computed easily using inner products, without solving a linear system. This is the basis for Fourier series and many other expansions. Orthogonal sets also appear in data compression and signal processing, where they allow efficient representation of signals. The importance of orthogonal sets lies in their simplicity and the computational advantages they provide.

A set of vectors is called an orthogonal set if every pair of different vectors is orthogonal.

Example:

  v₁ = [1]    v₂ = [0]
       [0]         [1]

Their inner product is:

  ⟨v₁,v₂⟩ = 0

Therefore, they form an orthogonal set.

Orthogonal sets are very useful because their vectors are automatically linearly independent as long as none of the vectors is the zero vector.

────────────────────────────────────────────────────────────────────────────────

Proof that an orthogonal set is linearly independent

Let {v₁, ..., vₖ} be an orthogonal set of nonzero vectors. Suppose

  c₁ v₁ + c₂ v₂ + ... + cₖ vₖ = 0

Take the inner product of both sides with vⱼ:

  ⟨c₁ v₁ + ... + cₖ vₖ, vⱼ⟩ = ⟨0, vⱼ⟩ = 0

Expand using linearity:

  c₁⟨v₁,vⱼ⟩ + ... + cⱼ⟨vⱼ,vⱼ⟩ + ... + cₖ⟨vₖ,vⱼ⟩ = 0

Every term ⟨vᵢ,vⱼ⟩ with i ≠ j is zero by orthogonality, leaving

  cⱼ ⟨vⱼ,vⱼ⟩ = 0

Since vⱼ ≠ 0 and the inner product is positive definite, ⟨vⱼ,vⱼ⟩ > 0, so cⱼ = 0. This holds for every j, so all coefficients vanish and the set is linearly independent.

The hypothesis "nonzero" is essential: {0, v₁, ...} is orthogonal but dependent, because 1 · 0 + 0 + ... = 0 is a nontrivial relation.

An orthogonal set is therefore also a "free" set: no vector can be written as a combination of the others. This is why orthogonal bases are so convenient you get independence for free.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. ORTHONORMAL SETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An orthonormal set is a set of vectors that is both orthogonal (every pair is perpendicular) and normalized (every vector has length 1). Orthonormal sets are the "gold standard" for bases because they are the simplest to work with. In an orthonormal basis, the coordinates of a vector are simply the inner products with the basis vectors. This makes computations extremely efficient and numerically stable. The standard basis in ℝⁿ is orthonormal, but there are many others. Orthonormal bases are used extensively in numerical linear algebra (e.g., QR decomposition), in signal processing (e.g., wavelets), and in quantum mechanics (where they represent complete sets of states). The Gram-Schmidt process is a systematic way to construct an orthonormal set from any linearly independent set of vectors.

An orthonormal set is a set of vectors that is both:

  • Orthogonal (every pair is perpendicular)
  • Normalized (every vector has length 1)

Example:

  e₁ = [1]    e₂ = [0]
       [0]         [1]

They are orthogonal because:

  ⟨e₁,e₂⟩ = 0

They also have length 1:

  ||e₁|| = 1    and    ||e₂|| = 1

Therefore, they form an orthonormal basis for ℝ².

────────────────────────────────────────────────────────────────────────────────

Coordinates in an orthonormal basis

If {e₁, ..., eₙ} is an orthonormal basis of V, then every v ∈ V has the expansion

  v = ⟨v,e₁⟩ e₁ + ⟨v,e₂⟩ e₂ + ... + ⟨v,eₙ⟩ eₙ

and the coordinate vector of v in this basis is

  [ ⟨v,e₁⟩, ⟨v,e₂⟩, ..., ⟨v,eₙ⟩ ]ᵀ

No linear system needs to be solved: each coordinate is a single inner product. That is the computational advantage of orthonormality, and it is what makes Fourier expansions, wavelet transforms, and quantum-mechanical basis decompositions practical.

Comparison of the three kinds of basis:

  basis            coordinates require      effort
  -----------      --------------------     -------------------------------
  general basis    solve a linear system    row reduction
  orthogonal       divide by ⟨eᵢ,eᵢ⟩        one inner product per coordinate
  orthonormal      nothing extra            ⟨v,eᵢ⟩ directly

For an orthogonal (not yet normalized) basis the expansion is

  v = Σ ⟨v,eᵢ⟩ / ⟨eᵢ,eᵢ⟩ · eᵢ

so normalization only saves a division.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. PROJECTION OF ONE VECTOR ONTO ANOTHER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inner products are also used to find the projection of one vector onto another. The projection of u onto v is proj_v(u) = (⟨u,v⟩ / ⟨v,v⟩) · v. This gives the component of u that lies in the direction of v. The projection is a fundamental operation in geometry, physics, and data analysis. In linear regression, the predicted values are the projection of the observed values onto the column space of the design matrix. In signal processing, projection is used to decompose signals into components. In computer graphics, it is used to compute shadows and reflections. The projection is also the basis for the Gram-Schmidt process and for solving least-squares problems. Understanding projection is essential for grasping the geometric interpretation of linear algebra and for many practical algorithms.

The projection of u onto v is:

  proj_v(u) = (⟨u,v⟩ / ⟨v,v⟩) · v

Example:

  u = [3]    v = [1]
      [2]        [0]

First:

  ⟨u,v⟩ = 3(1) + 2(0) = 3

Also:

  ⟨v,v⟩ = 1² + 0² = 1

Therefore:

  proj_v(u) = (3/1) · [1] = [3]
                       [0]   [0]

Thus:

  proj_v(u) = [3]
              [0]

The projection represents the component of u that lies in the direction of v.

────────────────────────────────────────────────────────────────────────────────

How the formula comes about

We want a scalar t such that t v is the point on the line through v closest to u. "Closest" means minimizing ||u - t v||². Expand:

  ||u - t v||² = ⟨u - t v, u - t v⟩
               = ⟨u,u⟩ - 2t⟨u,v⟩ + t²⟨v,v⟩

This is a quadratic in t. Its derivative with respect to t is

  -2⟨u,v⟩ + 2t⟨v,v⟩

Setting the derivative to zero gives

  t = ⟨u,v⟩ / ⟨v,v⟩

so the closest point is exactly (⟨u,v⟩ / ⟨v,v⟩) v. The same t arises from requiring that the residual u - t v be orthogonal to v:

  ⟨u - t v, v⟩ = 0   →   ⟨u,v⟩ - t⟨v,v⟩ = 0

Both derivations give the same answer, which is the geometric content of the projection formula.

────────────────────────────────────────────────────────────────────────────────

Properties of projection onto a fixed nonzero v

  • Residual orthogonality:  u - proj_v(u)  ⟂  v
  • Linearity in u:          proj_v(c u + w) = c proj_v(u) + proj_v(w)
  • Idempotence:             proj_v(proj_v(u)) = proj_v(u)
  • Self-adjointness:        ⟨proj_v(u), w⟩ = ⟨u, proj_v(w)⟩
  • Best approximation:      proj_v(u) minimizes ||u - w|| over all w in span{v}
  • Direction:               proj_v(u) = (⟨u,v⟩/⟨v,v⟩) v is a scalar multiple of v
  • Zero case:               u ⟂ v if and only if proj_v(u) = 0

The scalar ⟨u,v⟩/⟨v,v⟩ is the signed coordinate of u along the line spanned by v. If v is a unit vector, it simplifies to ⟨u,v⟩, which is why unit vectors are convenient in computations.

A geometric remark: when u and v are both nonzero, the length of the projection is ||proj_v(u)|| = ||u|| |cos θ|, the adjacent side of the right triangle formed by u and its projection. The residual is the opposite side. That is the original Euclidean picture, generalised to any inner product space.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. INNER PRODUCT SPACES AND COMPLEX VECTORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inner products are not limited to real vector spaces. They can also be defined on complex vector spaces. For complex vectors, the inner product uses the complex conjugate to ensure positive definiteness. The standard complex inner product is ⟨u,v⟩ = ūᵀ v, where ū is the complex conjugate of u. This definition ensures that ⟨v,v⟩ is real and non-negative, which is essential for defining a norm. Complex inner product spaces are fundamental in quantum mechanics, where states are represented as complex vectors and the inner product gives probability amplitudes. They are also used in signal processing for analyzing complex signals and in electrical engineering for power calculations. The properties of complex inner products are similar to the real case, but with conjugate symmetry instead of symmetry. Understanding complex inner products is essential for advanced applications in physics and engineering.

For complex vectors u, v ∈ ℂⁿ, the standard complex inner product is:

  ⟨u,v⟩ = ūᵀ v

where ū is the complex conjugate of u.

Example:

  u = [1 + i]
      [2    ]

Its conjugate is:

  ū = [1 - i]
      [2    ]

The inner product of u with itself is:

  ⟨u,u⟩ = (1-i)(1+i) + (2)(2)

Since:

  (1-i)(1+i) = 2

We get:

  ⟨u,u⟩ = 2 + 4 = 6

Therefore:

  ||u|| = √6

This is one reason Inner Product Spaces are important when working with complex vector spaces and quantum mechanics.

────────────────────────────────────────────────────────────────────────────────

Why the conjugate is needed

Consider u = (1, i)ᵀ in ℂ². Without conjugation, the naive sum of squares would be

  1·1 + i·i = 1 + (-1) = 0

which would be zero for a nonzero vector, violating positive definiteness. With conjugation:

  ⟨u,u⟩ = (1)(1) + (conjugate of i)(i) = 1 + (-i)(i) = 1 + 1 = 2

so ⟨u,u⟩ > 0 and ||u|| = √2, as it should be. Conjugation is exactly the adjustment that turns the "sum of squares" into a genuine length in the complex setting.

Consequences:

  • ⟨u,v⟩ = conjugate(⟨v,u⟩) rather than ⟨u,v⟩ = ⟨v,u⟩.
  • ⟨v,v⟩ is real and ≥ 0, so ||v|| is well defined.
  • ⟨u, c v⟩ = conjugate(c) ⟨u,v⟩: the inner product is linear in the first slot and
    conjugate-linear in the second. (In physics, the convention is reversed: the inner
    product is conjugate-linear in the first slot and linear in the second. Both
    conventions are valid; only consistency matters.)
  • The norm of a complex vector is still real: ||v|| = √⟨v,v⟩.
  • All the geometric statements (Cauchy-Schwarz, triangle inequality, orthogonality,
    projection) go through unchanged once symmetry is replaced by conjugate symmetry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. CAUCHY-SCHWARZ INEQUALITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An important theorem involving inner products is the Cauchy-Schwarz Inequality: |⟨u,v⟩| ≤ ||u|| · ||v||. This inequality states that the absolute value of the inner product cannot be larger than the product of the lengths of the two vectors. It is one of the most important inequalities in mathematics because it has far-reaching consequences. It implies that the cosine of the angle between two vectors is always between -1 and 1, which is geometrically intuitive. It is used to prove the triangle inequality, to establish the equivalence of norms, and to derive many other results. In probability theory, it is used to prove the covariance inequality; in functional analysis, it is used to prove the continuity of linear functionals. The Cauchy-Schwarz inequality is a cornerstone of linear algebra and its applications.

An important theorem involving inner products is the Cauchy-Schwarz Inequality:

  |⟨u,v⟩| ≤ ||u|| · ||v||

This inequality states that the absolute value of the inner product cannot be larger than the product of the lengths of the two vectors.

Example:

  If ||u|| = 3 and ||v|| = 4, then:

  |⟨u,v⟩| ≤ 12

This theorem is important in many areas of mathematics and is also used in proving other important results.

────────────────────────────────────────────────────────────────────────────────

Proof sketch

For any real t,

  0 ≤ ||u - t v||² = ⟨u,u⟩ - 2t⟨u,v⟩ + t²⟨v,v⟩

This quadratic in t is non-negative for every t, so its discriminant must be non-positive:

  (2⟨u,v⟩)² - 4⟨u,u⟩⟨v,v⟩ ≤ 0

which rearranges to

  ⟨u,v⟩² ≤ ⟨u,u⟩ ⟨v,v⟩ = ||u||² ||v||²

Taking square roots gives |⟨u,v⟩| ≤ ||u|| ||v||. If v = 0 the inequality is trivial. For the complex case, replace ⟨u,v⟩ by |⟨u,v⟩| in the argument and consider ||u - t e^{iφ} v||² with φ chosen to align phases.

When equality holds

Equality holds if and only if one vector is a scalar multiple of the other:

  |⟨u,v⟩| = ||u|| ||v||   ⟺   u and v are linearly dependent

So Cauchy-Schwarz is an equality precisely in the "same line" case, and strict otherwise. This is the algebraic statement of the geometric intuition that the cosine has magnitude 1 only when the vectors are parallel.

Consequences:

  • cos θ ∈ [-1, 1], so angles are well defined.
  • |⟨u,v⟩| is a measure of alignment bounded by the product of magnitudes.
  • For vectors in probability: Cov(X,Y)² ≤ Var(X) Var(Y).
  • The triangle inequality follows in one line (section 12).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. TRIANGLE INEQUALITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Triangle Inequality is another important result derived from inner products: ||u + v|| ≤ ||u|| + ||v||. This inequality states that the length of the sum of two vectors is less than or equal to the sum of their lengths. It is a geometric statement that the shortest path between two points is a straight line, and any detour is longer. The triangle inequality is fundamental in metric spaces and is used to prove convergence, to bound errors, and to establish many inequalities. It is also used in numerical analysis to analyze the stability of algorithms. The triangle inequality is a direct consequence of the Cauchy-Schwarz inequality, and it highlights the geometric structure of inner product spaces. It is one of the defining properties of a norm.

The Triangle Inequality is another important result derived from inner products:

  ||u + v|| ≤ ||u|| + ||v||

This inequality states that the length of the sum of two vectors is less than or equal to the sum of their lengths.

Example:

  If ||u|| = 3 and ||v|| = 4, then:

  ||u + v|| ≤ 7

This makes intuitive sense: going from one point to another directly is never longer than taking a detour.

────────────────────────────────────────────────────────────────────────────────

Proof

Square both sides:

  ||u + v||² = ⟨u + v, u + v⟩
             = ⟨u,u⟩ + ⟨u,v⟩ + ⟨v,u⟩ + ⟨v,v⟩
             = ||u||² + 2 Re⟨u,v⟩ + ||v||²

By Cauchy-Schwarz, |⟨u,v⟩| ≤ ||u|| ||v||, so Re⟨u,v⟩ ≤ ||u|| ||v||. Therefore

  ||u + v||² ≤ ||u||² + 2||u|| ||v|| + ||v||² = (||u|| + ||v||)²

Taking square roots (both sides are non-negative) gives

  ||u + v|| ≤ ||u|| + ||v||

The reverse triangle inequality follows by symmetry:

  | ||u|| - ||v|| | ≤ ||u - v||

Both versions are used constantly in error analysis, convergence proofs, and numerical stability arguments.

Equality in the triangle inequality holds when u and v point in the same direction, i.e. one is a non-negative multiple of the other.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. ORTHOGONAL DECOMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An inner product allows a vector to be separated into components that are parallel and perpendicular to another vector or subspace. This is expressed as u = proj_v(u) + u⊥, where proj_v(u) is the component parallel to v, and u⊥ is perpendicular to v. This decomposition is unique and orthogonal, meaning that the parallel and perpendicular components are orthogonal to each other. Orthogonal decomposition is the foundation of least-squares approximation, where we find the closest vector in a subspace to a given vector. It is also used in the Gram-Schmidt process to construct orthogonal bases. In physics, it is used to decompose forces into components. In data analysis, it is used in principal component analysis to separate signal from noise. The ability to decompose vectors orthogonally is one of the most powerful features of inner product spaces.

An inner product allows a vector to be separated into components that are parallel and perpendicular to another vector or subspace.

  u = proj_v(u) + u⊥

Here, proj_v(u) is the component parallel to v, while u⊥ is perpendicular to v.

This idea is extremely useful in least-squares approximation, where we find the closest possible vector to a target vector within a particular subspace.

────────────────────────────────────────────────────────────────────────────────

Uniqueness and the Pythagorean relation

The decomposition is unique. If u = a + b with a ∈ span{v} and b ⟂ v, then a must equal proj_v(u) and b = u - proj_v(u). Because a and b are orthogonal:

  ||u||² = ||a||² + ||b||²

which is the Pythagorean theorem in the inner product space. The "energy" splits without cross terms, and this additivity is what makes orthogonal bases so computationally clean.

Projection onto a subspace

Let W be a subspace with an orthogonal basis {w₁, ..., wₖ}. Then

  proj_W(u) = Σ (⟨u,wᵢ⟩ / ⟨wᵢ,wᵢ⟩) wᵢ

and u - proj_W(u) is orthogonal to every wᵢ, hence to all of W. The vector proj_W(u) is the unique closest point of W to u:

  ||u - proj_W(u)|| ≤ ||u - w||   for all w ∈ W

If the basis is orthonormal, the formula simplifies to

  proj_W(u) = Σ ⟨u,wᵢ⟩ wᵢ

Least squares is the special case where W is a column space: solving AᵀA x̂ = Aᵀb gives the projection of b onto Col(A), with A x̂ the closest possible vector to b in the column space. The residual b - A x̂ is orthogonal to Col(A). This is the link between inner products, projections, and the normal equations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. GRAM-SCHMIDT PROCESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inner Product Spaces also provide the foundation for the Gram-Schmidt Process. The Gram-Schmidt Process takes a set of linearly independent vectors and converts them into an orthogonal or orthonormal set. The process works by successively projecting each vector onto the span of the previous ones and subtracting the projection, thereby removing any component that is already represented. The resulting orthogonal set has the same span as the original set, and after normalization, it becomes an orthonormal basis. The Gram-Schmidt process is essential in numerical linear algebra, where it is used to compute QR decompositions. It is also used in least-squares problems and in constructing orthonormal bases for function spaces (e.g., Legendre polynomials). Understanding the Gram-Schmidt process is key to many applications of inner product spaces.

Inner Product Spaces also provide the foundation for the Gram-Schmidt Process.

The Gram-Schmidt Process takes a set of linearly independent vectors and converts them into an orthogonal or orthonormal set.

Example: Suppose we have two linearly independent vectors v₁ and v₂.

  u₁ = v₁

Then remove the component of v₂ in the direction of u₁:

  u₂ = v₂ - proj_u₁(v₂)

The resulting vectors u₁ and u₂ are orthogonal.

If we then normalize them, we obtain an orthonormal basis.

This is important in QR decomposition, numerical linear algebra, least-squares problems, computer graphics, and scientific computing.

────────────────────────────────────────────────────────────────────────────────

The general algorithm

Given linearly independent v₁, ..., vₖ:

  u₁ = v₁

  uⱼ = vⱼ - Σ_{i=1}^{j-1} proj_{uᵢ}(vⱼ)
      = vⱼ - Σ_{i=1}^{j-1} (⟨vⱼ,uᵢ⟩ / ⟨uᵢ,uᵢ⟩) uᵢ      for j = 2, ..., k

Then optionally normalize:

  eⱼ = uⱼ / ||uⱼ||

The resulting {e₁, ..., eₖ} is orthonormal, and span{e₁, ..., eⱼ} = span{v₁, ..., vⱼ} for every j. The second property is the "nested" or "flag" structure: the orthonormal set builds up the same subspaces one dimension at a time.

────────────────────────────────────────────────────────────────────────────────

Worked example in ℝ³

Take:

  v₁ = [1]   v₂ = [1]   v₃ = [0]
       [1]        [0]        [1]
       [0]        [1]        [1]

Step 1.

  u₁ = v₁ = [1, 1, 0]ᵀ
  ||u₁||² = 2

Step 2.

  ⟨v₂, u₁⟩ = 1·1 + 0·1 + 1·0 = 1
  proj_{u₁}(v₂) = (1/2) [1, 1, 0]ᵀ = [0.5, 0.5, 0]ᵀ
  u₂ = v₂ - proj = [1, 0, 1]ᵀ - [0.5, 0.5, 0]ᵀ = [0.5, -0.5, 1]ᵀ
  ||u₂||² = 0.25 + 0.25 + 1 = 1.5 = 3/2

Check orthogonality:

  u₁ · u₂ = 0.5 - 0.5 + 0 = 0

Step 3.

  ⟨v₃, u₁⟩ = 0·1 + 1·1 + 1·0 = 1
  projection coefficient onto u₁: 1/2
  ⟨v₃, u₂⟩ = 0·0.5 + 1·(-0.5) + 1·1 = 0.5
  projection coefficient onto u₂: 0.5 / (3/2) = 1/3

  u₃ = v₃ - (1/2)u₁ - (1/3)u₂
     = [0, 1, 1]ᵀ - [0.5, 0.5, 0]ᵀ - [1/6, -1/6, 1/3]ᵀ
     = [-2/3, 2/3, 2/3]ᵀ

Check orthogonality:

  u₃ · u₁ = -2/3 + 2/3 + 0 = 0
  u₃ · u₂ = (-2/3)(0.5) + (2/3)(-0.5) + (2/3)(1) = -1/3 - 1/3 + 2/3 = 0

Normalize:

  ||u₁|| = √2
  ||u₂|| = √(3/2) = √6 / 2
  ||u₃|| = √(4/9 + 4/9 + 4/9) = √(4/3) = 2/√3

so

  e₁ = (1/√2) [1, 1, 0]ᵀ
  e₂ = (√6/2)⁻¹ [1/2, -1/2, 1]ᵀ = (2/√6) [1/2, -1/2, 1]ᵀ = (1/√6) [1, -1, 2]ᵀ
  e₃ = (√3/2) [-2/3, 2/3, 2/3]ᵀ = (1/√3) [-1, 1, 1]ᵀ

Check: ||e₂||² = (1/6)(1 + 1 + 4) = 1, and ||e₃||² = (1/3)(1 + 1 + 1) = 1. Good. Every pair has zero inner product, so {e₁, e₂, e₃} is an orthonormal basis of ℝ³, and it has the same span (all of ℝ³) as the original set.

────────────────────────────────────────────────────────────────────────────────

Numerical caution

In exact arithmetic Gram-Schmidt produces perfectly orthogonal vectors. In floating-point arithmetic, repeated subtraction of projections can cause the vectors to lose orthogonality, especially for ill-conditioned sets. The modified Gram-Schmidt variant (subtracting one projection at a time, immediately reusing the updated vector) and the reorthogonalization pass reduce the drift. QR decomposition is the matrix-level version of the same process, and stable routines in libraries are preferable to hand-rolled loops for serious computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. NON-STANDARD INNER PRODUCTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The dot product is not the only inner product on ℝⁿ. Any symmetric positive definite matrix W defines

  ⟨u,v⟩_W = uᵀ W v

which satisfies all four axioms. Choosing W = I recovers the dot product; other choices distort lengths and angles in a controlled way.

Example: with

  W = [2  0]
      [0  5]

the inner product of u = (1, 1)ᵀ and v = (1, 0)ᵀ is

  ⟨u,v⟩_W = uᵀ W v = [1 1] [2 0] [1] = [1 1] [2] = 2
                        [0 5] [0]           [0]

and the weighted norm of u is

  ||u||_W = √(uᵀ W u) = √(2 + 5) = √7

rather than √2. The "directions" that look perpendicular in coordinates may no longer be orthogonal in this inner product, and vice versa.

Function spaces

On the space of continuous functions on [0, 1], a standard inner product is

  ⟨f, g⟩ = ∫₀¹ f(x) g(x) dx

It satisfies all four axioms, with positive definiteness coming from the fact that a continuous nonnegative function with zero integral must be identically zero. This inner product turns polynomials, trigonometric functions, and more into geometric objects: one can speak of the angle between sin x and cos x, project polynomials onto lower-degree polynomials, and build orthogonal families.

Orthogonal families on [-1, 1] with ⟨f, g⟩ = ∫_{-1}^{1} f(x) g(x) dx:

  1, x, x² - 1/3, ...   (Legendre polynomials)
  cos(nx), sin(nx)       (trigonometric, on [0, 2π] with a different normalization)

These arise from Gram-Schmidt applied to the monomials or to {1, cos x, sin x, cos 2x, ...}, and they are the basis of Fourier analysis and spectral methods for differential equations.

Other standard inner product spaces:

  • ℓ²: sequences (a₁, a₂, ...) with Σ |aᵢ|² < ∞, ⟨a,b⟩ = Σ aᵢ b̄ᵢ
  • L²([a,b]): square-integrable functions with ⟨f,g⟩ = ∫ f ḡ dx
  • Sobolev spaces: inner products also involving derivatives
  • Weighted spaces: ⟨f,g⟩ = ∫ w(x) f(x) g(x) dx for a positive weight w

The point of the axioms is that everything in the earlier sections norm, distance, angle, orthogonality, projection, Gram-Schmidt, Cauchy-Schwarz applies verbatim in all of these settings. One theory, many spaces.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. ORTHONORMAL SETS, BESSEL, AND PARSEVAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let {e₁, ..., eₖ} be an orthonormal set in V (not necessarily a basis), and let v ∈ V. The numbers

  cᵢ = ⟨v, eᵢ⟩

are the Fourier coefficients of v with respect to the set. The vector

  p = Σᵢ cᵢ eᵢ

is the orthogonal projection of v onto span{e₁, ..., eₖ}, and the residual v - p is orthogonal to every eᵢ.

Bessel's inequality

  Σᵢ |⟨v, eᵢ⟩|²  ≤  ||v||²

with equality if and only if v lies in span{e₁, ..., eₖ}. The quantity Σ |cᵢ|² is the squared norm of the projection p, so Bessel just says "the projection is no longer than the vector." It follows from

  0 ≤ ||v - p||² = ||v||² - Σ |cᵢ|²

Parseval's identity

If {e₁, ..., eₙ} is an orthonormal basis of V, then

  ||v||² = Σᵢ |⟨v, eᵢ⟩|²

for every v. Energy computed in coordinates equals energy computed directly. This is the finite-dimensional version of Parseval's theorem for Fourier series, and in quantum mechanics the same identity expresses conservation of probability across basis states.

Best approximation

Among all vectors in W = span{e₁, ..., eₖ}, the projection p = Σ ⟨v, eᵢ⟩ eᵢ is the unique closest one to v:

  ||v - p|| ≤ ||v - w||   for all w ∈ W

This is the abstract least-squares principle, and it is the reason Fourier coefficients, orthogonal polynomial coefficients, and regression coefficients are all defined by the same inner-product formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. ORTHOGONAL MATRICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A square real matrix Q is orthogonal if

  Qᵀ Q = Q Qᵀ = I

Equivalently:

  • The columns of Q form an orthonormal basis of ℝⁿ.
  • The rows of Q form an orthonormal basis of ℝⁿ.
  • Q⁻¹ = Qᵀ.
  • det Q = ±1.

Orthogonal matrices preserve the inner product:

  ⟨Q u, Q v⟩ = (Qu)ᵀ(Qv) = uᵀ Qᵀ Q v = uᵀ v = ⟨u,v⟩

Consequences:

  • ||Q v|| = ||v|| for every v.
  • d(Q u, Q v) = d(u, v): distances are unchanged.
  • Angles are unchanged: cos θ is invariant.
  • det Q = ±1: rotations have +1, reflections have -1.

Thus orthogonal matrices are exactly the rigid motions fixing the origin, and they are the discrete version of the "change of orthonormal basis" operation. The change of basis from one orthonormal basis to another is multiplication by an orthogonal matrix, and that is why orthonormal coordinates are stable: lengths and angles do not drift when you switch between them.

Examples:

  Rotation by θ:  Q = [ cos θ   -sin θ ]
                     [ sin θ    cos θ ]

  Reflection across x-axis:  Q = [1   0]
                                 [0  -1]

  Permutation matrices: any permutation of the rows of I is orthogonal.

The complex analogue is a unitary matrix, satisfying U* U = I, where U* is the conjugate transpose. Unitary matrices preserve the Hermitian inner product and are the backbone of quantum mechanics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. PARALLELOGRAM LAW AND POLARIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two identities show exactly how much structure an inner product carries beyond a norm.

Parallelogram law

  ||u + v||² + ||u - v||² = 2||u||² + 2||v||²

Proof:

  ||u + v||² = ||u||² + 2⟨u,v⟩ + ||v||²
  ||u - v||² = ||u||² - 2⟨u,v⟩ + ||v||²

Adding cancels the cross terms. Geometrically, the sum of the squares of the diagonals of a parallelogram equals the sum of the squares of its sides.

Polarization identity

  ⟨u,v⟩ = (1/4)( ||u + v||² - ||u - v||² )     (real case)

  ⟨u,v⟩ = (1/4) Σ_{k=0}^{3} i⁻ᵏ ||u + iᵏ v||²   (complex case)

The polarization identity recovers the inner product from the norm. It says the norm and the inner product determine each other completely: knowing the length of every vector determines every angle and inner product.

A norm satisfies the parallelogram law if and only if it is induced by an inner product. This is the exact test separating inner product spaces from general normed spaces:

  ℓ¹ norm: ||u||₁ = Σ |uᵢ|        parallelogram law fails
  ℓ∞ norm: ||u||∞ = max |uᵢ|       parallelogram law fails
  ℓ² norm: ||u||₂ = √Σ uᵢ²        parallelogram law holds

So ℓ² is the only ℓᵖ norm coming from an inner product. The same is true in function spaces: the L² norm comes from an inner product, while the L¹ and L∞ norms do not.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. APPLICATIONS OF INNER PRODUCT SPACES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inner Product Spaces have many practical applications.

  1. Geometry
     • Calculating angles, lengths, distances, and perpendicularity

  2. Computer Graphics
     • Lighting, surface angles, projections, and geometric relationships

  3. Machine Learning
     • Measuring similarity between vectors
     • Fundamental to many algorithms

  4. Data Science
     • Vector representations, projections, dimensionality reduction, and optimization

  5. Signal Processing
     • Measuring similarity between signals

  6. Quantum Mechanics & Quantum Computing
     • Complex inner product spaces
     • Representing quantum states
     • Calculating probabilities and relationships between states

  7. Engineering
     • Signal analysis, optimization, and mathematical modeling

  8. Statistics
     • Covariance and correlation analysis
     • Regression and prediction

More specific examples:

  • Least squares: projecting b onto Col(A) to find the best-fit solution.
  • PCA and SVD: choosing orthonormal directions that capture maximal variance.
  • Fourier analysis: expanding functions in an orthonormal trigonometric basis.
  • Support vector machines and kernels: measuring similarity via inner products.
  • Cosine similarity for documents: inner product normalized by norms.
  • Quantum states and probabilities: |⟨ψ|φ⟩|² as a transition probability.
  • Orthogonal polynomials in numerical quadrature and PDE solvers.
  • Kalman filtering: projections and error norms in estimation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. COMMON PITFALLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  • Writing ⟨u,v⟩ = 0 and concluding "u and v are perpendicular" without saying with
    respect to which inner product. Orthogonality is inner-product dependent.
  • Forgetting the conjugate in complex inner products, which can produce a nonzero
    vector of zero "norm."
  • Using the physics convention (conjugate-linear first slot) and the math convention
    (conjugate-linear second slot) in the same derivation. Pick one and stay with it.
  • Applying the angle formula to a zero vector. The angle is undefined when either
    vector has norm zero.
  • Treating cosine similarity as a distance. It is not a metric: it ignores magnitude
    and violates the triangle inequality.
  • Confusing the projection formula with the scalar coefficient:
      coefficient = ⟨u,v⟩ / ⟨v,v⟩
      projection  = (⟨u,v⟩ / ⟨v,v⟩) v
  • Projecting onto a non-unit vector and forgetting to divide by ⟨v,v⟩.
  • Assuming an orthogonal set is a basis. It is independent, but it need not span.
  • Assuming an orthogonal set containing the zero vector is independent. It is not.
  • Thinking every norm comes from an inner product. The parallelogram law is the test.
  • Using Gram-Schmidt on a linearly dependent set. A zero vector will appear at some
    step, and normalization by its norm will fail.
  • Believing "⟨u,v⟩ = 0 implies ||u + v|| = ||u|| + ||v||." The Pythagorean relation
    gives ||u + v||² = ||u||² + ||v||², which is different.
  • Forgetting that the triangle inequality has an equality case: u and v must point in
    the same direction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. SELF-CHECK DIAGNOSTIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You have understood this topic if you can:

  1. State the four axioms of a real inner product and the complex modification.
  2. Verify that ⟨u,v⟩_W = uᵀWv is an inner product when W is symmetric positive definite.
  3. Compute the norm, distance, and angle for a concrete pair of vectors in ℝ³.
  4. Prove that an orthogonal set of nonzero vectors is linearly independent.
  5. Compute the coordinates of a vector in a given orthonormal basis using only inner
     products.
  6. Derive the projection formula from the optimality condition ⟨u - tv, v⟩ = 0.
  7. Explain why the angle formula requires Cauchy-Schwarz.
  8. Sketch the proof of Cauchy-Schwarz and state its equality case.
  9. Derive the triangle inequality from Cauchy-Schwarz.
 10. Run Gram-Schmidt on a three-vector set and verify orthogonality of the result.
 11. Explain the parallelogram law and what it rules out (ℓ¹ and ℓ∞ norms).
 12. Give one example of an inner product space of functions and one of sequences.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In summary, an Inner Product Space is a vector space equipped with an inner product that allows us to measure relationships between vectors.

The inner product provides the foundation for:

  • Length:      ||v|| = √⟨v,v⟩
  • Distance:    d(u,v) = ||u - v||
  • Angle:       cos(θ) = ⟨u,v⟩ / (||u|| ||v||)
  • Orthogonality: ⟨u,v⟩ = 0
  • Projection:  proj_v(u) = (⟨u,v⟩ / ⟨v,v⟩) · v
  • Orthonormal Bases
  • Orthogonal decomposition: u = proj_v(u) + u⊥
  • Coordinates in an orthonormal basis: v = Σ ⟨v,eᵢ⟩ eᵢ

For real vectors, the standard inner product is the dot product:

  ⟨u,v⟩ = uᵀ v

and the norm is:

  ||v|| = √⟨v,v⟩

Two vectors are orthogonal when:

  ⟨u,v⟩ = 0

Axioms (real case): additivity, homogeneity, symmetry, positive definiteness.
Axioms (complex case): additivity, homogeneity, conjugate symmetry, positive definiteness.

Key Inequalities:

  • Cauchy-Schwarz:   |⟨u,v⟩| ≤ ||u|| · ||v||
  • Triangle:         ||u + v|| ≤ ||u|| + ||v||
  • Reverse triangle: | ||u|| - ||v|| | ≤ ||u - v||
  • Bessel:           Σ |⟨v,eᵢ⟩|² ≤ ||v||² for an orthonormal set
  • Parseval:         ||v||² = Σ |⟨v,eᵢ⟩|² for an orthonormal basis

Key Identities:

  • Pythagoras:       u ⟂ v  ⟹  ||u + v||² = ||u||² + ||v||²
  • Parallelogram:    ||u + v||² + ||u - v||² = 2||u||² + 2||v||²
  • Polarization:     ⟨u,v⟩ = (1/4)(||u + v||² - ||u - v||²)   (real case)

The key idea to remember:

  An Inner Product Space extends the geometry of ordinary vectors to more general vector spaces, allowing us to measure length, angle, distance, and perpendicularity using algebra.

Understanding Inner Product Spaces provides the foundation for more advanced topics such as orthogonal projections, orthonormal bases, Gram-Schmidt, least-squares approximation, QR decomposition, Fourier analysis, and complex vector spaces.
  `,
  examples: [
    "Dot product: ⟨[2,3]ᵀ,[4,1]ᵀ⟩ = 11",
    "Norm: ||[3,4]ᵀ|| = 5",
    "Distance: d([5,4]ᵀ,[2,1]ᵀ) = 3√2",
    "Orthogonality: ⟨[1,2]ᵀ,[2,-1]ᵀ⟩ = 0 → perpendicular",
    "Angle: θ between [1,0]ᵀ and [1,1]ᵀ is 45°",
    "Cauchy-Schwarz: |⟨u,v⟩| ≤ ||u|| ||v||",
    "Triangle: ||u + v|| ≤ ||u|| + ||v||",
    "Projection: proj_v(u) = (⟨u,v⟩/⟨v,v⟩) · v",
    "Complex inner product: ⟨u,v⟩ = ūᵀ v",
    "Gram-Schmidt: Convert vectors to orthonormal basis",
    "Verify Cauchy–Schwarz for vectors",
    "Compute the norm induced by an inner product.",
    "Axioms: linearity in first slot, symmetry, positive definiteness",
    "Weighted inner product: ⟨u,v⟩_W = uᵀWv for symmetric positive definite W",
    "Function inner product: ⟨f,g⟩ = ∫₀¹ f(x)g(x) dx",
    "Normalization: v̂ = v/||v|| has norm 1",
    "Orthogonal set of nonzero vectors is automatically independent",
    "Orthonormal basis coordinates: v = Σ ⟨v,eᵢ⟩ eᵢ",
    "Residual u − proj_v(u) is orthogonal to v",
    "Pythagoras: u ⟂ v ⟹ ||u+v||² = ||u||² + ||v||²",
    "Orthogonal matrix: QᵀQ = I, preserves norms and angles",
    "Parallelogram law: ||u+v||² + ||u−v||² = 2||u||² + 2||v||²",
    "Polarization: ⟨u,v⟩ = ¼(||u+v||² − ||u−v||²)",
    "Bessel: Σ|⟨v,eᵢ⟩|² ≤ ||v||²; Parseval: equality for a basis",
    "Cosine similarity ignores magnitude; not a metric",
  ],
};

export default topic;