// filename: differential-equations-with-variables-separable-calculus.ts

const topic = {
  id: "differential-equations-with-variables-separable-calculus",
  title: "Differential Equations with Variables Separable A Calculus Perspective",
  summary:
    "A separable first-order differential equation dy/dx = g(x)h(y) is solved by isolating the variables dy/h(y) = g(x) dx and integrating both sides. In calculus, separation of variables is the bridge from antidifferentiation to differential equations: the method is justified by the chain rule, the constant of integration produces a one-parameter family of solutions, equilibrium solutions lost in the division must be checked separately, initial conditions select the particular solution, implicit solutions are often unavoidable when logarithms appear, and the method gives the standard models of exponential growth/decay, the logistic equation, Newton's law of cooling, and simple mixing problems.",
  details: `
A separable differential equation is a first-order differential equation that can be written as

  dy/dx = g(x) · h(y),

where the right-hand side is a product of a function of x alone and a function of y alone. The method of separation of variables rearranges the equation into

  (1/h(y)) dy = g(x) dx

and integrates both sides:

  ∫ (1/h(y)) dy = ∫ g(x) dx.

The result is a one-parameter family of solutions (the general solution). An initial condition y(x₀) = y₀ selects the particular solution. In calculus, this method is not a trick it is a direct consequence of the chain rule, the differential notation, and the Fundamental Theorem of Calculus. This expanded treatment develops the justification, the workflow, the treatment of equilibrium solutions, the implicit/explicit distinction, the standard models (exponential growth and decay, logistic, Newton's law of cooling, mixing), and the common errors.

  • Standard form:   dy/dx = g(x)h(y)
  • Separated form:  (1/h(y)) dy = g(x) dx
  • General solution: ∫ (1/h(y)) dy = ∫ g(x) dx + C
  • Particular solution: determined by y(x₀) = y₀
  • Lost solutions:  any y with h(y) = 0 (equilibrium solutions) must be checked.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT A SEPARABLE EQUATION IS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A first-order differential equation dy/dx = F(x, y) is separable when F can be factored as a product of a function of x alone and a function of y alone:

  F(x, y) = g(x) · h(y).

Equivalently, the equation is separable when the right-hand side can be written without mixing x and y inside any single factor. Examples of separable forms:

  dy/dx = xy               (g(x) = x, h(y) = y)
  dy/dx = x²y³             (g(x) = x², h(y) = y³)
  dy/dx = (x² + 1)/(y + 1) (g(x) = x² + 1, h(y) = 1/(y + 1))
  dy/dx = e^x · y          (g(x) = e^x, h(y) = y)
  dy/dx = sin(x) · (1 + y²) (g(x) = sin x, h(y) = 1 + y²)
  dy/dx = y(1 - y)         (g(x) = 1, h(y) = y(1 - y))

Examples of non-separable forms:

  dy/dx = x + y             (cannot be factored into g(x)h(y))
  dy/dx = sin(x + y)        (the argument mixes x and y)
  dy/dx = x + y²            (not a product of separate functions)
  dy/dx = x² + xy + y²      (mixes x and y in the cross term)

The recognition step is the first calculus skill: inspect the right-hand side and ask whether it can be written as g(x)·h(y). This is exactly the structure that permits the subsequent rearrangement.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY THE METHOD WORKS CHAIN RULE AND DIFFERENTIALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The justification of separation of variables rests on the chain rule. Suppose y is a solution of

  dy/dx = g(x)h(y).

Let H(y) be an antiderivative of 1/h(y):

  H'(y) = 1/h(y).

Consider the composite function H(y(x)). By the chain rule,

  d/dx [ H(y(x)) ] = H'(y(x)) · y'(x) = (1/h(y)) · y'.

Since y'(x) = g(x)h(y(x)), this becomes

  d/dx [ H(y(x)) ] = (1/h(y)) · g(x)h(y) = g(x).

Integrating both sides with respect to x:

  H(y(x)) = ∫ g(x) dx + C.

So the process "separate and integrate" is precisely the chain rule applied to the antiderivative H(y). The left side of the separated equation is H(y), the right side is the antiderivative of g.

In differential notation, the same reasoning is expressed as:

  dy/dx = g(x)h(y)
  ⇒ (1/h(y)) dy = g(x) dx
  ⇒ ∫ (1/h(y)) dy = ∫ g(x) dx.

The differential notation is a shorthand for the chain-rule argument. It is not a manipulation of "infinitesimals" in a loose sense it is a notation for the composition H(y(x)) and its derivative. This is why separation of variables is rigorous: it is the chain rule, run backwards.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE WORKFLOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The complete procedure:

  Step 1 Write the equation in the form dy/dx = g(x)h(y).
            Identify the g(x) and h(y) factors.

  Step 2 Identify any values y = y₀ for which h(y₀) = 0.
            These are the equilibrium (constant) solutions. They are not
            obtained by the integration step and must be recorded separately.

  Step 3 Separate: (1/h(y)) dy = g(x) dx.
            Move all y-terms (including dy) to one side, all x-terms
            (including dx) to the other.

  Step 4 Integrate both sides: ∫ (1/h(y)) dy = ∫ g(x) dx.
            Add one arbitrary constant of integration C.

  Step 5 Solve for y explicitly, if possible. Otherwise leave the solution
            in implicit form F(x, y) = C.

  Step 6 Apply the initial condition y(x₀) = y₀, if given, to determine C
            and obtain the particular solution.

  Step 7 Verify by differentiating the solution and substituting into the
            original equation. Also check that any equilibrium solutions
            are consistent with the initial condition.

This is the standard procedure. The two non-obvious steps are Step 2 (equilibrium solutions) and Step 5 (explicit vs implicit).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EQUILIBRIUM SOLUTIONS WHAT DIVISION LOSES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When we divide by h(y) in Step 3, we are assuming h(y) ≠ 0. If h(y₀) = 0 for some constant y₀, then y = y₀ is a constant solution:

  d/dx [y₀] = 0  and  g(x)h(y₀) = g(x)·0 = 0,

so y = y₀ satisfies the differential equation identically. These solutions are called equilibrium solutions (or constant solutions, or steady states).

  Example dy/dx = y(1 - y):
    h(y) = y(1 - y) = 0 at y = 0 and y = 1.
    So y = 0 and y = 1 are equilibrium solutions.
    The integration step (dividing by y(1 - y)) produces the non-constant
    solutions; the constants y = 0 and y = 1 must be added separately.

  Example dy/dx = ky:
    h(y) = y = 0 at y = 0.
    So y = 0 is an equilibrium solution.
    (In this case, the general solution y = Ce^(kx) includes y = 0 when C = 0,
    so the equilibrium is absorbed into the family. But for nonlinear h,
    the equilibrium solutions are often not obtainable from the integration
    family at all for example, y = 0 and y = 1 for dy/dx = y(1 - y) are
    not of the form Ce^x/(1 + Ce^x) for any finite C; they are the
    limits C → 0 and C → ∞.)

Whether an equilibrium solution is absorbed into the general family depends on h. For linear h(y) = y, it is absorbed (C = 0). For nonlinear h, it is generally not the equilibrium solutions are additional, separate solutions.

The classification of equilibria in terms of stability:

  • Stable equilibrium: solutions starting near y₀ converge to y₀ as x → ∞.
  • Unstable equilibrium: solutions starting near y₀ move away from y₀.
  • Semi-stable equilibrium: stable on one side, unstable on the other.

For dy/dx = y(1 - y):  y = 0 is unstable;  y = 1 is stable.
For dy/dx = -y:        y = 0 is stable.
For dy/dx = y:         y = 0 is unstable.

Equilibrium solutions matter in applications: they are the steady states of the physical, biological, or economic system modeled by the equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE GENERAL SOLUTION AND THE CONSTANT OF INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integration step produces one arbitrary constant C. This gives a one-parameter family of solutions the general solution of the first-order equation.

  Example dy/dx = xy:
    (1/y) dy = x dx
    ln|y| = x²/2 + C
    y = Ce^(x²/2)
    The general solution is y = Ce^(x²/2), C ∈ ℝ.
    (The absolute value is absorbed into C; C may be positive or negative,
    but not zero y = 0 is the equilibrium solution.)

The constant C can be any real number consistent with the domain of the solution. In applications, C is determined by the initial condition.

  Example dy/dx = 3xy, y(0) = 2:
    ln|y| = (3/2)x² + C
    y = Ce^((3/2)x²)
    y(0) = 2  ⇒  C = 2
    y = 2e^((3/2)x²)

The general solution contains the entire family; the initial condition selects the particular solution. This is the same structure as in the initial value problems for antidifferentiation the only difference is that the constant is now embedded inside an implicit or explicit equation rather than added directly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. IMPLICIT VS. EXPLICIT SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integrated equation F(x, y) = C is an implicit solution if y cannot be isolated. When y can be isolated, the explicit solution y = f(x) is preferred.

  Implicit solution:  ln|y| = x²/2 + C,  or  y²/2 + y = x³/3 + x + C.
  Explicit solution:  y = Ce^(x²/2),   or  y = (a function of x).

The distinction:

  • An implicit solution is an equation relating x and y. It defines y as a
    function of x locally (under suitable conditions), but does not give a
    formula for y in terms of x.
  • An explicit solution is a formula y = f(x).

Which form is acceptable:

  • Both are valid solutions of the differential equation.
  • Explicit is preferred when it is obtainable.
  • Implicit is often the only form available when the integration
    produces a transcendental equation (involving ln, arctan, etc.).

Example implicit solution with no explicit form:

  dy/dx = x²y³
  y⁻³ dy = x² dx
  -1/(2y²) = x³/3 + C
  ⇒ y² = -1/(2(x³/3 + C)) = -3/(2(x³ + 3C))
  ⇒ y = ±√(-3/(2(x³ + 3C)))

  This can be solved explicitly, but the algebra is messy.
  The implicit form -1/(2y²) = x³/3 + C is cleaner and just as valid.

Example implicit solution that cannot be solved explicitly:

  dy/dx = sin(y) · e^x
  dy/sin y = e^x dx
  ∫ csc y dy = e^x + C
  ln|csc y - cot y| = e^x + C
  This cannot be solved for y in closed form the implicit form is the answer.

For applications, the implicit form is often sufficient: it can be graphed (as a contour), evaluated numerically (by solving for y at given x), or analysed qualitatively (by examining where the curve is defined and where it has slope 0 or ±∞).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. EXPONENTIAL GROWTH AND DECAY THE CANONICAL APPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The equation

  dP/dt = kP

is separable: g(t) = k, h(P) = P. The solution:

  (1/P) dP = k dt
  ln|P| = kt + C
  P = P₀ e^(kt),  where P₀ = e^C = P(0).

The growth/decay rate is k:

  k > 0:  exponential growth (population, compound interest, inflation).
  k < 0:  exponential decay (radioactivity, cooling, depreciation).
  k = 0:  constant quantity.

Two useful quantities:

  Doubling time (for growth):  t = ln(2)/k.
  Half-life (for decay):       t = ln(2)/|k|.

Worked example dP/dt = 0.02P, P(0) = 500:

  P(t) = 500 e^(0.02t).
  Doubling time: t = ln(2)/0.02 ≈ 34.66 time units.

Worked example radioactive decay with half-life 5730 years (carbon-14):

  k = -ln(2)/5730 ≈ -1.2097 × 10^(-4).
  P(t) = P₀ e^(-1.2097 × 10^(-4) t).
  After 10,000 years: P(10000) ≈ P₀ · 0.297.

Continuous compounding is the same equation with P = principal, k = interest rate:

  A(t) = P e^(rt).
  Present value: P = A e^(-rt).

Newton's law of cooling is also separable:

  dT/dt = k(T - Tₐ)   (T = object temperature, Tₐ = ambient temperature)
  dT/(T - Tₐ) = k dt
  ln|T - Tₐ| = kt + C
  T(t) = Tₐ + (T₀ - Tₐ) e^(kt).

All three applications growth/decay, compounding, cooling are the same separable equation with a shift or a scaling, and the solution is exponential in every case.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE LOGISTIC EQUATION SEPARATION WITH PARTIAL FRACTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The logistic equation

  dy/dt = ky(1 - y/M)

models growth with a carrying capacity M. It is separable: g(t) = k, h(y) = y(1 - y/M). The separation is

  dy/[y(1 - y/M)] = k dt.

The left side requires partial fractions. Writing y(1 - y/M) = y(M - y)/M:

  dy/[y(1 - y/M)] = M dy/[y(M - y)].

Partial fractions:

  M/[y(M - y)] = 1/y + 1/(M - y).

So

  ∫ [1/y + 1/(M - y)] dy = ∫ k dt
  ln|y| - ln|M - y| = kt + C
  ln|y/(M - y)| = kt + C
  y/(M - y) = Ae^(kt)
  y = AMe^(kt)/(1 + Ae^(kt))
  y = M/(1 + Be^(-kt)),  where B = 1/A.

This is the logistic function an S-shaped (sigmoidal) curve that starts near 0, rises, and asymptotes to M. Equilibrium solutions:

  y = 0  (unstable equilibrium no population).
  y = M  (stable equilibrium carrying capacity).

For the general case with y(0) = y₀:

  B = (M - y₀)/y₀,
  y(t) = M/[1 + ((M - y₀)/y₀) e^(-kt)].

The logistic model is the standard first refinement of exponential growth: growth is rapid when the population is small, slows as the population approaches M, and stops at M. It appears in population biology, epidemiology (SIR models), and the diffusion of innovations.

The separation of variables method handles it once partial fractions is available the integration step is the only place where additional technique is needed, and after that the algebra is routine.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. MIXING PROBLEMS A STANDARD SEPARABLE MODEL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A tank contains V liters of brine with Q(t) grams of salt dissolved. Solution containing c grams per liter enters at rate r_in L/min, and the well-mixed solution leaves at rate r_out L/min. The differential equation for Q is

  dQ/dt = (rate in) - (rate out)
        = c · r_in - (Q/V) · r_out.

If r_in = r_out = r and V is constant, the equation is

  dQ/dt = c r - (r/V) Q = (r/V)(cV - Q),

which is separable:

  dQ/(cV - Q) = (r/V) dt
  -ln|cV - Q| = (r/V)t + C
  Q(t) = cV + (Q₀ - cV) e^(-rt/V).

The solution approaches cV as t → ∞ the steady-state salt content determined by the inflow concentration.

The mixing model shows that even a "word problem" reduces to a separable first-order equation, and the solution is exponential approach to a steady state. The method is identical to Newton's law of cooling a linear first-order equation with a constant forcing term, which is separable after a shift.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE ROLE OF THE INITIAL CONDITION PARTICULAR SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general solution is a one-parameter family. An initial condition y(x₀) = y₀ selects one member:

  Substitute x = x₀ and y = y₀ into the general solution.
  Solve for C.
  Write the particular solution.

Worked examples:

  1. dy/dx = xy, y(0) = 3:
     y = Ce^(x²/2);  3 = C;  y = 3e^(x²/2).

  2. dy/dx = 2xy, y(0) = 3:
     y = Ce^(x²);  3 = C;  y = 3e^(x²).

  3. dy/dx = 3xy, y(0) = 2:
     y = Ce^((3/2)x²);  2 = C;  y = 2e^((3/2)x²).

  4. dy/dx = (x² + 1)/(y + 1), y(0) = 1:
     y²/2 + y = x³/3 + x + C;  1/2 + 1 = C;  C = 3/2;
     y²/2 + y = x³/3 + x + 3/2.

  5. dy/dx = y(1 - y), y(0) = 1/2 (logistic, M = 1, k = 1):
     y = 1/(1 + Be^(-x));  1/2 = 1/(1 + B);  B = 1;
     y = 1/(1 + e^(-x)).

The initial condition is what makes the solution unique. Without it, the answer is the family; with it, the answer is one curve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. VERIFICATION BY DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every solution of a differential equation should be verified by substituting back. This is the analogue of the verification habit from antidifferentiation, and it catches every algebra or integration error.

  Example verify y = Ce^(x²/2) solves dy/dx = xy:
    y' = Ce^(x²/2) · x = x · (Ce^(x²/2)) = xy. ✔

  Example verify y = 2e^((3/2)x²) solves dy/dx = 3xy:
    y' = 2e^((3/2)x²) · 3x = 3x · y = 3xy. ✔

  Example verify the logistic y = 1/(1 + e^(-x)) solves dy/dx = y(1 - y):
    y' = e^(-x)/(1 + e^(-x))².
    y(1 - y) = [1/(1 + e^(-x))] · [1 - 1/(1 + e^(-x))]
             = [1/(1 + e^(-x))] · [e^(-x)/(1 + e^(-x))]
             = e^(-x)/(1 + e^(-x))².
    Both sides match. ✔

  Example verify the implicit solution y²/2 + y = x³/3 + x + C solves
  dy/dx = (x² + 1)/(y + 1):
    Differentiate implicitly:
      y·y' + y' = x² + 1
      y'(y + 1) = x² + 1
      y' = (x² + 1)/(y + 1). ✔

Verification is not optional it is the operational check that the calculus has been done correctly. Every step in the workflow (separation, integration, algebra, initial condition) can introduce an error, and differentiation of the claimed solution catches all of them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. INTERVAL OF VALIDITY WHERE THE SOLUTION LIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A solution of a differential equation is valid on an interval of x where:

  • The function y(x) is defined.
  • The derivative y'(x) exists.
  • The equation is satisfied.

The interval of validity can be restricted by:

  • Division by zero in the separated form (h(y) = 0 the solution may
    cross an equilibrium or approach one asymptotically).
  • Logarithms ln|y| requires y ≠ 0.
  • Square roots √(f(x, y)) requires f(x, y) ≥ 0.
  • The initial condition the solution is propagated forward and
    backward from x₀ until it breaks down.

Example dy/dx = y², y(0) = 1:

  dy/y² = dx
  -1/y = x + C
  -1/1 = 0 + C  ⇒  C = -1
  -1/y = x - 1
  y = 1/(1 - x)

  The solution blows up at x = 1. The interval of validity is (-∞, 1) the
  largest interval containing x₀ = 0 on which y is finite and differentiable.
  Beyond x = 1, the solution does not exist as a finite function.

Example dy/dx = xy, y(0) = 1:

  y = e^(x²/2).
  This is defined for all real x, so the interval of validity is (-∞, ∞).

Example dy/dx = y(1 - y), y(0) = 1/2:

  y = 1/(1 + e^(-x)).
  This is defined for all real x (the denominator is never zero), so the
  interval of validity is (-∞, ∞).

The interval of validity is a standard part of the answer to an initial value problem. It is not enough to find the formula; one must say on what interval the formula is a valid solution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. EXTENSIONS LINEAR EQUATIONS, INTEGRATING FACTORS, EXACT EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Separation of variables is the entry point to the broader theory of first-order differential equations. The next steps:

  • Linear first-order equations: dy/dx + P(x)y = Q(x).
    These are solved by the integrating factor μ(x) = e^(∫P dx). The
    integrating factor is itself an application of the separable method:
    dμ/dx = P(x)μ is separable.

  • Exact equations: M(x, y) dx + N(x, y) dy = 0, where ∂M/∂y = ∂N/∂x.
    These are solved by finding a potential function F(x, y) with
    ∂F/∂x = M and ∂F/∂y = N. The method rests on antidifferentiation
    in two variables.

  • Homogeneous equations: dy/dx = F(y/x), solved by the substitution
    v = y/x, which reduces them to separable form.

  • Bernoulli equations: dy/dx + P(x)y = Q(x)y^n, solved by the substitution
    v = y^(1 - n), which reduces them to linear form.

Every one of these techniques is either a direct application of separation, or reduces to separation by a substitution. Separation of variables is the foundational technique on which the others are built.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Not separating completely.
    For dy/dx = xy, write dy/y = x dx, not dy/dx = x·y with y left on the
    right. The whole point is that each side must involve only one variable.

  Mistake 2: Forgetting the differentials dx and dy.
    After separation, write f(y) dy = g(x) dx. The differentials are not
    decoration they are the integration variables.

  Mistake 3: Forgetting the constant of integration.
    ∫ (1/y) dy = ln|y| + C, not ln|y|. The constant is what makes the
    family of solutions.

  Mistake 4: Losing equilibrium solutions by division.
    Dividing by h(y) assumes h(y) ≠ 0. If h(y₀) = 0, y = y₀ is a solution
    that must be recorded separately. Example: dy/dx = y(1 - y) has y = 0
    and y = 1 as additional solutions not of the form Ce^x/(1 + Ce^x).

  Mistake 5: Incorrect absolute value handling.
    ln|y| = x²/2 + C exponentiates to |y| = e^C e^(x²/2), so
    y = ±e^C e^(x²/2) = Ce^(x²/2) (with C allowed to be any real except zero).
    The sign of C absorbs the absolute value. Do not write y = e^(x²/2) + C
    the constant must be multiplicative, not additive, after exponentiation.

  Mistake 6: Applying the initial condition to the general solution before
  simplifying.
    Wait until the general solution is in its cleanest form (explicit if
    possible) before substituting the initial values. Applying it too early
    can lead to algebraic tangles.

  Mistake 7: Not checking the initial condition against the equilibrium
  solutions.
    If the initial condition y(x₀) = y₀ happens to lie on an equilibrium
    (h(y₀) = 0), the solution is the constant y = y₀, not any of the
    non-constant family members. Check this case explicitly.

  Mistake 8: Ignoring the interval of validity.
    A solution is valid only where it is defined and differentiable. For
    dy/dx = y², y(0) = 1, the solution y = 1/(1 - x) is valid only on
    (-∞, 1) it blows up at x = 1. The formula alone is not the complete
    answer.

  Mistake 9: Using the wrong variable of integration.
    After separation, ∫ (1/h(y)) dy must be integrated with respect to y,
    and ∫ g(x) dx with respect to x. Swapping them is a sign of incomplete
    separation.

  Mistake 10: Forgetting that the constant can absorb signs and constants.
    C, 2C, -C, e^C are all arbitrary constants. Write the final general
    solution with a single arbitrary constant in the simplest form.

  Mistake 11: Confusing the method with a general solver.
    Separation works only for separable equations. Linear equations with
    mixed x, y (e.g., dy/dx + y/x = sin x) are not separable they require
    the integrating factor or another method.

  Mistake 12: Failing to verify the solution.
    Differentiate the claimed solution and substitute back. This catches
    integration errors, algebra errors, and sign errors. It is the standard
    check.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. FULL WORKED EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Basic separable equation:

  dy/dx = xy,  y(0) = 2.

  (1/y) dy = x dx
  ln|y| = x²/2 + C
  y = Ce^(x²/2)
  y(0) = 2  ⇒  C = 2
  y = 2e^(x²/2).

  Verify: y' = 2e^(x²/2)·x = x·y. ✔
  Interval of validity: (-∞, ∞).
  Equilibrium: y = 0 is also a solution (the constant solution with C = 0
  in the family).

Problem 2 Polynomial powers:

  dy/dx = x²y³,  y(0) = 1.

  y⁻³ dy = x² dx
  -1/(2y²) = x³/3 + C
  y(0) = 1  ⇒  -1/2 = C
  -1/(2y²) = x³/3 - 1/2
  1/y² = 1 - 2x³/3
  y² = 3/(3 - 2x³)
  y = √(3/(3 - 2x³))  (taking the positive branch because y(0) = 1 > 0).

  Interval of validity: 3 - 2x³ > 0  ⇒  x < (3/2)^(1/3) ≈ 1.145.
  Equilibrium: y = 0 is a solution of the original equation (h(0) = 0).

Problem 3 Logistic equation:

  dy/dx = y(1 - y),  y(0) = 1/3.

  dy/[y(1 - y)] = dx
  ∫ [1/y + 1/(1 - y)] dy = x + C
  ln|y| - ln|1 - y| = x + C
  ln|y/(1 - y)| = x + C
  y/(1 - y) = Ae^x
  y = Ae^x/(1 + Ae^x)
  y(0) = 1/3  ⇒  1/3 = A/(1 + A)  ⇒  1 + A = 3A  ⇒  A = 1/2
  y = (1/2)e^x / (1 + (1/2)e^x) = e^x/(2 + e^x) = 1/(1 + 2e^(-x)).

  Verify: y(1 - y) = [1/(1 + 2e^(-x))]·[1 - 1/(1 + 2e^(-x))]
         = [1/(1 + 2e^(-x))]·[2e^(-x)/(1 + 2e^(-x))]
         = 2e^(-x)/(1 + 2e^(-x))².
  y' = d/dx [1/(1 + 2e^(-x))] = -1/(1 + 2e^(-x))² · (-2e^(-x))
     = 2e^(-x)/(1 + 2e^(-x))².  ✔
  Interval of validity: (-∞, ∞).
  Equilibria: y = 0 (unstable), y = 1 (stable).
  Long-term behaviour: y → 1 as x → ∞.

Problem 4 Implicit solution with no explicit form:

  dy/dx = e^x · sin(y),  y(0) = π/2.

  dy/sin y = e^x dx
  ∫ csc y dy = e^x + C
  ln|csc y - cot y| = e^x + C
  At (0, π/2): csc(π/2) - cot(π/2) = 1 - 0 = 1;  ln 1 = 0;  0 = 1 + C;  C = -1.
  ln|csc y - cot y| = e^x - 1.

  This cannot be solved for y in closed form it is the implicit solution.
  Interval of validity: where e^x - 1 is in the range of ln|csc y - cot y|,
  i.e., where the equation has a solution y. The solution is valid on an
  interval containing x = 0 where sin y ≠ 0.

Problem 5 Interval of validity:

  dy/dx = y²,  y(0) = 2.

  dy/y² = dx
  -1/y = x + C
  -1/2 = 0 + C  ⇒  C = -1/2
  -1/y = x - 1/2
  y = 1/(1/2 - x) = 2/(1 - 2x).

  The solution blows up at x = 1/2. Interval of validity: (-∞, 1/2).
  Beyond x = 1/2, the solution does not exist as a finite function.

Each worked example exercises every step of the workflow: identification, separation, integration, constant, initial condition, algebra, verification, and interval of validity. The differences are in the integration technique (partial fractions for the logistic, inverse trigonometric or logarithmic for sin/cos) and in the implicit/explicit outcome.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  RECOGNITION
    A first-order equation is separable if it can be written as
    dy/dx = g(x)·h(y). If the right side mixes x and y inside one factor,
    it is not separable.

  STANDARD FORM
    dy/dx = g(x)h(y)
    ⇒ (1/h(y)) dy = g(x) dx
    ⇒ ∫ (1/h(y)) dy = ∫ g(x) dx
    ⇒ F(y) = G(x) + C.

  WORKFLOW
    1. Write dy/dx = g(x)h(y).
    2. Find equilibrium solutions h(y) = 0 (record them separately).
    3. Separate: (1/h(y)) dy = g(x) dx.
    4. Integrate both sides; add C.
    5. Solve for y if possible, otherwise leave implicit.
    6. Apply the initial condition to determine C.
    7. Verify by differentiation.
    8. State the interval of validity.

  EQUILIBRIUM SOLUTIONS
    Any y₀ with h(y₀) = 0 gives a constant solution y = y₀.
    Check the initial condition against these if y₀ = y₀_eq, the
    solution is the constant.

  IMPLICIT VS. EXPLICIT
    Implicit: F(x, y) = C, defined but not solved for y.
    Explicit: y = f(x).
    Both are valid; explicit is preferred when obtainable.

  INITIAL CONDITION
    Substitute (x₀, y₀) into the general solution, solve for C, write the
    particular solution.

  INTERVAL OF VALIDITY
    The largest interval containing x₀ on which the solution is defined
    and differentiable. Watch for division by zero, log of non-positive,
    and roots of negative quantities.

  STANDARD MODELS
    Exponential growth/decay:  dP/dt = kP  ⇒  P(t) = P₀ e^(kt).
    Continuous compounding:    dA/dt = rA  ⇒  A(t) = P e^(rt).
    Newton's law of cooling:   dT/dt = k(T - Tₐ)
                                       ⇒  T(t) = Tₐ + (T₀ - Tₐ)e^(kt).
    Logistic equation:         dy/dt = ky(1 - y/M)
                                       ⇒  y(t) = M/(1 + Be^(-kt)).
    Mixing problem:            dQ/dt = c·r - (r/V)Q
                                       ⇒  Q(t) = cV + (Q₀ - cV)e^(-rt/V).

  JUSTIFICATION
    Separation of variables is the chain rule applied to H(y), where
    H'(y) = 1/h(y). The differential notation dy/h(y) = g(x) dx is
    shorthand for d/dx[H(y(x))] = g(x).

  COMMON MISTAKES
    Forgetting equilibrium solutions; forgetting dx/dy; forgetting +C;
    mishandling absolute values when exponentiating; applying the initial
    condition before simplifying; ignoring the interval of validity;
    forgetting to verify; trying to use separation on a non-separable
    equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Separation of variables is the first technique of differential equations.
  It converts a differential equation into two antidifferentiations one
  for each variable and the result is a one-parameter family of solutions.
  An initial condition selects the particular solution.

The five operational truths:

  1. A separable equation has the form dy/dx = g(x)h(y).
       The right-hand side must factor into a function of x alone and a
       function of y alone. Recognition is the first step if it does not
       factor, the method does not apply.

  2. The method is the chain rule run backwards.
       If H'(y) = 1/h(y), then d/dx[H(y(x))] = g(x). Integrating both sides
       gives H(y) = ∫g(x)dx + C. The separation of differentials is a notation
       for the composition H(y(x)) and its derivative. The method is rigorous,
       not a trick.

  3. Division by h(y) loses the equilibrium solutions.
       If h(y₀) = 0, then y = y₀ is a constant solution a steady state.
       It must be recorded separately. Whether the equilibrium is stable,
       unstable, or semi-stable determines the long-term behaviour of
       nearby solutions.

  4. The constant of integration is a one-parameter family; the initial
     condition selects the particular solution.
       The general solution is F(y) = G(x) + C. Substituting (x₀, y₀) gives C.
       The solution is not complete without stating its interval of validity
       the largest interval containing x₀ where the formula is defined and
       differentiable.

  5. Separation of variables generates the standard models of applied
     calculus growth, decay, cooling, mixing, and the logistic equation.
       The exponential model dP/dt = kP gives P = P₀ e^(kt); Newton's law of
       cooling dT/dt = k(T - Tₐ) gives T = Tₐ + (T₀ - Tₐ)e^(kt); the logistic
       dy/dt = ky(1 - y/M) gives the sigmoidal solution y = M/(1 + Be^(-kt)).
       All are derived by the same method, and all are solved by the same
       integration-plus-initial-condition workflow.

Separation of variables is the bridge from antidifferentiation to differential
equations. Every step is a calculus step the chain rule justifies the
separation, the antidifferentiation produces the family of solutions, the
integration constant is the one degree of freedom, and the initial condition
fixes it. The method is the simplest of differential equations and the
foundation of the rest: linear equations are solved by an integrating factor
(itself separable), exact equations by a two-variable antidifferentiation,
and Bernoulli and homogeneous equations by a substitution that reduces them
to separable form. Master separation of variables, and the rest of the theory
of first-order equations follows.
  `,
  examples: [
    "dy/dx = xy ⇒ dy/y = x dx ⇒ ln|y| = x²/2 + C ⇒ y = Ce^(x²/2)",
    "dy/dx = xy, y(0) = 2 ⇒ y = 2e^(x²/2)",
    "dy/dx = 2xy, y(0) = 3 ⇒ y = 3e^(x²)",
    "dy/dx = 3xy, y(0) = 2 ⇒ y = 2e^((3/2)x²)",
    "dy/dx = x²y³ ⇒ y^(-3) dy = x² dx ⇒ -1/(2y²) = x³/3 + C",
    "dy/dx = x²y³, y(0) = 1 ⇒ 1/y² = 1 - 2x³/3 ⇒ y = √(3/(3 - 2x³)), valid for x < (3/2)^(1/3)",
    "dy/dx = (x² + 1)/(y + 1) ⇒ (y + 1) dy = (x² + 1) dx ⇒ y²/2 + y = x³/3 + x + C",
    "dy/dx = (x² + 1)/(y + 1), y(0) = 1 ⇒ y²/2 + y = x³/3 + x + 3/2",
    "Logistic dy/dx = y(1 - y) ⇒ 1/[y(1 - y)] dy = dx ⇒ ln|y/(1 - y)| = x + C ⇒ y = Ce^x/(1 + Ce^x)",
    "Logistic with y(0) = 1/3 ⇒ A = 1/2 ⇒ y = 1/(1 + 2e^(-x)); equilibria y = 0 (unstable), y = 1 (stable)",
    "Exponential growth/decay: dP/dt = kP ⇒ P = P₀ e^(kt); doubling time ln(2)/k; half-life ln(2)/|k|",
    "Population model: dP/dt = 0.02P, P(0) = 500 ⇒ P(t) = 500e^(0.02t)",
    "Newton's law of cooling: dT/dt = k(T - Tₐ) ⇒ T(t) = Tₐ + (T₀ - Tₐ)e^(kt)",
    "Continuous compounding: dA/dt = rA ⇒ A = P e^(rt); present value P = A e^(-rt)",
    "Mixing problem: dQ/dt = cr - (r/V)Q ⇒ Q(t) = cV + (Q₀ - cV)e^(-rt/V)",
    "Equilibrium solution lost by division: dy/dx = y(1 - y) has y = 0 and y = 1 as additional constant solutions not in Ce^x/(1 + Ce^x)",
    "Equilibrium absorbed by family: dy/dx = y has y = 0 as the C = 0 member of y = Ce^x",
    "Interval of validity: dy/dx = y², y(0) = 2 ⇒ y = 2/(1 - 2x), valid only for x < 1/2",
    "Interval of validity: dy/dx = y², y(0) = 1 ⇒ y = 1/(1 - x), valid only for x < 1",
    "Implicit solution with no explicit form: dy/dx = e^x sin(y), y(0) = π/2 ⇒ ln|csc y - cot y| = e^x - 1",
    "Verification: y = Ce^(x²/2) ⇒ y' = Cx e^(x²/2) = x·y, matching dy/dx = xy",
    "Verification of logistic: y = 1/(1 + e^(-x)) ⇒ y' = e^(-x)/(1+e^(-x))² = y(1 - y)",
    "Verification of implicit solution y²/2 + y = x³/3 + x + C by implicit differentiation gives y' = (x²+1)/(y+1)",
    "Justification by chain rule: with H'(y) = 1/h(y), d/dx[H(y(x))] = H'(y)y' = g(x); integrating gives H(y) = ∫g dx + C",
    "Recognition: dy/dx = xy is separable; dy/dx = x + y is not; dy/dx = sin(x+y) is not; dy/dx = e^x y is separable",
    "Common error: losing equilibrium solutions by dividing by h(y) without recording the constant solutions",
    "Common error: forgetting the differentials dx and dy after separation",
    "Common error: mishandling ln|y| when exponentiating the constant becomes multiplicative, not additive",
    "Common error: applying the initial condition to the separated form instead of the integrated general solution",
    "Common error: ignoring the interval of validity the formula alone is not the full solution",
    "Common error: forgetting to check whether the initial condition lies on an equilibrium solution",
  ],
};

export default topic;