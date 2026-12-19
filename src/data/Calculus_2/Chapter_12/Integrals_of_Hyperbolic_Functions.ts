// filename: IntegralsOfHyperbolicFunctions.ts

const topic = {
  id: "integrals-of-hyperbolic-functions",
  title: "Integrals of Hyperbolic Functions",
  summary:
    "An expanded, self-contained guide to integrating all six hyperbolic functions: sinh, cosh, tanh, coth, sech and csch. It develops the prerequisite identities, the derivative table that drives every result, the six direct integrals, u-substitution for tanh and coth, the special integrals of sech and csch (with all equivalent forms), composite arguments, integration by parts, powers and products, definite and improper integrals, the complete integral table, the comparison with trigonometric integrals, the standard mistakes, a practice set with solutions, and a quick-reference sheet.",
  details: `
Integration is the reverse process of differentiation. Because the six
hyperbolic functions have known derivatives, their antiderivatives can be read
off almost immediately, and the whole subject splits into two halves:

  (a) DIRECT integrals reverse a known derivative; one line of work;
  (b) INDIRECT integrals need u-substitution, an identity, or an algebraic
      trick (tanh, coth, sech, csch, and anything with a composite argument).

Everything below is built on those two ideas, plus the habit of verifying every
answer by differentiating it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - an indefinite integral as a family of antiderivatives, written F(x) + C;
  - the constant of integration C and why it is required;
  - the basic logarithmic integral ∫ (1/u) du = ln|u| + C;
  - the chain rule, and its reversal: u-substitution;
  - the exponential function e^x with d/dx(e^x) = e^x;
  - basic trigonometric integrals, so the comparison in Section 18 makes sense.

Almost every error in hyperbolic integration is really an error in substitution
or in forgetting +C not an error about hyperbolic functions themselves.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE BASIC IDEA OF INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition. If F is differentiable and

  d/dx [F(x)] = f(x),

then F is an antiderivative of f, and we write

  ∫ f(x) dx = F(x) + C.

The +C is not optional. It encodes the whole one-parameter family of
antiderivatives, because any two antiderivatives of f differ by a constant.

Why this works for hyperbolic functions. Since we already know the derivatives
of sinh, cosh, tanh, coth, sech and csch, every one of them can be turned around
into an integral immediately. For example:

  d/dx (cosh x) = sinh x   ⇒   ∫ sinh x dx = cosh x + C.

  d/dx (sinh x) = cosh x   ⇒   ∫ cosh x dx = sinh x + C.

Verification is the same in reverse:

  d/dx (cosh x + C) = sinh x + 0 = sinh x.   ✔

Integration is linear: for constants a and b and functions f and g,

  ∫ [a f(x) + b g(x)] dx = a ∫ f(x) dx + b ∫ g(x) dx.

Constants can be pulled out, and sums and differences can be split term by
term. This single rule handles all the "easy" hyperbolic integrals in
Sections 4 through 7.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE DERIVATIVE TABLE THE ENGINE BEHIND EVERY INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every integral in this guide is the reverse of one of these six derivatives.

  FUNCTION       DERIVATIVE
  ─────────────  ─────────────────────
  sinh x         cosh x
  cosh x         sinh x
  tanh x         sech² x
  coth x         −csch² x
  sech x         −sech x tanh x
  csch x         −csch x coth x

Chain-rule (composite-argument) versions. For a differentiable u(x):

  d/dx sinh u = cosh u · u'
  d/dx cosh u = sinh u · u'
  d/dx tanh u = sech² u · u'
  d/dx coth u = −csch² u · u'
  d/dx sech u = −sech u tanh u · u'
  d/dx csch u = −csch u coth u · u'

The single most important fact: (cosh x)' = +sinh x, with NO minus sign. This
is the crucial difference from trigonometry, where (cos x)' = −sin x. The
missing minus sign is what makes sinh and cosh solve y'' = y (exponential)
rather than y'' = −y (oscillation), and it is why there is no minus sign in
∫ sinh x dx = cosh x + C.

A useful derived derivative:

  d/dx [ln(cosh x)] = (sinh x)/(cosh x) = tanh x.

  d/dx [ln|sinh x|] = (cosh x)/(sinh x) = coth x.

  d/dx [arctan(sinh x)] = (cosh x)/(1 + sinh² x) = (cosh x)/(cosh² x) = sech x.

These three lines are the direct source of ∫ tanh x dx, ∫ coth x dx and
∫ sech x dx in Sections 9 through 11.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. IDENTITIES YOU NEED FOR INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These identities convert an unfamiliar integrand into a familiar one. Note
the sign pattern: the hyperbolic fundamental identity has a MINUS sign.

  FUNDAMENTAL
    cosh² x − sinh² x = 1

  DIVIDING THE FUNDAMENTAL IDENTITY
    1 − tanh² x = sech² x            (divide by cosh² x)
    coth² x − 1 = csch² x            (divide by sinh² x)

  DOUBLE-ANGLE
    sinh 2x = 2 sinh x cosh x
    cosh 2x = cosh² x + sinh² x = 2 cosh² x − 1 = 1 + 2 sinh² x

  POWER-REDUCTION (the workhorse for even powers)
    cosh² x = (cosh 2x + 1) / 2
    sinh² x = (cosh 2x − 1) / 2

  PRODUCT-TO-SUM (for products of two hyperbolic functions)
    sinh A cosh B = (1/2)[sinh(A + B) + sinh(A − B)]
    cosh A sinh B = (1/2)[sinh(A + B) − sinh(A − B)]
    sinh A sinh B = (1/2)[cosh(A + B) − cosh(A − B)]
    cosh A cosh B = (1/2)[cosh(A + B) + cosh(A − B)]

  HALF-ANGLE
    tanh(x/2) = (cosh x − 1) / sinh x = coth x − csch x
    tanh(x/2) = sinh x / (cosh x + 1)

  EXPONENTIAL FORMS (used as a shortcut)
    sinh x = (e^x − e^(−x))/2,   cosh x = (e^x + e^(−x))/2,
    cosh x + sinh x = e^x,        cosh x − sinh x = e^(−x).

Sign warning: the trigonometric identity is sin² + cos² = 1 (a PLUS sign);
the hyperbolic identity is cosh² − sinh² = 1 (a MINUS sign). Copying a
trigonometric formula without flipping that sign is the single most common
source of wrong answers in this topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE SIX DIRECT INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Reading the derivative table of Section 2 backwards gives six integrals in
one line each.

  ∫ cosh x dx = sinh x + C        (reverse of (sinh x)' = cosh x)
  ∫ sinh x dx = cosh x + C        (reverse of (cosh x)' = sinh x)
  ∫ sech² x dx = tanh x + C       (reverse of (tanh x)' = sech² x)
  ∫ csch² x dx = −coth x + C      (reverse of (coth x)' = −csch² x)
  ∫ sech x tanh x dx = −sech x + C
  ∫ csch x coth x dx = −csch x + C

Note carefully the three minus signs in the last three lines. They come from
the three minus signs in the derivative table, and they are not optional.

Why each is easy. Take the first as the prototype. We know

  d/dx (sinh x) = cosh x,

so the function whose derivative is cosh x is sinh x, and

  ∫ cosh x dx = sinh x + C.

Differentiate the answer to check:

  d/dx (sinh x + C) = cosh x + 0 = cosh x.   ✔

The same verification works for each of the six.

Worked example 4.1
  Evaluate ∫ 5 sinh x dx.
  = 5 ∫ sinh x dx                (pull out the constant)
  = 5 cosh x + C.                (integrate, add C)
  Check: d/dx (5 cosh x + C) = 5 sinh x.   ✔

Worked example 4.2
  Evaluate ∫ 7 cosh x dx.
  = 7 sinh x + C.

Worked example 4.3
  Evaluate ∫ 4 sech² x dx.
  = 4 tanh x + C.

Worked example 4.4
  Evaluate ∫ 6 csch² x dx.
  = −6 coth x + C.

Worked example 4.5
  Evaluate ∫ 3 sech x tanh x dx.
  = −3 sech x + C.

Worked example 4.6
  Evaluate ∫ 5 csch x coth x dx.
  = −5 csch x + C.

Worked example 4.7 (linearity)
  Evaluate ∫ (3 sinh x + 5 cosh x − 2 sech² x) dx.
  = 3 cosh x + 5 sinh x − 2 tanh x + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. SUMMARY OF THE SIX DIRECT INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Integral                        Result
  ──────────────────────────────  ─────────────────────
  ∫ sinh x dx                     cosh x + C
  ∫ cosh x dx                     sinh x + C
  ∫ sech² x dx                    tanh x + C
  ∫ csch² x dx                    −coth x + C
  ∫ sech x · tanh x dx            −sech x + C
  ∫ csch x · coth x dx            −csch x + C

These are the "immediate" hyperbolic integrals: they come straight from the
derivative table with no substitution and no identity. If an integrand is a
constant multiple of one of these six forms, the answer is one line.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. INTEGRAL OF tanh x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

tanh x is not in the derivative table as a bare function, so we must rewrite
it. Recall

  tanh x = sinh x / cosh x.

The numerator sinh x is exactly the derivative of the denominator cosh x, so a
u-substitution collapses the integral to a logarithm.

Let u = cosh x. Then du = sinh x dx, and

  ∫ tanh x dx = ∫ (sinh x / cosh x) dx
              = ∫ (1/u) du
              = ln|u| + C
              = ln|cosh x| + C.

Since cosh x > 0 for every real x, the absolute value can be dropped:

  ∫ tanh x dx = ln(cosh x) + C.

That is the standard form. An equivalent way to see it is the derived
derivative d/dx ln(cosh x) = tanh x from Section 2, which reverses immediately.

Verification:
  d/dx ln(cosh x) = (sinh x)/(cosh x) = tanh x.   ✔

Worked example 6.1
  Evaluate ∫ 3 tanh x dx.
  = 3 ∫ tanh x dx = 3 ln(cosh x) + C.

Worked example 6.2
  Evaluate ∫ tanh(2x) dx.
  Let u = 2x, du = 2 dx, so dx = du/2.
  = (1/2) ∫ tanh u du = (1/2) ln(cosh u) + C = (1/2) ln(cosh 2x) + C.

Worked example 6.3
  Evaluate ∫ tanh x sech² x dx.
  Let u = tanh x, du = sech² x dx.
  = ∫ u du = u²/2 + C = (1/2) tanh² x + C.
  Equivalently, since tanh² x = 1 − sech² x, this equals −(1/2) sech² x + C',
  the two answers differing by the constant 1/2. ✔

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. INTEGRAL OF coth x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Recall

  coth x = cosh x / sinh x.

Now the numerator cosh x is the derivative of the denominator sinh x, so the
same style of substitution works, but sinh x changes sign at x = 0, so the
absolute value is mandatory.

Let u = sinh x. Then du = cosh x dx, and

  ∫ coth x dx = ∫ (cosh x / sinh x) dx
              = ∫ (1/u) du
              = ln|u| + C
              = ln|sinh x| + C.

The absolute value cannot be dropped, because sinh x < 0 for x < 0.

Verification:
  d/dx ln|sinh x| = (cosh x)/(sinh x) = coth x.   ✔

Worked example 7.1
  Evaluate ∫ 2 coth x dx.
  = 2 ln|sinh x| + C.

Worked example 7.2
  Evaluate ∫ coth(3x) dx.
  Let u = 3x, du = 3 dx, so dx = du/3.
  = (1/3) ∫ coth u du = (1/3) ln|sinh u| + C = (1/3) ln|sinh 3x| + C.

Note the contrast with tanh: tanh integrates to a log of a strictly positive
quantity, so no absolute value is needed; coth integrates to a log of a
sign-changing quantity, so the absolute value is essential.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. INTEGRAL OF sech x ALL EQUIVALENT FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

sech x does not reduce to a bare logarithm the way tanh does. Several correct
equivalent forms are in use, and they differ only by constants.

  ∫ sech x dx = arctan(sinh x) + C
              = arcsin(tanh x) + C
              = 2 arctan(e^x) + C
              = 2 arctan(tanh(x/2)) + C
              = gd(x) + C

where gd(x) = arctan(sinh x) is the Gudermannian function, which connects the
hyperbolic and the trigonometric worlds.

Derivation by substitution. Put u = sinh x. Then du = cosh x dx, and
dx = du / cosh x = du / √(1 + u²). Hence

  ∫ sech x dx = ∫ (dx)/(cosh x)
              = ∫ (1/√(1 + u²)) · (du/√(1 + u²))
              = ∫ du/(1 + u²)
              = arctan u + C
              = arctan(sinh x) + C.

Derivation of the exponential form. Put t = e^x. Then sech x = 2/(t + 1/t) =
2t/(t² + 1) and dx = dt/t, so

  ∫ sech x dx = ∫ [2t/(t² + 1)] · (dt/t) = ∫ 2 dt/(t² + 1) = 2 arctan(t) + C
              = 2 arctan(e^x) + C.

Verification of the main form:
  d/dx arctan(sinh x) = (cosh x)/(1 + sinh² x) = (cosh x)/(cosh² x) = sech x.  ✔

Verification of the exponential form:
  d/dx [2 arctan(e^x)] = 2e^x/(1 + e^(2x)) = 2/(e^(−x) + e^x) = 2/(2 cosh x) = sech x.  ✔

Important warning about a non-existent "log form". In trigonometry one has
∫ sec x dx = ln|sec x + tan x| + C. It is tempting to guess a hyperbolic
analog, ∫ sech x dx = ln|sech x + tanh x| + C. That is NOT correct. Indeed

  d/dx ln(sech x + tanh x) = sech x (sech x − tanh x)/(sech x + tanh x),

which does not simplify to sech x (numerically at x = 1 it is about −0.0527,
whereas sech 1 ≈ 0.6481). There is no simple real logarithmic antiderivative
for sech x; the arctan(sinh x) family above is the correct answer. The
trigonometric log form does not carry over.

Worked example 8.1
  Evaluate ∫ 4 sech x dx.
  = 4 arctan(sinh x) + C.

Worked example 8.2
  Evaluate ∫ sech(2x) dx.
  Let u = 2x, du = 2 dx, dx = du/2.
  = (1/2) ∫ sech u du = (1/2) arctan(sinh u) + C = (1/2) arctan(sinh 2x) + C.

Worked example 8.3
  Evaluate ∫ sech x tanh x dx. This one is direct from the table:
  = −sech x + C.
  (Do not confuse this with ∫ sech x dx; the extra tanh factor makes it a
  direct integral, not an arctan integral.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. INTEGRAL OF csch x ALL EQUIVALENT FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of csch x does have a logarithmic form, through the half-angle
identity. The equivalent forms are:

  ∫ csch x dx = ln|tanh(x/2)| + C
              = ln|coth x − csch x| + C
              = −ln|coth x + csch x| + C.

They are all the same function up to a constant on each interval of definition.

Derivation. Put u = e^x. Then csch x = 2/(u − 1/u) = 2u/(u² − 1) and dx = du/u,
so

  ∫ csch x dx = ∫ [2u/(u² − 1)] · (du/u) = ∫ 2 du/(u² − 1)
              = ∫ [1/(u − 1) − 1/(u + 1)] du
              = ln|u − 1| − ln|u + 1| + C
              = ln|(u − 1)/(u + 1)| + C.

Now put u = e^x and simplify using the half-angle identity:

  (e^x − 1)/(e^x + 1) = (e^(x/2)(e^(x/2) − e^(−x/2))) / (e^(x/2)(e^(x/2) + e^(−x/2)))
                      = (2 sinh(x/2))/(2 cosh(x/2))
                      = tanh(x/2).

Hence

  ∫ csch x dx = ln|tanh(x/2)| + C.

The equivalence of the other two forms follows from the half-angle identities

  coth x − csch x = (cosh x − 1)/sinh x = tanh(x/2),
  coth x + csch x = (cosh x + 1)/sinh x = coth(x/2),

and from −ln|coth(x/2)| = ln|tanh(x/2)|.

Verification:
  d/dx ln|tanh(x/2)| = (1/2) sech²(x/2)/tanh(x/2) = (1/2)(1/tanh(x/2) − tanh(x/2))
                     = (1/2)[(cosh x + 1)/sinh x − (cosh x − 1)/sinh x]
                     = (1/2)(2/sinh x) = csch x.   ✔

Worked example 9.1
  Evaluate ∫ 5 csch x dx.
  = 5 ln|tanh(x/2)| + C.

Worked example 9.2
  Evaluate ∫ csch(3x) dx.
  Let u = 3x, du = 3 dx, dx = du/3.
  = (1/3) ln|tanh(3x/2)| + C.

Worked example 9.3
  Evaluate ∫ csch x coth x dx. This one is direct from the table:
  = −csch x + C.
  (Again, do not confuse with ∫ csch x dx; the extra coth factor makes the
  integral immediate.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. COMPOSITE ARGUMENTS REVERSING THE CHAIN RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The single most frequent slip in practice is forgetting the "inside derivative"
factor. If the argument of a hyperbolic function is u = ax + b, then

  ∫ sinh(ax + b) dx = (1/a) cosh(ax + b) + C,
  ∫ cosh(ax + b) dx = (1/a) sinh(ax + b) + C,
  ∫ sech²(ax + b) dx = (1/a) tanh(ax + b) + C,
  ∫ csch²(ax + b) dx = −(1/a) coth(ax + b) + C,
  ∫ sech(ax + b) tanh(ax + b) dx = −(1/a) sech(ax + b) + C,
  ∫ csch(ax + b) coth(ax + b) dx = −(1/a) csch(ax + b) + C,
  ∫ tanh(ax + b) dx = (1/a) ln(cosh(ax + b)) + C,
  ∫ coth(ax + b) dx = (1/a) ln|sinh(ax + b)| + C,
  ∫ sech(ax + b) dx = (1/a) arctan(sinh(ax + b)) + C.

The rule in symbols: if ∫ f(u) du = F(u) + C, then

  ∫ f(ax + b) dx = (1/a) F(ax + b) + C.

Worked example 10.1
  Evaluate ∫ cosh(3x) dx.
  Let u = 3x, du = 3 dx, dx = du/3.
  = (1/3) ∫ cosh u du = (1/3) sinh u + C = (1/3) sinh(3x) + C.

Worked example 10.2
  Evaluate ∫ sech²(4x) dx.
  Let u = 4x, dx = du/4.
  = (1/4) ∫ sech² u du = (1/4) tanh u + C = (1/4) tanh(4x) + C.

Worked example 10.3
  Evaluate ∫ sinh(5x − 2) dx.
  Let u = 5x − 2, du = 5 dx, dx = du/5.
  = (1/5) cosh(5x − 2) + C.

Worked example 10.4
  Evaluate ∫ cosh(5x) dx.
  A common wrong answer is sinh(5x) + C, because d/dx sinh(5x) = 5 cosh(5x).
  The correct answer is (1/5) sinh(5x) + C.   ✔

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. MORE SUBSTITUTION EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Worked example 11.1
  Evaluate ∫ x cosh(x²) dx.
  Let u = x², du = 2x dx, so x dx = du/2.
  = (1/2) ∫ cosh u du = (1/2) sinh u + C = (1/2) sinh(x²) + C.
  Check: d/dx [(1/2) sinh(x²)] = (1/2) cosh(x²) · 2x = x cosh(x²).   ✔

Worked example 11.2
  Evaluate ∫ sinh x cosh x dx.
  Method 1. Let u = sinh x, du = cosh x dx:
    = ∫ u du = u²/2 + C = (1/2) sinh² x + C.
  Method 2. Use sinh x cosh x = (1/2) sinh 2x:
    = (1/2) ∫ sinh 2x dx = (1/2)(1/2) cosh 2x + C = (1/4) cosh 2x + C.
  The two answers are equivalent: cosh 2x = 1 + 2 sinh² x, so (1/4) cosh 2x =
  (1/2) sinh² x + 1/4, a difference of the constant 1/4.   ✔

Worked example 11.3
  Evaluate ∫ sinh³x cosh x dx.
  Let u = sinh x, du = cosh x dx.
  = ∫ u³ du = u⁴/4 + C = (1/4) sinh⁴ x + C.

Worked example 11.4
  Evaluate ∫ sech²x tanh x dx.
  Let u = tanh x, du = sech²x dx.
  = ∫ u du = u²/2 + C = (1/2) tanh² x + C.

Worked example 11.5
  Evaluate ∫ cosh x / (1 + sinh² x) dx.
  Let u = sinh x, du = cosh x dx.
  = ∫ du/(1 + u²) = arctan u + C = arctan(sinh x) + C.
  (This is essentially the derivation of ∫ sech x dx, reappearing.)

Worked example 11.6
  Evaluate ∫ csch x coth x / (1 + csch² x) dx.
  Let u = csch x, du = −csch x coth x dx.
  = −∫ du/(1 + u²) = −arctan u + C = −arctan(csch x) + C.

Worked example 11.7
  Evaluate ∫ tanh x / √(1 + sinh² x) dx.
  Since 1 + sinh² x = cosh² x and cosh x > 0, √(1 + sinh² x) = cosh x.
  The integrand becomes tanh x / cosh x = sinh x / cosh² x.
  Let u = cosh x, du = sinh x dx.
  = ∫ du/u² = −1/u + C = −sech x + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. INTEGRATION BY PARTS WITH HYPERBOLIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the integrand is a product of a polynomial and a hyperbolic function,
integration by parts is the standard tool. Recall

  ∫ u dv = uv − ∫ v du.

Worked example 12.1
  Evaluate ∫ x sinh x dx.
  Let u = x, dv = sinh x dx. Then du = dx and v = cosh x.
  = x cosh x − ∫ cosh x dx
  = x cosh x − sinh x + C.
  Check: d/dx (x cosh x − sinh x) = cosh x + x sinh x − cosh x = x sinh x.   ✔

Worked example 12.2
  Evaluate ∫ x cosh x dx.
  Let u = x, dv = cosh x dx, so v = sinh x.
  = x sinh x − ∫ sinh x dx
  = x sinh x − cosh x + C.

Worked example 12.3
  Evaluate ∫ x sech² x dx.
  Let u = x, dv = sech² x dx, so v = tanh x.
  = x tanh x − ∫ tanh x dx
  = x tanh x − ln(cosh x) + C.

Worked example 12.4
  Evaluate ∫ x² sinh x dx.
  Apply parts twice.
  First: u = x², dv = sinh x dx, v = cosh x:
    = x² cosh x − 2 ∫ x cosh x dx.
  Use Example 12.2 for the remaining integral:
    = x² cosh x − 2(x sinh x − cosh x) + C
    = x² cosh x − 2x sinh x + 2 cosh x + C.

Worked example 12.5
  Evaluate ∫ e^x sinh x dx.
  Write sinh x = (e^x − e^(−x))/2:
    = (1/2) ∫ (e^(2x) − 1) dx = (1/2)(e^(2x)/2 − x) + C = e^(2x)/4 − x/2 + C.

  Alternatively by parts: u = sinh x, dv = e^x dx, v = e^x:
    = e^x sinh x − ∫ e^x cosh x dx,
  which returns a similar-looking integral; solving the resulting equation
  gives the same answer. The exponential rewrite is faster.   ✔

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. POWERS OF HYPERBOLIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13.1 Even powers of sinh and cosh power reduction.

Worked example 13.1
  Evaluate ∫ sinh² x dx.
  Use sinh² x = (cosh 2x − 1)/2:
    = (1/2) ∫ (cosh 2x − 1) dx
    = (1/2)( (1/2) sinh 2x − x ) + C
    = (1/4) sinh 2x − x/2 + C.

Worked example 13.2
  Evaluate ∫ cosh² x dx.
  Use cosh² x = (cosh 2x + 1)/2:
    = (1/4) sinh 2x + x/2 + C.

Worked example 13.3
  Evaluate ∫ sinh⁴ x dx.
  Apply power reduction twice:
    sinh⁴ x = [(cosh 2x − 1)/2]² = (cosh² 2x − 2 cosh 2x + 1)/4
            = [(cosh 4x + 1)/2 − 2 cosh 2x + 1]/4
            = (cosh 4x − 4 cosh 2x + 3)/8.
  Hence
    ∫ sinh⁴ x dx = (1/8)[ (1/4) sinh 4x − 2 sinh 2x + 3x ] + C
                 = sinh 4x/32 − sinh 2x/4 + 3x/8 + C.

Worked example 13.4
  Evaluate ∫ cosh⁴ x dx.
  Similarly,
    cosh⁴ x = (cosh 4x + 4 cosh 2x + 3)/8,
  so
    ∫ cosh⁴ x dx = sinh 4x/32 + sinh 2x/4 + 3x/8 + C.

13.2 Odd powers of sinh and cosh pull out one factor and substitute.

Worked example 13.5
  Evaluate ∫ sinh³ x dx.
  Write sinh³ x = sinh x (cosh² x − 1). Let u = cosh x, du = sinh x dx:
    = ∫ (u² − 1) du = u³/3 − u + C = (1/3) cosh³ x − cosh x + C.

Worked example 13.6
  Evaluate ∫ cosh³ x dx.
  Write cosh³ x = cosh x (1 + sinh² x). Let u = sinh x, du = cosh x dx:
    = ∫ (1 + u²) du = u + u³/3 + C = sinh x + (1/3) sinh³ x + C.

13.3 Powers of tanh and coth use the Pythagorean-type identities.

Worked example 13.7
  Evaluate ∫ tanh² x dx.
  Use tanh² x = 1 − sech² x:
    = ∫ (1 − sech² x) dx = x − tanh x + C.

Worked example 13.8
  Evaluate ∫ coth² x dx.
  Use coth² x = 1 + csch² x:
    = ∫ (1 + csch² x) dx = x − coth x + C.

Worked example 13.9
  Evaluate ∫ tanh³ x dx.
  Write tanh³ x = tanh x (1 − sech² x) = tanh x − tanh x sech² x.
  We already know ∫ tanh x dx = ln(cosh x), and with u = tanh x,
  ∫ tanh x sech² x dx = (1/2) tanh² x. Hence
    = ln(cosh x) − (1/2) tanh² x + C.

Worked example 13.10
  Evaluate ∫ sech⁴ x dx.
  Write sech⁴ x = sech² x · (1 − tanh² x). Let u = tanh x, du = sech² x dx:
    = ∫ (1 − u²) du = u − u³/3 + C = tanh x − (1/3) tanh³ x + C.

13.4 Strategy summary for powers.

  - Even power of sinh or cosh: apply power reduction repeatedly.
  - Odd power of sinh or cosh: pull out one factor and substitute u = cosh
    (for sinh powers) or u = sinh (for cosh powers).
  - Even power of tanh: tanh² = 1 − sech².
  - Odd power of tanh: peel tanh² = 1 − sech² or let u = tanh.
  - Even power of sech: write sech²·(1 − tanh²)^(k−1) and let u = tanh.
  - Same recipes hold for coth, csch.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. PRODUCTS OF HYPERBOLIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the integrand is a product of two hyperbolic functions with different
arguments, use product-to-sum identities (Section 3) to turn it into a sum of
single hyperbolic functions, then integrate term by term.

Worked example 14.1
  Evaluate ∫ sinh(3x) cosh(2x) dx.
  sinh A cosh B = (1/2)[sinh(A + B) + sinh(A − B)] with A = 3x, B = 2x:
    = (1/2) ∫ [sinh(5x) + sinh(x)] dx
    = (1/2)[ (1/5) cosh(5x) + cosh x ] + C
    = cosh(5x)/10 + cosh x/2 + C.

Worked example 14.2
  Evaluate ∫ cosh(3x) cosh(2x) dx.
  cosh A cosh B = (1/2)[cosh(A + B) + cosh(A − B)]:
    = (1/2) ∫ [cosh(5x) + cosh(x)] dx
    = (1/2)[ (1/5) sinh(5x) + sinh x ] + C
    = sinh(5x)/10 + sinh x/2 + C.

Worked example 14.3
  Evaluate ∫ sinh(3x) sinh(2x) dx.
  sinh A sinh B = (1/2)[cosh(A + B) − cosh(A − B)]:
    = (1/2) ∫ [cosh(5x) − cosh(x)] dx
    = (1/2)[ (1/5) sinh(5x) − sinh x ] + C
    = sinh(5x)/10 − sinh x/2 + C.

Worked example 14.4
  Evaluate ∫ cosh(3x) sinh(2x) dx.
  cosh A sinh B = (1/2)[sinh(A + B) − sinh(A − B)] with A = 3x, B = 2x:
    = (1/2) ∫ [sinh(5x) − sinh(x)] dx
    = cosh(5x)/10 − cosh x/2 + C.

Worked example 14.5
  Evaluate ∫ sinh² x cosh² x dx.
  sinh² x cosh² x = (1/4) sinh² 2x = (1/4)(cosh 4x − 1)/2 = (cosh 4x − 1)/8:
    = sinh 4x/32 − x/8 + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. DEFINITE INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a definite integral, find the antiderivative and apply the Fundamental
Theorem of Calculus:

  ∫ from a to b of f(x) dx = [F(x)] from a to b = F(b) − F(a).

Worked example 15.1
  Evaluate ∫₀¹ sinh x dx.
  Antiderivative: cosh x. So
    = cosh(1) − cosh(0) = cosh(1) − 1 ≈ 1.5431 − 1 = 0.5431.

  This is the signed area under y = sinh x from x = 0 to x = 1.

Worked example 15.2
  Evaluate ∫₀¹ cosh x dx.
  Antiderivative: sinh x. So
    = sinh(1) − sinh(0) = sinh(1) ≈ 1.1752.

Worked example 15.3
  Evaluate ∫₀^(ln 2) tanh x dx.
  Antiderivative: ln(cosh x). So
    = ln(cosh(ln 2)) − ln(cosh 0) = ln(cosh(ln 2)) − ln 1 = ln(cosh(ln 2)).
  Now cosh(ln 2) = (2 + 1/2)/2 = 5/4, so
    = ln(5/4) ≈ 0.2231.

Worked example 15.4
  Evaluate ∫₀¹ sech² x dx.
  Antiderivative: tanh x. So
    = tanh(1) − tanh(0) = tanh(1) ≈ 0.7616.

Worked example 15.5
  Evaluate ∫₀¹ sech x dx.
  Antiderivative: arctan(sinh x). So
    = arctan(sinh 1) − arctan(0) = arctan(sinh 1) ≈ 0.8658.

  Equivalently, using 2 arctan(e^x): 2 arctan(e) − 2 arctan(1) = 2 arctan(e)
  − π/2 ≈ 0.8658. Both agree.   ✔

Worked example 15.6 (symmetry)
  Since sinh is odd, ∫₋₁¹ sinh x dx = 0.
  Since cosh is even, ∫₋₁¹ cosh x dx = 2 ∫₀¹ cosh x dx = 2 sinh 1 ≈ 2.3504.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. IMPROPER INTEGRALS OF HYPERBOLIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Some hyperbolic integrals converge to clean constants, and some diverge
because the integrand does not decay (or blows up at 0).

  ∫₀^∞ sech x dx = [arctan(sinh x)]₀^∞ = π/2 − 0 = π/2.
    (Equivalently, ∫₀^∞ sech x dx = [2 arctan(e^x)]₀^∞ = π − π/2 = π/2.)

  ∫ from −∞ to ∞ of sech x dx = π   (by evenness; twice the one-sided value).

  ∫₀^∞ sech² x dx = [tanh x]₀^∞ = 1 − 0 = 1.

  ∫₀^∞ tanh x dx = [ln cosh x]₀^∞ = ∞   (diverges; tanh x → 1).

  ∫₀^∞ sinh x dx = ∞   (diverges; sinh grows like e^x/2).

  ∫₀^∞ csch x dx diverges to +∞. The antiderivative is ln|tanh(x/2)|, and
    tanh(x/2) → 0 as x → 0⁺, so ln|tanh(x/2)| → −∞; the definite integral
    from a to ∞ is 0 − ln(tanh(a/2)) → +∞ as a → 0⁺.

  ∫₁^∞ csch x dx = [ln|tanh(x/2)|]₁^∞ = 0 − ln(tanh(1/2)) = ln(coth(1/2))
                  ≈ 0.7719.   (Converges, because csch x ≈ 2e^(−x) for large x.)

  ∫₀^∞ e^(−2x) cosh x dx = (1/2) ∫₀^∞ (e^(−x) + e^(−3x)) dx = (1/2)(1 + 1/3)
                          = 2/3.

  ∫₀^∞ e^(−2x) sinh x dx = (1/2) ∫₀^∞ (e^(−x) − e^(−3x)) dx = (1/2)(1 − 1/3)
                          = 1/3.

The exponential rewrite is often the cleanest way to evaluate these integrals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE COMPLETE INTEGRAL TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Integral                          Result
  ────────────────────────────────  ────────────────────────────────
  ∫ sinh x dx                       cosh x + C
  ∫ cosh x dx                       sinh x + C
  ∫ tanh x dx                       ln(cosh x) + C
  ∫ coth x dx                       ln|sinh x| + C
  ∫ sech x dx                       arctan(sinh x) + C
                                    = arcsin(tanh x) + C
                                    = 2 arctan(e^x) + C
  ∫ csch x dx                       ln|tanh(x/2)| + C
                                    = ln|coth x − csch x| + C
                                    = −ln|coth x + csch x| + C
  ∫ sech² x dx                      tanh x + C
  ∫ csch² x dx                      −coth x + C
  ∫ sech x · tanh x dx              −sech x + C
  ∫ csch x · coth x dx              −csch x + C

Composite-argument versions (constant k ≠ 0):

  ∫ sinh(kx) dx = (1/k) cosh(kx) + C
  ∫ cosh(kx) dx = (1/k) sinh(kx) + C
  ∫ tanh(kx) dx = (1/k) ln(cosh(kx)) + C
  ∫ coth(kx) dx = (1/k) ln|sinh(kx)| + C
  ∫ sech(kx) dx = (1/k) arctan(sinh(kx)) + C
  ∫ csch(kx) dx = (1/k) ln|tanh(kx/2)| + C
  ∫ sech²(kx) dx = (1/k) tanh(kx) + C
  ∫ csch²(kx) dx = −(1/k) coth(kx) + C
  ∫ sech(kx) tanh(kx) dx = −(1/k) sech(kx) + C
  ∫ csch(kx) coth(kx) dx = −(1/k) csch(kx) + C

Useful related reciprocal integrals (arising from hyperbolic substitution):

  ∫ dx/√(x² + a²) = sinh⁻¹(x/a) + C = ln(x + √(x² + a²)) + C    (a > 0)
  ∫ dx/√(x² − a²) = cosh⁻¹(x/a) + C = ln|x + √(x² − a²)| + C     (x > a)
  ∫ dx/(a² − x²) = (1/a) artanh(x/a) + C = (1/(2a)) ln|(a + x)/(a − x)| + C
  ∫ dx/(x² − a²) = (1/(2a)) ln|(x − a)/(x + a)| + C

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMPARISON WITH TRIGONOMETRIC INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Trigonometric Integral            Hyperbolic Integral
  ────────────────────────────────  ────────────────────────────────
  ∫ sin x dx = −cos x + C           ∫ sinh x dx = +cosh x + C
  ∫ cos x dx = +sin x + C           ∫ cosh x dx = +sinh x + C
  ∫ tan x dx = −ln|cos x| + C       ∫ tanh x dx = ln(cosh x) + C
  ∫ cot x dx = ln|sin x| + C        ∫ coth x dx = ln|sinh x| + C
  ∫ sec² x dx = tan x + C           ∫ sech² x dx = tanh x + C
  ∫ csc² x dx = −cot x + C          ∫ csch² x dx = −coth x + C
  ∫ sec x tan x dx = sec x + C      ∫ sech x tanh x dx = −sech x + C
  ∫ csc x cot x dx = −csc x + C     ∫ csch x coth x dx = −csch x + C
  ∫ sec x dx = ln|sec x + tan x|    ∫ sech x dx = arctan(sinh x) + C
  ∫ csc x dx = ln|tanh(x/2)|        ∫ csch x dx = ln|tanh(x/2)| + C

Notice the two crucial differences:

  - The sign of the sinh/cosh integral: sinh gives +cosh; but sin gives −cos.
    The hyperbolic integral has no minus sign because (cosh x)' = +sinh x.
  - The sech integral is arctan(sinh x), NOT the logarithm of sech x + tanh x.
    The trigonometric log form has no direct hyperbolic counterpart.

The sign pattern is the direct consequence of cos² + sin² = 1 versus
cosh² − sinh² = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. A STRATEGY CHECKLIST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When facing ∫ (something hyperbolic) dx, work through this checklist.

  1. Is the integrand a constant multiple of one of the six direct integrands?
     (sinh, cosh, sech², csch², sech·tanh, csch·coth.) If yes: read the answer
     off the table and add C.

  2. Is the argument a linear function of x? If yes: use the (1/k) factor and
     the direct table.

  3. Is the integrand tanh x or coth x (or a multiple)? Rewrite as sinh/cosh or
     cosh/sinh and substitute u = cosh x or u = sinh x. Result: a logarithm.

  4. Is the integrand sech x or csch x? Use the arctan / logarithm forms in
     Sections 8 and 9, or the exponential substitution u = e^x.

  5. Is the integrand a product or power? Look for a substitution:
     - u = sinh x, du = cosh x dx,
     - u = cosh x, du = sinh x dx,
     - u = tanh x, du = sech² x dx,
     - u = coth x, du = −csch² x dx,
     - u = sech x, du = −sech x tanh x dx,
     - u = csch x, du = −csch x coth x dx.
     Alternatively use product-to-sum or power-reduction identities.

  6. Is the integrand a polynomial times a hyperbolic function? Use integration
     by parts.

  7. Is the answer checkable? Differentiate it. If you get the integrand, the
     answer is right; if not, the error is almost always a missing factor, a
     missing minus sign, or a dropped +C.

  8. Did you include +C? Indefinite integrals always require it.

  Advanced note (beyond the basics): for integrals of the form
  ∫ dx/(a + b sinh x) or ∫ dx/(a + b cosh x), the hyperbolic half-angle
  substitution t = tanh(x/2) converts the integrand to a rational function of t:

    sinh x = 2t/(1 − t²),   cosh x = (1 + t²)/(1 − t²),   dx = 2 dt/(1 − t²).

  The subsequent rational integral is done by partial fractions. This is the
  hyperbolic analogue of the Weierstrass substitution for trigonometric
  integrals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Forgetting the constant of integration.
     Incorrect: ∫ sinh x dx = cosh x.
     Correct:   ∫ sinh x dx = cosh x + C.

  2. Confusing sinh with sin, or sech with sec, or csch with csc.
     ∫ sin x dx = −cos x + C, but ∫ sinh x dx = +cosh x + C.
     ∫ sec² x dx = tan x + C, but ∫ sech² x dx = tanh x + C.
     The hyperbolic and trigonometric worlds are different.

  3. Forgetting the inside-derivative factor.
     ∫ cosh(5x) dx = (1/5) sinh(5x) + C, not sinh(5x) + C,
     because d/dx sinh(5x) = 5 cosh(5x).

  4. Dropping the minus signs in the reciprocal integrals.
     ∫ csch² x dx = −coth x + C.
     ∫ sech x tanh x dx = −sech x + C.
     ∫ csch x coth x dx = −csch x + C.

  5. Dropping the absolute value in ∫ coth x dx = ln|sinh x| + C.
     sinh x is negative for x < 0, so the absolute value is required. By
     contrast, ∫ tanh x dx = ln(cosh x) + C needs no absolute value because
     cosh x > 0 always.

  6. Claiming ∫ sech x dx = ln|sech x + tanh x| + C.
     This is NOT correct. Differentiating ln(sech x + tanh x) gives
     sech x (sech x − tanh x)/(sech x + tanh x), which is not sech x. The
     correct answers are arctan(sinh x) + C, arcsin(tanh x) + C,
     2 arctan(e^x) + C, or gd(x) + C.

  7. Confusing the forms of ∫ csch x dx.
     The logarithmic forms all involve the half-argument: ln|tanh(x/2)| + C,
     ln|coth x − csch x| + C, −ln|coth x + csch x| + C. They differ only by a
     constant on each interval of definition.

  8. Using the wrong power-reduction identity.
     sinh² x = (cosh 2x − 1)/2, NOT (cosh 2x + 1)/2.
     cosh² x = (cosh 2x + 1)/2, NOT (cosh 2x − 1)/2.
     (Opposite signs from the trigonometric case, because of the sign in the
     fundamental identity.)

  9. Sign confusion in the product-to-sum identities.
     sinh A sinh B = (1/2)[cosh(A + B) − cosh(A − B)] (with a minus sign).
     cosh A cosh B = (1/2)[cosh(A + B) + cosh(A − B)] (with a plus sign).

  10. Misapplying integration by parts: forgetting to change dv into v, or
      mishandling the sign in the second term.

  11. Treating hyperbolic functions as periodic. They are not periodic; they
      grow without bound as x moves away from 0, so integrals like
      ∫₀^∞ sinh x dx diverge.

  12. Forgetting to verify by differentiation. Differentiate every answer you
      produce. This is the single best self-check.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ∫ sinh x dx = cosh x + C
  ∫ cosh x dx = sinh x + C
  ∫ tanh x dx = ln(cosh x) + C
  ∫ coth x dx = ln|sinh x| + C
  ∫ sech x dx = arctan(sinh x) + C
  ∫ csch x dx = ln|tanh(x/2)| + C
  ∫ sech² x dx = tanh x + C
  ∫ csch² x dx = −coth x + C
  ∫ sech x · tanh x dx = −sech x + C
  ∫ csch x · coth x dx = −csch x + C

Rules of thumb:

  - sinh and cosh integrate into each other, with no minus sign.
  - tanh integrates to ln cosh (positive argument, no bars).
  - coth integrates to ln|sinh| (absolute value required).
  - sech integrates to arctan(sinh x) (not a log form).
  - csch integrates to a log of the half-argument tanh(x/2).
  - Composite arguments contribute a 1/(inside derivative) factor.
  - Always add +C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. PRACTICE PROBLEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Work each problem, then compare with the solution given immediately after.

  1. ∫ 4 sinh x dx
     Solution: 4 cosh x + C.

  2. ∫ 3 cosh x dx
     Solution: 3 sinh x + C.

  3. ∫ 6 sech² x dx
     Solution: 6 tanh x + C.

  4. ∫ 2 csch² x dx
     Solution: −2 coth x + C.

  5. ∫ 5 sech x tanh x dx
     Solution: −5 sech x + C.

  6. ∫ 4 csch x coth x dx
     Solution: −4 csch x + C.

  7. ∫ tanh x dx
     Solution: ln(cosh x) + C.

  8. ∫ coth x dx
     Solution: ln|sinh x| + C.

  9. ∫ 3 coth x dx
     Solution: 3 ln|sinh x| + C.

  10. ∫ sech x dx
      Solution: arctan(sinh x) + C (equivalently 2 arctan(e^x) + C).

  11. ∫ 2 sech x dx
      Solution: 2 arctan(sinh x) + C.

  12. ∫ csch x dx
      Solution: ln|tanh(x/2)| + C.

  13. ∫ cosh(3x) dx
      Solution: (1/3) sinh(3x) + C.

  14. ∫ sinh(5x) dx
      Solution: (1/5) cosh(5x) + C.

  15. ∫ sech²(4x) dx
      Solution: (1/4) tanh(4x) + C.

  16. ∫ csch²(2x) dx
      Solution: −(1/2) coth(2x) + C.

  17. ∫ sech(3x) tanh(3x) dx
      Solution: −(1/3) sech(3x) + C.

  18. ∫ csch(5x) coth(5x) dx
      Solution: −(1/5) csch(5x) + C.

  19. ∫ x cosh(x²) dx
      Solution: (1/2) sinh(x²) + C.   (u = x², du = 2x dx.)

  20. ∫ x sinh(x²) dx
      Solution: (1/2) cosh(x²) + C.

  21. ∫ sinh x cosh x dx
      Solution: (1/2) sinh² x + C or (1/4) cosh 2x + C'.

  22. ∫ sinh³ x cosh x dx
      Solution: (1/4) sinh⁴ x + C.

  23. ∫ sech² x tanh x dx
      Solution: (1/2) tanh² x + C.

  24. ∫ (3 sinh x + 5 cosh x) dx
      Solution: 3 cosh x + 5 sinh x + C.

  25. ∫ (4 sinh x − 2 cosh x + 3 sech² x) dx
      Solution: 4 cosh x − 2 sinh x + 3 tanh x + C.

  26. ∫ sinh² x dx
      Solution: (1/4) sinh 2x − x/2 + C.

  27. ∫ cosh² x dx
      Solution: (1/4) sinh 2x + x/2 + C.

  28. ∫ tanh² x dx
      Solution: x − tanh x + C.

  29. ∫ coth² x dx
      Solution: x − coth x + C.

  30. ∫ sech⁴ x dx
      Solution: tanh x − (1/3) tanh³ x + C.

  31. ∫ sinh(3x) cosh(2x) dx
      Solution: cosh(5x)/10 + cosh x/2 + C.

  32. ∫ cosh(3x) cosh(2x) dx
      Solution: sinh(5x)/10 + sinh x/2 + C.

  33. ∫ sinh(3x) sinh(2x) dx
      Solution: sinh(5x)/10 − sinh x/2 + C.

  34. ∫ x sinh x dx
      Solution: x cosh x − sinh x + C.

  35. ∫ x cosh x dx
      Solution: x sinh x − cosh x + C.

  36. ∫ x sech² x dx
      Solution: x tanh x − ln(cosh x) + C.

  37. ∫₀¹ sinh x dx
      Solution: cosh(1) − 1 ≈ 0.5431.

  38. ∫₀¹ cosh x dx
      Solution: sinh(1) ≈ 1.1752.

  39. ∫₀¹ sech² x dx
      Solution: tanh(1) ≈ 0.7616.

  40. ∫₀^∞ sech x dx
      Solution: π/2.

  41. ∫₀^∞ sech² x dx
      Solution: 1.

  42. ∫₁^∞ csch x dx
      Solution: ln(coth(1/2)) ≈ 0.7719.

  43. ∫₀^∞ e^(−2x) cosh x dx
      Solution: 2/3.

  44. ∫₀^∞ e^(−2x) sinh x dx
      Solution: 1/3.

  45. ∫ dx/√(x² + 9)
      Solution: sinh⁻¹(x/3) + C = ln(x + √(x² + 9)) + C.

  46. ∫ dx/√(x² − 4)
      Solution: cosh⁻¹(x/2) + C = ln|x + √(x² − 4)| + C   (x > 2).

  47. ∫ cosh(ln 2) evaluate the number.
      Solution: cosh(ln 2) = (2 + 1/2)/2 = 5/4 = 1.25.

  48. ∫ sinh(ln 2) evaluate the number.
      Solution: sinh(ln 2) = (2 − 1/2)/2 = 3/4 = 0.75.

  49. Verify that d/dx [ln(cosh x)] = tanh x, and deduce ∫ tanh x dx.
      Solution: d/dx ln(cosh x) = (sinh x)/(cosh x) = tanh x, so
      ∫ tanh x dx = ln(cosh x) + C.

  50. Verify that d/dx [arctan(sinh x)] = sech x, and deduce ∫ sech x dx.
      Solution: d/dx arctan(sinh x) = cosh x/(1 + sinh² x) = cosh x/cosh² x
      = 1/cosh x = sech x, so ∫ sech x dx = arctan(sinh x) + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  IDENTITIES
    cosh² x − sinh² x = 1
    1 − tanh² x = sech² x
    coth² x − 1 = csch² x
    sinh 2x = 2 sinh x cosh x
    cosh 2x = cosh² x + sinh² x = 2 cosh² x − 1 = 1 + 2 sinh² x
    sinh² x = (cosh 2x − 1)/2
    cosh² x = (cosh 2x + 1)/2
    sinh A cosh B = (1/2)[sinh(A + B) + sinh(A − B)]
    cosh A sinh B = (1/2)[sinh(A + B) − sinh(A − B)]
    sinh A sinh B = (1/2)[cosh(A + B) − cosh(A − B)]
    cosh A cosh B = (1/2)[cosh(A + B) + cosh(A − B)]

  DERIVATIVES
    (sinh x)' = cosh x
    (cosh x)' = sinh x
    (tanh x)' = sech² x
    (coth x)' = −csch² x
    (sech x)' = −sech x tanh x
    (csch x)' = −csch x coth x
    (ln cosh x)' = tanh x
    (ln|sinh x|)' = coth x
    (arctan(sinh x))' = sech x

  INTEGRALS
    ∫ sinh x dx = cosh x + C
    ∫ cosh x dx = sinh x + C
    ∫ tanh x dx = ln(cosh x) + C
    ∫ coth x dx = ln|sinh x| + C
    ∫ sech x dx = arctan(sinh x) + C = arcsin(tanh x) + C = 2 arctan(e^x) + C
    ∫ csch x dx = ln|tanh(x/2)| + C = ln|coth x − csch x| + C
    ∫ sech² x dx = tanh x + C
    ∫ csch² x dx = −coth x + C
    ∫ sech x tanh x dx = −sech x + C
    ∫ csch x coth x dx = −csch x + C

  COMPOSITE ARGUMENTS (constant k ≠ 0)
    ∫ sinh(kx) dx = (1/k) cosh(kx) + C
    ∫ cosh(kx) dx = (1/k) sinh(kx) + C
    ∫ sech²(kx) dx = (1/k) tanh(kx) + C
    ∫ csch²(kx) dx = −(1/k) coth(kx) + C

  RECIPROCAL INTEGRALS
    ∫ dx/√(x² + a²) = sinh⁻¹(x/a) + C
    ∫ dx/√(x² − a²) = cosh⁻¹(x/a) + C
    ∫ dx/(a² − x²) = (1/a) artanh(x/a) + C
    ∫ dx/(x² − a²) = (1/(2a)) ln|(x − a)/(x + a)| + C

  DEFINITE-INTEGRAL VALUES
    ∫₀¹ sinh x dx = cosh(1) − 1 ≈ 0.5431
    ∫₀¹ cosh x dx = sinh(1) ≈ 1.1752
    ∫₀¹ sech² x dx = tanh(1) ≈ 0.7616
    ∫₀^∞ sech x dx = π/2
    ∫₀^∞ sech² x dx = 1
    ∫₁^∞ csch x dx = ln(coth(1/2)) ≈ 0.7719
    ∫₀^∞ e^(−2x) cosh x dx = 2/3
    ∫₀^∞ e^(−2x) sinh x dx = 1/3

  STRATEGY
    1. Check for a direct table integral.
    2. Check whether the argument is linear (apply the 1/k factor).
    3. For tanh, coth: substitute u = cosh or u = sinh, get a logarithm.
    4. For sech, csch: use the arctan / half-argument log forms.
    5. For products and powers: substitute u = sinh, cosh, tanh, etc., or use
       product-to-sum and power-reduction identities.
    6. For polynomial factors: integration by parts.
    7. Always differentiate to verify.
    8. Always include +C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Integrals of hyperbolic functions are the exact reverse of their derivatives.
  The six direct integrals follow in one line from the derivative table; tanh
  and coth reduce to logarithms through u-substitution; sech and csch reduce to
  the arctan / half-argument log forms; every composite argument contributes a
  1/(inside derivative) factor; powers and products are handled by the
  power-reduction and product-to-sum identities; and definite integrals reduce
  to evaluating the antiderivative at the limits.

The four operational truths:

  1. The derivative table is the engine. Every hyperbolic integral is the
     reverse of one of the six derivatives, or of one of the derived
     derivatives (ln cosh x)' = tanh x, (ln|sinh x|)' = coth x,
     (arctan(sinh x))' = sech x.

  2. There is no minus sign in (cosh x)' = sinh x, and therefore no minus sign
     in ∫ sinh x dx = cosh x + C. This single sign difference from
     trigonometry is the source of every structural contrast between the two
     families.

  3. The "non-direct" integrals are three: tanh, coth, sech, csch four,
     strictly speaking each with a definite standard form. tanh and coth use
     u-substitution; sech uses arctan(sinh x); csch uses ln|tanh(x/2)|.

  4. Always verify by differentiation and always add +C. These two habits catch
     almost every mistake.

Master the derivative table, the six direct integrals, the four non-direct
forms, the chain-rule factor (1/k), the power-reduction and product-to-sum
identities, and the verify-by-differentiation habit, and the entire subject of
hyperbolic integration becomes systematic and reliable.
  `,
  examples: [
    "∫ sinh x dx = cosh x + C",
    "∫ cosh x dx = sinh x + C",
    "∫ sech² x dx = tanh x + C",
    "∫ csch² x dx = -coth x + C",
    "∫ sech x · tanh x dx = -sech x + C",
    "∫ csch x · coth x dx = -csch x + C",
    "∫ tanh x dx = ln(cosh x) + C",
    "∫ coth x dx = ln|sinh x| + C",
    "∫ sech x dx = arctan(sinh x) + C",
    "∫ sech x dx = arcsin(tanh x) + C",
    "∫ sech x dx = 2 arctan(e^x) + C",
    "∫ csch x dx = ln|tanh(x/2)| + C",
    "∫ csch x dx = ln|coth x - csch x| + C",
    "∫ 5 sinh x dx = 5 cosh x + C",
    "∫ 7 cosh x dx = 7 sinh x + C",
    "∫ 4 sech² x dx = 4 tanh x + C",
    "∫ 6 csch² x dx = -6 coth x + C",
    "∫ 3 sech x tanh x dx = -3 sech x + C",
    "∫ 5 csch x coth x dx = -5 csch x + C",
    "∫ 3 tanh x dx = 3 ln(cosh x) + C",
    "∫ 2 coth x dx = 2 ln|sinh x| + C",
    "∫ cosh(3x) dx = (1/3) sinh(3x) + C",
    "∫ sinh(5x) dx = (1/5) cosh(5x) + C",
    "∫ sech²(4x) dx = (1/4) tanh(4x) + C",
    "∫ csch²(2x) dx = -(1/2) coth(2x) + C",
    "∫ sech(3x) tanh(3x) dx = -(1/3) sech(3x) + C",
    "∫ csch(5x) coth(5x) dx = -(1/5) csch(5x) + C",
    "∫ x cosh(x²) dx = (1/2) sinh(x²) + C",
    "∫ x sinh(x²) dx = (1/2) cosh(x²) + C",
    "∫ sinh x cosh x dx = (1/2) sinh² x + C",
    "∫ sinh³ x cosh x dx = (1/4) sinh⁴ x + C",
    "∫ sech² x tanh x dx = (1/2) tanh² x + C",
    "∫ (3 sinh x + 5 cosh x) dx = 3 cosh x + 5 sinh x + C",
    "∫ (4 sinh x - 2 cosh x + 3 sech² x) dx = 4 cosh x - 2 sinh x + 3 tanh x + C",
    "∫ sinh² x dx = (1/4) sinh 2x - x/2 + C",
    "∫ cosh² x dx = (1/4) sinh 2x + x/2 + C",
    "∫ tanh² x dx = x - tanh x + C",
    "∫ coth² x dx = x - coth x + C",
    "∫ sech⁴ x dx = tanh x - (1/3) tanh³ x + C",
    "∫ sinh³ x dx = (1/3) cosh³ x - cosh x + C",
    "∫ cosh³ x dx = sinh x + (1/3) sinh³ x + C",
    "∫ tanh³ x dx = ln(cosh x) - (1/2) tanh² x + C",
    "∫ sinh(3x) cosh(2x) dx = cosh(5x)/10 + cosh x/2 + C",
    "∫ cosh(3x) cosh(2x) dx = sinh(5x)/10 + sinh x/2 + C",
    "∫ sinh(3x) sinh(2x) dx = sinh(5x)/10 - sinh x/2 + C",
    "∫ x sinh x dx = x cosh x - sinh x + C",
    "∫ x cosh x dx = x sinh x - cosh x + C",
    "∫ x sech² x dx = x tanh x - ln(cosh x) + C",
    "∫ x² sinh x dx = x² cosh x - 2x sinh x + 2 cosh x + C",
    "∫₀¹ sinh x dx = cosh(1) - 1 ≈ 0.5431",
    "∫₀¹ cosh x dx = sinh(1) ≈ 1.1752",
    "∫₀¹ sech² x dx = tanh(1) ≈ 0.7616",
    "∫₀¹ sech x dx = arctan(sinh 1) ≈ 0.8658",
    "∫₀^(ln 2) tanh x dx = ln(5/4) ≈ 0.2231",
    "∫₀^∞ sech x dx = π/2",
    "∫_{-∞}^{∞} sech x dx = π",
    "∫₀^∞ sech² x dx = 1",
    "∫₀^∞ e^(-2x) cosh x dx = 2/3",
    "∫₀^∞ e^(-2x) sinh x dx = 1/3",
    "∫₁^∞ csch x dx = ln(coth(1/2)) ≈ 0.7719",
    "∫ dx/√(x² + 9) = sinh⁻¹(x/3) + C = ln(x + √(x² + 9)) + C",
    "∫ dx/√(x² - 4) = cosh⁻¹(x/2) + C = ln|x + √(x² - 4)| + C  (x > 2)",
    "Verification: d/dx ln(cosh x) = tanh x, so ∫ tanh x dx = ln(cosh x) + C",
    "Verification: d/dx arctan(sinh x) = sech x, so ∫ sech x dx = arctan(sinh x) + C",
    "Warning: ∫ sech x dx is NOT ln|sech x + tanh x| + C; that derivative is not sech x",
    "Warning: sinh² x = (cosh 2x - 1)/2, while cosh² x = (cosh 2x + 1)/2",
    "Warning: the hyperbolic identity is cosh² x - sinh² x = 1 (minus sign), not plus",
    "Warning: ∫ coth x dx needs the absolute value, ln|sinh x| + C, because sinh x changes sign",
    "Warning: forget the inside derivative and you get ∫ cosh(5x) dx wrong; the answer is (1/5) sinh(5x) + C",
    "Warning: hyperbolic functions are not periodic; sinh and cosh grow exponentially, so ∫₀^∞ sinh x dx diverges",
  ],
};

export default topic;