const topic = {
  id: "optimization",
  title: "Optimization",
  summary:
    "Linear programming, objective functions, constraints, feasible regions, simplex method, and duality.",
  details: `
Optimization is the process of finding the best possible solution to a problem while satisfying certain conditions or constraints. In mathematics, optimization is used to find the maximum or minimum value of a function.

In simple terms, optimization asks:

  "What is the best possible choice among all available choices?"

For example, a company may want to maximize its profit, a delivery system may want to minimize travel distance, or a machine-learning model may want to minimize its prediction error.

Mathematically, an optimization problem can be written as:

  Minimize or Maximize f(x)

subject to certain constraints.

────────────────────────────────────────────────────────────────────────────────

The general form

  minimize    f(x)                 objective function
  subject to  gᵢ(x) ≤ 0    i = 1..m   inequality constraints
              hⱼ(x) = 0    j = 1..p   equality constraints

where:

  • x ∈ ℝⁿ is the vector of decision variables
  • f is the objective
  • gᵢ, hⱼ are the constraint functions

The feasible set is the collection of all x satisfying the constraints:

  F = { x ∈ ℝⁿ : gᵢ(x) ≤ 0 for all i, hⱼ(x) = 0 for all j }

The optimization problem is to find x* ∈ F with f(x*) ≤ f(x) for all
x ∈ F (for minimization). This framing is completely general: linear
programming, nonlinear programming, integer programming, and
continuous optimization are all special cases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. OBJECTIVE FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The objective function is the mathematical expression that we aim to minimize or maximize. It captures the goal of the optimization problem, such as profit, cost, error, or efficiency. In many applications, the objective function depends on several variables, and the goal is to find the values that yield the best outcome. The choice of objective function is critical because it reflects what we consider "best." In linear programming, the objective is linear; in nonlinear optimization, it may be quadratic or more complex. The objective function is often denoted f(x), where x is a vector of decision variables. Understanding the objective is the first step in formulating and solving any optimization problem, as it directs the search for the optimal solution.

The function that we want to minimize or maximize is called the objective function.

Example:

  f(x) = x² - 4x + 5

Suppose we want to find the minimum value of f(x).

The objective is:

  Minimize f(x)

The function describes what we are trying to optimize.

────────────────────────────────────────────────────────────────────────────────

Common objective function shapes

  • Linear:       f(x) = cᵀx
    Simplest. Used in linear programming.

  • Quadratic:    f(x) = ½ xᵀ A x + bᵀ x + c
    The most common nonlinear case. Convex if A is positive semidefinite.

  • Logistic:     f(x) = log(1 + e^{-x})
    Used for classification loss; smooth but non-quadratic.

  • L1 / L2:      f(x) = ||x||₁ or f(x) = ||x||₂²
    Used for regularization (lasso and ridge).

  • Huber:        quadratic for small errors, linear for large
    Robust to outliers.

  • Sum of losses: f(x) = Σᵢ ℓ(x, dataᵢ)
    The form almost all machine learning objectives take.

────────────────────────────────────────────────────────────────────────────────

The objective function is not neutral

Two mathematically equivalent formulations of the same problem can
behave very differently numerically. For example:

  minimize ||A x - b||₂²      vs.    minimize ||A x - b||₂

Both have the same optimal x*, but the squared version has a smoother
gradient (2 Aᵀ(A x - b)) that vanishes at the solution, while the
non-squared version has a gradient involving √ which is undefined at
x* itself. Choosing the right formulation is part of the modeling
process, not an afterthought.

────────────────────────────────────────────────────────────────────────────────

Scaling the objective

The scale of f matters when comparing multiple objectives or when
using tolerances:

  • A tolerance of 10⁻⁶ means different things for
    f(x) ~ 1 (strict) vs f(x) ~ 10⁶ (loose)
  • Use relative tolerance: |f(x) - f*| / |f*| < tol

Scaling variables x also matters: if x₁ is measured in meters and
x₂ in micrometers, gradients can have wildly different magnitudes.
Variable normalization (standardization) is almost always worth doing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EXAMPLE OF OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A simple optimization problem illustrates the core procedure: finding the point where the derivative of the objective function vanishes, then verifying that it is indeed a minimum or maximum. This univariate example demonstrates the use of calculus in optimization, which extends to multivariate problems via gradients and Hessians. The process of setting the derivative to zero and solving for the variable is a direct application of the fact that at an extremum (in the interior of the domain), the function's rate of change is zero. This technique is foundational for unconstrained optimization and provides a basis for more advanced methods like gradient descent for functions where a closed-form solution is not available.

Consider:

  f(x) = x² - 4x + 5

To find the minimum, take the derivative:

  f'(x) = 2x - 4

Set the derivative equal to zero:

  2x - 4 = 0

Therefore:

  x = 2

Substitute x = 2:

  f(2) = 2² - 4(2) + 5
  f(2) = 4 - 8 + 5
  f(2) = 1

So the minimum value is 1 and it occurs at x = 2.

────────────────────────────────────────────────────────────────────────────────

The general recipe for univariate optimization

  1. Compute the derivative f'(x)
  2. Solve f'(x) = 0 for all critical points
  3. Check the second derivative (or the function's behavior) at each
     critical point
  4. Check boundary behavior if the domain is bounded
  5. Compare all candidates for the global optimum

Step 4 is easy to forget: a critical point is a necessary condition
for a minimum only when it lies in the interior of the domain. On a
bounded interval [a, b], the minimum could be at an endpoint, even
when f'(x) never vanishes there.

────────────────────────────────────────────────────────────────────────────────

Complete quadratic analysis

For f(x) = a x² + b x + c with a > 0:

  f'(x) = 2 a x + b
  f''(x) = 2 a > 0  (so it is convex)

  f'(x) = 0  ⟺  x* = -b / (2a)

  f(x*) = c - b² / (4a)

This is the "vertex formula" every calculus student learns. It is
also the one-dimensional special case of the normal-equation solution
for least squares: the quadratic objective

  f(x) = ½ xᵀ A x - bᵀ x + c

has gradient Ax - b, whose zero gives x* = A⁻¹ b. The univariate
formula is exactly this with A = 2a, b = -b_original, c = c_original.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. MAXIMUM AND MINIMUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Optimization problems are broadly classified into maximization and minimization tasks, depending on whether we seek the largest or smallest value of the objective function. Maximization is common in economics and business (e.g., profit, revenue), while minimization appears in engineering and science (e.g., cost, error, energy). Mathematically, maximizing f(x) is equivalent to minimizing -f(x), so the two are often treated together. In practice, the choice between maximization and minimization is determined by the nature of the problem. Many algorithms are designed for minimization, and maximization problems are converted accordingly. Understanding the distinction is essential for correctly formulating an optimization problem and interpreting its solution.

Optimization problems can involve either maximization or minimization.

────────────────────────────────────────────────────────────────────────────────

Maximization

The goal is to find the largest possible value:

  max f(x)

Examples:
  • Profit
  • Production
  • Efficiency
  • Accuracy
  • Performance

────────────────────────────────────────────────────────────────────────────────

Minimization

The goal is to find the smallest possible value:

  min f(x)

Examples:
  • Cost
  • Distance
  • Error
  • Energy consumption
  • Processing time

────────────────────────────────────────────────────────────────────────────────

The sign-flip trick

  max f(x)   =   - min (−f(x))

This means every maximization algorithm can be turned into a
minimization algorithm by negating the objective. In practice:

  • Almost all numerical libraries implement minimization
  • Users manually negate objectives when they want to maximize
  • Constraint forms also flip signs:  g(x) ≥ 0  becomes  -g(x) ≤ 0

The convention in most software (scipy.optimize, CVXPY in min mode,
etc.) is to work in minimization form. It removes a whole class of
sign errors.

────────────────────────────────────────────────────────────────────────────────

A worked sign-flip example

Maximize profit:

  Profit(x, y) = 3x + 2y
  subject to:   x + y ≤ 10
                2x + y ≤ 15
                x, y ≥ 0

Rewrite in standard form:

  minimize    -3x - 2y
  subject to:  x + y ≤ 10
               2x + y ≤ 15
               x, y ≥ 0

The optimal point (x*, y*) is the same, but the optimal value is
negated: max profit = -min(-profit). This is what a general-purpose
solver would expect as input.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. LOCAL AND GLOBAL OPTIMUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In many optimization problems, the objective function may have multiple peaks and valleys. A local optimum is a point that is better (or worse) than its immediate neighbours, but not necessarily the best overall. A global optimum is the absolute best point over the entire feasible region. Distinguishing between local and global optima is crucial because many algorithms, especially gradient‑based ones, can get trapped in local optima. Convex problems are special because any local minimum is also global, which simplifies the search. In non‑convex problems, global optimization is much harder and often requires specialised techniques or random restarts. Understanding this distinction helps in selecting appropriate algorithms and in interpreting the results of an optimization run.

An optimization problem can have different types of optimal points.

  • A local minimum is a point where the function is smaller than nearby values.
  • A local maximum is a point where the function is larger than nearby values.
  • A global minimum is the smallest value over the entire domain.
  • A global maximum is the largest value over the entire domain.

Example: A function can have several local minima but only one global minimum.

────────────────────────────────────────────────────────────────────────────────

Formal definitions

  x* is a local minimum if:
    ∃ δ > 0 such that f(x*) ≤ f(x) for all x with ||x - x*|| < δ

  x* is a global minimum if:
    f(x*) ≤ f(x) for all x in the feasible set

  A strict local minimum requires f(x*) < f(x) for x ≠ x* nearby.

────────────────────────────────────────────────────────────────────────────────

A picture of the difficulty

  f(x) = sin(x) + 0.1 x²

This has many local minima (near the troughs of sin) and one global
minimum in the middle if the quadratic term is gentle enough. A
gradient-based algorithm starting near a trough will get stuck in
that local minimum; it has no way to "see" the deeper minimum farther
away.

────────────────────────────────────────────────────────────────────────────────

Why convexity removes the difficulty

For a convex function:

  f(θ x + (1 - θ) y) ≤ θ f(x) + (1 - θ) f(y)   for all θ ∈ [0, 1]

The graph lies below any chord. This means:

  • There are no spurious local minima
  • Any stationary point is global
  • The function has a bowl shape (possibly flat in some directions)

Convex problems are tractable in the strong sense: an algorithm that
descends to a stationary point has necessarily found a global minimum.
Non-convex problems lack this guarantee, which is why they are much
harder and why deep learning (a highly non-convex problem) still
relies on heuristics and careful initialization.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. DERIVATIVES AND OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Calculus provides the primary theoretical tools for optimization. The derivative of a function gives its instantaneous rate of change. At a local extremum (interior of the domain), this rate of change must be zero, leading to the condition f'(x) = 0. These points are called critical points. However, not every critical point is an extremum; it could be a saddle point or an inflection point. The second derivative test or higher‑order analysis is needed to classify them. In multivariate optimization, the gradient (vector of partial derivatives) must be zero, and the Hessian (matrix of second derivatives) provides the curvature information. Thus, derivatives are fundamental to both finding and verifying optimal solutions, forming the basis for many numerical optimization algorithms.

Calculus is closely connected to optimization.

For a differentiable function f(x), a possible optimum occurs where:

  f'(x) = 0

These points are called critical points.

However, not every critical point is a maximum or minimum.

Example:

  f(x) = x³

Its derivative is:

  f'(x) = 3x²

Setting 3x² = 0 gives x = 0.

But x = 0 is neither a maximum nor a minimum because the function continues increasing through that point.

Therefore, critical points must be analyzed further.

────────────────────────────────────────────────────────────────────────────────

The full first-order necessary condition

For an unconstrained problem with a differentiable objective f:

  x* is a local minimum  ⟹  ∇f(x*) = 0

This is necessary but not sufficient. A stationary point can be:

  • a local minimum
  • a local maximum
  • a saddle point

Classifying requires second-order information (or higher).

────────────────────────────────────────────────────────────────────────────────

First-order condition with constraints (KKT preview)

When constraints are present, the stationarity condition involves both
the objective and the constraints:

  ∇f(x*) + Σᵢ μᵢ ∇gᵢ(x*) + Σⱼ λⱼ ∇hⱼ(x*) = 0

with additional conditions on μᵢ (non-negative) and complementarity.
This is the Karush-Kuhn-Tucker condition, covered in section 15.

────────────────────────────────────────────────────────────────────────────────

Numerical gradients

For functions that are expensive to differentiate analytically,
finite differences approximate the gradient:

  ∂f/∂xᵢ ≈ ( f(x + h eᵢ) - f(x) ) / h

with optimal h around sqrt(eps) · max(|xᵢ|, 1). This costs two
function evaluations per coordinate, which is fine for small problems
but impractical for large ones.

Automatic differentiation (used in deep learning frameworks) computes
exact gradients by decomposing the computation into elementary
operations and chaining their derivatives. It costs roughly the same
as a function evaluation, which is why modern neural network training
can afford to compute millions of gradients.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. SECOND DERIVATIVE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The second derivative test is a simple way to classify critical points of a univariate function. If the second derivative at a critical point is positive, the function is convex (concave up) there, indicating a local minimum. If it is negative, the function is concave, indicating a local maximum. If the second derivative is zero, the test is inconclusive, and higher‑order derivatives must be examined. This test is widely used in introductory calculus and extends to multivariable functions through the Hessian matrix: positive definiteness of the Hessian implies a local minimum, negative definiteness a local maximum, and indefiniteness a saddle point. The second derivative test provides a quick check of the nature of a stationary point, which is essential for verifying optimality.

The second derivative can help determine whether a critical point is a local maximum or minimum.

If f'(x) = 0, then examine f''(x).

  • If f''(x) > 0, the point is generally a local minimum.
  • If f''(x) < 0, the point is generally a local maximum.

Example:

  f(x) = x² - 4x + 5

We have:

  f'(x) = 2x - 4    and    f''(x) = 2

Since f''(x) > 0, the critical point is a minimum.

────────────────────────────────────────────────────────────────────────────────

The inconclusive case

When f''(x) = 0, the test says nothing. Example:

  f(x) = x⁴  at x = 0
  f'(x) = 4x³ = 0  ⟹  x = 0
  f''(x) = 12x² = 0  ⟹  inconclusive
  But x = 0 is a minimum (the function is x⁴ ≥ 0 everywhere)

  f(x) = x³  at x = 0
  f''(x) = 6x = 0  ⟹  inconclusive
  But x = 0 is an inflection point, not an extremum

  f(x) = x⁴ · sin(1/x) is even worse; the classification requires
  checking higher-order derivatives

The general rule: if the first nonzero derivative at x* is of even
order and positive, x* is a local minimum; if negative, a local
maximum; if the first nonzero derivative is of odd order, x* is a
saddle point.

────────────────────────────────────────────────────────────────────────────────

The multivariate extension

For a scalar function f: ℝⁿ → ℝ with gradient g = ∇f and Hessian H:

  At a stationary point (g = 0):
    • H positive definite    →  local minimum
    • H negative definite    →  local maximum
    • H indefinite           →  saddle point
    • H semidefinite         →  inconclusive

"Positive definite" means vᵀ H v > 0 for all nonzero v, which (for
symmetric H) is equivalent to all eigenvalues of H being positive.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. MULTIVARIABLE OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Many real-world optimization problems involve multiple variables. For example, a company may need to decide on the quantities of several products to produce, or a machine‑learning model may have hundreds of parameters. In such cases, we work with functions of several variables. The optimality conditions extend naturally: the gradient (vector of first partial derivatives) must be zero at a stationary point. The Hessian matrix of second partial derivatives determines whether the point is a minimum, maximum, or saddle. Multivariable optimization is the domain of gradient‑based methods like gradient descent and Newton's method, which iteratively move toward a stationary point. This framework is central to many fields, including economics, engineering, and data science, where decisions depend on multiple interacting factors.

Optimization becomes more powerful when there are multiple variables.

Example:

  f(x, y) = x² + y²

We want to minimize f(x, y).

The partial derivatives are:

  ∂f/∂x = 2x    and    ∂f/∂y = 2y

Set both equal to zero:

  2x = 0    and    2y = 0

Therefore:

  x = 0,    y = 0

The minimum occurs at (0, 0).

The minimum value is:

  f(0, 0) = 0

────────────────────────────────────────────────────────────────────────────────

The geometry

For a bivariate function f(x, y), the level sets f(x, y) = c are
curves (contours) in the xy-plane. At a stationary point, the level
set degenerates to a point (for an isolated extremum) or forms a
saddle. Gradient-descent paths are everywhere perpendicular to the
level sets.

In 2D, a saddle looks like a mountain pass: you can find directions
where the function curves upward and directions where it curves
downward. This is why saddle points are so common in high-dimensional
problems (more than 2D) there are many more directions for curvature
to be mixed than for it to be consistently up or down.

────────────────────────────────────────────────────────────────────────────────

An illustration with mixed curvature

  f(x, y) = x² - y²

  ∂f/∂x = 2x    ∂f/∂y = -2y

  Setting both to zero: (x, y) = (0, 0)

  Hessian:
    H = [2   0]
        [0  -2]

  Eigenvalues 2 and -2 (one positive, one negative) ⟹ indefinite
  ⟹ (0, 0) is a saddle point, not a minimum

The function decreases in the y-direction and increases in the
x-direction at (0, 0). Gradient descent starting exactly at the
saddle will stay there; perturbed slightly, it will run away along
the negative y-direction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. GRADIENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The gradient is a vector that collects all first‑order partial derivatives of a multivariable function. It points in the direction of the steepest increase of the function, meaning that moving in the direction of the gradient increases the function value most quickly. Conversely, moving in the negative gradient direction gives the steepest decrease, which is the basis for gradient descent. The gradient is fundamental to many optimization algorithms because it provides local information about the function's slope. In machine learning, the gradient of the loss function with respect to model parameters is computed using backpropagation and used to update the parameters. Understanding the gradient is essential for designing and using gradient‑based optimization methods, which are among the most widely used techniques.

For a function of several variables, the gradient contains the partial derivatives.

For f(x, y), the gradient is:

  ∇f = [∂f/∂x]
       [∂f/∂y]

For three variables, f(x, y, z), the gradient becomes:

  ∇f = [∂f/∂x]
       [∂f/∂y]
       [∂f/∂z]

The gradient points in the direction of steepest increase of the function.

Therefore, the negative gradient points toward the direction of steepest decrease.

This idea is fundamental to Gradient Descent.

────────────────────────────────────────────────────────────────────────────────

Why the negative gradient is the steepest decrease direction

For a unit vector u, the directional derivative of f in direction u is:

  Dᵤ f(x) = ∇f(x) · u = ||∇f(x)|| · ||u|| · cos(θ)

where θ is the angle between ∇f and u. For fixed ||u|| = 1:

  Dᵤ f(x)  is maximized when θ = 0    (u aligned with ∇f)
  Dᵤ f(x)  is minimized when θ = π    (u opposite to ∇f)

So moving along -∇f gives the fastest local decrease. This is the
mathematical reason gradient descent uses -∇f(x).

────────────────────────────────────────────────────────────────────────────────

Second-order view

The gradient at a point can be thought of as the local linear
approximation of f:

  f(x + Δ) ≈ f(x) + ∇f(x)ᵀ Δ

The gradient is the linear term in the Taylor expansion. The Hessian
is the quadratic term. First-order methods use only the gradient;
second-order methods use both.

────────────────────────────────────────────────────────────────────────────────

Gradient in practice

  • For linear f(x) = cᵀx:        ∇f = c
  • For quadratic f(x) = ½xᵀAx + bᵀx + c:  ∇f = Ax + b
  • For least squares f(x) = ||Ax - b||²:  ∇f = 2Aᵀ(Ax - b)
  • For logistic loss:              ∇f has a closed form using sigmoids
  • For neural networks:             ∇f computed by backpropagation

The last case is where gradient computation is most nontrivial, and it
is also where automatic differentiation has made the biggest practical
impact.

────────────────────────────────────────────────────────────────────────────────

The gradient is not scale-invariant

If one coordinate of x is 10⁶ times larger than another, the
corresponding gradient component can be 10⁶ times smaller (or larger).
This causes the level sets to be highly elongated ellipses, and
gradient descent zigzags slowly down the "valley". Normalizing the
variables (subtracting the mean and dividing by the standard
deviation, or by the range) fixes this.

This is also the reason adaptive methods (Adam, RMSprop) outperform
plain gradient descent when variables are in different units: they
implicitly rescale each coordinate's step size.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. GRADIENT DESCENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Gradient Descent is one of the most important optimization algorithms in Computer Science and Machine Learning. The basic idea is to repeatedly move in the direction that decreases the objective function. The update rule uses the negative gradient, scaled by a learning rate, to adjust the current point. This iterative process continues until the algorithm converges to a minimum (or a point close enough). Gradient Descent is simple to implement and works well for many problems, especially when the objective function is convex or smooth. Variants like Stochastic Gradient Descent (SGD) and its adaptive versions (Adam, RMSprop) are the workhorses of deep learning training. The method's success stems from its ability to handle large datasets and high‑dimensional parameter spaces efficiently, making it the algorithm of choice for many modern applications.

Gradient Descent is one of the most important optimization algorithms in Computer Science and Machine Learning.

The basic idea is to repeatedly move in the direction that decreases the objective function.

The update rule is:

  xₖ₊₁ = xₖ - α ∇f(xₖ)

where:
  • xₖ is the current point
  • xₖ₊₁ is the next point
  • α is the learning rate
  • ∇f(xₖ) is the gradient

The learning rate determines how large each step is.

────────────────────────────────────────────────────────────────────────────────

Example of Gradient Descent

Consider:

  f(x) = x²

The derivative is:

  f'(x) = 2x

The gradient descent update becomes:

  xₖ₊₁ = xₖ - α(2xₖ)

Suppose x₀ = 5 and α = 0.1.

Then:

  x₁ = 5 - 0.1(10) = 4
  x₂ = 4 - 0.1(8) = 3.2
  x₃ = 3.2 - 0.1(6.4) = 2.56

The values continue moving toward x = 0, which is the minimum.

Conceptually:

  5 → 4 → 3.2 → 2.56 → ... → 0

────────────────────────────────────────────────────────────────────────────────

The full algorithm

  Require: initial guess x⁽⁰⁾, learning rate α, tolerance ε
  Repeat:
    g ← ∇f(x⁽ᵏ⁾)
    if ||g|| < ε:  stop
    x⁽ᵏ⁺¹⁾ ← x⁽ᵏ⁾ - α g
  Until converged or max iterations

The stopping criterion is typically one of:

  • ||∇f(x⁽ᵏ⁾)|| < ε     (gradient is small)
  • ||x⁽ᵏ⁺¹⁾ - x⁽ᵏ⁾|| < ε  (step is small)
  • |f(x⁽ᵏ⁺¹⁾) - f(x⁽ᵏ⁾)| < ε  (objective change is small)
  • Max iterations reached

Each catches different failure modes; most robust implementations
check at least two.

────────────────────────────────────────────────────────────────────────────────

Convergence properties

For f convex, smooth, and L-smooth (||∇²f|| ≤ L):

  With α ≤ 1/L:
    f(x⁽ᵏ⁾) - f* ≤ (||x⁽⁰⁾ - x*||²) / (2 α k)

This is O(1/k) convergence slow but robust. For strongly convex
problems (f has curvature m > 0 everywhere), gradient descent
converges linearly:

  ||x⁽ᵏ⁾ - x*|| ≤ (1 - α m)ᵏ ||x⁽⁰⁾ - x*||

The number of iterations to reach accuracy ε is:

  k ≈ (1 / (α m)) log(1/ε)

The ratio L / m is the condition number of the problem. If it is 10⁶,
gradient descent needs on the order of 10⁶ log(1/ε) iterations, which
is prohibitively slow. This is exactly the regime where second-order
methods (Newton) and preconditioning are essential.

────────────────────────────────────────────────────────────────────────────────

Why gradient descent zigzags on ill-conditioned problems

The level sets of f near the minimum are elongated ellipses whose
aspect ratio is the condition number L / m. Gradient descent moves
perpendicular to level sets, so it zigzags back and forth across the
long axis, making only small progress along it. Newton's method
corrects for this by scaling the step by the inverse Hessian, which
stretches the ellipses into circles in the transformed coordinates.

────────────────────────────────────────────────────────────────────────────────

Variants

  • Batch gradient descent:  uses the full gradient ∇f(x)
  • Stochastic gradient descent (SGD):  uses a single sample
  • Mini-batch SGD:          uses a small batch (typically 32 to 512)
  • Momentum:                adds a fraction of the previous step
  • Adam / RMSprop:          adapts the step size per coordinate

SGD is the most important variant in machine learning, because the
objective there is a sum over millions of examples:

  f(x) = (1/N) Σᵢ ℓ(x, dataᵢ)

Computing the full gradient costs O(N), which is prohibitive when N is
in the millions. SGD approximates the gradient with a single sample,
so each step is O(1), and the noise in the gradient acts as a kind of
implicit regularization.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. LEARNING RATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The learning rate, often denoted α, is a hyperparameter that controls the step size in gradient descent. It determines how much we adjust the parameters in response to the estimated error. A small learning rate leads to slow convergence and may require many iterations, while a large learning rate can cause overshooting, oscillations, or even divergence. Choosing an appropriate learning rate is crucial for successful optimization; in practice, it is often tuned through experimentation or adapted automatically using techniques like line search or adaptive methods (e.g., AdaGrad, Adam). The learning rate can also be scheduled to decrease over time, allowing for larger steps initially and finer adjustments later. Understanding the trade‑offs involved in setting the learning rate is essential for effective use of gradient‑based optimization.

The learning rate controls how large a step the optimization algorithm takes.

It is usually represented by α.

  • If the learning rate is too small, optimization may be very slow.
  • If the learning rate is too large, the algorithm may overshoot the minimum or even diverge.

Conceptually:

  Small α → slow learning
  Large α → possible instability

Therefore, selecting an appropriate learning rate is important.

────────────────────────────────────────────────────────────────────────────────

The stability threshold

For a quadratic f(x) = ½ xᵀ A x with Hessian A having largest
eigenvalue L (or simply ||A|| = L for symmetric positive definite A):

  Gradient descent is stable if α < 2 / L

  Best per-iteration progress when α = 1 / L  (one-step convergence
  for pure quadratic along each eigenvector if α exactly 1/λᵢ)

For general smooth f, the local stability threshold is the same: if the
largest eigenvalue of the Hessian near x⁽ᵏ⁾ is Lₖ, then α must be less
than 2 / Lₖ for the iteration to avoid divergence in the worst-case
direction.

This is why "α too large" causes divergence: the step overshoots the
minimum, the gradient flips sign, the next step overshoots in the
opposite direction, and the magnitude grows if α exceeds 2 / L.

────────────────────────────────────────────────────────────────────────────────

Choosing a learning rate

  • Simple: try a geometric grid: 0.001, 0.01, 0.1, 1 and pick the
    best based on training loss after a few epochs
  • Line search: at each step, choose α to minimize f(x⁽ᵏ⁾ - α g)
    (exact for quadratic; approximate for general)
  • Armijo / Wolfe conditions: choose α such that the objective
    decreases by at least a fraction of the predicted amount
  • Adaptive: methods like Adam adjust per-coordinate step sizes
    based on gradient history

In practice, the initial guess 10⁻³ works as a default for many
problems. For deep learning, learning rate schedules that start around
10⁻³ and decay to 10⁻⁵ or 10⁻⁶ are common.

────────────────────────────────────────────────────────────────────────────────

Learning rate schedules

  • Step decay:    α ← α · γ every k epochs
  • Exponential:   α(t) = α₀ · γᵗ
  • Cosine:        α(t) = α₀ · (1 + cos(π t / T)) / 2
  • Warmup:        ramp up from a small α over the first few epochs

Schedules allow large steps early (fast initial progress) and small
steps late (fine convergence). Warmup is used to prevent instability
when the initial gradients are unreliable (as in Adam, whose
second-moment estimate takes a few steps to stabilize).

────────────────────────────────────────────────────────────────────────────────

Overshoot and oscillation, illustrated

For f(x) = x² (Hessian L = 2):

  α = 0.1   stable, monotone decrease, slow
  α = 0.5   stable, optimal for the 1D quadratic
  α = 1.0   stable, oscillates: 5 → -5 → 5 → -5 (no progress!)
  α = 1.5   unstable, diverges: 5 → -10 → 30 → -150 → ...

The "optimal" α = 1/L is the sweet spot where convergence is fastest.
Larger α causes oscillations, and still larger α diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. CONVEX OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Convex optimization is a special class of problems where the objective function is convex and the feasible region is a convex set. Convex functions have the property that any local minimum is also a global minimum, which greatly simplifies the optimization process. This property is due to the shape of the function: it lies below the chord between any two points, so there are no "valleys" that trap local search methods. Convex problems are tractable and can be solved efficiently using algorithms like gradient descent, interior‑point methods, or subgradient methods. Many important problems in machine learning, such as linear regression and support vector machines, are convex. The ability to guarantee a global optimum makes convex optimization a cornerstone of both theory and practice, providing a solid foundation for many applications.

A function is convex when its graph has a bowl-like structure.

For a convex optimization problem, a local minimum is also a global minimum under appropriate conditions.

Example:

  f(x) = x²

is convex.

Its graph has a single lowest point: x = 0.

Therefore:

  local minimum = global minimum

Convex optimization is important because convex problems are generally easier to solve reliably.

────────────────────────────────────────────────────────────────────────────────

The formal definition

A function f: ℝⁿ → ℝ is convex if:

  f(θ x + (1 - θ) y) ≤ θ f(x) + (1 - θ) f(y)   for all x, y, θ ∈ [0, 1]

Equivalently, the epigraph (the set of points above the graph) is a
convex set. For differentiable f, an equivalent condition is:

  f(y) ≥ f(x) + ∇f(x)ᵀ(y - x)

which says the tangent plane at x is a global lower bound on f. For
twice-differentiable f, convexity is equivalent to ∇²f(x) being
positive semidefinite everywhere.

────────────────────────────────────────────────────────────────────────────────

Convex sets

A set C is convex if, for any x, y ∈ C and θ ∈ [0, 1]:

  θ x + (1 - θ) y ∈ C

Geometrically, every point on the segment joining any two points in C
is also in C. Convex sets in ℝⁿ include:

  • Half-spaces:       { x : aᵀ x ≤ b }
  • Balls:             { x : ||x - c|| ≤ r }
  • Polyhedra:         intersection of half-spaces
  • Positive orthant:  { x : x ≥ 0 }
  • Ellipsoids:        { x : (x - c)ᵀ P (x - c) ≤ 1 } for P SPD

The feasible set of a linear program is a polyhedron, hence convex. The
feasible set of a quadratic program with linear constraints is also
convex. This is why LP and QP are both tractable.

────────────────────────────────────────────────────────────────────────────────

Convex objective + convex feasible set

  minimize f(x)
  subject to  gᵢ(x) ≤ 0,      each gᵢ convex
              aⱼᵀ x = bⱼ     (linear equalities, which are convex)

The intersection of convex sets is convex, so the feasible region is
convex. The objective is convex. Therefore, any local minimum is
global.

────────────────────────────────────────────────────────────────────────────────

Why convex problems are tractable

For convex problems:

  • Existence:  if the feasible set is nonempty and f is coercive
    (grows as ||x|| → ∞), a global minimum exists
  • Uniqueness: if f is strictly convex, the minimizer is unique
  • Global optimality: any stationary point is global
  • Duality: strong duality holds under mild conditions (Slater's
    condition for interior-point methods)

This combination of properties is what makes convex optimization a
"tractable" class, in contrast to non-convex problems which are often
NP-hard to solve to global optimality.

────────────────────────────────────────────────────────────────────────────────

A selection of convex problems

  • Linear programs (LP):        linear objective, linear constraints
  • Quadratic programs (QP):     quadratic convex objective, linear constraints
  • Second-order cone programs:  quadratic constraints on norms
  • Semi-definite programs:      linear objective over PSD matrices
  • LASSO / basis pursuit:       L1-norm regularized problems
  • Support vector machines:     hinge loss + L2 regularization
  • Logistic regression:         log-loss + regularization
  • Max entropy / log-barrier:   used in interior-point algorithms

All of these have polynomial-time solvers, and most are convex by
construction.

────────────────────────────────────────────────────────────────────────────────

Non-convex problems

Non-convex problems (deep neural networks, combinatorial problems,
some matrix factorizations) do not have these guarantees. They may have
many local minima, may lack a unique minimizer, and generally cannot
be solved to provable global optimality in polynomial time. Practical
approaches:

  • Local search from many starting points (multistart)
  • Simulated annealing, genetic algorithms
  • Relaxations to convex problems (LP relaxation, SDP relaxation)
  • Heuristics (greedy, beam search) for combinatorial problems
  • Accepting local optima as "good enough" (deep learning)

Understanding which problems are convex and which are not is one of
the most important practical skills in applied optimization.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. QUADRATIC OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Quadratic optimization deals with objective functions that are quadratic in the variables, which are common in many areas. The general form involves a symmetric matrix A, a vector b, and a scalar c. The gradient is linear in x, and setting it to zero yields a linear system A x = b, linking optimization directly to solving linear equations. This connection is powerful because it allows us to use efficient numerical linear algebra methods to solve quadratic problems. Quadratic programs are used in portfolio optimization, control theory, and as subproblems in more complex algorithms like sequential quadratic programming. When A is positive definite, the problem is convex and has a unique global minimum. Understanding this relationship helps in leveraging linear algebra techniques for optimization problems.

A quadratic function can be written as:

  f(x) = ½ xᵀ A x - bᵀ x + c

where:
  • x is a vector
  • A is a matrix
  • b is a vector
  • c is a scalar

Quadratic optimization is strongly connected to Linear Algebra.

For example, the gradient is:

  ∇f(x) = A x - b

when A is symmetric.

Setting the gradient equal to zero gives:

  A x - b = 0

Therefore:

  A x = b

This demonstrates an important relationship:

  An optimization problem can sometimes be transformed into a system of linear equations.

────────────────────────────────────────────────────────────────────────────────

The general quadratic program (QP)

  minimize   ½ xᵀ P x + qᵀ x
  subject to G x ≤ h
             A x = b

where:

  • P is symmetric (positive semidefinite for convex QP)
  • G, h encode inequality constraints
  • A, b encode equality constraints

When P is positive definite, this is a strictly convex QP with a
unique global minimum. The KKT conditions (section 15) are both
necessary and sufficient.

────────────────────────────────────────────────────────────────────────────────

The unconstrained case: closed form

When no constraints are present and P is positive definite:

  ∇f(x) = P x + q = 0
  x* = -P⁻¹ q

This is the same system as least squares, just in a different form.
For a least-squares objective f(x) = ½||Ax - b||²:

  P = AᵀA,   q = -Aᵀb

so x* = (AᵀA)⁻¹ Aᵀ b, the normal equations solution. This is not a
coincidence: least squares is exactly the unconstrained quadratic
optimization problem.

────────────────────────────────────────────────────────────────────────────────

Worked example

  minimize f(x, y) = x² + xy + y² - 3x - 3y + 4

Gradient:

  ∂f/∂x = 2x + y - 3
  ∂f/∂y = x + 2y - 3

Setting to zero:

  2x + y = 3
   x + 2y = 3

Solving:

  x = 1, y = 1

Hessian:

  H = [2  1]
      [1  2]

Eigenvalues: 3 and 1 (both positive), so (1, 1) is a global minimum.

Minimum value:

  f(1, 1) = 1 + 1 + 1 - 3 - 3 + 4 = 1

────────────────────────────────────────────────────────────────────────────────

Numerical considerations

  • Factorize P once (Cholesky if SPD) and reuse for multiple right-
    hand sides
  • For ill-conditioned P, use the same stability techniques as for
    linear systems (avoid explicit inverse, use Cholesky or QR)
  • For QP with constraints, the KKT system is also a linear system,
    but the matrix can be indefinite; specialized solvers (active-set,
    interior-point) handle this
  • QP with semidefinite P (not strictly convex) can have multiple
    minimizers; the solution set is a face of the feasible polytope

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. HESSIAN MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Hessian matrix is a square matrix of second‑order partial derivatives of a multivariable function. It captures the local curvature of the function, providing information about whether a stationary point is a minimum, maximum, or saddle point. A positive definite Hessian indicates a local minimum, a negative definite Hessian indicates a local maximum, and an indefinite Hessian indicates a saddle point. In Newton's method, the Hessian is used to determine the step direction and size, often leading to faster convergence than gradient descent. However, computing and storing the Hessian can be expensive for large problems, leading to quasi‑Newton methods that approximate it. The Hessian is also central to second‑order optimality conditions and to the analysis of convergence rates in optimization algorithms.

For multivariable optimization, the Hessian matrix contains the second-order partial derivatives.

For f(x, y), the Hessian is:

  H = [∂²f/∂x²    ∂²f/∂x∂y]
      [∂²f/∂y∂x    ∂²f/∂y²]

The Hessian provides information about the curvature of a function.

  • If the Hessian is positive definite at a critical point, the point is typically a local minimum.
  • If it is negative definite, the point is typically a local maximum.

────────────────────────────────────────────────────────────────────────────────

Structure and properties

  • Symmetry: Hᵢⱼ = Hⱼᵢ (when f has continuous second partial derivatives,
    which is the case for virtually all smooth optimization problems)
  • Eigenvalues of H describe the curvature in each principal direction
  • Trace of H is the sum of curvatures (Laplacian of f)
  • Determinant of H is the product of curvatures

────────────────────────────────────────────────────────────────────────────────

Classification via eigenvalues

For a symmetric Hessian H at a stationary point:

  All λᵢ > 0        →  strictly convex locally  →  local minimum
  All λᵢ < 0        →  strictly concave locally →  local maximum
  λᵢ of both signs  →  saddle point
  Some λᵢ = 0       →  inconclusive (need higher order)

The sign of the determinant alone is not enough in dimensions above 2;
you need the full spectrum (or equivalently, the leading principal
minors via Sylvester's criterion).

────────────────────────────────────────────────────────────────────────────────

Computing the Hessian

For a quadratic f(x) = ½ xᵀ A x + bᵀ x + c, H = A exactly (no
dependence on x). For general f, the Hessian varies with x and can be:

  • Computed analytically if f is simple
  • Approximated by finite differences (expensive: n² evaluations)
  • Computed via automatic differentiation (used in some frameworks)
  • Approximated by quasi-Newton updates (BFGS, L-BFGS)

For large problems (n in the millions, as in deep learning), the
Hessian is usually not computed at all. Instead, methods that only
need Hessian-vector products (H v) are used; these cost about the same
as a gradient computation via automatic differentiation and avoid
storing the n² matrix.

────────────────────────────────────────────────────────────────────────────────

The Taylor expansion in terms of gradient and Hessian

Near a point x₀:

  f(x₀ + Δ) ≈ f(x₀) + ∇f(x₀)ᵀ Δ + ½ Δᵀ H(x₀) Δ

This is the local quadratic model of f. First-order methods use only
the linear term; Newton's method uses both. The Hessian tells you how
the function curves in each direction, which is exactly the information
needed to jump directly to the predicted minimum of the quadratic model.

────────────────────────────────────────────────────────────────────────────────

The Hessian-vector product trick

For large problems, we often need H v (Hessian times a vector) but not
H itself. There are efficient ways to compute H v without forming H:

  • Forward-mode automatic differentiation: differentiate the gradient
    in direction v
  • Finite differences on the gradient:
      H v ≈ (∇f(x + ε v) - ∇f(x)) / ε
  • Pearlmutter's method: reverse-over-reverse AD, costs about the same
    as a gradient evaluation

This is how large-scale Newton-type methods (truncated Newton,
Newton-CG) avoid the O(n²) storage and O(n³) solve of the full Hessian.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. CONSTRAINED OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In many practical situations, the decision variables cannot be chosen arbitrarily; they must satisfy certain constraints. These constraints may represent physical limitations, resource capacities, or policy requirements. Constrained optimization formalises such problems by adding equality or inequality constraints to the objective function. The feasible region is the set of points that satisfy all constraints. The optimal solution lies on the boundary of this region in many cases. Solving constrained problems often requires specialised methods like the Lagrange multiplier technique or penalty methods. In linear programming, the constraints and objective are linear, and the optimal solution occurs at a vertex of the feasible region. Understanding constraints is essential for modeling real‑world problems accurately and for choosing the appropriate solution approach.

Sometimes we cannot choose any value we want. There may be constraints.

Example:

  x + y = 10

Suppose we want to minimize:

  f(x, y) = x² + y²

subject to:

  x + y = 10

The condition x + y = 10 is called a constraint.

The optimization problem can be written as:

  min f(x, y) = x² + y²
  subject to: x + y = 10

────────────────────────────────────────────────────────────────────────────────

Constraint types

  Equality constraint:    h(x) = 0
  Inequality constraint:  g(x) ≤ 0

Multiple constraints:

  minimize f(x)
  subject to  gᵢ(x) ≤ 0,  i = 1..m
              hⱼ(x) = 0,  j = 1..p

────────────────────────────────────────────────────────────────────────────────

The feasible region

  F = { x : gᵢ(x) ≤ 0 for all i, hⱼ(x) = 0 for all j }

Geometrically, F is the intersection of the "allowed" regions of each
constraint. For linear constraints, F is a polyhedron; for nonlinear
constraints, it can be a curved shape.

The active constraints at a point x are those satisfying gᵢ(x) = 0
(inequalities that are "tight"). Active constraints are the ones that
shape the local geometry of the feasible region and are what appear in
the optimality conditions.

────────────────────────────────────────────────────────────────────────────────

Where the optimum lives

For unconstrained problems (interior point):
  ∇f(x*) = 0

For constrained problems:
  The optimum lies on the boundary (or on the intersection of
  constraints), and the gradient of f need not vanish there it can
  point into the forbidden region, "pressed" against the constraints.

Geometrically in 2D with one active constraint:

           feasible side
  ───────────────  constraint boundary
         ∇f
          ↑
          |
    x*   •    ∇f points out of the feasible region,
              so f cannot be reduced further without
              leaving the feasible set

The optimality condition must account for the fact that the gradient
is "blocked" by the constraint. That is what Lagrange multipliers do.

────────────────────────────────────────────────────────────────────────────────

Two common reformulations

  Penalty method:
    minimize f(x) + M · Σ max(0, gᵢ(x))²
    The penalty term punishes constraint violations. As M → ∞, the
    solution approaches the constrained solution. Simple to implement
    but can be numerically difficult for large M.

  Barrier method:
    minimize f(x) - (1/t) · Σ log(-gᵢ(x))
    Requires a strictly feasible starting point. As t → ∞, the
    log-barrier penalty becomes negligible and the solution approaches
    the constrained one. This is the basis of interior-point methods.

Both convert a constrained problem into a sequence of unconstrained
problems, at the cost of some reformulation and tuning.

────────────────────────────────────────────────────────────────────────────────

A concrete constrained example

  minimize f(x, y) = x² + y²
  subject to  x + y ≥ 10

Rewrite as:

  minimize f(x, y) = x² + y²
  subject to  -x - y + 10 ≤ 0    (so g(x, y) = -x - y + 10 ≤ 0)

The unconstrained minimum (0, 0) is infeasible. The constrained
minimum lies on the boundary x + y = 10. Using Lagrange multipliers
(see next section), we find (5, 5), with f = 50. This is higher than
the unconstrained minimum 0, as expected: constraints can only make
the optimum worse (or leave it unchanged).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. LAGRANGE MULTIPLIERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Lagrange multiplier method is a technique for solving constrained optimization problems with equality constraints. It introduces a new variable (the Lagrange multiplier λ) for each constraint and constructs the Lagrangian, which combines the objective and the constraints. The optimality conditions are obtained by setting the gradient of the Lagrangian to zero. This method is elegant and works well when the constraints are differentiable and the problem is smooth. In economic theory, Lagrange multipliers have an interpretation as shadow prices, indicating the sensitivity of the objective to changes in the constraint. While this method is primarily for equality constraints, inequalities can be handled via the Karush‑Kuhn‑Tucker (KKT) conditions, which extend the idea to general constraints. The Lagrange multiplier method is a cornerstone of constrained optimization and is widely used in engineering, economics, and operations research.

One method for solving constrained optimization problems is the Lagrange Multiplier Method.

For f(x, y) subject to g(x, y) = c, we construct:

  ℒ(x, y, λ) = f(x, y) + λ(g(x, y) - c)

Then we solve:

  ∂ℒ/∂x = 0
  ∂ℒ/∂y = 0
  ∂ℒ/∂λ = 0

The variable λ is called the Lagrange multiplier.

────────────────────────────────────────────────────────────────────────────────

Example of Lagrange Multipliers

Suppose we want to minimize:

  f(x, y) = x² + y²

subject to:

  x + y = 10

Construct:

  ℒ = x² + y² + λ(x + y - 10)

Take the partial derivatives:

  2x + λ = 0
  2y + λ = 0
  x + y - 10 = 0

From the first two equations:

  2x = 2y

Therefore:

  x = y

Since x + y = 10, we obtain:

  x = y = 5

Thus, (x, y) = (5, 5) gives the minimum.

The minimum value is:

  f(5, 5) = 25 + 25 = 50

────────────────────────────────────────────────────────────────────────────────

The geometry

At the optimum, the gradient of f is parallel to the gradient of the
constraint:

  ∇f(x*) = -λ ∇g(x*)

This says: the direction of steepest increase of f points along the
constraint normal. Equivalently, moving along the constraint (the
tangent direction) does not decrease f to first order, which is what
"being at a constrained minimum" means.

For multiple constraints:

  ∇f(x*) = Σⱼ λⱼ ∇hⱼ(x*)

the gradient of f is a linear combination of the constraint gradients.

────────────────────────────────────────────────────────────────────────────────

The economic interpretation

Consider:

  maximize  revenue(x)
  subject to  resource(x) ≤ budget

The Lagrange multiplier λ on the resource constraint has units of
"revenue per unit of resource" and equals:

  ∂(optimal revenue) / ∂(budget)

i.e. it is the marginal value of relaxing the constraint by one unit.
This is the "shadow price" of the constraint. In economics, this
interprets λ as the value of an additional unit of the constrained
resource.

The same interpretation holds for any equality or inequality
constraint: λᵢ tells you how much the optimal value would change if
you perturbed constraint i by a small amount. This is used constantly
in operations research and in pricing.

────────────────────────────────────────────────────────────────────────────────

A worked Lagrange example

  minimize f(x, y) = x² + y²
  subject to  xy = 1

Lagrangian:

  ℒ = x² + y² + λ(xy - 1)

Conditions:

  ∂ℒ/∂x = 2x + λ y = 0   →  λ = -2x / y
  ∂ℒ/∂y = 2y + λ x = 0   →  λ = -2y / x
  xy = 1

From the first two:

  -2x / y = -2y / x  →  x² = y²  →  x = ±y

With xy = 1:

  If x = y:  x² = 1  →  x = ±1.  Symmetric candidates (1, 1) and (-1, -1).
  If x = -y: x(-x) = 1 → -x² = 1, no real solution.

Evaluate:

  f(1, 1) = 2
  f(-1, -1) = 2

Both are global minima on the constraint hyperbola. This example shows
that the constrained problem may have multiple minimizers even when f
is convex, because the constraint set is non-convex.

────────────────────────────────────────────────────────────────────────────────

The KKT conditions (extension to inequalities)

For the general problem:

  minimize f(x)
  subject to  gᵢ(x) ≤ 0,  i = 1..m
              hⱼ(x) = 0,  j = 1..p

The KKT conditions are:

  Stationarity:     ∇f(x*) + Σᵢ μᵢ ∇gᵢ(x*) + Σⱼ λⱼ ∇hⱼ(x*) = 0
  Primal feasible:  gᵢ(x*) ≤ 0, hⱼ(x*) = 0
  Dual feasible:    μᵢ ≥ 0
  Complementarity:  μᵢ gᵢ(x*) = 0 for all i

Interpretation:

  • Stationarity: the gradient of f is balanced by the constraint
    gradients at the optimum
  • μᵢ ≥ 0: inequality multipliers are non-negative (relaxing a
    constraint can only help)
  • Complementarity: each inequality constraint is either tight
    (μᵢ > 0, gᵢ = 0) or inactive (μᵢ = 0, gᵢ < 0)

Complementarity is the key insight: you cannot have both μᵢ > 0 and
gᵢ < 0. If a constraint is inactive at the optimum, its multiplier is
zero (it does not affect the optimum); if the multiplier is positive,
the constraint is active.

────────────────────────────────────────────────────────────────────────────────

Sufficiency under convexity

For convex f and convex gᵢ (or linear constraints), the KKT
conditions are both necessary AND sufficient for global optimality.
This is the fundamental theorem of convex optimization: any point
satisfying KKT is a global minimum.

For non-convex problems, KKT is necessary (under constraint
qualifications) but not sufficient: a KKT point may be a local
minimum, a local maximum, or a saddle point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. LINEAR PROGRAMMING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Linear programming (LP) is a powerful optimization method where both the objective function and all constraints are linear. The feasible region is a convex polytope, and the optimal solution, if it exists, occurs at one of its vertices. LPs are solved efficiently using the simplex method or interior‑point methods. Linear programming has a wide range of applications, including production planning, transportation, resource allocation, and network flow. The theory of duality is central to LP, providing insights into the relationship between a primal problem and its dual, which often has a meaningful economic interpretation. LP is one of the most mature and widely used optimization techniques, and its mathematical foundation is deeply connected to Linear Algebra, particularly through the representation of constraints as linear equations and inequalities.

Linear Programming is an optimization method in which the objective function and constraints are linear.

Example:

  Maximize Z = 3x + 2y

subject to:

  x + y ≤ 10
  2x + y ≤ 15
  x ≥ 0
  y ≥ 0

This type of problem is called a linear programming problem.

Linear programming is widely used in:
  • Business
  • Manufacturing
  • Transportation
  • Scheduling
  • Resource allocation
  • Supply-chain management

────────────────────────────────────────────────────────────────────────────────

The standard form

  minimize    cᵀ x
  subject to  A x = b
              x ≥ 0

Every LP can be converted to this form by:

  • Adding slack variables for ≤ constraints
  • Subtracting surplus variables for ≥ constraints
  • Splitting free variables into positive and negative parts

This standardization is essential because most LP solvers (including
the simplex method) assume this form.

────────────────────────────────────────────────────────────────────────────────

The feasible region in 2D

For the example:

  x + y ≤ 10         (line 1)
  2x + y ≤ 15        (line 2)
  x ≥ 0, y ≥ 0       (first quadrant)

The feasible region is the intersection of the half-planes. In this
example it is a quadrilateral with vertices at:

  (0, 0)
  (7.5, 0)           (intersection of 2x + y = 15 with y = 0)
  (5, 5)             (intersection of x + y = 10 with 2x + y = 15)
  (0, 10)            (intersection of x + y = 10 with x = 0)

Objective at each vertex:

  Z(0, 0)    = 0
  Z(7.5, 0)  = 22.5
  Z(5, 5)    = 25
  Z(0, 10)   = 20

The maximum is Z = 25 at (5, 5).

────────────────────────────────────────────────────────────────────────────────

The fundamental theorem of linear programming

For a linear program, if the feasible region is nonempty and bounded:

  The optimal solution (if it exists) occurs at a vertex of the
  feasible polytope.

This is why LP solvers only need to check vertices (in principle). The
simplex method does this efficiently by moving from vertex to vertex
along edges, improving the objective at each step.

The "if it exists" caveat matters: an unbounded feasible region can
have an unbounded objective (no finite optimum), and an infeasible
region has no optimum at all. Both cases must be detected.

────────────────────────────────────────────────────────────────────────────────

The simplex method (overview)

The simplex method, invented by George Dantzig in 1947, is the classic
algorithm for LP. It works as follows:

  1. Convert the LP to standard form (equalities with non-negative
     variables)
  2. Find an initial basic feasible solution (BFS)
  3. Repeat:
     a. Check if the current BFS is optimal (reduced costs test)
     b. If not, choose an entering variable (one with negative reduced
        cost for minimization)
     c. Choose a leaving variable (ratio test) to maintain feasibility
     d. Pivot to the new BFS
  4. When optimal, stop

The "basis" is a set of columns of A that forms an invertible square
submatrix B. The BFS sets all non-basic variables to zero and solves
B x_B = b for the basic variables. The cost vector c partitioned as
c_B, c_N gives reduced costs c_N - c_B B⁻¹ A_N; a BFS is optimal iff
all reduced costs are non-negative (for minimization).

────────────────────────────────────────────────────────────────────────────────

Worked simplex example

Solve:

  maximize 3x + 2y
  subject to  x + y ≤ 10
              2x + y ≤ 15
              x, y ≥ 0

Add slack variables s₁, s₂ ≥ 0:

  x + y + s₁ = 10
  2x + y + s₂ = 15
  maximize 3x + 2y + 0 s₁ + 0 s₂

Initial BFS (set x = y = 0): s₁ = 10, s₂ = 15, Z = 0.

Reduced costs: x has 3, y has 2 (both positive, so we can improve
by bringing one in).

Step 1: bring x in (largest positive reduced cost). Ratio test:

  Row 1: 10 / 1 = 10
  Row 2: 15 / 2 = 7.5  ← smallest

So s₂ leaves, x enters. Pivot.

New basis: s₁, x.

  Row 2 / 2:  x + 0.5 y + 0.5 s₂ = 7.5
  Row 1 - Row 2: 0.5 y + s₁ - 0.5 s₂ = 2.5

BFS: x = 7.5, y = 0, s₁ = 2.5, s₂ = 0. Z = 3 · 7.5 = 22.5.

Reduced cost for y is now 2 - 3 · 0.5 = 0.5 > 0, so bring y in.

Ratio test:

  Row 1: 2.5 / 0.5 = 5
  Row 2: 7.5 / 0.5 = 15  ← smallest is 5

s₁ leaves, y enters. Pivot.

After pivoting, BFS: x = 5, y = 5, s₁ = 0, s₂ = 0, Z = 25.

Reduced costs: x has 0, y has 0, s₁ has -1, s₂ has -1 (all ≤ 0). So
the current BFS is optimal. Done: Z = 25 at (5, 5).

────────────────────────────────────────────────────────────────────────────────

The simplex method: complexity and practical behavior

  • Worst case: exponential (Klee-Minty examples)
  • In practice: extremely fast, usually O(m) to O(2m) pivots for an
    m-constraint LP
  • Modern implementations use revised simplex (working with B⁻¹
    directly) and sparse LU for the basis updates
  • Interior-point methods are polynomial-time and competitive for very
    large LPs

Both simplex and interior-point methods are widely used; which is
faster depends on the problem. Simplex tends to be faster for small
and medium problems and for warm-start scenarios (e.g., re-solving
after small changes); interior-point is often faster for large sparse
problems.

────────────────────────────────────────────────────────────────────────────────

Interior-point methods (overview)

Instead of walking along edges (simplex), interior-point methods walk
through the interior of the feasible polytope toward the optimum. They
solve a sequence of problems with a log-barrier penalty:

  minimize cᵀ x - (1/t) Σ log(xᵢ)   subject to A x = b

for increasing values of t. Each subproblem is solved by Newton's
method (which is why interior-point methods need linear solvers for
the Newton steps). As t → ∞, the solution approaches the LP optimum.

Interior-point methods are polynomial-time and handle large sparse
problems very well. They are the algorithm of choice in many modern
commercial solvers for large LPs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. DUALITY IN LINEAR PROGRAMMING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every linear program has a dual problem, derived from the primal by a systematic transformation. The dual provides a different perspective on the same problem and often has a meaningful interpretation (e.g., prices in economics). The weak duality theorem states that any feasible primal solution gives an upper bound on the dual (for maximization primal) and vice versa, so primal and dual bounds sandwich the optimal value. Strong duality, under mild conditions, says the optimal values are equal there is no gap. The dual variables are the Lagrange multipliers (or shadow prices) associated with the constraints of the primal. Understanding duality is essential for sensitivity analysis, for computational algorithms (the simplex method maintains a dual solution), and for deriving optimality conditions. It is one of the deepest results in optimization theory.

────────────────────────────────────────────────────────────────────────────────

The primal-dual relationship

Primal (standard form):

  maximize    cᵀ x
  subject to  A x ≤ b
              x ≥ 0

Dual:

  minimize    bᵀ y
  subject to  Aᵀ y ≥ c
              y ≥ 0

The transformation rules:

  • Primal maximization → dual minimization
  • Primal ≤ constraints → dual y ≥ 0
  • Primal x ≥ 0 → dual Aᵀ y ≥ c
  • The matrix A transposes
  • b and c swap roles

────────────────────────────────────────────────────────────────────────────────

Weak duality

For any feasible primal x and feasible dual y:

  cᵀ x ≤ bᵀ y

The primal objective is a lower bound on the dual objective. This
means: no matter how you search, the primal can never exceed the dual.
The optimal value, if it exists, satisfies:

  primal optimal ≤ dual optimal

────────────────────────────────────────────────────────────────────────────────

Strong duality

Under mild conditions (e.g., the primal is feasible and bounded, or
Slater's condition holds for convex problems):

  primal optimal = dual optimal

There is no gap. This is the fundamental theorem of LP.

────────────────────────────────────────────────────────────────────────────────

Worked example: primal and dual

Primal:

  maximize   3x + 2y
  subject to  x + y ≤ 10
              2x + y ≤ 15
              x, y ≥ 0

Dual:

  minimize   10 u + 15 v
  subject to  u + 2v ≥ 3
              u + v ≥ 2
              u, v ≥ 0

Check: primal optimum is (5, 5) with Z = 25. Try dual (u, v) = (1, 1):

  Dual constraints:  1 + 2 = 3 ≥ 3 ✓,  1 + 1 = 2 ≥ 2 ✓
  Dual objective:    10 + 15 = 25 ✓

So (u, v) = (1, 1) is dual optimal with value 25, matching the primal.
Strong duality holds.

────────────────────────────────────────────────────────────────────────────────

Economic interpretation

The dual variables (u, v) are shadow prices for the two constraints.
In this example, each unit of increase in the right-hand side of the
first constraint (currently 10) increases the optimal objective by u
= 1; each unit of the second (currently 15) increases it by v = 1.

If the right-hand side changed to 11 and 15, the new optimum would be
approximately 26. If both changed to 11 and 16, the new optimum would
be approximately 27. This sensitivity information is often more
valuable than the optimal value itself: it tells you where to invest
resources.

────────────────────────────────────────────────────────────────────────────────

Complementary slackness

At any primal-dual optimal pair:

  xᵢ · (slack in dual constraint i) = 0
  yⱼ · (slack in primal constraint j) = 0

In words: if a primal constraint is slack (not tight), its dual
variable must be zero; if a primal variable is positive, its dual
constraint must be tight. This is the LP analogue of the KKT
complementarity condition and is used to verify optimality.

────────────────────────────────────────────────────────────────────────────────

Why duality matters in practice

  • Optimality certificate: if you have a primal x and dual y with
    cᵀx = bᵀy, both are optimal. This is a stopping criterion for
    numerical solvers.
  • Bounds: even a non-optimal dual y gives a valid upper bound on the
    primal, useful for branch-and-bound in integer programming.
  • Sensitivity analysis: the dual solution gives shadow prices.
  • Algorithms: simplex maintains both primal and dual solutions
    simultaneously; interior-point methods use both.
  • LP relaxations of hard problems: relaxing integer constraints gives
    an LP whose dual provides bounds for the combinatorial problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. INTEGER PROGRAMMING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Integer programming is a class of optimization problems where some or all of the decision variables are required to be integers. This restriction arises naturally in many practical situations, such as deciding the number of employees to hire, machines to purchase, or trucks to deploy. Integer programs are generally much harder to solve than linear programs because the feasible set is discrete and non‑convex. They are often solved using branch‑and‑bound or cutting‑plane methods. Mixed‑integer programming (MIP) allows both integer and continuous variables. Despite the computational difficulty, integer programming is essential in operations research, logistics, and scheduling, where fractional solutions are not meaningful. The connection to Linear Algebra is less direct but still present through the matrix representation of constraints.

In some optimization problems, variables must be integers.

Example:

  x ∈ ℤ

Suppose a company needs to determine how many trucks to use.

It cannot use 3.5 trucks.

Therefore, the variable must be an integer.

This leads to Integer Programming.

────────────────────────────────────────────────────────────────────────────────

Why integer problems are hard

The continuous relaxation (LP) of an integer problem is easy to solve
and provides an upper bound (for maximization) or lower bound (for
minimization). But rounding the LP solution does not generally give
the integer optimum, and in fact:

  • Integer programs can have exponentially many vertices
  • They are NP-hard in general (0-1 knapsack is already NP-hard)
  • Small changes in data can change the optimal integer solution
    dramatically (no convexity)

Example:

  maximize 3x + 2y
  subject to  2x + y ≤ 7
              x + 2y ≤ 7
              x, y ≥ 0, integers

LP relaxation: (x, y) = (7/3, 7/3) with Z = 35/3 ≈ 11.67.
Rounding to (2, 2) gives Z = 10, but the true integer optimum is
(x, y) = (2, 2) with Z = 10 or (x, y) = (3, 1) with Z = 11.
Actually the true optimum is (3, 1) with Z = 11; rounding the LP
solution to (2, 2) misses it.

────────────────────────────────────────────────────────────────────────────────

Branch and bound

The standard exact method for integer programming:

  1. Solve the LP relaxation (drop integer constraints)
  2. If the LP solution is integer, it is optimal; stop
  3. Otherwise, branch on a fractional variable: create two subproblems
     by adding xᵢ ≤ floor(xᵢ) and xᵢ ≥ ceil(xᵢ)
  4. Solve each subproblem; keep track of the best integer solution found
  5. Prune subproblems whose LP bound is worse than the current best
  6. Continue until all subproblems are pruned or solved

The efficiency depends on how tight the LP relaxation is and how
effectively the pruning works. For some problems (assignment, matching,
network flow) the LP relaxation is integral and branch-and-bound
finishes quickly; for others (knapsack, scheduling) the tree can be
exponential.

────────────────────────────────────────────────────────────────────────────────

Cutting planes

The cutting-plane approach strengthens the LP relaxation by adding
inequalities (cuts) that are valid for all integer solutions but
cut off the current fractional LP optimum. Repeat until either the LP
solution is integer (optimal) or no more cuts can be added.

Modern MIP solvers (Gurobi, CPLEX, SCIP, CBC) combine branch-and-bound
with cutting planes, generating a sequence of increasingly tight LP
relaxations until the integer optimum is found. The best solvers can
handle problems with tens of thousands of integer variables.

────────────────────────────────────────────────────────────────────────────────

MIP vs. LP: when the distinction matters

  • If the problem has an integral LP relaxation (the constraint
    matrix is "totally unimodular"), the LP solution is automatically
    integer and you can use LP methods directly. This is the case for
    network flow, assignment, and transportation problems.
  • If not, you need MIP methods.
  • Even if MIP is needed, the LP relaxation often gives a good upper
    bound and a good starting point for heuristics.

Recognizing which problems have integral LP relaxations is a key skill
in applied optimization.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. NONLINEAR OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Nonlinear optimization deals with problems where the objective function or constraints include nonlinear terms, such as x², sin(x), or eˣ. These problems are more general and more challenging than linear ones, as they can have multiple local optima and require sophisticated algorithms. The solution methods often use derivatives (gradients and Hessians) and may be iterative. Nonlinear programming covers a vast range of applications, from engineering design to portfolio optimisation. The theoretical foundation includes the Karush‑Kuhn‑Tucker (KKT) conditions, which generalise Lagrange multipliers to inequality constraints. Nonlinear optimization is central to many areas of modern science and engineering, and its interplay with Linear Algebra appears through the use of matrix operations in algorithms like Newton's method and sequential quadratic programming.

If the objective function or constraints contain nonlinear terms, the problem is called nonlinear optimization.

Example:

  f(x) = x² + 3x + 1

This is nonlinear because of x².

Other examples include:
  • xy
  • sin(x)
  • eˣ

Nonlinear optimization can be significantly more difficult than linear optimization.

────────────────────────────────────────────────────────────────────────────────

Classification of nonlinear problems

  • Unconstrained:        minimize f(x) over all x
  • Equality-constrained: minimize f(x) subject to h(x) = 0
  • Inequality-constrained: minimize f(x) subject to g(x) ≤ 0
  • Mixed:                both types of constraints
  • Convex vs non-convex: whether local = global

Each has different algorithms:

  Unconstrained:        gradient descent, Newton, quasi-Newton, trust-region
  Equality-constrained:  Lagrange multipliers, penalty methods, SQP
  Inequality-constrained: KKT, active-set, interior-point, SQP
  Convex:                use convex solvers (interior-point, ADMM)

────────────────────────────────────────────────────────────────────────────────

Algorithms for unconstrained nonlinear optimization

  • Gradient descent:        first-order, robust, slow near ill-conditioned
  • Newton's method:         second-order, quadratically convergent, expensive
  • Quasi-Newton (BFGS):     approximates Hessian, good balance
  • Conjugate gradient:      first-order, uses past gradients, good for large
  • Trust-region:            uses quadratic model, robust for non-convex
  • Nelder-Mead (simplex):   derivative-free, works in low dimensions

The choice depends on:

  • Dimension: high → gradient descent or quasi-Newton
  • Function evaluation cost: expensive → derivative-free or BFGS
  • Smoothness: smooth → gradient-based; non-smooth → subgradient methods
  • Convexity: convex → any method works; non-convex → may need multistart

────────────────────────────────────────────────────────────────────────────────

Algorithms for constrained nonlinear optimization

  • Penalty and augmented Lagrangian:  add penalties for constraint violation
  • Sequential quadratic programming (SQP):  solve a sequence of QPs
  • Interior-point:  solve a sequence of barrier problems
  • Active-set:  guess the active set, solve, check, update
  • Trust-region with constraint handling:  similar to SQP for nonlinear constraints

For small problems with equality constraints, Lagrange multipliers and
Newton's method on the Lagrangian are effective. For large problems
with many constraints, interior-point methods are the standard.

────────────────────────────────────────────────────────────────────────────────

Nonlinear least squares

A very common nonlinear problem:

  minimize f(x) = ½ ||r(x)||²

where r: ℝⁿ → ℝᵐ is a vector of residuals (typically m > n). Used for
curve fitting, parameter estimation, and many inverse problems.

Algorithms:

  • Gauss-Newton:  linearize r(x), solve a linear least-squares
    problem, update x. Converges fast near the solution.
  • Levenberg-Marquardt:  Gauss-Newton + damping, more robust for
    non-convex cases
  • Dogleg methods:  blend Gauss-Newton and gradient descent steps

The connection to linear algebra: each Gauss-Newton iteration solves a
least-squares problem min ||J(x) Δ + r(x)||² where J is the Jacobian.
This is why nonlinear least-squares solvers depend heavily on QR and
SVD.

────────────────────────────────────────────────────────────────────────────────

A non-convex example

  minimize f(x) = x⁴ - 4x²

Critical points:

  f'(x) = 4x³ - 8x = 4x(x² - 2) = 0
  x = 0, x = ±√2

Second derivative:

  f''(x) = 12x² - 8

  f''(0) = -8 < 0     →  local maximum at x = 0
  f''(±√2) = 24 - 8 = 16 > 0  →  local minima at x = ±√2

Both ±√2 are global minima with f(±√2) = 4 - 8 = -4.

Non-convexity: starting gradient descent at x₀ = 0.01 will converge to
x = √2. Starting at x₀ = -0.01 will converge to x = -√2. Starting
exactly at x₀ = 0 will stay there (it is a stationary point), but the
function there is a maximum, not a minimum.

This illustrates both the non-convexity (multiple local minima) and
the importance of initialization (which minimum you find depends on
where you start).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. UNCONSTRAINED VS. CONSTRAINED OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Optimization problems are divided into unconstrained and constrained categories. In unconstrained optimization, there are no restrictions on the variables; the goal is simply to find the minimum or maximum of the objective function over the entire space. This is easier because the search is unrestricted, and optimality conditions are relatively simple. In constrained optimization, there are additional conditions that the variables must satisfy, which define a feasible region. The optimal solution may lie on the boundary of this region, making the problem more complex. Many real‑world problems have constraints, so constrained optimization is more common. The methods used differ significantly: unconstrained problems often use gradient descent or Newton's method, while constrained ones may use Lagrange multipliers, penalty functions, or active‑set methods. Understanding this distinction helps in selecting the right approach for a given problem.

Optimization problems can be divided into two major categories.

────────────────────────────────────────────────────────────────────────────────

Unconstrained Optimization

There are no explicit restrictions.

  min f(x)

Example:

  min x²

────────────────────────────────────────────────────────────────────────────────

Constrained Optimization

There are restrictions.

  min f(x)

subject to:

  g(x) ≤ 0

Example:

  min x² + y²
  subject to: x + y = 10

────────────────────────────────────────────────────────────────────────────────

Key differences

  Criterion           Unconstrained           Constrained
  ──────────────────────────────────────────────────────────────────────
  Optimality          ∇f(x*) = 0              KKT conditions
  Search space        ℝⁿ                       Feasible set F
  Where optimum lives Usually interior          Boundary or interior
  Difficulty          Moderate                  Higher (KKT system)
  Need for constraints  No                     Yes (Lagrange, penalty)
  Solution methods    Gradient, Newton         SQP, interior-point,
                                              active-set, penalty
  Global convergence  Convex: yes;             Convex with convex
                      non-convex: local only    constraints: yes
  Typical algorithms  GD, Newton, L-BFGS       SQP, IPOPT, ADMM

────────────────────────────────────────────────────────────────────────────────

The boundary phenomenon

In constrained problems, the optimum usually lies on the boundary of
the feasible region. For example:

  minimize x² + y²
  subject to x + y ≥ 10

The unconstrained optimum (0, 0) is infeasible (0 + 0 < 10). The
constrained optimum (5, 5) is on the boundary x + y = 10.

If the unconstrained optimum lies in the feasible set, the constrained
optimum coincides with it (the constraints are inactive). But this is
the exception, not the rule.

────────────────────────────────────────────────────────────────────────────────

Reducing constrained to unconstrained

There are several ways to convert a constrained problem to
unconstrained:

  • Lagrange multipliers:  add terms for equalities (and inequalities
    with complementarity)
  • Penalty methods:      minimize f(x) + M · (violation)²
  • Barrier methods:      minimize f(x) - (1/t) · Σ log(-gᵢ(x))
  • Augmented Lagrangian: combine penalty and Lagrange multipliers
  • Feasible direction methods:  only move along feasible directions

Each has trade-offs:

  • Lagrange: exact but requires solving a system; not applicable
    directly to inequalities
  • Penalty: simple but needs large M for accuracy; ill-conditioned
  • Barrier: keeps feasibility but needs a strictly feasible start
  • Augmented Lagrangian: handles both equality and inequality, very
    popular in practice (e.g., for convex problems)

────────────────────────────────────────────────────────────────────────────────

When to use which

For many practical problems:

  • If the constraints are few (say < 20), penalty/Lagrange methods are
    simple and effective
  • If the constraints are many (hundreds or thousands), interior-point
    or active-set methods are typically better
  • If the problem is convex, interior-point methods are the default
  • If the problem is non-convex, SQP or trust-region methods are
    common

The specific choice is often driven by the available solver software
(IPOPT, SLSQP, trust-constr, etc.) rather than theoretical concerns.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. OPTIMIZATION AND LINEAR ALGEBRA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Linear Algebra provides the language and tools for representing and solving many optimization problems. Variables are naturally stored as vectors, and relationships between them are expressed using matrices. For example, a quadratic objective is written using a symmetric matrix A, and its gradient involves a matrix‑vector product. Solving the optimality conditions often reduces to solving a linear system. In linear programming, the constraints are linear equations and inequalities, again represented by matrices. Matrix factorizations like LU, QR, and Cholesky are used in algorithms for both constrained and unconstrained optimization. The connection is so deep that many optimization techniques are essentially applied Linear Algebra. Thus, proficiency in Linear Algebra is essential for understanding and implementing optimization algorithms, and optimisation, in turn, provides a rich source of applications for Linear Algebra.

Optimization is strongly connected to Linear Algebra.

Vectors are used to represent variables:

  x = [x₁]
      [x₂]
      [⋮]
      [xₙ]

Matrices are used to represent relationships between variables.

For example, a quadratic objective can be written as:

  f(x) = ½ xᵀ A x - bᵀ x + c

The gradient is:

  ∇f(x) = A x - b

and the Hessian is:

  ∇²f(x) = A

Therefore, matrices provide the mathematical structure needed for many optimization algorithms.

────────────────────────────────────────────────────────────────────────────────

The dictionary

  Linear algebra                  Optimization
  ─────────────────────────────────────────────────────────────────────
  Vector x                        Decision variables
  Matrix A                        Quadratic form / Hessian
  Symmetric positive definite     Convex quadratic objective
  Linear system A x = b           Optimality condition for quadratic
  Eigenvalues of Hessian          Curvature; classification of critical points
  Singular values                 Conditioning; convergence rate
  Matrix factorization            Solving optimality conditions
  Matrix-vector product           Gradient computation
  Quadratic form xᵀ A x            Second-order objective term

Almost every optimization algorithm is, at its core, a sequence of
linear algebra operations: matrix-vector products (gradient), linear
solves (Newton step), factorizations (preconditioning), and eigenvalue
computations (spectral analysis).

────────────────────────────────────────────────────────────────────────────────

Concrete examples

  • Gradient descent step:
      x⁽ᵏ⁺¹⁾ = x⁽ᵏ⁾ - α g⁽ᵏ⁾
    Vector operation.

  • Newton step:
      H p = -g   (solve linear system)
      x⁽ᵏ⁺¹⁾ = x⁽ᵏ⁾ + p
    Uses LU or Cholesky factorization.

  • Gauss-Newton for nonlinear least squares:
      minimize ||J Δ + r||²
      Δ = -(Jᵀ J)⁻¹ Jᵀ r
    Requires QR or SVD of J.

  • Simplex pivot:
      update B⁻¹ via Sherman-Morrison-Woodbury
    A rank-one update to a matrix inverse.

  • Interior-point Newton step:
      solve KKT system [H  Aᵀ; A  0] [Δx; Δλ] = [-r_dual; -r_prim]
    Requires specialized symmetric indefinite factorization (LDLᵀ
    with pivoting).

Every one of these is a linear algebra problem under the hood.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. OPTIMIZATION AND LEAST SQUARES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Least squares is a classic optimization problem with deep connections to Linear Algebra. Given an overdetermined system A x ≈ b, we seek the vector x that minimises the sum of squared residuals, i.e., minₓ ||A x − b||². This problem arises in data fitting, regression, and signal processing. The solution can be found by solving the normal equations Aᵀ A x = Aᵀ b, which is a linear system. Numerically, QR decomposition or SVD are preferred for stability. The least‑squares problem is a prime example of how optimisation and Linear Algebra intertwine: the objective is quadratic, the gradient leads to a linear system, and matrix factorisations provide robust solutions. Understanding least squares is essential for anyone working with data, as it is the basis for linear regression and many other modelling techniques.

Least Squares is one of the most important optimization problems.

Suppose we have:

  A x ≈ b

We want to find the vector x that minimizes the squared error:

  minₓ ||A x - b||²

This is an optimization problem.

The resulting normal equations are:

  Aᵀ A x = Aᵀ b

QR Decomposition and SVD can provide numerically better approaches for solving least-squares problems.

────────────────────────────────────────────────────────────────────────────────

Derivation of the normal equations

Expand the objective:

  f(x) = ||A x - b||² = (A x - b)ᵀ(A x - b)
       = xᵀ Aᵀ A x - 2 bᵀ A x + bᵀ b

Gradient:

  ∇f(x) = 2 Aᵀ A x - 2 Aᵀ b = 2 Aᵀ(A x - b)

Setting to zero:

  Aᵀ A x = Aᵀ b

Hessian:

  ∇²f(x) = 2 Aᵀ A

Since AᵀA is positive semidefinite, f is convex. If A has full column
rank, AᵀA is positive definite and the solution is unique:

  x* = (AᵀA)⁻¹ Aᵀ b

────────────────────────────────────────────────────────────────────────────────

Numerical stability: why QR is preferred

Forming AᵀA squares the condition number:

  cond(AᵀA) = cond(A)²

For A with cond(A) = 10⁶, AᵀA has cond(AᵀA) = 10¹², losing 12 digits
in double precision (which has about 16). The QR approach:

  A = Q R (thin)
  R x̂ = Qᵀ b

has effective condition number cond(A) = 10⁶, losing only 6 digits.
This is why every serious numerical linear algebra library uses QR (or
SVD) for least squares.

────────────────────────────────────────────────────────────────────────────────

Regularized least squares

When AᵀA is ill-conditioned or rank-deficient, adding a small
regularization term helps:

  minimize ||A x - b||² + λ ||x||²

Normal equations:

  (AᵀA + λ I) x = Aᵀ b

This is ridge regression (also called Tikhonov regularization). The
added λ I makes the matrix positive definite and well-conditioned.
The solution biases toward smaller x (shrinkage) at the cost of a
larger residual; the balance is controlled by λ.

For sparse solutions, use L1 regularization:

  minimize ||A x - b||² + λ ||x||₁

This is the lasso, which does not have a closed form but can be solved
by coordinate descent, proximal gradient, or specialized algorithms.

────────────────────────────────────────────────────────────────────────────────

Weighted least squares

If the observations have different uncertainties, minimize:

  minimize Σᵢ wᵢ (aᵢᵀ x - bᵢ)²

with weights wᵢ ≥ 0 (larger for more reliable observations). This
becomes:

  min ||W^{1/2} (A x - b)||²

Normal equations:

  Aᵀ W A x = Aᵀ W b

This is the basis of weighted regression in statistics, where weights
often reflect inverse variances of the measurements.

────────────────────────────────────────────────────────────────────────────────

Nonlinear least squares

When the model is nonlinear in parameters (e.g., fitting an
exponential to data), the objective becomes:

  minimize ½ Σᵢ rᵢ(x)²

where r is a nonlinear residual function. Algorithms:

  • Gauss-Newton:  linearize r(x) at the current point; solve a linear
    least-squares subproblem for the step
  • Levenberg-Marquardt:  add damping to Gauss-Newton for robustness
  • Each step solves a linear system or least-squares problem
    (often via QR)

The connection: nonlinear least squares is a sequence of linear least
squares problems. All the numerical linear algebra machinery (QR, SVD)
applies at each step.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. OPTIMIZATION IN MACHINE LEARNING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Optimization is the engine that drives machine learning. During training, we define a loss function that measures the discrepancy between the model's predictions and the true labels. The goal is to find the model parameters that minimise this loss. This is typically done using gradient‑based methods, especially stochastic gradient descent (SGD) and its variants. The loss function is often non‑convex and high‑dimensional, making optimisation challenging. However, the sheer scale of modern models (with millions of parameters) requires efficient algorithms that can handle large datasets. The interplay between optimisation and linear algebra is evident here: gradients are computed using matrix multiplications (backpropagation), and parameter updates are vector operations. Thus, a solid understanding of optimisation is crucial for designing, training, and interpreting machine learning models.

Optimization is one of the foundations of Machine Learning.

A machine-learning model makes predictions, compares them with the correct answers, and calculates an error called a loss function.

Example:

  L(θ)

represents the loss depending on model parameters θ.

The goal is:

  minₓ L(θ)

The optimization algorithm changes the model parameters so that the loss becomes smaller.

Gradient Descent is one of the most commonly used methods.

────────────────────────────────────────────────────────────────────────────────

Example: Neural Network Optimization

Suppose a neural network has parameters:

  θ = [w₁]
      [w₂]
      [w₃]

The network produces a prediction, and a loss function measures the error:

  L(θ)

The gradient is:

  ∇L(θ)

The parameters are updated using:

  θ_new = θ_old - α ∇L(θ_old)

This process is repeated many times during training.

Therefore, optimization is one of the mathematical foundations behind modern machine learning.

────────────────────────────────────────────────────────────────────────────────

The full training pipeline

  1. Forward pass:  compute predictions ŷ = model(x; θ)
  2. Loss:          compute L(θ) = (1/N) Σᵢ ℓ(ŷᵢ, yᵢ)
  3. Backward pass: compute ∇L(θ) via backpropagation
  4. Update:        θ ← θ - α · update_rule(∇L(θ))
  5. Repeat for many epochs

Steps 1-3 are essentially a series of matrix multiplications (for
neural networks, forward/backward propagation is repeated matrix
multiplication). Step 4 is a vector operation. This is why deep
learning is sometimes described as "large-scale matrix multiplication
with an optimization loop".

────────────────────────────────────────────────────────────────────────────────

Loss functions and their properties

  • Mean squared error (regression):
      ℓ(ŷ, y) = ½ (ŷ - y)²
    Convex in ŷ, quadratic. Gradient is linear.

  • Cross-entropy (classification):
      ℓ(ŷ, y) = -y log ŷ - (1-y) log(1-ŷ)
    Convex in ŷ for logistic output, smooth. Standard for binary
    classification.

  • Hinge loss (SVM):
      ℓ(ŷ, y) = max(0, 1 - y ŷ)
    Non-smooth at 1 - y ŷ = 0. Convex in ŷ.

  • Huber loss:
    Quadratic for small errors, linear for large. Robust to outliers.

The loss is usually a sum or average of per-sample losses, giving a
decomposable objective that SGD can exploit.

────────────────────────────────────────────────────────────────────────────────

Stochastic gradient descent (SGD)

For a loss of the form:

  L(θ) = (1/N) Σᵢ ℓ(θ; xᵢ, yᵢ)

The full gradient costs O(N) per step. SGD uses a mini-batch B:

  ∇L_B(θ) = (1/|B|) Σᵢ∈B ∇ℓ(θ; xᵢ, yᵢ)

which costs O(|B|). In expectation, ∇L_B approximates ∇L, and the
noise acts as an implicit regularizer.

The per-step variance of the gradient decreases as |B| grows:

  Var(∇L_B) ∝ 1 / |B|

Typical batch sizes: 32 to 512 for small models; 1024 to 8192 for
large models with distributed training. Larger batches give a cleaner
gradient but fewer updates per epoch.

────────────────────────────────────────────────────────────────────────────────

Variants of gradient descent

  • SGD (vanilla):       θ ← θ - α g
  • Momentum:            v ← β v + g;  θ ← θ - α v
  • Nesterov momentum:   compute gradient at θ - α β v (lookahead)
  • Adagrad:             per-parameter step scaled by 1/√(Σ g²)
  • RMSprop:             Adagrad with exponential decay of Σ g²
  • Adam:                combines momentum and RMSprop (most common)

The update rule for Adam (the most popular):

  m ← β₁ m + (1 - β₁) g
  v ← β₂ v + (1 - β₂) g²
  m̂ = m / (1 - β₁ᵏ)       (bias correction)
  v̂ = v / (1 - β₂ᵏ)
  θ ← θ - α m̂ / (√v̂ + ε)

Typical hyperparameters: α ≈ 10⁻³, β₁ = 0.9, β₂ = 0.999, ε = 10⁻⁸.

The key ideas:

  • Momentum smooths the trajectory (helps escape shallow local minima)
  • Per-parameter scaling (from v) adapts the step size to each
    coordinate's gradient history (helps with varying scales)
  • Bias correction ensures the estimates are unbiased early in training

────────────────────────────────────────────────────────────────────────────────

Why SGD works on non-convex problems

The loss in deep learning is highly non-convex, with many local
minima and saddle points. Yet SGD finds good solutions in practice.
Some reasons often cited:

  • High-dimensional landscapes: most critical points are saddle points,
    not local minima. SGD's noise helps escape saddles.
  • Overparameterization: networks with more parameters than data have
    many global minima; finding any of them gives similar performance.
  • Implicit regularization: SGD's noise biases toward "flat" minima
    that generalize better.
  • Stochasticity: noise lets the iteration jump over barriers that
    would trap a deterministic method.

This is still an active research area. The practical lesson: non-convex
optimization is not hopeless; it depends heavily on the loss landscape.

────────────────────────────────────────────────────────────────────────────────

Regularization

In machine learning, the loss is usually augmented with a regularizer:

  L_reg(θ) = L(θ) + λ ||θ||²       (L2 / weight decay)
  L_reg(θ) = L(θ) + λ ||θ||₁       (L1 / sparsity)
  L_reg(θ) = L(θ) + λ ||θ||²       (ridge)
  L_reg(θ) = L(θ) + λ ||θ||₁       (lasso)

The regularizer penalizes large parameters, preventing overfitting.
The gradient of ||θ||² is 2θ, adding a "weight decay" term to the
gradient:

  θ ← θ - α (∇L(θ) + 2λ θ)
     = (1 - 2αλ) θ - α ∇L(θ)

So each step shrinks θ toward zero, which is exactly why this is
called weight decay.

For L1 regularization, the gradient is non-smooth at zero; subgradient
methods or proximal algorithms (e.g., ISTA, FISTA) handle it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. OPTIMIZATION IN COMPUTER SCIENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Optimisation appears across many subfields of Computer Science. In artificial intelligence, we optimise model parameters to improve prediction accuracy. In computer graphics, we optimise rendering parameters for visual quality and performance. In networking, we optimise routing and bandwidth allocation. In algorithms, we design methods that minimise time and space complexity. In databases, query optimisation finds the most efficient execution plan. Even in software engineering, performance tuning is a form of optimisation. The mathematical techniques vary, but they all share the goal of finding the best solution under given constraints. The widespread use of optimisation in CS underscores its importance and justifies the deep study of both its theory and its practical algorithms.

Optimization appears in many areas of Computer Science.

  • Artificial Intelligence: Finding model parameters that minimize prediction error
  • Machine Learning: Training models using optimization algorithms
  • Computer Graphics: Finding efficient transformations and rendering parameters
  • Networking: Optimizing routing and resource allocation
  • Databases: Optimizing query execution plans
  • Algorithms: Finding solutions that minimize time or memory usage
  • Robotics: Finding efficient paths and movements
  • Scheduling: Assigning tasks while minimizing time or cost

────────────────────────────────────────────────────────────────────────────────

Discrete vs continuous optimization in CS

  Discrete optimization (combinatorial optimization):
    • Variables take discrete values (integers, permutations, sets)
    • Examples: traveling salesman, knapsack, scheduling, graph coloring
    • Typically solved by dynamic programming, branch-and-bound,
      approximation algorithms, heuristics (greedy, local search)
    • Often NP-hard in general; approximable within a factor in many
      important cases

  Continuous optimization:
    • Variables take real values
    • Examples: neural network training, signal reconstruction, control
    • Typically solved by gradient-based, interior-point, or
      trust-region methods
    • Often polynomial-time for convex problems

Many real problems have both discrete and continuous aspects
(mixed-integer nonlinear programming), requiring specialized solvers.

────────────────────────────────────────────────────────────────────────────────

Interesting facts

  • The traveling salesman problem (TSP) is NP-hard, but Euclidean TSP
    in the plane admits a polynomial-time approximation scheme.
  • Linear programming is polynomial-time (Khachiyan 1979, Karmarkar
    1984), surprising because the simplex method is exponential in the
    worst case.
  • Maximum flow can be solved in polynomial time; the closely related
    maximum cut is NP-hard.
  • Convex optimization is tractable; non-convex optimization is
    generally NP-hard.

The boundary between tractable and intractable problems in
optimization is subtle and depends on the exact problem structure.

────────────────────────────────────────────────────────────────────────────────

A selection of classic algorithms

  • Dijkstra (shortest paths):      greedy, polynomial time
  • Bellman-Ford:                    dynamic programming
  • Kruskal / Prim (spanning tree):  greedy
  • Ford-Fulkerson (max flow):       augmenting paths
  • Karmarkar (LP):                  interior-point, polynomial
  • Hungarian (assignment):          O(n³), polynomial
  • Dynamic programming for TSP:     O(n² 2ⁿ), exponential but exact
  • Christofides (TSP approx):       1.5-approximation, polynomial

The distinction between exact and approximation algorithms is central
to combinatorial optimization.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. OPTIMIZATION IN REAL-WORLD PROBLEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Real‑world optimization problems are everywhere. A delivery company needs to route its vehicles to minimise fuel and time while meeting delivery windows. An airline must schedule crews and aircraft to minimise costs and delays. A factory needs to decide production quantities to maximise profit given limited resources. These problems are often modelled as linear or integer programs and solved using optimisation software. The process involves defining variables, formulating the objective and constraints, and then applying numerical methods. The solutions can lead to significant cost savings, improved efficiency, and better resource utilisation. The ability to recognise and formulate such problems is a valuable skill, and the mathematical tools provided by Linear Algebra are essential for their solution.

Consider a delivery company.

The company has several warehouses and customers.

It wants to determine:
  • Which vehicle should deliver each package?
  • Which route should each vehicle take?
  • How much fuel will be used?
  • How can delivery time be minimized?

This can be modeled as an optimization problem.

The objective might be:

  Minimize total delivery cost

while satisfying constraints such as:
  • Vehicle capacity
  • Delivery deadlines
  • Available vehicles

This demonstrates how mathematical optimization can solve practical problems.

────────────────────────────────────────────────────────────────────────────────

The modeling process

  1. Identify the decision variables
     • What choices are you making?
     • Are they continuous, integer, binary?

  2. Define the objective function
     • What are you optimizing for?
     • Minimize cost, maximize profit, minimize error?

  3. State the constraints
     • What limits exist?
     • Physical, economic, policy?

  4. Choose a formulation
     • Linear? Quadratic? Nonlinear?
     • Convex? Integer?

  5. Select a solver
     • LP → simplex, interior-point
     • QP → interior-point, active-set
     • MIP → branch-and-bound with cutting planes
     • NLP → SQP, interior-point, trust-region

  6. Solve and analyze
     • Check optimality and residuals
     • Examine dual variables (shadow prices)
     • Validate the solution in the real context

────────────────────────────────────────────────────────────────────────────────

A worked modeling example

A factory makes two products (A and B). Each product uses two
resources (labor and raw material) and generates profit:

  • Product A:  3 units of labor, 1 unit of material, $40 profit
  • Product B:  2 units of labor, 3 units of material, $30 profit

Available resources:

  • 100 units of labor per week
  • 90 units of material per week

Decision variables:

  x = number of units of A produced
  y = number of units of B produced

Objective:

  maximize 40x + 30y

Constraints:

  3x + 2y ≤ 100        (labor)
  x + 3y ≤ 90          (material)
  x ≥ 0, y ≥ 0         (non-negativity)
  x, y integers        (cannot produce fractions)

This is an integer linear programming problem. Dropping the integer
constraint gives the LP relaxation; solving it gives the LP optimum,
which provides an upper bound on the IP optimum.

If the LP optimum is integer, it is the IP optimum. Otherwise, use
branch-and-bound.

────────────────────────────────────────────────────────────────────────────────

A note on scaling

Real optimization problems often have variables in different ranges
(units vs. thousands of units, dollars vs. millions of dollars).
Poorly scaled problems are harder to solve: gradients vary by orders
of magnitude, solvers struggle to choose step sizes, and constraint
tolerances become meaningless.

Best practices for scaling:

  • Normalize continuous variables to [-1, 1] or [0, 1]
  • Use appropriate units (thousands, millions) so numbers are O(1)
  • Scale the objective so its optimum value is O(1)
  • Re-scale constraints so their right-hand sides are O(1)

Solver performance can improve dramatically with good scaling.

────────────────────────────────────────────────────────────────────────────────

Common real-world problem types

  Problem type               Typical model         Typical solver
  ─────────────────────────────────────────────────────────────────────
  Production planning        LP or MIP              simplex, MIP solver
  Portfolio optimization     QP (convex)            interior-point
  Crew scheduling            MIP                    branch-and-bound
  Network flow               LP (specialized)       network simplex
  Vehicle routing            MIP + TSP              heuristics + MIP
  Parameter estimation       Nonlinear LS           Levenberg-Marquardt
  Machine learning           Convex or non-convex   gradient-based
  Control                    QP or NLP              SQP, interior-point
  Supply chain               LP or MIP              commercial solvers

The choice of model depends on whether the problem is linear vs.
nonlinear, integer vs. continuous, convex vs. non-convex, and small
vs. large.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. COMMON OPTIMIZATION ALGORITHMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A variety of optimisation algorithms exist, each suited to different problem classes. Gradient descent and its stochastic variants are the default for large‑scale machine learning. Newton's method converges quadratically but requires the Hessian, making it costly. Conjugate gradient works well for quadratic problems and uses only gradient information. For constrained problems, interior‑point methods and active‑set methods are popular. In linear programming, the simplex method is classic and still widely used, while interior‑point methods are competitive for large problems. Understanding the strengths and weaknesses of these algorithms is key to selecting the right one. The choice often involves trade‑offs between speed, accuracy, robustness, and ease of implementation.

Some important optimization methods include:

  • Gradient Descent
  • Stochastic Gradient Descent
  • Newton's Method
  • Coordinate Descent
  • Conjugate Gradient
  • Lagrange Multipliers
  • Linear Programming
  • Quadratic Programming
  • Interior-Point Methods
  • Sequential Quadratic Programming

Each method is designed for particular types of optimization problems.

────────────────────────────────────────────────────────────────────────────────

Algorithm-by-algorithm notes

  Gradient Descent
    Cost per iter:  O(n) for gradient + O(n) for update
    Convergence:    linear for strongly convex, sublinear in general
    Best for:       large n, smooth objectives, first-order info only

  Stochastic Gradient Descent
    Cost per iter:  O(batch · n) where batch is mini-batch size
    Convergence:    to a neighborhood; the size depends on step size
    Best for:       large data, online learning, deep learning

  Newton's Method
    Cost per iter:  O(n³) to solve H p = -g (or O(n²) per iteration
                    with quasi-Newton update)
    Convergence:    quadratic near solution, with line search: global
                    convergence for convex
    Best for:       small-to-medium n, smooth problems, when Hessian
                    is available and cheap

  Quasi-Newton (BFGS, L-BFGS)
    Cost per iter:  O(n²) for BFGS, O(n) for L-BFGS (limited memory)
    Convergence:    superlinear
    Best for:       medium to large n, smooth problems, no Hessian

  Conjugate Gradient (for optimization)
    Cost per iter:  O(n) for gradient + O(n) for direction update
    Convergence:    superlinear for quadratic, fast for well-conditioned
    Best for:       very large n, smooth problems, uses memory O(n)

  Coordinate Descent
    Cost per iter:  O(n) if each coordinate update is O(1)
    Convergence:    linear, sometimes faster than GD for certain problems
    Best for:       separable objectives, L1 regularization (lasso),
                    when coordinate-wise updates are easy

  Interior-Point Methods
    Cost per iter:  O(n³) for dense KKT solve
    Convergence:    polynomial, typically 20-60 iterations for LP/QP
    Best for:       constrained problems, LP, QP, especially when
                    constraint count is large

  Sequential Quadratic Programming (SQP)
    Cost per iter:  O(n³) for QP subproblem
    Convergence:    quadratic near solution
    Best for:       nonlinear constrained problems

  Active-Set Methods
    Cost per iter:  depends on active set; typically O(n³)
    Convergence:    finite (for QP) if set stabilizes
    Best for:       small to medium QP, especially with warm starts

────────────────────────────────────────────────────────────────────────────────

How to choose

  If the problem is:
    • Smooth, unconstrained, small n:      Newton
    • Smooth, unconstrained, large n:      L-BFGS, CG, gradient descent
    • Convex, constrained, LP:             simplex or interior-point
    • Convex, constrained, QP:             interior-point or active-set
    • Non-convex, smooth, unconstrained:   L-BFGS with multistart
    • Non-convex, constrained:             SQP or penalty methods
    • Deep learning:                       SGD with Adam/RMSprop
    • Integer variables:                   branch-and-bound

The choice also depends on what software is available and what the
practitioners are familiar with. In production, most people use
established solvers (IPOPT, CPLEX, Gurobi, scipy.optimize) rather than
implementing algorithms from scratch.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. GRADIENT DESCENT VS. NEWTON'S METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Gradient descent and Newton's method are two classic optimisation algorithms. Gradient descent uses only first‑order information (the gradient) to decide the descent direction; it is simple and cheap per iteration but can converge slowly, especially for ill‑conditioned problems. Newton's method uses second‑order information (the Hessian) to compute a step that directly aims for the stationary point; it converges much faster near the solution but is expensive to compute and requires solving a linear system at each step. The choice between them depends on the problem size and the cost of computing the Hessian. In practice, quasi‑Newton methods (like BFGS) approximate the Hessian, striking a balance between convergence speed and computational cost. Understanding this trade‑off helps in selecting an appropriate method for a given task.

Gradient Descent uses first-order information:

  xₖ₊₁ = xₖ - α ∇f(xₖ)

Newton's Method uses both first- and second-order information:

  xₖ₊₁ = xₖ - H(xₖ)⁻¹ ∇f(xₖ)

where H(xₖ) is the Hessian matrix.

Newton's Method can converge very quickly near a solution, but calculating and inverting the Hessian can be computationally expensive for large problems.

────────────────────────────────────────────────────────────────────────────────

Cost comparison

  Method              Cost per iteration    Convergence rate
  ─────────────────────────────────────────────────────────────────────
  Gradient descent    O(n)                  linear (O(1/k) convex)
  Newton              O(n³)                 quadratic near solution
  Quasi-Newton BFGS   O(n²)                 superlinear
  L-BFGS              O(m n) (m ~ 10)       superlinear
  Conjugate gradient  O(n)                  superlinear for quadratic

For small n (say < 1000), Newton is usually the fastest.
For medium n (1000 to 10⁵), quasi-Newton or L-BFGS is preferred.
For very large n (10⁵ to 10⁹, as in deep learning), gradient-based
methods are the only feasible option.

────────────────────────────────────────────────────────────────────────────────

The geometric intuition

Gradient descent takes steps perpendicular to the level sets. For a
well-conditioned quadratic (level sets are circles), this works
perfectly. For an ill-conditioned quadratic (level sets are ellipses),
gradient descent zigzags across the long axis and makes little
progress along it.

Newton's method pre-multiplies by H⁻¹, which is a linear change of
coordinates that maps the ellipses back to circles. In these
coordinates, the negative gradient points directly to the minimum.
That is why Newton's method converges in one step for a quadratic.

Newton's step also has a second interpretation: it is the exact
minimizer of the local quadratic model:

  f(x + p) ≈ f(x) + ∇f(x)ᵀ p + ½ pᵀ H(x) p

Minimizing this quadratic over p gives p = -H(x)⁻¹ ∇f(x). So Newton's
method uses a local model that captures curvature, which is why it
approaches the optimum faster than gradient descent.

────────────────────────────────────────────────────────────────────────────────

Damped Newton's method

In practice, full Newton steps can overshoot, especially when far from
the solution. Damped Newton adds a line search:

  p = -H(x)⁻¹ ∇f(x)
  α = argmin_α f(x + α p)      (line search)
  x ← x + α p

This preserves the quadratic convergence near the solution while
ensuring monotone decrease far from it. Most practical Newton-type
methods use some form of damping.

────────────────────────────────────────────────────────────────────────────────

Quasi-Newton methods (BFGS)

BFGS approximates the Hessian (or its inverse) using only gradient
information from successive iterations. The approximate inverse
Hessian Bₖ is updated:

  sₖ = xₖ₊₁ - xₖ
  yₖ = gₖ₊₁ - gₖ
  Bₖ₊₁ = Bₖ + (yₖᵀyₖ / yₖᵀsₖ) ... (BFGS update formula)

The key property: Bₖ₊₁ satisfies the secant condition Bₖ₊₁ yₖ = sₖ,
meaning it "remembers" the effect of the last step. Over successive
iterations, Bₖ approaches the true inverse Hessian, giving Newton-like
convergence without the Hessian cost.

L-BFGS (limited-memory BFGS) stores only the last m updates (typically
m = 5 to 20), so the memory and cost per iteration are O(mn). This
makes it practical for very large problems.

────────────────────────────────────────────────────────────────────────────────

Trust-region methods

An alternative to line search: at each step, define a trust region
around xₖ (often a ball of radius Δₖ) and minimize a quadratic model
within it. If the model predicts the objective well within the trust
region, expand the region; if not, shrink it.

Trust-region methods are more robust than line search when the
quadratic model is poor (typical for nonlinear problems far from the
solution), at the cost of solving a small subproblem at each step. They
are the default choice in many modern nonlinear solvers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. OPTIMIZATION AND NUMERICAL LINEAR ALGEBRA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Numerical Linear Algebra and optimization are deeply intertwined. Optimization algorithms frequently rely on linear algebra operations: matrix‑vector products for gradients, matrix factorisations for solving Newton systems, and eigenvalue computations for curvature analysis. Efficient implementation of these operations is critical for large‑scale problems. For example, Newton's method requires solving H(x) p = −∇f(x), which is a linear system. Direct solvers use LU or Cholesky factorisations, while iterative solvers may use conjugate gradient. In addition, many optimisation algorithms are designed to exploit sparsity, which is a concern shared with numerical linear algebra. The synergy between the two fields is evident in modern software libraries, which provide optimised linear algebra routines for optimisation tasks. A strong foundation in both areas is essential for advanced computational work.

Optimization and Numerical Linear Algebra are closely connected.

Optimization algorithms frequently require:
  • Matrix multiplication
  • Matrix-vector multiplication
  • Solving linear systems
  • Matrix factorizations
  • Eigenvalue calculations
  • Gradient calculations
  • Hessian calculations

For example, Newton's Method requires solving a system involving the Hessian:

  H(xₖ) pₖ = -∇f(xₖ)

Numerical Linear Algebra provides the computational tools needed to solve this efficiently.

────────────────────────────────────────────────────────────────────────────────

The specific dependencies

  Optimization step                    Linear algebra operation
  ───────────────────────────────────────────────────────────────────────
  Compute gradient ∇f(x)                Matrix-vector product
  Compute Hessian ∇²f(x)                Matrix assembly (or approximation)
  Newton step H⁻¹ g                     LU, Cholesky, or LDLᵀ solve
  Preconditioned gradient               Sparse triangular solve
  Trust-region subproblem               Eigendecomposition or SVD
  KKT system solve                      Symmetric indefinite factorization
  Interior-point Newton step            Factorization of [H Aᵀ; A 0]
  CG iteration                          One matrix-vector product
  Hessian-vector product Hv             Forward-mode AD (no full H)
  Step size line search                 One-dimensional optimization

Almost every optimization iteration involves solving or multiplying by
a matrix. The efficiency of these operations directly determines the
overall efficiency of the optimization.

────────────────────────────────────────────────────────────────────────────────

Sparsity in optimization

Many optimization problems produce sparse Hessians (finite element
methods, PDE-constrained optimization, network problems). Exploiting
this sparsity is crucial:

  • Sparse Newton:  factorize the sparse Hessian (LU or Cholesky with
    sparse ordering)
  • Truncated Newton: use CG to solve H p = -g, exploiting that H is
    sparse (each iteration is O(nnz))
  • Inexact Newton:  solve the linear system approximately, using
    error in the step to control overall accuracy

The idea is that solving the linear system approximately is often good
enough, especially early in the optimization when the current iterate
is far from the solution. This is why truncated Newton with CG is
standard for large-scale optimization.

────────────────────────────────────────────────────────────────────────────────

A worked example

Consider a large logistic regression problem with n = 10⁶ features
and m = 10⁷ samples. The objective is:

  minimize f(w) = (1/m) Σᵢ log(1 + exp(-yᵢ xᵢᵀ w)) + λ/2 ||w||²

Gradient computation:  O(m n) (matrix-vector product)
Hessian:  n × n = 10¹² entries (infeasible to store)

Methods:

  • L-BFGS:   O(mn) per iteration, superlinear convergence
  • SGD:      O(batch · n) per iteration, linear convergence (slower)
  • Newton-CG: O(k · mn) per iteration for CG with k iterations,
               quadratic convergence
  • Coordinate descent:  O(mn) per epoch (sweeping through features)

The choice depends on the data size, hardware, and desired accuracy.
L-BFGS is a standard choice for problems of this size.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. IMPORTANT OPTIMIZATION CONCEPTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Mastering optimisation requires familiarity with a core set of concepts: the objective function, the distinction between maxima and minima, local vs. global optima, and the role of derivatives and gradients. The Hessian provides curvature information. Constrained optimisation introduces feasible regions and Lagrange multipliers. Linear programming, integer programming, and nonlinear programming are major subfields, each with its own methods. Additionally, understanding how optimisation connects to Linear Algebrthrough quadratic forms, normal equations, and matrix factorisationis crucial. These concepts form the foundation for both theoretical analysis and practical algorithm design. Whether you are developing new optimisation algorithms or applying existing ones, a solid grasp of these ideas is indispensable.

When studying Optimization, it is important to understand:

  • Objective Function
  • Maximum and Minimum
  • Local and Global Optima
  • Gradient
  • Hessian
  • Gradient Descent
  • Learning Rate
  • Convex Optimization
  • Constrained Optimization
  • Lagrange Multipliers
  • Linear Programming
  • Nonlinear Optimization
  • Least Squares
  • Numerical Optimization
  • Optimization in Machine Learning

────────────────────────────────────────────────────────────────────────────────

The extended concept map

  Optimization problem
  ├── Objective function f(x)
  │   ├── Linear / quadratic / nonlinear
  │   ├── Convex / non-convex
  │   └── Smooth / non-smooth
  ├── Variables x
  │   ├── Continuous / integer
  │   ├── Free / bounded
  │   └── Few / many (high-dimensional)
  ├── Constraints
  │   ├── Equality h(x) = 0
  │   ├── Inequality g(x) ≤ 0
  │   └── Convex / non-convex
  ├── Optimality conditions
  │   ├── First-order:  ∇f(x*) = 0 (unconstrained)
  │   ├── Second-order: Hessian sign (for classification)
  │   ├── Lagrange multipliers (equality constraints)
  │   └── KKT (general constraints)
  ├── Optimality certificates
  │   ├── Primal-dual gap
  │   ├── Complementary slackness
  │   └── KKT satisfaction
  └── Algorithms
      ├── Gradient-based (GD, SGD, Newton, BFGS)
      ├── Constrained (SQP, interior-point, penalty)
      ├── Combinatorial (simplex, branch-and-bound, DP)
      └── Derivative-free (Nelder-Mead, genetic, annealing)

The structure is hierarchical: the problem's properties (convexity,
constraint type, dimensionality) determine the appropriate optimality
conditions and algorithms.

────────────────────────────────────────────────────────────────────────────────

A summary of the optimality conditions

  Unconstrained, differentiable, interior point:
    ∇f(x*) = 0
    plus:  ∇²f(x*) positive semidefinite for a minimum

  Equality constraints h(x) = 0:
    ∇f(x*) = -Σⱼ λⱼ ∇hⱼ(x*)    (for some λ)
    plus:  second-order condition on the constrained Hessian

  Inequality constraints g(x) ≤ 0:
    KKT:
      ∇f(x*) + Σᵢ μᵢ ∇gᵢ(x*) + Σⱼ λⱼ ∇hⱼ(x*) = 0
      μᵢ ≥ 0
      gᵢ(x*) ≤ 0, hⱼ(x*) = 0
      μᵢ gᵢ(x*) = 0 for all i

  Convex problem with convex constraints:
    KKT is both necessary AND sufficient

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. COMMON PITFALLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A small set of mistakes recur constantly in optimization practice. Knowing them in advance saves debugging.

  1. Mis-scaled variables or objective

     If x₁ is in meters and x₂ is in micrometers, gradients have wildly
     different magnitudes and the optimizer struggles. Normalize.

  2. Using gradient descent on ill-conditioned problems

     Gradient descent zigzags on elongated level sets. Use Newton,
     quasi-Newton, or preconditioning when L/m > 1000.

  3. Forgetting the sign of maximization vs. minimization

     Many solvers minimize; negate the objective for maximization.
     Constraint signs flip too. Forgetting this gives the wrong sign
     of the solution.

  4. Assuming convexity

     "It's optimization, so it must have a global minimum" only true
     if the problem is convex. Non-convex problems can have many local
     minima and are sensitive to initialization.

  5. Ignoring the KKT conditions

     For constrained problems, verify that the solution satisfies KKT.
     A "solution" that violates KKT (e.g., a multiplier with wrong
     sign) is not optimal.

  6. Using the wrong tolerance

     A tolerance of 10⁻⁶ means different things for objectives of scale
     1 vs 10⁶. Use relative tolerance. Also: gradient tolerance and
     step tolerance have different units and can behave differently.

  7. Too large a learning rate

     In gradient descent, α > 2/L (where L is the Lipschitz constant)
     causes divergence. If the loss increases, halve α.

  8. Too small a learning rate

     If the loss decreases but slowly, α may be too small. Try 3× or
     10× α before assuming the problem is bad.

  9. Not using a line search

     In Newton or quasi-Newton, a full step can overshoot. Line search
     (Armijo, Wolfe) prevents this and is cheap.

  10. Computing the Hessian for large problems

      For n > 1000, forming the Hessian costs O(n²) memory and O(n³)
      per step. Use L-BFGS or Hessian-vector products instead.

  11. Trusting the output of a solver without verification

      Check the gradient norm, KKT residual, and feasibility of the
      solution. A solver that reports "converged" can still be far
      from optimal if the tolerance was loose or the problem was
      badly scaled.

  12. Treating non-convex problems as hopeless

      Non-convex is not synonymous with intractable. Many non-convex
      problems (including deep learning) are solved well in practice
      by local search. Random restarts and initialization strategies
      help.

  13. Confusing dual variables with original variables

      The dual solution gives shadow prices, not the primal decision
      variables. Both are useful, but only the primal x is the answer
      to "what should I do?"

  14. Ignoring sparsity

      In constrained optimization with many constraints, the Jacobian
      of constraints may be sparse. Exploiting sparsity can give
      orders-of-magnitude speedups.

  15. Wrong constraint types

      An equality constraint h(x) = 0 is not the same as two inequality
      constraints h(x) ≤ 0 and -h(x) ≤ 0. The KKT conditions differ,
      and the second formulation is degenerate (constraint qualification
      fails at the boundary).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In summary, Optimization is the study of finding the best possible solution to a problem by minimizing or maximizing an objective function.

The basic form is:

  minₓ f(x)

or:

  maxₓ f(x)

Optimization can be:
  • Unconstrained or constrained
  • Linear or nonlinear
  • Convex or non-convex
  • Continuous or discrete

Important mathematical tools include:

  • Gradient:         ∇f(x)
  • Hessian:          H(x)
  • Gradient Descent: xₖ₊₁ = xₖ - α ∇f(xₖ)
  • Newton's Method:  xₖ₊₁ = xₖ - H(xₖ)⁻¹ ∇f(xₖ)
  • Lagrange Multipliers: ℒ = f + Σ λⱼ hⱼ
  • KKT Conditions:   stationarity + primal/dual feasibility + complementarity
  • Linear Programming: maximize linear objective with linear constraints
  • Least Squares: minₓ ||A x - b||²

Key Relationships to Linear Algebra:

  • Quadratic functions use matrices: f(x) = ½ xᵀ A x - bᵀ x + c
  • Gradient: ∇f(x) = A x - b
  • Hessian: ∇²f(x) = A
  • Normal equations: Aᵀ A x = Aᵀ b
  • KKT system: solves a linear system for each Newton step

Key Subfields:

  Linear Programming:     linear objective + linear constraints
                          solved by simplex or interior-point
  Integer Programming:    some variables integer; branch-and-bound
  Quadratic Programming:  quadratic objective + linear constraints
                          convex case has unique global optimum
  Nonlinear Programming:  general nonlinear objective/constraints
                          KKT conditions; SQP or interior-point
  Convex Optimization:    tractable; local = global

Key Inequalities:

  • Weak duality (LP):   cᵀ x ≤ bᵀ y for primal/dual feasible
  • Strong duality:      primal opt = dual opt under Slater's condition
  • First-order optimality:  ∇f(x*) = 0 (unconstrained, interior)
  • Second-order:        H(x*) positive definite for local min
  • KKT:                 ∇f + Σ μᵢ ∇gᵢ + Σ λⱼ ∇hⱼ = 0, μᵢ ≥ 0, μᵢ gᵢ = 0

The key idea to remember:

  Optimization is the process of finding the best possible solution while minimizing or maximizing a chosen objective, often subject to specific constraints.

In Linear Algebra and Computer Science, optimization is especially important because it connects vectors, matrices, derivatives, numerical methods, machine learning, artificial intelligence, data science, engineering, and real-world decision-making.
  `,
  examples: [
    "Objective function: f(x) = x² - 4x + 5 → min at x = 2, f(2) = 1",
    "Derivative: f'(x) = 2x - 4, set to 0 → x = 2",
    "Second derivative test: f''(x) = 2 > 0 → minimum",
    "Multivariable: f(x,y) = x² + y² → min at (0,0)",
    "Gradient: ∇f = [∂f/∂x, ∂f/∂y]ᵀ",
    "Gradient Descent: xₖ₊₁ = xₖ - α ∇f(xₖ)",
    "Learning rate α controls step size",
    "Convex function: f(x) = x² has global minimum at x = 0",
    "Quadratic: f(x) = ½ xᵀ A x - bᵀ x + c",
    "Hessian: H = [[∂²f/∂x², ∂²f/∂x∂y],[∂²f/∂y∂x, ∂²f/∂y²]]",
    "Lagrange multipliers: ℒ = f + λ(g - c)",
    "Example: min x²+y² subject to x+y=10 → (5,5), min=50",
    "Linear programming: maximize Z = 3x + 2y with constraints",
    "Least squares: minₓ ||A x - b||²",
    "Newton's method: xₖ₊₁ = xₖ - H⁻¹ ∇f",
    "Formulate a small linear program and solve it graphically",
    "Set up a simplex tableau for a simple LP.",
    "Sign flip: max f(x) = -min(-f(x))",
    "Stability threshold: gradient descent needs α < 2/L",
    "Quadratic descent: x⁰=5, α=0.1 on x² → 5, 4, 3.2, 2.56, ... → 0",
    "Gradient descent divergence: α > 2/L causes oscillation and blowup",
    "Convex + convex feasible set → any local min is global",
    "LP optimum at vertex: Z(5,5)=25 vs Z(7.5,0)=22.5 vs Z(0,10)=20",
    "Simplex example: max 3x+2y s.t. x+y≤10, 2x+y≤15 → Z=25 at (5,5)",
    "Primal-dual LP example: primal (5,5) Z=25, dual (1,1) W=25",
    "Strong duality: primal optimal = dual optimal",
    "Complementary slackness: μᵢ gᵢ(x*) = 0",
    "KKT stationarity: ∇f + Σ μᵢ ∇gᵢ + Σ λⱼ ∇hⱼ = 0",
    "KKT sufficiency: convex f + convex g → KKT is necessary and sufficient",
    "Integer programming: x ∈ ℤ, solved by branch-and-bound",
    "Branch-and-bound: LP relaxation + branch on fractional variable",
    "Non-convex example: f(x)=x⁴-4x² has local min at ±√2, local max at 0",
    "Newton's method is one step for a quadratic (H⁻¹g exact)",
    "BFGS update: approximate inverse Hessian, O(n²) per iteration",
    "L-BFGS: limited memory, O(mn) per iteration, for large n",
    "Adam optimizer: momentum + adaptive scaling, most popular in DL",
    "Adam update: m ← β₁m + (1-β₁)g, v ← β₂v + (1-β₂)g², θ ← θ - α m̂/(√v̂+ε)",
    "L1 regularization: minimize ||Ax-b||² + λ||x||₁ (lasso)",
    "L2 regularization: minimize ||Ax-b||² + λ||x||² (ridge)",
    "SGD per-step cost: O(batch·n), approximates full gradient",
    "Trust region: minimize quadratic model within ball, expand/shrink",
    "Gauss-Newton: nonlinear LS step solves linear LS subproblem",
    "Levenberg-Marquardt: damped Gauss-Newton, robust",
    "KKT system: [H Aᵀ; A 0][Δx; Δλ] = [-r_dual; -r_prim]",
    "Interior-point: barrier method with log(-g) penalty",
    "Common pitfalls: unnormalized variables, wrong sign, ignoring convexity",
  ],
};

export default topic;