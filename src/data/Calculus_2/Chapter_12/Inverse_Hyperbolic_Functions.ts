// filename: InverseHyperbolicFunctions.ts

const topic = {
  id: "inverse-hyperbolic-functions",
  title: "Inverse Hyperbolic Functions",
  summary:
    "An expanded, self-contained guide to the six inverse hyperbolic functions: sinh⁻¹ (asinh), cosh⁻¹ (acosh), tanh⁻¹ (atanh), coth⁻¹ (acoth), sech⁻¹ (asech) and csch⁻¹ (acsch). It develops the hyperbolic definitions, the one-to-one restriction that makes each inverse exist, the domain and range of every branch, the derivation and use of all six logarithmic forms, the composition identities, the derivative table, the relations among the inverse functions, worked numerical examples, the graphs and reflections, applications to integration, differential equations and relativity, the standard pitfalls, and a full practice set with solutions.",
  details: `
Inverse hyperbolic functions undo the six hyperbolic functions. Because each
hyperbolic function must be restricted to a one-to-one domain before an
inverse exists, the inverse hyperbolic functions carry careful domain and
range conventions. Each has a logarithmic closed form, and these logarithm
forms are the reason the inverse hyperbolic functions appear as
antiderivatives in calculus.

This guide develops the definitions, the restriction logic, the six functions
one by one, the derivations of their logarithmic forms, the composition
identities, the derivative table, the relations among the inverse functions,
worked numerical examples, applications, and the standard mistakes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the exponential definitions of the six hyperbolic functions:
      sinh x = (e^x − e^(−x))/2,   cosh x = (e^x + e^(−x))/2,
      tanh x = sinh x/cosh x,      coth x = cosh x/sinh x,
      sech x = 1/cosh x,           csch x = 1/sinh x;
  - the graph of e^x and e^(−x), and how to solve a quadratic in e^x;
  - the fundamental identity cosh² x − sinh² x = 1;
  - the notion of an inverse function and reflection across y = x;
  - the idea of a one-to-one (injective) function, and why a restriction of
    the domain may be needed;
  - the notation f⁻¹(x) for the inverse function, and the warning that it
    does NOT mean 1/f(x);
  - logarithms, including the natural logarithm and its properties;
  - basic differentiation for the derivative table in Section 14.

The single most important prerequisite is the distinction between the inverse
and the reciprocal. sinh⁻¹ x is the INVERSE hyperbolic sine. The RECIPROCAL of
sinh x is csch x. These are completely different functions, and confusing
them is the number-one source of errors in this topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE HYPERBOLIC FUNCTIONS A QUICK RECAP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The six hyperbolic functions are:

  sinh x = (e^x − e^(−x))/2     (hyperbolic sine, ODD)
  cosh x = (e^x + e^(−x))/2     (hyperbolic cosine, EVEN)
  tanh x = sinh x / cosh x      (hyperbolic tangent, ODD)
  coth x = cosh x / sinh x      (hyperbolic cotangent, ODD)
  sech x = 1 / cosh x           (hyperbolic secant, EVEN)
  csch x = 1 / sinh x           (hyperbolic cosecant, ODD)

Key facts that determine the inverse functions:

  - sinh is odd and strictly increasing, from −∞ to ∞.
  - cosh is even, with cosh x ≥ 1 and cosh 0 = 1; strictly increasing on
    [0, ∞).
  - tanh is odd and strictly increasing, with −1 < tanh x < 1 for all x.
  - coth is odd, defined for x ≠ 0; on (0, ∞) strictly decreasing from ∞ to 1;
    on (−∞, 0) strictly decreasing from −1 to −∞.
  - sech is even, defined for all x, with 0 < sech x ≤ 1; strictly decreasing
    on [0, ∞).
  - csch is odd, defined for x ≠ 0; on (0, ∞) strictly decreasing from ∞ to 0;
    on (−∞, 0) strictly decreasing from 0 to −∞.

The odd/even nature and the monotonic intervals determine the domain and
range of the corresponding inverse functions in Sections 3 through 8.

Notation warning:

  sinh⁻¹ x   ≠   1 / sinh x
  inverse    ≠   reciprocal

The reciprocal of sinh x is csch x. To avoid the ambiguity of the −1
superscript, the inverse hyperbolic functions are also written as

  asinh x, acosh x, atanh x, acoth x, asech x, acsch x

or, in the "ar" convention,

  arsinh x, arcosh x, artanh x, arcoth x, arsech x, arcsch x.

All three notations denote the same six functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHAT AN INVERSE FUNCTION IS, AND WHY RESTRICTION IS NEEDED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A function f has an inverse f⁻¹ exactly when f is one-to-one (injective):
two different inputs never produce the same output. If f is one-to-one, then

  f⁻¹(f(x)) = x    for every x in the domain of f,
  f(f⁻¹(y)) = y    for every y in the domain of f⁻¹.

Equivalently, the graph of y = f⁻¹(x) is the reflection of the graph of
y = f(x) across the line y = x. The domain of f⁻¹ is the range of f, and the
range of f⁻¹ is the domain of f.

The problem for hyperbolic functions is that some of them are NOT one-to-one
over their full natural domain.

  - cosh is even: cosh(2) = cosh(−2). So cosh is not one-to-one on ℝ.
    Restricting cosh to [0, ∞) makes it strictly increasing and therefore
    one-to-one. The inverse cosh⁻¹ is defined with range [0, ∞).
  - sech is even: sech(2) = sech(−2). Restricting sech to [0, ∞) (where it
    is strictly decreasing from 1 to 0) makes it one-to-one. The inverse
    sech⁻¹ is defined with range [0, ∞).
  - sinh, tanh, coth and csch are odd but are already one-to-one on their
    natural domains (sinh on ℝ, tanh on ℝ, coth on ℝ \ {0}, csch on
    ℝ \ {0}). So their inverses need no extra restriction beyond excluding
    the points where the original is undefined.

The phrase "principal value" or "principal branch" refers to this chosen
restriction. For cosh⁻¹ and sech⁻¹ the principal branch is the non-negative
one.

A concrete consequence: for cosh,

  cosh⁻¹(cosh x) = |x|,

not x. The inverse cosine cannot tell whether the original input was positive
or negative, because cosh itself forgets the sign. The absolute value records
that fact.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. INVERSE HYPERBOLIC SINE sinh⁻¹ x (asinh x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition. y = sinh⁻¹ x means x = sinh y.

Logarithmic form:

  sinh⁻¹ x = ln(x + √(x² + 1)).

Domain:  (−∞, ∞)   (all real x).
Range:   (−∞, ∞)   (all real y).

Why the domain is all real numbers. The original sinh is strictly increasing
from −∞ to ∞, so it is one-to-one onto ℝ. No restriction is needed, and the
inverse accepts every real number.

Derivation of the logarithmic form. Start from x = sinh y = (e^y − e^(−y))/2
and set u = e^y. Then

  2x = u − 1/u
  2xu = u² − 1
  u² − 2xu − 1 = 0.

Solve the quadratic in u:

  u = (2x ± √(4x² + 4))/2 = x ± √(x² + 1).

Since u = e^y > 0 and √(x² + 1) > |x|, the only positive root is

  u = x + √(x² + 1).

Taking the natural logarithm gives

  y = ln(x + √(x² + 1)),

so sinh⁻¹ x = ln(x + √(x² + 1)).   ✔

A crucial sign observation: x + √(x² + 1) > 0 for every real x, because the
radical √(x² + 1) exceeds |x|. Hence the argument of the logarithm is always
positive, and no absolute value is needed in this formula.

Parity. sinh is odd, so sinh⁻¹ is odd:

  sinh⁻¹(−x) = −sinh⁻¹(x).

Verification: sinh⁻¹(−x) = ln(−x + √(x² + 1)). Multiply the argument by
(√(x² + 1) + x)/(√(x² + 1) + x) to obtain

  ln((x² + 1) − x²)/(√(x² + 1) + x) = ln(1/(x + √(x² + 1)))
                                     = −ln(x + √(x² + 1))
                                     = −sinh⁻¹ x.   ✔

Special values:

  sinh⁻¹(0) = ln(0 + 1) = ln 1 = 0.
  sinh⁻¹(1) = ln(1 + √2) ≈ 0.8814.
  sinh⁻¹(−1) = −ln(1 + √2) ≈ −0.8814.
  sinh⁻¹(3) = ln(3 + √10) ≈ ln(6.1623) ≈ 1.8184.

Derivative:

  d/dx sinh⁻¹ x = 1 / √(x² + 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. INVERSE HYPERBOLIC COSINE cosh⁻¹ x (acosh x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition. y = cosh⁻¹ x means x = cosh y with y ≥ 0.

Logarithmic form:

  cosh⁻¹ x = ln(x + √(x² − 1)).

Domain:  [1, ∞).
Range:   [0, ∞)   (the principal branch).

Why the domain starts at 1. Since cosh y ≥ 1 for every real y, the output of
cosh never falls below 1. Therefore the inverse can only accept x ≥ 1.

Why the range is non-negative. cosh is even, so cosh(y) = cosh(−y). To obtain
a genuine inverse, we restrict to the branch on which cosh is strictly
increasing, namely y ∈ [0, ∞). This branch maps [0, ∞) bijectively to [1, ∞),
so cosh⁻¹ maps [1, ∞) back to [0, ∞).

Derivation of the logarithmic form. Start from x = cosh y = (e^y + e^(−y))/2
and set u = e^y. Then

  2x = u + 1/u
  2xu = u² + 1
  u² − 2xu + 1 = 0.

Solve the quadratic in u:

  u = (2x ± √(4x² − 4))/2 = x ± √(x² − 1).

The product of the two roots is 1, so the two roots are reciprocals. Both
must be positive (since u = e^y > 0). We select the larger root u = x +
√(x² − 1), corresponding to the branch y ≥ 0. Then

  y = ln(x + √(x² − 1)),

so cosh⁻¹ x = ln(x + √(x² − 1)) for x ≥ 1.   ✔

Why the argument of the logarithm is positive for x ≥ 1: √(x² − 1) ≥ 0, so
x + √(x² − 1) ≥ x ≥ 1 > 0.

Note: for x > 1 the choice of the smaller root x − √(x² − 1) gives a
negative value of y, the second branch. That branch is discarded by the
principal-value convention.

Parity. cosh⁻¹ is neither odd nor even as a function on [1, ∞), but the
formula x = cosh y has two solutions y and −y; the principal branch selects
the non-negative one.

Special values:

  cosh⁻¹(1) = ln(1 + 0) = ln 1 = 0.
  cosh⁻¹(2) = ln(2 + √3) ≈ ln(3.7321) ≈ 1.3170.
  cosh⁻¹(5/3) = ln(5/3 + 4/3) = ln 3 ≈ 1.0986.
  cosh⁻¹(3) = ln(3 + 2√2) ≈ ln(5.8284) ≈ 1.7627.

Derivative:

  d/dx cosh⁻¹ x = 1 / √(x² − 1),   x > 1.

The derivative is real and finite only for x > 1. At x = 1 the derivative
blows up like 1/√(x − 1): the graph has a vertical tangent there.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. INVERSE HYPERBOLIC TANGENT tanh⁻¹ x (atanh x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition. y = tanh⁻¹ x means x = tanh y.

Logarithmic form:

  tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x)).

Domain:  (−1, 1).
Range:   (−∞, ∞).

Why the domain is the open interval (−1, 1). tanh y satisfies −1 < tanh y < 1
for every real y. So the output of tanh never reaches ±1, and the inverse
must be restricted to the open interval. At the endpoints x = ±1, tanh⁻¹
blows up to ±∞.

Why the range is all of ℝ. On (−1, 1) the function tanh is strictly
increasing from −1 to 1, so its image is exactly (−1, 1); the inverse maps
that interval onto ℝ.

Derivation of the logarithmic form. Start from x = tanh y = (e^y − e^(−y))/
(e^y + e^(−y)) and multiply numerator and denominator by e^y:

  x = (e^(2y) − 1)/(e^(2y) + 1).

Let u = e^(2y). Then

  x = (u − 1)/(u + 1)
  x(u + 1) = u − 1
  xu + x = u − 1
  xu − u = −1 − x
  u(x − 1) = −(1 + x)
  u = (1 + x)/(1 − x).

Since u = e^(2y), take logarithms:

  2y = ln((1 + x)/(1 − x))
   y = (1/2) ln((1 + x)/(1 − x)).

So tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x)).   ✔

For |x| < 1 the argument (1 + x)/(1 − x) is positive, so the logarithm is
real. The argument is greater than 1 when x > 0, equal to 1 when x = 0, and
less than 1 when x < 0, which makes tanh⁻¹ x positive, zero, negative
respectively consistent with tanh being increasing and odd.

Parity. tanh is odd, so tanh⁻¹ is odd:

  tanh⁻¹(−x) = −tanh⁻¹(x).

Verification: (1/2) ln((1 − x)/(1 + x)) = (1/2) ln(((1 + x)/(1 − x))^(−1))
= −(1/2) ln((1 + x)/(1 − x)).   ✔

Special values:

  tanh⁻¹(0) = (1/2) ln(1) = 0.
  tanh⁻¹(1/2) = (1/2) ln((3/2)/(1/2)) = (1/2) ln 3 ≈ 0.5493.
  tanh⁻¹(−1/2) = −(1/2) ln 3 ≈ −0.5493.
  tanh⁻¹(3/5) = (1/2) ln((8/5)/(2/5)) = (1/2) ln 4 = ln 2 ≈ 0.6931.

Derivative:

  d/dx tanh⁻¹ x = 1 / (1 − x²),   |x| < 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. INVERSE HYPERBOLIC COTANGENT coth⁻¹ x (acoth x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition. y = coth⁻¹ x means x = coth y.

Logarithmic form:

  coth⁻¹ x = (1/2) ln((x + 1)/(x − 1))
           = (1/2) ln|(x + 1)/(x − 1)|   (the absolute-value form is
                                          valid on both outer branches).

Domain:  (−∞, −1) ∪ (1, ∞).
Range:   (−∞, 0) ∪ (0, ∞).

Why the domain is the two outer intervals. coth y is defined for y ≠ 0, and
its values satisfy coth y > 1 for y > 0 and coth y < −1 for y < 0. So the
output of coth never lies in the closed interval [−1, 1], and the inverse
must be restricted to |x| > 1.

Why the range excludes 0. The value y = 0 is not in the domain of coth (since
sinh 0 = 0 makes coth undefined), so coth⁻¹ never returns 0. This is why the
range is (−∞, 0) ∪ (0, ∞).

Derivation of the logarithmic form. Start from

  x = coth y = (e^y + e^(−y))/(e^y − e^(−y)).

Multiply numerator and denominator by e^y:

  x = (e^(2y) + 1)/(e^(2y) − 1).

Let u = e^(2y). Then

  x = (u + 1)/(u − 1)
  x(u − 1) = u + 1
  xu − x = u + 1
  xu − u = 1 + x
  u(x − 1) = 1 + x
  u = (x + 1)/(x − 1).

Take logarithms:

  2y = ln((x + 1)/(x − 1))
   y = (1/2) ln((x + 1)/(x − 1)).

So coth⁻¹ x = (1/2) ln((x + 1)/(x − 1)).   ✔

For x > 1 the argument (x + 1)/(x − 1) is positive, so the logarithm is real.
For x < −1 the argument is also positive (both numerator and denominator are
negative), so the same formula works on the negative branch. In practice, the
absolute-value form

  coth⁻¹ x = (1/2) ln|(x + 1)/(x − 1)|

is often written to emphasize this.

Parity. coth is odd, so coth⁻¹ is odd:

  coth⁻¹(−x) = −coth⁻¹(x).

This follows from (x + 1)/(x − 1) → (−x + 1)/(−x − 1) = (x − 1)/(x + 1) =
((x + 1)/(x − 1))^(−1), whose logarithm is the negative of the original.

Special values:

  coth⁻¹(2) = (1/2) ln(3/1) = (1/2) ln 3 ≈ 0.5493.
  coth⁻¹(−2) = −(1/2) ln 3 ≈ −0.5493.
  coth⁻¹(3) = (1/2) ln(4/2) = (1/2) ln 2 ≈ 0.3466.
  coth⁻¹(5/3) = (1/2) ln((8/3)/(2/3)) = (1/2) ln 4 = ln 2 ≈ 0.6931.

Derivative:

  d/dx coth⁻¹ x = 1 / (1 − x²),   |x| > 1.

Note the remarkable fact: tanh⁻¹ and coth⁻¹ have the SAME derivative formula
1/(1 − x²). The two functions differ only in which domain (|x| < 1 versus
|x| > 1) applies.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. INVERSE HYPERBOLIC SECANT sech⁻¹ x (asech x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition. y = sech⁻¹ x means x = sech y with y ≥ 0.

Logarithmic form:

  sech⁻¹ x = ln((1 + √(1 − x²))/x)
           = cosh⁻¹(1/x).

Domain:  (0, 1].
Range:   [0, ∞).

Why the domain is (0, 1]. sech y satisfies 0 < sech y ≤ 1 for every real y,
with sech 0 = 1 and sech y → 0 as |y| → ∞. So the output of sech is confined
to (0, 1], and the inverse must be restricted to that interval. At x = 0 the
formula is undefined (the argument of the logarithm becomes 0), which matches
the fact that sech y never equals 0.

Why the range is non-negative. sech is even, so sech(y) = sech(−y). To obtain
a one-to-one inverse, we restrict sech to [0, ∞), where it is strictly
decreasing from 1 down to 0 (asymptotically). The inverse sech⁻¹ maps (0, 1]
back to [0, ∞).

Derivation. Put x = sech y = 1/cosh y. Then cosh y = 1/x. Applying cosh⁻¹:

  y = cosh⁻¹(1/x) = ln(1/x + √(1/x² − 1)) = ln((1 + √(1 − x²))/x).

The two forms sech⁻¹ x = cosh⁻¹(1/x) and sech⁻¹ x = ln((1 + √(1 − x²))/x)
are therefore equivalent.

Special values:

  sech⁻¹(1) = cosh⁻¹(1) = 0.
  sech⁻¹(1/2) = cosh⁻¹(2) = ln(2 + √3) ≈ 1.3170.
  sech⁻¹(1/3) = cosh⁻¹(3) = ln(3 + 2√2) ≈ 1.7627.

Derivative:

  d/dx sech⁻¹ x = −1 / (x √(1 − x²)),   0 < x < 1.

Note the minus sign and the singularity at both endpoints: at x → 0⁺ the
derivative behaves like −1/x (blows up); at x → 1⁻ the derivative behaves
like −1/√(1 − x) (also blows up).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. INVERSE HYPERBOLIC COSECANT csch⁻¹ x (acsch x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition. y = csch⁻¹ x means x = csch y.

Logarithmic form:

  csch⁻¹ x = sinh⁻¹(1/x)
           = ln(1/x + √(1/x² + 1))
           = ln((1 + √(1 + x²))/|x|).

Domain:  (−∞, 0) ∪ (0, ∞)   (all real x except 0).
Range:   (−∞, 0) ∪ (0, ∞)   (all real y except 0).

Why the domain excludes 0. csch y is defined for y ≠ 0 and never equals 0
(as y → ∞, csch y → 0, but csch y ≠ 0 for any finite y). So the inverse must
exclude x = 0.

Why the range excludes 0. y = 0 is not in the domain of csch (since sinh 0 =
0 makes csch undefined), so csch⁻¹ never returns 0.

Derivation. Put x = csch y = 1/sinh y. Then sinh y = 1/x. Apply sinh⁻¹:

  y = sinh⁻¹(1/x) = ln(1/x + √(1/x² + 1)).

The alternative form ln((1 + √(1 + x²))/|x|) follows by combining the two
terms over the common denominator and noting the absolute value in the
denominator.

Parity. csch is odd, so csch⁻¹ is odd:

  csch⁻¹(−x) = −csch⁻¹(x).

Special values:

  csch⁻¹(1) = sinh⁻¹(1) = ln(1 + √2) ≈ 0.8814.
  csch⁻¹(2) = sinh⁻¹(1/2) = ln((1 + √5)/2) ≈ 0.4812.
  csch⁻¹(−2) = −sinh⁻¹(1/2) ≈ −0.4812.
  csch⁻¹(1/2) = sinh⁻¹(2) = ln(2 + √5) ≈ 1.4436.

Derivative:

  d/dx csch⁻¹ x = −1 / (|x| √(1 + x²)),   x ≠ 0.

The absolute value in the denominator is required because csch⁻¹ is defined
on both the positive and negative sides of 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. COMPLETE TABLE OF THE SIX INVERSE HYPERBOLIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FUNCTION   DOMAIN            RANGE            LOGARITHMIC FORM
  ─────────  ───────────────   ──────────────   ──────────────────────────────────
  sinh⁻¹ x   (−∞, ∞)           (−∞, ∞)          ln(x + √(x² + 1))
  cosh⁻¹ x   [1, ∞)            [0, ∞)           ln(x + √(x² − 1))
  tanh⁻¹ x   (−1, 1)           (−∞, ∞)          (1/2) ln((1 + x)/(1 − x))
  coth⁻¹ x   (−∞, −1)∪(1, ∞)   (−∞, 0)∪(0, ∞)   (1/2) ln|(x + 1)/(x − 1)|
  sech⁻¹ x   (0, 1]            [0, ∞)           ln((1 + √(1 − x²))/x)
  csch⁻¹ x   (−∞, 0)∪(0, ∞)    (−∞, 0)∪(0, ∞)   ln((1 + √(1 + x²))/|x|)

  FUNCTION   DERIVATIVE                  PARITY
  ─────────  ──────────────────────────  ──────────
  sinh⁻¹ x   1/√(x² + 1)                 odd
  cosh⁻¹ x   1/√(x² − 1)  (x > 1)         neither
  tanh⁻¹ x   1/(1 − x²)   (|x| < 1)       odd
  coth⁻¹ x   1/(1 − x²)   (|x| > 1)       odd
  sech⁻¹ x   −1/(x√(1 − x²)) (0 < x < 1)  neither
  csch⁻¹ x   −1/(|x|√(1 + x²)) (x ≠ 0)    odd

The pairs (sinh⁻¹, csch⁻¹), (cosh⁻¹, sech⁻¹), and (tanh⁻¹, coth⁻¹) satisfy
the reciprocal relations:

  csch⁻¹ x = sinh⁻¹(1/x),
  sech⁻¹ x = cosh⁻¹(1/x),
  coth⁻¹ x = tanh⁻¹(1/x).

These are the algebraic reflection of the reciprocal relations among the
original hyperbolic functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WHY DOMAIN RESTRICTIONS ARE IMPORTANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Not every hyperbolic function has an inverse over all real numbers. For a
function to have an inverse, it must be one-to-one. The one-to-one failure
comes from parity:

  - Even functions (cosh, sech) fail to be one-to-one because f(x) = f(−x).
    Restricting to x ≥ 0 makes them strictly monotonic and therefore
    invertible.
  - Odd functions (sinh, tanh, coth, csch) are already one-to-one on their
    natural domains, so no extra restriction is required (except for the
    excluded points 0 in the domains of coth and csch).

Examples of the restriction in action:

  cosh(2) = cosh(−2) ≈ 3.762
  cosh⁻¹(cosh(2)) = cosh⁻¹(3.762) = 2
  cosh⁻¹(cosh(−2)) = cosh⁻¹(3.762) = 2, not −2

Because cosh⁻¹ always returns the non-negative solution, the composition
cosh⁻¹(cosh x) returns |x|.

  sech(2) = sech(−2) ≈ 0.2658
  sech⁻¹(sech(2)) = sech⁻¹(0.2658) = 2
  sech⁻¹(sech(−2)) = sech⁻¹(0.2658) = 2, not −2

The same reasoning: sech⁻¹ is the branch on [0, ∞).

For the odd hyperbolic functions, the domain restriction only excludes the
points where the original is undefined:

  sinh⁻¹(sinh x) = x for all real x.
  tanh⁻¹(tanh x) = x for all real x.
  coth⁻¹(coth x) = x for x ≠ 0.
  csch⁻¹(csch x) = x for x ≠ 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE RELATIONSHIP BETWEEN A FUNCTION AND ITS INVERSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If y = f(x), then x = f⁻¹(y). The graphs of y = f(x) and y = f⁻¹(x) are
reflections of each other across the line y = x. This geometric relationship
holds for every inverse hyperbolic function:

  - y = sinh x and y = sinh⁻¹ x are reflections across y = x.
  - y = cosh x (restricted to x ≥ 0) and y = cosh⁻¹ x are reflections across
    y = x.
  - y = tanh x and y = tanh⁻¹ x are reflections across y = x.
  - y = coth x and y = coth⁻¹ x are reflections across y = x.
  - y = sech x (restricted to x ≥ 0) and y = sech⁻¹ x are reflections across
    y = x.
  - y = csch x and y = csch⁻¹ x are reflections across y = x.

Practical consequences:

  - Where sinh x grows exponentially for large positive x, sinh⁻¹ x grows only
    logarithmically (like ln(2x)). The reflection swaps the roles: the steep
    part of sinh becomes a slowly growing tail of sinh⁻¹.
  - cosh x has its minimum value 1 at x = 0, so cosh⁻¹ x has a vertical
    tangent at x = 1 (the reflected version of the horizontal tangent of cosh
    at x = 0).
  - tanh x has horizontal asymptotes y = ±1, so tanh⁻¹ x has vertical
    asymptotes at x = ±1. The interval (−1, 1) is the domain, and the range
    is all of ℝ.
  - sech x is even and decays to 0 on both sides, so sech⁻¹ x has a vertical
    tangent at x = 0⁺ and at x = 1.

The reflection principle is often the easiest way to sketch an inverse
hyperbolic function: draw the original, reflect across y = x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMPOSITION IDENTITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse function undoes the original. The composition identities record
this, together with the domain adjustments required by the restrictions.

  sinh⁻¹(sinh x) = x       for every real x.
  tanh⁻¹(tanh x) = x       for every real x.
  coth⁻¹(coth x) = x       for every real x ≠ 0.
  csch⁻¹(csch x) = x       for every real x ≠ 0.

  cosh⁻¹(cosh x) = |x|     for every real x.
  sech⁻¹(sech x) = |x|     for every real x.

The absolute values on the last two lines come from the principal-branch
convention on the non-negative side.

In the other order:

  sinh(sinh⁻¹ x) = x        for every real x.
  cosh(cosh⁻¹ x) = x        for x ≥ 1.
  tanh(tanh⁻¹ x) = x        for |x| < 1.
  coth(coth⁻¹ x) = x        for |x| > 1.
  sech(sech⁻¹ x) = x        for 0 < x ≤ 1.
  csch(csch⁻¹ x) = x        for x ≠ 0.

Notice: the second-order compositions (hyperbolic of inverse hyperbolic) work
on the domain of the inverse, which is exactly the range of the original.
The first-order compositions (inverse hyperbolic of hyperbolic) work on the
domain of the original, but may produce |x| instead of x when the original
was even.

A frequently used composition with an exponential:

  sinh(sinh⁻¹ x) = x,
  cosh(sinh⁻¹ x) = √(x² + 1),
  sinh(cosh⁻¹ x) = √(x² − 1)   (x ≥ 1),
  tanh(sinh⁻¹ x) = x / √(x² + 1),
  sech(sinh⁻¹ x) = 1 / √(x² + 1).

These can be verified by the hyperbolic identity cosh² u − sinh² u = 1. For
example, with u = sinh⁻¹ x, we have sinh u = x, so cosh² u = 1 + sinh² u =
1 + x² and cosh u = √(x² + 1) (positive because cosh is always positive).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. DERIVATIONS OF THE LOGARITHMIC FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The logarithmic forms are derived by the same general technique: write the
hyperbolic function in exponential form, set u = e^y (or u = e^(2y)), solve
the resulting quadratic or rational equation for u, then take the logarithm.

For sinh:  x = (e^y − e^(−y))/2 → u² − 2xu − 1 = 0 → u = x + √(x² + 1)
            → y = ln(x + √(x² + 1)).

For cosh:   x = (e^y + e^(−y))/2 → u² − 2xu + 1 = 0 → u = x + √(x² − 1)
            → y = ln(x + √(x² − 1)).   (Larger root for the branch y ≥ 0.)

For tanh:   x = (u − 1)/(u + 1) with u = e^(2y) → u = (1 + x)/(1 − x)
            → y = (1/2) ln((1 + x)/(1 − x)).

For coth:   x = (u + 1)/(u − 1) with u = e^(2y) → u = (x + 1)/(x − 1)
            → y = (1/2) ln((x + 1)/(x − 1)).

For sech:   x = 1/cosh y → cosh y = 1/x → y = cosh⁻¹(1/x)
            = ln(1/x + √(1/x² − 1)) = ln((1 + √(1 − x²))/x).

For csch:   x = 1/sinh y → sinh y = 1/x → y = sinh⁻¹(1/x)
            = ln(1/x + √(1/x² + 1)) = ln((1 + √(1 + x²))/|x|).

The only subtleties are (i) choosing the correct root for cosh (the positive
branch), (ii) the domain adjustments for tanh/coth (open interval vs. outer
branches), and (iii) the absolute value in csch⁻¹ because the domain straddles
0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE DERIVATIVE TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivatives of the inverse hyperbolic functions are the same
reciprocal-radical or reciprocal-quadratic expressions that appear as the
integrands in calculus. This is the reason the inverse hyperbolic functions
serve as antiderivatives.

  FUNCTION       DERIVATIVE                     DOMAIN
  ─────────────  ─────────────────────────────  ─────────────────
  sinh⁻¹ x       1/√(x² + 1)                    all real x
  cosh⁻¹ x       1/√(x² − 1)                    x > 1
  tanh⁻¹ x       1/(1 − x²)                     |x| < 1
  coth⁻¹ x       1/(1 − x²)                     |x| > 1
  sech⁻¹ x       −1/(x√(1 − x²))                0 < x < 1
  csch⁻¹ x       −1/(|x|√(1 + x²))              x ≠ 0

The chain-rule versions for composite arguments (u = u(x)) are:

  d/dx sinh⁻¹ u = u′ / √(u² + 1)
  d/dx cosh⁻¹ u = u′ / √(u² − 1)
  d/dx tanh⁻¹ u = u′ / (1 − u²)
  d/dx coth⁻¹ u = u′ / (1 − u²)
  d/dx sech⁻¹ u = −u′ / (u √(1 − u²))
  d/dx csch⁻¹ u = −u′ / (|u| √(1 + u²))

Verification of the derivatives from the logarithmic forms:

  d/dx ln(x + √(x² + 1)) = [1 + x/√(x² + 1)] / (x + √(x² + 1))
                          = [√(x² + 1) + x] / [√(x² + 1) · (x + √(x² + 1))]
                          = 1 / √(x² + 1).   ✔

  d/dx ln(x + √(x² − 1)) = [1 + x/√(x² − 1)] / (x + √(x² − 1))
                          = 1 / √(x² − 1).   ✔

  d/dx [(1/2) ln((1 + x)/(1 − x))]
     = (1/2)[1/(1 + x) + 1/(1 − x)]
     = (1/2) · 2 / ((1 + x)(1 − x))
     = 1 / (1 − x²).   ✔

  d/dx [(1/2) ln((x + 1)/(x − 1))]
     = (1/2)[1/(x + 1) − 1/(x − 1)]
     = (1/2) · (−2) / (x² − 1)
     = −1 / (x² − 1) = 1 / (1 − x²).   ✔
     (Same derivative as tanh⁻¹, reflecting the common formula.)

The integral counterparts (for the calculus section) are:

  ∫ dx/√(x² + a²) = sinh⁻¹(x/a) + C
  ∫ dx/√(x² − a²) = cosh⁻¹(x/a) + C
  ∫ dx/(a² − x²)  = (1/a) tanh⁻¹(x/a) + C

These are the direct reverses of the derivative table above with a scaled
argument (Section 15 for the scaling).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. RELATIONS AMONG THE INVERSE HYPERBOLIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Reciprocal relations (each inverse of a reciprocal is the reciprocal of the
inverse):

  sinh⁻¹(1/x) = csch⁻¹ x
  cosh⁻¹(1/x) = sech⁻¹ x
  tanh⁻¹(1/x) = coth⁻¹ x   (with the domains interchanged)

Sum and difference identities (analogues of the hyperbolic addition formulas):

  sinh⁻¹ x + sinh⁻¹ y = sinh⁻¹(x√(1 + y²) + y√(1 + x²))
  sinh⁻¹ x − sinh⁻¹ y = sinh⁻¹(x√(1 + y²) − y√(1 + x²))
  cosh⁻¹ x + cosh⁻¹ y = cosh⁻¹(xy + √((x² − 1)(y² − 1)))
  tanh⁻¹ x + tanh⁻¹ y = tanh⁻¹((x + y)/(1 + xy))    (if |x + y| < |1 + xy|)
  tanh⁻¹ x − tanh⁻¹ y = tanh⁻¹((x − y)/(1 − xy))

The sum and difference identities mirror the hyperbolic addition formulas in
reverse. For example, sinh(A + B) = sinh A cosh B + cosh A sinh B, and writing
x = sinh A, y = sinh B gives cosh A = √(1 + x²), cosh B = √(1 + y²), so
sinh(A + B) = x√(1 + y²) + y√(1 + x²). Taking sinh⁻¹ of both sides produces
the formula above.

Double-argument identities:

  sinh⁻¹(2x√(1 + x²)) = 2 sinh⁻¹ x
  cosh⁻¹(2x² − 1) = 2 cosh⁻¹ x   (x ≥ 1)
  tanh⁻¹(2x/(1 + x²)) = 2 tanh⁻¹ x   (|x| < 1)

These are the inverse of the double-argument formulas sinh 2A = 2 sinh A cosh A,
cosh 2A = 2 cosh² A − 1, tanh 2A = 2 tanh A / (1 + tanh² A).

The logarithmic form of a sum of two inverse hyperbolics is occasionally useful:

  sinh⁻¹ x + sinh⁻¹ y = ln((x + √(x² + 1))(y + √(y² + 1))).

But the closed algebraic sum-to-one-inverse form above is more compact.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WORKED NUMERICAL EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Example 16.1 sinh⁻¹(0).
  sinh⁻¹(0) = ln(0 + √(0² + 1)) = ln 1 = 0.

Example 16.2 sinh⁻¹(3).
  sinh⁻¹(3) = ln(3 + √(9 + 1)) = ln(3 + √10) ≈ ln(6.1623) ≈ 1.8184.

Example 16.3 sinh⁻¹(−1).
  sinh⁻¹(−1) = −sinh⁻¹(1) = −ln(1 + √2) ≈ −0.8814.

Example 16.4 cosh⁻¹(1).
  cosh⁻¹(1) = ln(1 + √(1 − 1)) = ln(1 + 0) = ln 1 = 0.

Example 16.5 cosh⁻¹(2).
  cosh⁻¹(2) = ln(2 + √(4 − 1)) = ln(2 + √3) ≈ ln(3.7321) ≈ 1.3170.

Example 16.6 cosh⁻¹(5).
  cosh⁻¹(5) = ln(5 + √24) = ln(5 + 2√6) ≈ ln(9.8990) ≈ 2.2924.

Example 16.7 tanh⁻¹(0).
  tanh⁻¹(0) = (1/2) ln(1/1) = (1/2) ln 1 = 0.

Example 16.8 tanh⁻¹(1/2).
  tanh⁻¹(1/2) = (1/2) ln((1 + 1/2)/(1 − 1/2)) = (1/2) ln(3/1)
              = (1/2) ln 3 ≈ 0.5493.

Example 16.9 tanh⁻¹(3/5).
  tanh⁻¹(3/5) = (1/2) ln((1 + 3/5)/(1 − 3/5)) = (1/2) ln(8/2)
              = (1/2) ln 4 = ln 2 ≈ 0.6931.

Example 16.10 coth⁻¹(2).
  coth⁻¹(2) = (1/2) ln((2 + 1)/(2 − 1)) = (1/2) ln 3 ≈ 0.5493.

Example 16.11 coth⁻¹(3).
  coth⁻¹(3) = (1/2) ln((3 + 1)/(3 − 1)) = (1/2) ln 2 ≈ 0.3466.

Example 16.12 sech⁻¹(1/2).
  sech⁻¹(1/2) = cosh⁻¹(2) = ln(2 + √3) ≈ 1.3170.

Example 16.13 sech⁻¹(1).
  sech⁻¹(1) = cosh⁻¹(1) = 0.

Example 16.14 csch⁻¹(2).
  csch⁻¹(2) = sinh⁻¹(1/2) = ln(1/2 + √(1/4 + 1)) = ln(1/2 + √5/2)
            = ln((1 + √5)/2) ≈ ln(1.6180) ≈ 0.4812.

Example 16.15 Verify the composition identity cosh⁻¹(cosh x) = |x|.
  For x = −3: cosh(−3) = cosh(3) ≈ 10.0677.
  cosh⁻¹(10.0677) = ln(10.0677 + √(10.0677² − 1)) ≈ ln(20.1354) ≈ 3.
  So cosh⁻¹(cosh(−3)) = 3 = |−3|.   ✔

Example 16.16 Verify the identity sinh(sinh⁻¹ x) = x.
  For x = 3: sinh⁻¹(3) = ln(3 + √10) ≈ 1.8184.
  sinh(1.8184) = (e^1.8184 − e^(−1.8184))/2 ≈ (6.1623 − 0.1623)/2 = 3.   ✔

Example 16.17 Verify the relation sech⁻¹(x) = cosh⁻¹(1/x).
  For x = 1/3: sech⁻¹(1/3) = cosh⁻¹(3) = ln(3 + 2√2) ≈ 1.7627.
  Check directly: sech(1.7627) = 1/cosh(1.7627) ≈ 1/3.   ✔

Example 16.18 Verify the identity csch⁻¹ x = sinh⁻¹(1/x).
  For x = 1/2: csch⁻¹(1/2) = sinh⁻¹(2) = ln(2 + √5) ≈ 1.4436.
  Check: csch(1.4436) = 1/sinh(1.4436) ≈ 1/2.   ✔

Example 16.19 Compute sinh⁻¹(cosh(2)).
  cosh(2) ≈ 3.7622.
  sinh⁻¹(3.7622) = ln(3.7622 + √(3.7622² + 1)) ≈ ln(3.7622 + 3.8931) ≈ ln(7.6553) ≈ 2.0352.
  No simple identity applies (mixing sinh⁻¹ and cosh), but numerically it is
  about 2.035.

Example 16.20 Compute cosh(sinh⁻¹(3/4)).
  Let u = sinh⁻¹(3/4), so sinh u = 3/4.
  cosh u = √(1 + sinh² u) = √(1 + 9/16) = √(25/16) = 5/4.
  So cosh(sinh⁻¹(3/4)) = 5/4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. APPLICATIONS OF THE INVERSE HYPERBOLIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INTEGRATION

The inverse hyperbolic functions are the natural antiderivatives of the
reciprocal-radical and reciprocal-quadratic integrands:

  ∫ dx/√(x² + a²) = sinh⁻¹(x/a) + C
  ∫ dx/√(x² − a²) = cosh⁻¹(x/a) + C   (x > a)
  ∫ dx/(a² − x²)  = (1/a) tanh⁻¹(x/a) + C   (|x| < a)
  ∫ dx/(x² − a²)  = (1/(2a)) ln|(x − a)/(x + a)| + C
                  = −(1/a) coth⁻¹(x/a) + C   (|x| > a)

The logarithmic forms are alternative representations of the same
antiderivatives.

DIFFERENTIAL EQUATIONS

Second-order linear differential equations with constant coefficients whose
characteristic equation has real distinct roots produce solutions in terms of
exponentials or hyperbolic functions; the initial-value problem can then be
solved for the amplitude and phase, giving arguments that can be inverted to
express the independent variable in terms of the dependent one. More
concretely, the solution of y'' = k² y with y(0) = A and y'(0) = 0 is
y = A cosh(kx), and if one instead asks for the x at which y reaches a target
value Y, one solves cosh(kx) = Y/A, giving x = (1/k) cosh⁻¹(Y/A) = (1/k) ln((Y +
√(Y² − A²))/A).

SPECIAL RELATIVITY RAPIDITY

The rapidity φ of a Lorentz boost of velocity v is defined by

  tanh φ = v/c,   so   φ = tanh⁻¹(v/c).

Equivalently, the Lorentz factor is

  γ = cosh φ = 1/√(1 − v²/c²),   so   φ = cosh⁻¹ γ.

The Lorentz transformation is a hyperbolic rotation by angle φ:

  ct' = ct cosh φ − x sinh φ,
  x'  = −ct sinh φ + x cosh φ.

The rapidity is additive under collinear boosts, which is why it is the natural
velocity parameter in special relativity: φ_total = φ₁ + φ₂, whereas the
ordinary velocity addition formula v_total/c = tanh(φ₁ + φ₂) = (tanh φ₁ + tanh
φ₂)/(1 + tanh φ₁ tanh φ₂). The inverse hyperbolic tangent is what converts the
non-additive relativistic velocity into an additive quantity.

PHYSICS AND ENGINEERING

  - Relativistic mechanics: rapidity, velocity addition, four-momentum.
  - Electrical engineering: transmission-line analysis involves cosh and sinh
    of the propagation constant; solving for the line parameters brings in
    inverse hyperbolic functions.
  - Mechanics: the catenary y = a cosh(x/a) is inverted to express the
    horizontal position in terms of height: x = a cosh⁻¹(y/a).
  - Fluid dynamics: boundary-layer solutions involve cosh and sinh; the
    thickness of the layer is sometimes expressed using inverse hyperbolic
    functions.
  - Geometry: the parametrization of the hyperbola x² − y² = 1 by
    x = cosh t, y = sinh t uses inverse hyperbolic functions to recover t.

NUMERICAL COMPUTING

The inverse hyperbolic functions have stable logarithmic forms that avoid
catastrophic cancellation. For example, sinh⁻¹ x = ln(x + √(x² + 1)) is
accurate for large |x| (where √(x² + 1) ≈ |x|, so x + √(x² + 1) ≈ 2x for x > 0)
and can be replaced by −ln(√(x² + 1) − x) for negative x to preserve accuracy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Confusing inverse with reciprocal.
     sinh⁻¹ x is the inverse hyperbolic sine; 1/sinh x is csch x.
     These are completely different: sinh⁻¹(2) ≈ 1.4436, whereas
     1/sinh(2) = csch(2) ≈ 0.2757.

  2. Forgetting domain restrictions.
     cosh⁻¹ x is real only for x ≥ 1.
     tanh⁻¹ x is real only for |x| < 1.
     coth⁻¹ x is real only for |x| > 1.
     sech⁻¹ x is real only for 0 < x ≤ 1.
     csch⁻¹ x is real only for x ≠ 0.
     Feeding an argument outside these domains to a calculator will return an
     error or a complex number.

  3. Assuming cosh⁻¹(cosh x) = x.
     The correct identity is cosh⁻¹(cosh x) = |x|, because cosh⁻¹ returns the
     non-negative branch. The same holds for sech⁻¹(sech x) = |x|.

  4. Dropping the absolute value in the csch⁻¹ logarithm form.
     csch⁻¹ x = ln((1 + √(1 + x²))/|x|), with the absolute value on x. If x <
     0 the expression (1 + √(1 + x²))/x is negative, and the logarithm would
     not be real.

  5. Confusing the two sign conventions for tanh⁻¹ and coth⁻¹.
     tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x))   (|x| < 1)
     coth⁻¹ x = (1/2) ln((x + 1)/(x − 1))   (|x| > 1)
     The two formulas look similar but have different numerators and
     denominators and different domains. Numerically, tanh⁻¹(1/2) = (1/2) ln 3
     ≈ 0.5493, while coth⁻¹(2) = (1/2) ln 3 ≈ 0.5493 the same value by
     coincidence, but the general behavior differs.

  6. Misremembering which hyperbolic function is even.
     cosh and sech are even (and therefore their inverses need a restriction).
     sinh, tanh, coth and csch are odd (no extra restriction needed, aside
     from excluding 0 for coth and csch).

  7. Forgetting the "|x|" in cosh⁻¹(cosh x) and sech⁻¹(sech x).
     Because cosh and sech are even, the inverse of the composition returns
     the absolute value of the input.

  8. Confusing the sign of the derivatives of sech⁻¹ and csch⁻¹.
     d/dx sech⁻¹ x = −1/(x√(1 − x²))   (0 < x < 1)
     d/dx csch⁻¹ x = −1/(|x|√(1 + x²)) (x ≠ 0)
     Both have minus signs. The positive-derivative formulas (sinh⁻¹, cosh⁻¹,
     tanh⁻¹, coth⁻¹) do not.

  9. Treating the "⁻¹" as an exponent.
     sinh⁻¹ x does NOT mean (sinh x)^(−1) = 1/sinh x. It means the inverse
     function. The notation is standard but potentially confusing; when in
     doubt use asinh x.

  10. Misapplying the reciprocal relations.
      csch⁻¹ x = sinh⁻¹(1/x),   sech⁻¹ x = cosh⁻¹(1/x),
      coth⁻¹ x = tanh⁻¹(1/x).
      These are correct, but the domains must be adjusted: sech⁻¹ is on
      (0, 1] while cosh⁻¹(1/x) is on (0, 1]; coth⁻¹ is on |x| > 1 while
      tanh⁻¹(1/x) is on |1/x| < 1, i.e. |x| > 1. The domains match.

  11. Forgetting the absolute value in the argument of the logarithm for
      sinh⁻¹ x when x < 0.
      The argument x + √(x² + 1) is positive even for x < 0, so no absolute
      value is needed in this case. But beginners sometimes add one anyway,
      which is harmless but unnecessary.

  12. Treating the logarithmic forms as the "definition" rather than as a
      derived consequence.
      The definitions are y = sinh⁻¹ x ⇔ x = sinh y, etc. The logarithmic
      forms follow from the definitions by solving the exponential equations.
      Both views are equivalent.

  13. Using the wrong root when solving the quadratic in e^y for cosh.
      The equation u² − 2xu + 1 = 0 has two positive roots u = x ± √(x² − 1).
      The principal branch (y ≥ 0) corresponds to the LARGER root
      u = x + √(x² − 1). Using the smaller root gives the wrong branch (y ≤ 0).

  14. Not checking the range.
      For example, cosh⁻¹(1/2) is not a real number because 1/2 < 1. A
      calculator will return an error, but students sometimes write complex
      numbers by mistake. The complex extension is a separate topic.

  15. Forgetting the +C when integrating to an inverse hyperbolic function.
      Every indefinite integral that yields sinh⁻¹, cosh⁻¹, or tanh⁻¹ must
      carry +C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Evaluate sinh⁻¹(0).
     Solution: ln(0 + 1) = 0.

  2. Evaluate sinh⁻¹(1).
     Solution: ln(1 + √2) ≈ 0.8814.

  3. Evaluate sinh⁻¹(−1).
     Solution: −ln(1 + √2) ≈ −0.8814.

  4. Evaluate sinh⁻¹(3).
     Solution: ln(3 + √10) ≈ 1.8184.

  5. Evaluate sinh⁻¹(4/3).
     Solution: ln(4/3 + √(16/9 + 1)) = ln(4/3 + 5/3) = ln 3 ≈ 1.0986.

  6. Evaluate cosh⁻¹(1).
     Solution: 0.

  7. Evaluate cosh⁻¹(2).
     Solution: ln(2 + √3) ≈ 1.3170.

  8. Evaluate cosh⁻¹(5/3).
     Solution: ln(5/3 + 4/3) = ln 3 ≈ 1.0986.

  9. Evaluate cosh⁻¹(5).
     Solution: ln(5 + 2√6) ≈ 2.2924.

  10. Evaluate tanh⁻¹(0).
      Solution: 0.

  11. Evaluate tanh⁻¹(1/2).
      Solution: (1/2) ln 3 ≈ 0.5493.

  12. Evaluate tanh⁻¹(3/5).
      Solution: ln 2 ≈ 0.6931.

  13. Evaluate tanh⁻¹(1/3).
      Solution: (1/2) ln((1 + 1/3)/(1 − 1/3)) = (1/2) ln 2 ≈ 0.3466.

  14. Evaluate coth⁻¹(2).
      Solution: (1/2) ln 3 ≈ 0.5493.

  15. Evaluate coth⁻¹(3).
      Solution: (1/2) ln 2 ≈ 0.3466.

  16. Evaluate coth⁻¹(5/3).
      Solution: ln 2 ≈ 0.6931.

  17. Evaluate sech⁻¹(1).
      Solution: cosh⁻¹(1) = 0.

  18. Evaluate sech⁻¹(1/2).
      Solution: cosh⁻¹(2) = ln(2 + √3) ≈ 1.3170.

  19. Evaluate sech⁻¹(1/3).
      Solution: cosh⁻¹(3) = ln(3 + 2√2) ≈ 1.7627.

  20. Evaluate csch⁻¹(1).
      Solution: sinh⁻¹(1) = ln(1 + √2) ≈ 0.8814.

  21. Evaluate csch⁻¹(2).
      Solution: sinh⁻¹(1/2) = ln((1 + √5)/2) ≈ 0.4812.

  22. Evaluate csch⁻¹(−2).
      Solution: −sinh⁻¹(1/2) ≈ −0.4812.

  23. Verify the composition cosh⁻¹(cosh(−3)) = 3, not −3.
      Solution: cosh(−3) = cosh(3) ≈ 10.0677; cosh⁻¹(10.0677) ≈ 3 = |−3|.   ✔

  24. Verify the identity sech⁻¹(sech(−2)) = 2, not −2.
      Solution: sech(−2) = sech(2) ≈ 0.2658; sech⁻¹(0.2658) ≈ 2 = |−2|.   ✔

  25. Evaluate cosh(sinh⁻¹(3/4)).
      Solution: sinh u = 3/4, cosh u = √(1 + 9/16) = 5/4. Answer: 5/4.

  26. Evaluate sinh(cosh⁻¹(5/3)).
      Solution: cosh u = 5/3, sinh u = √(25/9 − 1) = √(16/9) = 4/3.
      Answer: 4/3.

  27. Evaluate tanh(sinh⁻¹(3/4)).
      Solution: sinh u = 3/4, cosh u = 5/4, so tanh u = (3/4)/(5/4) = 3/5.

  28. Solve cosh x = 3 for x ≥ 0.
      Solution: x = cosh⁻¹(3) = ln(3 + 2√2) ≈ 1.7627.

  29. Solve sinh x = 1/2 for x.
      Solution: x = sinh⁻¹(1/2) = ln((1 + √5)/2) ≈ 0.4812.

  30. Solve tanh x = 3/5 for x.
      Solution: x = tanh⁻¹(3/5) = ln 2 ≈ 0.6931.

  31. Solve coth x = 2 for x > 0.
      Solution: x = coth⁻¹(2) = (1/2) ln 3 ≈ 0.5493.

  32. Solve sech x = 1/2 for x ≥ 0.
      Solution: x = sech⁻¹(1/2) = ln(2 + √3) ≈ 1.3170.

  33. Solve csch x = 2 for x > 0.
      Solution: x = csch⁻¹(2) = ln((1 + √5)/2) ≈ 0.4812.

  34. Compute the derivative d/dx sinh⁻¹(3x).
      Solution: 3/√(9x² + 1).

  35. Compute the derivative d/dx cosh⁻¹(x/2).
      Solution: (1/2)/√(x²/4 − 1) = 1/√(x² − 4).

  36. Compute the derivative d/dx tanh⁻¹(2x).
      Solution: 2/(1 − 4x²).

  37. Compute the derivative d/dx [sinh⁻¹ x · cosh⁻¹ x].
      Solution: (1/√(x² + 1)) cosh⁻¹ x + sinh⁻¹ x · (1/√(x² − 1)).

  38. Integrate ∫ dx/√(x² + 9).
      Solution: sinh⁻¹(x/3) + C.

  39. Integrate ∫ dx/√(x² − 16).
      Solution: cosh⁻¹(x/4) + C   (x > 4).

  40. Integrate ∫ dx/(25 − x²).
      Solution: (1/5) tanh⁻¹(x/5) + C   (|x| < 5).

  41. Integrate ∫ dx/(x² − 9).
      Solution: (1/6) ln|(x − 3)/(x + 3)| + C.

  42. Verify the logarithmic form of sinh⁻¹ x by differentiating ln(x + √(x²
      + 1)).
      Solution: d/dx ln(x + √(x² + 1)) = [1 + x/√(x² + 1)] / [x + √(x² + 1)]
              = [√(x² + 1) + x]/[√(x² + 1)(x + √(x² + 1))] = 1/√(x² + 1).  ✔

  43. Verify the logarithmic form of tanh⁻¹ x by differentiating (1/2) ln((1 +
      x)/(1 − x)).
      Solution: d/dx [(1/2)(ln(1 + x) − ln(1 − x))]
              = (1/2)[1/(1 + x) + 1/(1 − x)]
              = (1/2) · 2/((1 + x)(1 − x))
              = 1/(1 − x²).   ✔

  44. A particle moves at velocity v = 0.6c. Find its rapidity φ.
      Solution: φ = tanh⁻¹(0.6) = (1/2) ln((1.6)/(0.4)) = (1/2) ln 4 = ln 2
              ≈ 0.6931. The Lorentz factor is γ = cosh φ = 1/√(1 − 0.36) = 1.25.
      Check: sinh φ = γ v/c = 1.25 · 0.6 = 0.75, so tanh φ = 0.75/1.25 = 0.6.  ✔

  45. A catenary hangs as y = 10 cosh(x/10). Find the horizontal position x at
      which y = 15.
      Solution: cosh(x/10) = 15/10 = 1.5, so x/10 = cosh⁻¹(1.5) = ln(1.5 +
      √(1.25)) = ln(1.5 + √5/2) ≈ ln(2.6180) ≈ 0.9624. Hence x ≈ 9.624.

  46. Solve for x: sinh⁻¹ x + sinh⁻¹(1/x) = ln 2? First check the simpler
      equation sinh⁻¹ x = ln 2.
      Solution: sinh(ln 2) = (2 − 1/2)/2 = 3/4. So x = 3/4.
      Check: sinh⁻¹(3/4) = ln(3/4 + √(9/16 + 1)) = ln(3/4 + 5/4) = ln 2.  ✔

  47. Evaluate the expression cosh(ln 3).
      Solution: (3 + 1/3)/2 = 10/6 = 5/3.

  48. Evaluate the expression sinh(ln 3).
      Solution: (3 − 1/3)/2 = 8/6 = 4/3.

  49. Evaluate the expression tanh(ln 3).
      Solution: (3 − 1/3)/(3 + 1/3) = (8/3)/(10/3) = 4/5.

  50. Show that cosh(2 tanh⁻¹ x) = (1 + x²)/(1 − x²) for |x| < 1.
      Solution: Let u = tanh⁻¹ x, so tanh u = x. Then
      cosh(2u) = cosh² u + sinh² u. Using sech² u = 1 − tanh² u = 1 − x²,
      we get cosh² u = 1/(1 − x²). Then sinh² u = cosh² u − 1 = x²/(1 − x²).
      Therefore cosh(2u) = (1 + x²)/(1 − x²).   ✔

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS
    y = sinh⁻¹ x  ⇔  x = sinh y
    y = cosh⁻¹ x  ⇔  x = cosh y,  y ≥ 0
    y = tanh⁻¹ x  ⇔  x = tanh y
    y = coth⁻¹ x  ⇔  x = coth y
    y = sech⁻¹ x  ⇔  x = sech y,  y ≥ 0
    y = csch⁻¹ x  ⇔  x = csch y

  LOGARITHMIC FORMS
    sinh⁻¹ x = ln(x + √(x² + 1))               all real x
    cosh⁻¹ x = ln(x + √(x² − 1))               x ≥ 1
    tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x))       |x| < 1
    coth⁻¹ x = (1/2) ln((x + 1)/(x − 1))       |x| > 1
    sech⁻¹ x = ln((1 + √(1 − x²))/x)           0 < x ≤ 1
    csch⁻¹ x = ln((1 + √(1 + x²))/|x|)         x ≠ 0

  DOMAIN AND RANGE
    sinh⁻¹:  (−∞, ∞) → (−∞, ∞)
    cosh⁻¹:  [1, ∞) → [0, ∞)
    tanh⁻¹:  (−1, 1) → (−∞, ∞)
    coth⁻¹:  (−∞, −1) ∪ (1, ∞) → (−∞, 0) ∪ (0, ∞)
    sech⁻¹:  (0, 1] → [0, ∞)
    csch⁻¹:  (−∞, 0) ∪ (0, ∞) → (−∞, 0) ∪ (0, ∞)

  DERIVATIVES
    (sinh⁻¹ x)′ = 1/√(x² + 1)
    (cosh⁻¹ x)′ = 1/√(x² − 1),  x > 1
    (tanh⁻¹ x)′ = 1/(1 − x²),   |x| < 1
    (coth⁻¹ x)′ = 1/(1 − x²),   |x| > 1
    (sech⁻¹ x)′ = −1/(x√(1 − x²)),   0 < x < 1
    (csch⁻¹ x)′ = −1/(|x|√(1 + x²)),  x ≠ 0

  RECIPROCAL RELATIONS
    csch⁻¹ x = sinh⁻¹(1/x)
    sech⁻¹ x = cosh⁻¹(1/x)
    coth⁻¹ x = tanh⁻¹(1/x)

  COMPOSITION IDENTITIES
    sinh⁻¹(sinh x) = x,  sinh(sinh⁻¹ x) = x
    cosh⁻¹(cosh x) = |x|,  cosh(cosh⁻¹ x) = x (x ≥ 1)
    tanh⁻¹(tanh x) = x,  tanh(tanh⁻¹ x) = x (|x| < 1)
    coth⁻¹(coth x) = x (x ≠ 0),  coth(coth⁻¹ x) = x (|x| > 1)
    sech⁻¹(sech x) = |x|,  sech(sech⁻¹ x) = x (0 < x ≤ 1)
    csch⁻¹(csch x) = x (x ≠ 0),  csch(csch⁻¹ x) = x (x ≠ 0)

  COMPOSITIONS WITH HYPERBOLIC FUNCTIONS
    sinh(sinh⁻¹ x) = x
    cosh(sinh⁻¹ x) = √(x² + 1)
    sinh(cosh⁻¹ x) = √(x² − 1)   (x ≥ 1)
    tanh(sinh⁻¹ x) = x/√(x² + 1)
    sech(sinh⁻¹ x) = 1/√(x² + 1)

  INTEGRAL RELATIONS
    ∫ dx/√(x² + a²) = sinh⁻¹(x/a) + C
    ∫ dx/√(x² − a²) = cosh⁻¹(x/a) + C
    ∫ dx/(a² − x²)  = (1/a) tanh⁻¹(x/a) + C

  SPECIAL VALUES
    sinh⁻¹(0) = 0,         sinh⁻¹(1) = ln(1 + √2) ≈ 0.8814
    cosh⁻¹(1) = 0,         cosh⁻¹(2) = ln(2 + √3) ≈ 1.3170
    tanh⁻¹(0) = 0,         tanh⁻¹(1/2) = (1/2) ln 3 ≈ 0.5493
    coth⁻¹(2) = (1/2) ln 3 ≈ 0.5493
    sech⁻¹(1) = 0,         sech⁻¹(1/2) = ln(2 + √3) ≈ 1.3170
    csch⁻¹(1) = ln(1 + √2) ≈ 0.8814
    csch⁻¹(2) = ln((1 + √5)/2) ≈ 0.4812

  APPLICATIONS
    Integration of reciprocal-radical and reciprocal-quadratic integrands;
    differential equations with exponential solutions; rapidity in special
    relativity; catenary problems; beam bending; transmission-line analysis;
    hyperbolic geometry; numerical computing with stable logarithmic forms.

  COMMON MISTAKES
    Confusing inverse with reciprocal; forgetting domain restrictions;
    assuming cosh⁻¹(cosh x) = x (it is |x|); dropping the absolute value in
    csch⁻¹; confusing the sign conventions of tanh⁻¹ and coth⁻¹; forgetting
    the |x| in sech⁻¹(sech x); misreading the "−1" as an exponent; forgetting
    the minus signs in the derivatives of sech⁻¹ and csch⁻¹; using the wrong
    root when solving the quadratic for cosh⁻¹; not checking the range;
    forgetting +C when integrating to an inverse hyperbolic function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The inverse hyperbolic functions undo the six hyperbolic functions. Each is
  defined by reversing the corresponding hyperbolic function on a domain where
  that function is one-to-one. Because cosh and sech are even, their inverse
  functions are defined on the principal branch with non-negative range. The
  logarithm forms are derived by solving the exponential equations, and they
  are the reason the inverse hyperbolic functions serve as antiderivatives in
  calculus.

The six operational truths:

  1. Inverse ≠ Reciprocal.
     sinh⁻¹ x is the inverse hyperbolic sine; 1/sinh x is csch x. These are
     unrelated functions. The notation sinh⁻¹ x is potentially confusing;
     when clarity is essential, write asinh x.

  2. The domain is determined by the range of the original hyperbolic
     function.
     sinh⁻¹: all real x.
     cosh⁻¹: x ≥ 1.
     tanh⁻¹: |x| < 1.
     coth⁻¹: |x| > 1.
     sech⁻¹: 0 < x ≤ 1.
     csch⁻¹: x ≠ 0.

  3. The range is determined by the one-to-one restriction of the original.
     For odd hyperbolic functions (sinh, tanh, coth, csch), the natural
     domain is already one-to-one, so the range is the natural domain of the
     original.
     For even hyperbolic functions (cosh, sech), the restriction to [0, ∞)
     makes the inverse return the non-negative branch, with the consequence
     cosh⁻¹(cosh x) = |x| and sech⁻¹(sech x) = |x|.

  4. The logarithmic forms.
     sinh⁻¹ x = ln(x + √(x² + 1))
     cosh⁻¹ x = ln(x + √(x² − 1))       x ≥ 1
     tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x))   |x| < 1
     coth⁻¹ x = (1/2) ln((x + 1)/(x − 1))   |x| > 1
     sech⁻¹ x = ln((1 + √(1 − x²))/x)   0 < x ≤ 1
     csch⁻¹ x = ln((1 + √(1 + x²))/|x|) x ≠ 0

  5. The derivatives.
     (sinh⁻¹ x)′ = 1/√(x² + 1)
     (cosh⁻¹ x)′ = 1/√(x² − 1)     x > 1
     (tanh⁻¹ x)′ = 1/(1 − x²)      |x| < 1
     (coth⁻¹ x)′ = 1/(1 − x²)      |x| > 1
     (sech⁻¹ x)′ = −1/(x√(1 − x²)) 0 < x < 1
     (csch⁻¹ x)′ = −1/(|x|√(1 + x²)) x ≠ 0
     These are the reciprocal-radical and reciprocal-quadratic integrands that
     appear in calculus; the inverse hyperbolic functions are their natural
     antiderivatives.

  6. The composition identities.
     sinh⁻¹(sinh x) = x, sinh(sinh⁻¹ x) = x.
     cosh⁻¹(cosh x) = |x|, cosh(cosh⁻¹ x) = x (x ≥ 1).
     tanh⁻¹(tanh x) = x, tanh(tanh⁻¹ x) = x (|x| < 1).
     coth⁻¹(coth x) = x (x ≠ 0), coth(coth⁻¹ x) = x (|x| > 1).
     sech⁻¹(sech x) = |x|, sech(sech⁻¹ x) = x (0 < x ≤ 1).
     csch⁻¹(csch x) = x (x ≠ 0), csch(csch⁻¹ x) = x (x ≠ 0).

Master the definitions, the domain and range of each branch, the logarithmic
forms, the derivative table, and the composition identities, and the inverse
hyperbolic functions become as routine as the inverse trigonometric functions 
with the added twist that the even hyperbolic functions demand the
absolute-value correction. The reflection across y = x is the geometric
anchor: once the graph of the original hyperbolic function is drawn, its
inverse is its mirror image across the diagonal, subject to the principal-
branch restriction where needed.
  `,
  examples: [
    "sinh⁻¹(0) = 0",
    "sinh⁻¹(1) = ln(1 + √2) ≈ 0.8814",
    "sinh⁻¹(−1) = −ln(1 + √2) ≈ −0.8814",
    "sinh⁻¹(3) = ln(3 + √10) ≈ 1.8184",
    "sinh⁻¹(4/3) = ln 3 ≈ 1.0986",
    "sinh⁻¹ x = ln(x + √(x² + 1))   (all real x)",
    "cosh⁻¹(1) = 0",
    "cosh⁻¹(2) = ln(2 + √3) ≈ 1.3170",
    "cosh⁻¹(5/3) = ln 3 ≈ 1.0986",
    "cosh⁻¹(5) = ln(5 + 2√6) ≈ 2.2924",
    "cosh⁻¹ x = ln(x + √(x² − 1))   (x ≥ 1)",
    "tanh⁻¹(0) = 0",
    "tanh⁻¹(1/2) = (1/2) ln 3 ≈ 0.5493",
    "tanh⁻¹(3/5) = ln 2 ≈ 0.6931",
    "tanh⁻¹(1/3) = (1/2) ln 2 ≈ 0.3466",
    "tanh⁻¹ x = (1/2) ln((1 + x)/(1 − x))   (|x| < 1)",
    "coth⁻¹(2) = (1/2) ln 3 ≈ 0.5493",
    "coth⁻¹(3) = (1/2) ln 2 ≈ 0.3466",
    "coth⁻¹(5/3) = ln 2 ≈ 0.6931",
    "coth⁻¹ x = (1/2) ln((x + 1)/(x − 1))   (|x| > 1)",
    "sech⁻¹(1) = 0",
    "sech⁻¹(1/2) = cosh⁻¹(2) = ln(2 + √3) ≈ 1.3170",
    "sech⁻¹(1/3) = cosh⁻¹(3) = ln(3 + 2√2) ≈ 1.7627",
    "sech⁻¹ x = ln((1 + √(1 − x²))/x)   (0 < x ≤ 1)",
    "sech⁻¹ x = cosh⁻¹(1/x)",
    "csch⁻¹(1) = ln(1 + √2) ≈ 0.8814",
    "csch⁻¹(2) = ln((1 + √5)/2) ≈ 0.4812",
    "csch⁻¹(−2) = −ln((1 + √5)/2) ≈ −0.4812",
    "csch⁻¹ x = sinh⁻¹(1/x)",
    "csch⁻¹ x = ln((1 + √(1 + x²))/|x|)   (x ≠ 0)",
    "cosh⁻¹(cosh x) = |x|   (not x)",
    "sech⁻¹(sech x) = |x|   (not x)",
    "sinh⁻¹(sinh x) = x   for all real x",
    "tanh⁻¹(tanh x) = x   for all real x",
    "coth⁻¹(coth x) = x   for x ≠ 0",
    "csch⁻¹(csch x) = x   for x ≠ 0",
    "sinh(sinh⁻¹ x) = x",
    "cosh(cosh⁻¹ x) = x   (x ≥ 1)",
    "tanh(tanh⁻¹ x) = x   (|x| < 1)",
    "cosh(sinh⁻¹ x) = √(x² + 1)",
    "sinh(cosh⁻¹ x) = √(x² − 1)   (x ≥ 1)",
    "tanh(sinh⁻¹ x) = x/√(x² + 1)",
    "sech(sinh⁻¹ x) = 1/√(x² + 1)",
    "cosh(sinh⁻¹(3/4)) = 5/4",
    "sinh(cosh⁻¹(5/3)) = 4/3",
    "tanh(sinh⁻¹(3/4)) = 3/5",
    "Derivatives: (sinh⁻¹ x)′ = 1/√(x² + 1); (cosh⁻¹ x)′ = 1/√(x² − 1) for x > 1",
    "Derivatives: (tanh⁻¹ x)′ = 1/(1 − x²) for |x| < 1; (coth⁻¹ x)′ = 1/(1 − x²) for |x| > 1",
    "Derivatives: (sech⁻¹ x)′ = −1/(x√(1 − x²)) for 0 < x < 1; (csch⁻¹ x)′ = −1/(|x|√(1 + x²)) for x ≠ 0",
    "d/dx sinh⁻¹(3x) = 3/√(9x² + 1)",
    "d/dx cosh⁻¹(x/2) = 1/√(x² − 4)",
    "d/dx tanh⁻¹(2x) = 2/(1 − 4x²)",
    "Domain and range: sinh⁻¹: (−∞, ∞) → (−∞, ∞)",
    "Domain and range: cosh⁻¹: [1, ∞) → [0, ∞)",
    "Domain and range: tanh⁻¹: (−1, 1) → (−∞, ∞)",
    "Domain and range: coth⁻¹: (−∞, −1) ∪ (1, ∞) → (−∞, 0) ∪ (0, ∞)",
    "Domain and range: sech⁻¹: (0, 1] → [0, ∞)",
    "Domain and range: csch⁻¹: (−∞, 0) ∪ (0, ∞) → (−∞, 0) ∪ (0, ∞)",
    "Reciprocal relations: csch⁻¹ x = sinh⁻¹(1/x); sech⁻¹ x = cosh⁻¹(1/x); coth⁻¹ x = tanh⁻¹(1/x)",
    "Sum identity: sinh⁻¹ x + sinh⁻¹ y = sinh⁻¹(x√(1 + y²) + y√(1 + x²))",
    "Sum identity: tanh⁻¹ x + tanh⁻¹ y = tanh⁻¹((x + y)/(1 + xy))",
    "Double-argument identity: sinh⁻¹(2x√(1 + x²)) = 2 sinh⁻¹ x",
    "Solve cosh x = 3 for x ≥ 0: x = cosh⁻¹(3) = ln(3 + 2√2) ≈ 1.7627",
    "Solve sinh x = 1/2 for x: x = sinh⁻¹(1/2) = ln((1 + √5)/2) ≈ 0.4812",
    "Solve tanh x = 3/5 for x: x = tanh⁻¹(3/5) = ln 2 ≈ 0.6931",
    "Solve coth x = 2 for x > 0: x = coth⁻¹(2) = (1/2) ln 3 ≈ 0.5493",
    "Solve sech x = 1/2 for x ≥ 0: x = sech⁻¹(1/2) = ln(2 + √3) ≈ 1.3170",
    "Solve csch x = 2 for x > 0: x = csch⁻¹(2) = ln((1 + √5)/2) ≈ 0.4812",
    "Integral: ∫ dx/√(x² + 9) = sinh⁻¹(x/3) + C",
    "Integral: ∫ dx/√(x² − 16) = cosh⁻¹(x/4) + C   (x > 4)",
    "Integral: ∫ dx/(25 − x²) = (1/5) tanh⁻¹(x/5) + C   (|x| < 5)",
    "Integral: ∫ dx/(x² − 9) = (1/6) ln|(x − 3)/(x + 3)| + C",
    "Rapidity example: v = 0.6c ⇒ φ = tanh⁻¹(0.6) = ln 2 ≈ 0.6931, γ = cosh φ = 1.25, sinh φ = 0.75",
    "Catenary: y = 10 cosh(x/10), y = 15 ⇒ x = 10 cosh⁻¹(1.5) ≈ 9.624",
    "Verify: d/dx ln(x + √(x² + 1)) = 1/√(x² + 1)",
    "Verify: d/dx [(1/2) ln((1 + x)/(1 − x))] = 1/(1 − x²)",
    "Warning: sinh⁻¹ x ≠ 1/sinh x = csch x; inverse ≠ reciprocal",
    "Warning: cosh⁻¹ x requires x ≥ 1; tanh⁻¹ x requires |x| < 1; coth⁻¹ x requires |x| > 1",
    "Warning: sech⁻¹ x requires 0 < x ≤ 1; csch⁻¹ x requires x ≠ 0",
    "Warning: cosh⁻¹(cosh x) = |x|, not x; sech⁻¹(sech x) = |x|, not x",
    "Warning: the csch⁻¹ logarithmic form needs |x| in the denominator",
    "Warning: sech⁻¹ and csch⁻¹ derivatives have minus signs",
    "Warning: the quadratic for cosh⁻¹ has two roots; the principal branch is the larger root x + √(x² − 1)",
    "Warning: the tanh⁻¹ and coth⁻¹ formulas differ in which appears in the numerator and denominator",
    "Warning: always include +C when integrating to an inverse hyperbolic function",
    "Graphs: y = sinh x and y = sinh⁻¹ x are reflections across y = x",
    "Graphs: y = tanh x has horizontal asymptotes y = ±1, so y = tanh⁻¹ x has vertical asymptotes at x = ±1",
    "Graphs: y = cosh x has a minimum at (0, 1), so y = cosh⁻¹ x has a vertical tangent at x = 1",
    "Graphs: y = sech x is even and decays to 0, so y = sech⁻¹ x has vertical tangents at x = 0⁺ and x = 1",
  ],
};

export default topic;