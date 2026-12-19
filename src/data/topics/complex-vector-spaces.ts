const topic = {
  id: "complex-vector-spaces",
  title: "Complex Vector Spaces",
  summary:
    "Complex numbers and vectors, Hermitian and unitary matrices, and complex inner products.",
  details: `
Complex Vector Spaces are vector spaces in which the scalars used to multiply and combine vectors are complex numbers instead of only real numbers. They extend the idea of ordinary vector spaces and are especially important in advanced Linear Algebra, physics, engineering, signal processing, quantum computing, and electrical engineering.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THE CENTRAL IDEA IN ONE LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Going from ℝ to ℂ changes exactly ONE thing: conjugation enters every formula that involves lengths, angles, or transposes. Replace the dot product by the Hermitian product ⟨u,v⟩ = u†v, replace transpose by conjugate transpose (adjoint) A† = (Ā)ᵀ, and the entire theory of real inner-product spaces carries over with the bonus that every polynomial now splits, so every matrix has a full set of eigenvalues.

As a REAL space, ℂⁿ has dimension 2n; as a COMPLEX space it has dimension n. Both facts are true simultaneously and explain most confusion in this topic: a ℂ-basis of n vectors is not an ℝ-basis of ℂⁿ, and ℝ-linear maps on ℂⁿ can do things no ℂ-linear map can (like conjugation).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. COMPLEX NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Complex numbers are an extension of the real numbers that include a new unit, i, defined by i² = -1. They are written as a + bi, where a is the real part and b is the imaginary part. Complex numbers are fundamental because they allow solutions to equations like x² + 1 = 0, which have no real solutions. They also provide a compact representation for oscillatory phenomena, such as alternating currents and waves, through Euler's formula e^{iθ} = cos θ + i sin θ. In linear algebra, complex numbers enable us to work with matrices and vectors in a richer algebraic structure, leading to the spectral theorem for Hermitian matrices and the complete characterisation of rotations and reflections in higher dimensions. Their use is indispensable in quantum mechanics, where states are represented as complex vectors, and in signal processing, where the Fourier transform maps real signals to complex frequency components.

The four operations you actually need: addition is componentwise; multiplication is (a+bi)(c+di) = (ac−bd) + (ad+bc)i; conjugation flips the sign of the imaginary part, z̄ = a − bi, and is a field automorphism (conjugation distributes over sums and products); the modulus is |z| = √(z z̄) = √(a² + b²) and gives the distance from the origin.

Division works by rationalizing the denominator: z/w = z w̄ / |w|². This is why the inverse of a nonzero complex number always exists ℂ is a field, exactly like ℝ, so all the vector-space axioms behave normally.

The polar form is the geometric payoff:

  z = r e^{iθ},   r = |z|,   θ = arg(z)

so multiplication becomes "multiply lengths, add angles" which is why multiplying by e^{iθ} is a ROTATION by θ, and why complex numbers model everything that oscillates. The Fundamental Theorem of Algebra then says every degree-n polynomial with complex coefficients has exactly n roots counted with multiplicity, all in ℂ the single fact that makes eigenvalues always exist.

A complex number has the form:

  z = a + bi

where a and b are real numbers and i is the imaginary unit, defined by:

  i² = -1

Example:

  z = 3 + 2i  ← a = 3 (real part), b = 2 (imaginary part)

Its conjugate and modulus are:

  z̄ = 3 - 2i ,   |z| = √(3² + 2²) = √13

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. COMPLEX VECTOR SPACE DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A complex vector space is a set of vectors where the scalars (numbers used to multiply vectors) are complex numbers. Just like real vector spaces, they satisfy the usual axioms of addition and scalar multiplication, but now the field of scalars is ℂ instead of ℝ. This means that vectors can have complex components, and linear combinations use complex coefficients. The notation ℂⁿ denotes the n-dimensional complex vector space, generalising ℝⁿ. Complex vector spaces are essential because many linear transformations, especially those arising from rotations or physical systems with oscillatory dynamics, have complex eigenvalues and eigenvectors. Working in complex vector spaces ensures that every polynomial equation (like the characteristic equation) has a full set of roots, guaranteeing the existence of eigenvalues in ℂ even when they are not real.

Note the double life of ℂⁿ: the identification

  a + bi  ↦  (a, b)

turns ℂⁿ into ℝ^{2n}. So every complex vector space of complex dimension n is a REAL vector space of dimension 2n, and every ℂ-linear map is automatically ℝ-linear. The converse is false: conjugation is ℝ-linear but not ℂ-linear (since conj(i v) = -i conj(v) ≠ i conj(v)). Keeping this distinction straight is the single best antidote to confusion in this topic.

A complex vector space is a set of vectors where:
  • The components can be complex numbers
  • Vectors can be multiplied by complex scalars

Example: A vector in ℂ² can be written as:

  v = [2 + i ]
      [3 - 2i]

Unlike a vector in ℝ², whose components are real numbers, this vector contains complex numbers.

  ℂ² = Set of all two-dimensional vectors with complex-number components
  ℂⁿ = Set of all n-dimensional vectors with complex-number components

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. VECTOR ADDITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Vector addition in complex vector spaces is performed component‑wise, exactly as in real vector spaces, but now each component is a complex number. The operation is commutative and associative, and the zero vector still serves as the additive identity. This addition is straightforward because complex numbers themselves are added by separately summing the real and imaginary parts. The ability to add complex vectors allows us to combine signals in electrical engineering, where voltages and currents are complex phasors, or to superimpose quantum states in superposition. Understanding vector addition in the complex setting is the same as in the real case; the only difference is the arithmetic involved.

Superposition in quantum mechanics is literally this operation: if |ψ⟩ and |φ⟩ are states, then α|ψ⟩ + β|φ⟩ is again a valid state (before normalization), with |α|² and |β|² giving the probabilities of measuring the respective components. In circuit analysis, adding phasors means adding sinusoids of the same frequency the real and imaginary parts independently add, which is exactly what parallel and series impedances require.

Vectors in a complex vector space can be added component by component, just like vectors in a real vector space.

Example: Let

  u = [1 + 2i]    v = [2 - i ]
      [3 - i ]        [1 + 4i]

Adding them gives:

  u + v = [(1+2i) + (2-i)] = [3 + i ]
          [(3-i) + (1+4i)]   [4 + 3i]

The addition follows the same basic rule as ordinary vector addition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. SCALAR MULTIPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Scalar multiplication in complex vector spaces is a defining feature: the scalar can be any complex number. This operation scales both the real and imaginary parts of the vector components according to the rules of complex multiplication. It is distributive over vector addition and associative with respect to scalar multiplication. The ability to multiply by complex scalars allows us to rotate and scale vectors in the complex plane, which is analogous to multiplying by a phasor in AC circuit analysis. In quantum mechanics, multiplying a state vector by a complex phase factor does not change the physical state, reflecting the global phase invariance.

Geometrically, if c = r e^{iθ} and v has components with moduli |vᵢ| and arguments φᵢ, then (c v)ᵢ has modulus r|vᵢ| and argument φᵢ + θ. So ONE complex scalar simultaneously scales every component by r AND rotates every component by θ. This is the crucial new freedom absent in ℝ: a real scalar can only scale (or reflect), never rotate, so complex scalars are the algebraic mechanism behind rotation-invariant formulations in particular, the eigenvalues of a rotation matrix (see Section 8) are unit-modulus complex numbers precisely because each is a pure rotation of its eigenvector.

In quantum mechanics, this becomes phase invariance: |ψ⟩ and e^{iθ}|ψ⟩ are the same physical state, so the global phase is unobservable, while RELATIVE phases between components are observable (they drive interference).

The major difference is that the scalar can also be a complex number.

Example: Suppose

  v = [1 + i]
      [2 - i]

and we multiply it by c = 2 + i. Then:

  c·v = (2+i)[1 + i] = [(2+i)(1+i)]
              [2 - i]   [(2+i)(2-i)]

For the first component:

  (2+i)(1+i) = 2 + 2i + i + i²
             = 2 + 3i - 1
             = 1 + 3i

For the second component:

  (2+i)(2-i) = 4 - 2i + 2i - i²
             = 4 + 1
             = 5

Therefore:

  c·v = [1 + 3i]
        [5    ]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. BASIS OF A COMPLEX VECTOR SPACE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A basis for a complex vector space is a set of linearly independent vectors that span the entire space, just as in real vector spaces. The coefficients in a linear combination are now complex numbers, but the definition of linear independence and span remains unchanged. The standard basis for ℂⁿ consists of the same unit vectors as in ℝⁿ, but with complex coefficients allowed. This basis is particularly convenient because it gives an immediate coordinate representation for any complex vector. Choosing a different basis is also possible and is often done to simplify a problem, such as when diagonalising a matrix.

Beware the dimension trap: {e₁, e₂} is a ℂ-basis of ℂ² (dim_ℂ = 2) but NOT an ℝ-basis, because it spans only the real vectors. As a real space ℂ² has dimension 4, with an ℝ-basis such as {e₁, e₂, i e₁, i e₂}. So "the dimension" is meaningless without naming the field always say dim_ℂ or dim_ℝ. A set of n vectors is a ℂ-basis of ℂⁿ iff the matrix they form is invertible over ℂ; since det is the same polynomial over ℝ and ℂ, invertibility over ℝ and over ℂ agree for real matrices, but a complex matrix can be invertible over ℂ while having no real inverse.

Just like real vector spaces, complex vector spaces have bases. A basis is a set of linearly independent vectors that can be used to represent every vector in the space.

For ℂ², the standard basis is:

  e₁ = [1]    e₂ = [0]
       [0]         [1]

A vector such as:

  v = [3 + 2i]
      [1 - i ]

can be expressed as:

  v = (3+2i)e₁ + (1-i)e₂

Therefore, the standard basis allows every vector in ℂ² to be represented using complex coefficients.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMPLEX INNER PRODUCT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inner product in a complex vector space is defined with a conjugate on the first argument to ensure that the norm is always non‑negative and that the product is linear in one argument and conjugate‑linear in the other. This Hermitian inner product, often denoted ⟨u,v⟩ = u†v (where u† is the conjugate transpose of u), satisfies positivity, conjugate symmetry, and linearity in the second argument. It is essential for defining lengths, angles, and orthogonality in complex spaces. In quantum mechanics, the inner product gives the probability amplitude between two states. In signal processing, it measures the correlation between complex signals.

Why the conjugation is not optional: without it, ⟨v,v⟩ = vᵀv could be NEGATIVE or even ZERO for a nonzero vector. For example v = [1, i]ᵀ gives vᵀv = 1 + i² = 0 a nonzero vector with "zero length", which destroys every geometric notion. With conjugation: ⟨v,v⟩ = 1·1 + (-i)·i = 1 + 1 = 2 > 0. Positivity is exactly what conjugation buys you.

The axioms, in the convention used here (conjugate-linear in the first slot, linear in the second):

  ⟨u,v⟩ = u†v = Σᵢ ūᵢ vᵢ
  ⟨v,u⟩ = conj(⟨u,v⟩)                    (conjugate symmetry)
  ⟨u, αv + βw⟩ = α⟨u,v⟩ + β⟨u,w⟩          (linear in 2nd slot)
  ⟨αu + βv, w⟩ = conj(α)⟨u,w⟩ + conj(β)⟨v,w⟩
  ⟨v,v⟩ ≥ 0, with equality iff v = 0      (positive definite)

From this you get the norm ‖v‖ = √⟨v,v⟩, the Cauchy–Schwarz inequality |⟨u,v⟩| ≤ ‖u‖‖v‖, and orthogonality u ⊥ v ⟺ ⟨u,v⟩ = 0. Notably, ⟨v,v⟩ is always REAL, so length and distance are real-valued quantities you lose the ORDERING of ℝ (there is no "v < w") but you keep a perfectly good metric geometry, including projections and Gram–Schmidt.

In physics the convention is reversed (⟨u|v⟩ is conjugate-linear in the first slot), which is the same thing written differently; just never mix the two in one calculation.

One important difference between real and complex vector spaces occurs when defining the inner product.

For real vectors, the dot product is:

  u·v = u₁v₁ + ... + uₙvₙ

For complex vectors, we use the complex conjugate of one vector:

  ⟨u,v⟩ = ūᵀ v

Complex Conjugate: Changes the sign of the imaginary part.

Example: If z = 3 + 2i, then its complex conjugate is:

  z̄ = 3 - 2i

Example - Inner Product of a Vector with Itself:

Let:

  v = [1 + i]
      [2    ]

Its conjugate is:

  v̄ = [1 - i]
       [2    ]

The inner product of v with itself is:

  ⟨v,v⟩ = (1-i)(1+i) + (2)(2)

Since:

  (1-i)(1+i) = 1 + i - i - i²
             = 1 + 1
             = 2

We get:

  ⟨v,v⟩ = 2 + 4 = 6

Thus, the squared length of the vector is 6, and its norm is:

  ||v|| = √6

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. COMPLEX MATRICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Matrices over the complex numbers are arrays whose entries are complex numbers. They act on complex vectors via the usual matrix‑vector multiplication, which now involves complex arithmetic. Complex matrices are used to represent linear transformations between complex vector spaces. Important classes include Hermitian matrices (A = A†), which have real eigenvalues and orthogonal eigenvectors, and unitary matrices (U†U = I), which preserve the complex inner product and thus length. Complex matrices appear in all the same contexts as real matrices, but with richer structure.

The adjoint (conjugate transpose) A† = (Ā)ᵀ is the star of the show: it is the unique matrix satisfying ⟨A u, v⟩ = ⟨u, A† v⟩, and it plays the role that the plain transpose plays over ℝ. Recall that over ℝ, (Au)·v = u·(Aᵀv); over ℂ the same computation with the Hermitian product produces A†, not Aᵀ. Every "transpose" in a real formula must become † in the complex version.

The taxonomy of "nice" complex matrices:

  Hermitian        A = A†            eigenvalues REAL, orthonormal eigenbasis
  Skew-Hermitian   A = −A†           eigenvalues PURELY IMAGINARY
  Unitary          U†U = I           eigenvalues on the UNIT CIRCLE, |det U| = 1
  Normal           AA† = A†A         unitarily diagonalisable (spectral theorem)
  Real symmetric   A = Aᵀ = A†       special case of Hermitian
  Orthogonal       OᵀO = I           unitary with real entries, det = ±1

Why unitary matrices preserve length:

  ‖Uv‖² = ⟨Uv, Uv⟩ = ⟨v, U†U v⟩ = ⟨v, v⟩ = ‖v‖²

and the same computation shows ⟨Uu, Uv⟩ = ⟨u,v⟩ for all u, v unitary maps preserve all angles too. Unitary matrices are the complex analogue of rotations/reflections, and are exactly the isometries of ℂⁿ.

A matrix whose entries are complex numbers can act on vectors in ℂⁿ.

Example:

  A = [1    i  ]
      [2  3 - i]

If:

  x = [1]
      [i]

Then multiplying Ax gives:

  Ax = [1    i  ] [1] = [1(1) + i(i)  ]
       [2  3 - i] [i]   [2(1) + (3-i)i]

First component:

  1(1) + i(i) = 1 + i² = 1 - 1 = 0

Second component:

  2(1) + (3-i)i = 2 + 3i - i²
                = 2 + 3i + 1
                = 3 + 3i

Therefore:

  Ax = [0      ]
       [3 + 3i]

And the adjoint of the coefficient matrix is:

  A† = [1      2    ]
       [-i   3 + i  ]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. EIGENVALUES & EIGENVECTORS IN COMPLEX VECTOR SPACES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the primary advantages of complex vector spaces is that every square matrix has at least one complex eigenvalue (by the fundamental theorem of algebra). This means that even real matrices can have complex eigenvalues and eigenvectors, which are essential for understanding their behaviour, such as oscillations and rotations. The characteristic polynomial det(A - λI) = 0 always has roots in ℂ. In fact, many real matrices that are not diagonalisable over ℝ become diagonalisable over ℂ.

Guarantees over ℂ, stated precisely (n × n matrix A):

  • det(A − λI) = 0 has exactly n roots counted with multiplicity, all in ℂ.
  • A is at least TRIANGULARISABLE by a unitary change of basis (Schur): A = U T U†.
  • A is unitarily diagonalisable ⟺ A is NORMAL. (Hermitian, unitary, and real-symmetric matrices are all normal this is the spectral theorem.)
  • A is diagonalisable over ℂ ⟺ each eigenvalue has algebraic multiplicity = geometric multiplicity.
  • A real matrix's complex eigenvalues come in conjugate pairs λ, λ̄, with conjugate eigenvectors v, v̄.

For a real matrix the complex pair λ = a ± bi is not a pathology it is an oscillation. The invariant 2-dimensional real subspace spanned by Re(v) and Im(v) carries a rotation-scaling action: the dynamics rotate by angle arg(λ) while scaling by |λ|. That is the exact geometric meaning of complex eigenvalues of real matrices, and the reason they appear in rotating machinery, coupled oscillators, and stability analysis.

Example - Rotation Matrix:

  A = [0  -1]
      [1   0]

This matrix represents a 90° rotation in the real plane. It does not have real eigenvalues, but it has complex eigenvalues:

  λ = i   and   λ = -i

with eigenvectors:

  v = [1]    for λ = i        v = [1 ]    for λ = -i
      [-i]                         [i]

Checking the first: A[1, -i]ᵀ = [i, 1]ᵀ, and i·[1, -i]ᵀ = [i, -i²]ᵀ = [i, 1]ᵀ ✓.

More generally, the rotation by θ:

  R(θ) = [cos θ  -sin θ]
         [sin θ   cos θ]

has eigenvalues e^{+iθ} and e^{−iθ} both of modulus 1, both on the unit circle, exactly as the unitary-matrix classification predicts. This is why complex numbers "diagonalise rotation": over ℝ the rotation is irreducible, over ℂ it is a pair of independent scalings by unit-modulus phases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. APPLICATIONS OF COMPLEX VECTOR SPACES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Complex vector spaces are indispensable in modern science and technology. In electrical engineering, AC circuits are analysed using complex impedances and phasors, turning differential equations into algebraic equations. In signal processing, the Fourier transform represents signals as complex exponentials, enabling filtering and compression. Quantum mechanics is built upon complex Hilbert spaces, with state vectors and operators being complex. Control systems use complex eigenvalues to assess stability and transient response. In telecommunications, complex numbers are used in modulation schemes like QAM. Image processing uses complex operations in the Fourier domain for enhancement and restoration.

Mechanisms, one per field:

  • AC circuits replace d/dt by multiplication by iω and every circuit becomes a linear system over ℂ in the phasors V, I. Impedances are Z_R = R, Z_L = iωL, Z_C = 1/(iωC), and Kirchhoff's laws are solved by ordinary matrix elimination. The modulus |V| gives amplitude, arg(V) gives phase two real quantities encoded in one complex number.

  • Signal processing the DFT is a matrix F with F_{jk} = e^{−2πijk/n} / √n. F is UNITARY, so its inverse is F†; Parseval's theorem ‖Fx‖ = ‖x‖ is just "unitary preserves norm"; and the convolution theorem becomes: circular convolution in the time basis is pointwise multiplication in the frequency basis (the frequency basis diagonalises every shift-invariant operator).

  • Quantum mechanics states are rays in ℂⁿ; observables are Hermitian matrices, so their eigenvalues (the possible measurement outcomes) are guaranteed real; the Born rule gives probability |⟨φ|ψ⟩|²; unitary evolution preserves ‖ψ‖ = 1; and because Hermitian operators have orthonormal eigenbases, measurement collapses onto orthogonal states. Complex numbers are not a convenience here, they are required: two-state interference cannot be modelled by real amplitudes.

  • Control theory for ẋ = A x, each eigenvalue λ = a ± bi contributes a mode e^{at}(cos bt, sin bt). Stability ⟺ all Re(λ) < 0. The imaginary part is the oscillation frequency, the real part the growth/decay rate. This is a direct read-off from complex eigenvalues.

  • Telecommunications QAM constellations place symbols as points in ℂ (e.g. 16-QAM is a 4×4 grid in the complex plane), and a signal is a complex baseband waveform separating amplitude and phase.

  • Differential equations the ansatz x = e^{λt} v turns ẋ = A x into the eigenvalue problem Av = λv; complex eigenvalues give the oscillatory solutions automatically.

Complex Vector Spaces have many practical applications:

  1. Electrical Engineering
     • Alternating current (AC) circuits
     • Voltage, impedance, and phase analysis

  2. Signal Processing
     • Signals represented using complex numbers
     • Fourier Transform analysis
     • Frequency analysis

  3. Quantum Mechanics & Quantum Computing
     • Quantum states as complex vectors
     • Quantum operations as complex matrices

  4. Physics
     • Wave functions
     • Quantum field theory

  5. Control Systems
     • Stability analysis
     • System modeling

  6. Telecommunications
     • Signal transmission
     • Modulation techniques

  7. Image Processing
     • Fourier domain filtering
     • Image transformations

  8. Differential Equations
     • Solving with complex eigenvalues
     • System analysis

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. REAL VS. COMPLEX VECTOR SPACES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The main distinction between real and complex vector spaces lies in the scalar field. Real vector spaces are limited to real scalars, which are ordered and have a natural notion of positivity. Complex vector spaces, on the other hand, do not have a total ordering, but they offer algebraic completeness: every polynomial has a root. This leads to richer eigenvalue spectra and more powerful diagonalisation theorems. The inner product also differs: in real spaces it is symmetric, while in complex spaces it is conjugate‑symmetric. Many properties of real vector spaces extend to complex spaces with modifications, such as the need for conjugate transposes instead of ordinary transposes. However, the fundamental structure of linear independence, span, basis, and dimension are the same.

The dictionary, side by side:

  REAL                              COMPLEX
  scalars ℝ (ordered)               scalars ℂ (algebraically closed)
  dim_ℝ ℝⁿ = n                      dim_ℝ ℂⁿ = 2n, dim_ℂ ℂⁿ = n
  dot product uᵀv (symmetric)       Hermitian u†v (conjugate-symmetric)
  transpose Aᵀ                      adjoint A† = (Ā)ᵀ
  symmetric A = Aᵀ                  Hermitian A = A† (real eigenvalues)
  orthogonal QᵀQ = I                unitary U†U = I (eigenvalues on unit circle)
  rotations = orthogonal, 2D blocks real Jordan form / 2×2 rotation blocks
  not every matrix has real eigenvalues  every matrix has n complex eigenvalues

Two structural remarks worth remembering. First, any complex vector space is automatically a real vector space of twice the dimension, and any ℂ-linear map is ℝ-linear so complex linear algebra strictly contains the real theory. Second, restricting back to ℝ is always possible: given complex data you can solve over ℂ and take real (or imaginary) parts of the result; the conjugate symmetry of real matrices guarantees the solutions pair up so the real part is itself a valid solution. That "solve over ℂ, take real parts" trick is standard in ODEs, circuits, and perturbation theory.

REAL VECTOR SPACE                     COMPLEX VECTOR SPACE
---------------------                  ---------------------
Scalars are real numbers              Scalars are complex numbers
Uses ℝ                                Uses ℂ
Example: ℝ²                           Example: ℂ²
Vectors have real components          Vectors may have complex components
Ordinary dot product                  Complex inner product uses conjugation
Transpose                             Conjugate transpose (adjoint)

Example:

  [2] ∈ ℝ²    vs.    [2 + i ] ∈ ℂ²
  [3]                [3 - 2i]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Complex Vector Space = Vector Space + Complex Scalars

Key concepts covered:

  ✓ Complex Numbers (a + bi)
  ✓ Complex Vector Spaces (ℂⁿ)
  ✓ Vector Addition with Complex Components
  ✓ Scalar Multiplication with Complex Scalars
  ✓ Basis of Complex Vector Spaces
  ✓ Complex Inner Product (using conjugation)
  ✓ Complex Matrices
  ✓ Eigenvalues & Eigenvectors in Complex Spaces
  ✓ Real vs. Complex Vector Spaces

Complex Vector Spaces extend ordinary Linear Algebra and provide the mathematical foundation for many advanced applications, particularly in quantum computing, electrical engineering, signal processing, telecommunications, and physics.
  `,
  examples: [
    "Complex number: z = 3 + 2i with real part 3 and imaginary part 2",
    "Vector in ℂ²: v = [2+i, 3-2i]ᵀ",
    "Vector addition: [1+2i, 3-i]ᵀ + [2-i, 1+4i]ᵀ = [3+i, 4+3i]ᵀ",
    "Scalar multiplication: (2+i)·[1+i, 2-i]ᵀ = [1+3i, 5]ᵀ",
    "Complex inner product: ⟨v,v⟩ = 6, norm = √6",
    "Complex matrix multiplication: A = [[1,i],[2,3-i]] times x = [1,i]ᵀ",
    "Find eigenvalues of a unitary matrix",
    "Rotation matrix A = [[0,-1],[1,0]] has complex eigenvalues λ = ±i",
    "Compute the conjugate transpose of a complex matrix.",
    "Polar form: z = r e^{iθ}; multiplication multiplies lengths and adds angles",
    "Division by rationalizing: z/w = z w̄ / |w|²",
    "dim_ℝ ℂⁿ = 2n while dim_ℂ ℂⁿ = n; {e₁,e₂} is a ℂ-basis of ℂ² but not an ℝ-basis",
    "Conjugation is ℝ-linear but not ℂ-linear: conj(iv) = −i conj(v) ≠ i conj(v)",
    "Why conjugation is required: v = [1, i]ᵀ has vᵀv = 0 but ⟨v,v⟩ = 2",
    "Hermitian axioms: ⟨u,v⟩ = conj(⟨v,u⟩), linear in 2nd slot, ⟨v,v⟩ ≥ 0",
    "Adjoint identity: ⟨Au, v⟩ = ⟨u, A†v⟩; A† = (Ā)ᵀ replaces Aᵀ",
    "Unitary preserves length: ‖Uv‖² = ⟨v, U†U v⟩ = ‖v‖²",
    "Matrix taxonomy: Hermitian (real eigenvalues), skew-Hermitian (purely imaginary), unitary (unit circle, |det| = 1), normal (unitarily diagonalisable)",
    "Adjoint of A = [[1,i],[2,3-i]] is A† = [[1,2],[-i,3+i]]",
    "Eigenvector of [[0,-1],[1,0]] for λ = i is [1,-i]ᵀ (check: A v = [i,1]ᵀ = i v)",
    "Rotation R(θ) has eigenvalues e^{±iθ} on the unit circle",
    "Schur form: every matrix A = U T U† with U unitary, T upper triangular",
    "Real matrix, complex pair λ = a ± bi ⇒ invariant 2D subspace with rotation angle arg(λ) and scale |λ|",
    "AC circuits: Z_L = iωL, Z_C = 1/(iωC); Kirchhoff becomes a linear system over ℂ",
    "DFT matrix F_{jk} = e^{−2πijk/n}/√n is unitary; Parseval ‖Fx‖ = ‖x‖; convolution → pointwise product",
    "Quantum: Hermitian observables have real eigenvalues; Born rule gives |⟨φ|ψ⟩|²; global phase e^{iθ} is unobservable",
    "Control: ẋ = Ax has modes e^{at}(cos bt, sin bt) for λ = a ± bi; stable ⟺ Re(λ) < 0",
    "QAM: symbols as points in ℂ; 16-QAM is a 4×4 grid in the complex plane",
  ],
};

export default topic;