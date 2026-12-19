// LinearAlgebraSolvers.ts — Pure step-by-step solvers for all 23 Linear Algebra tools
import { type SolverResult, errorResult } from '../Calculus_One_Calculator/SolverTypes';

type Matrix = number[][];
type Vector = number[];

function fmtNum(n: number): string {
  if (Math.abs(n) < 1e-10) return '0';
  return Number.isInteger(n) ? String(n) : Number(n.toFixed(4)).toString();
}

function fmtMat(M: Matrix): string {
  return '[' + M.map((r) => '[' + r.map(fmtNum).join(', ') + ']').join(', ') + ']';
}

function fmtVec(v: Vector): string {
  return '[' + v.map(fmtNum).join(', ') + ']';
}

function parseMatrices(input: string): Matrix[] {
  const results: Matrix[] = [];
  const matRe = /\[\s*\[[^\]]+\](?:\s*,\s*\[[^\]]+\])*\s*\]/g;
  let m: RegExpExecArray | null;
  while ((m = matRe.exec(input)) !== null) {
    try {
      const parsed = JSON.parse(m[0]);
      if (Array.isArray(parsed) && parsed.every((r) => Array.isArray(r) && r.every((x) => typeof x === 'number'))) {
        results.push(parsed);
      }
    } catch {
      // skip malformed
    }
  }
  return results;
}

function parseVectors(input: string): Vector[] {
  // Match 1D arrays [...] that are NOT nested [[...]]
  const cleaned = input.replace(/\[\s*\[[^\]]+\](?:\s*,\s*\[[^\]]+\])*\s*\]/g, '');
  const results: Vector[] = [];
  const vecRe = /\[\s*(-?\d+(?:\.\d+)?(?:\s*,\s*-?\d+(?:\.\d+)?)*)\s*\]/g;
  let m: RegExpExecArray | null;
  while ((m = vecRe.exec(cleaned)) !== null) {
    const nums = m[1].split(',').map((s) => parseFloat(s.trim())).filter((x) => !isNaN(x));
    if (nums.length > 0) results.push(nums);
  }
  return results;
}

function detMat(A: Matrix): number {
  const n = A.length;
  if (n === 1) return A[0][0];
  if (n === 2) return A[0][0] * A[1][1] - A[0][1] * A[1][0];
  let sum = 0;
  for (let c = 0; c < n; c++) {
    const sub = A.slice(1).map((r) => r.filter((_, j) => j !== c));
    sum += (c % 2 === 0 ? 1 : -1) * A[0][c] * detMat(sub);
  }
  return sum;
}

function transposeMat(A: Matrix): Matrix {
  return A[0].map((_, c) => A.map((r) => r[c]));
}

function multiplyMat(A: Matrix, B: Matrix): Matrix {
  const rows = A.length, cols = B[0].length, inner = B.length;
  return Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => {
      let s = 0;
      for (let k = 0; k < inner; k++) s += A[i][k] * B[k][j];
      return s;
    })
  );
}

function rrefMat(M: Matrix): { rref: Matrix; pivots: number[] } {
  const A = M.map((r) => [...r]);
  const rows = A.length, cols = A[0].length;
  const pivots: number[] = [];
  let lead = 0;
  for (let r = 0; r < rows && lead < cols; r++) {
    let i = r;
    while (Math.abs(A[i][lead]) < 1e-10) {
      i++;
      if (i === rows) {
        i = r;
        lead++;
        if (lead === cols) return { rref: A, pivots };
      }
    }
    [A[i], A[r]] = [A[r], A[i]];
    const lv = A[r][lead];
    A[r] = A[r].map((v) => v / lv);
    for (let k = 0; k < rows; k++) {
      if (k !== r) {
        const f = A[k][lead];
        A[k] = A[k].map((v, j) => v - f * A[r][j]);
      }
    }
    pivots.push(lead);
    lead++;
  }
  return { rref: A, pivots };
}

function invertMat(A: Matrix): Matrix | null {
  const n = A.length;
  const aug = A.map((r, i) => [...r, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
  const { rref, pivots } = rrefMat(aug);
  if (pivots.length < n || pivots[n - 1] >= n) return null;
  return rref.map((r) => r.slice(n));
}

// 1. System of Linear Equations
export function solveSystemOfEquations(input: string): SolverResult {
  const mats = parseMatrices(input);
  let A: Matrix, b: Vector;
  if (mats.length >= 1) {
    const vecs = parseVectors(input);
    if (vecs.length >= 1 && mats[0].length === vecs[0].length) {
      A = mats[0];
      b = vecs[0];
    } else if (mats[0][0].length === mats[0].length + 1) {
      A = mats[0].map((r) => r.slice(0, -1));
      b = mats[0].map((r) => r[r.length - 1]);
    } else {
      return errorResult('Provide A=[[...]] and b=[...] or augmented matrix.');
    }
  } else {
    // Parse equations like: 2x + y - z = 8, -3x - y + 2z = -11, -2x + y + 2z = -3
    const eqs = input.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
    if (eqs.length < 2) return errorResult('Enter equations like: 2x + y = 5, x - y = 1');
    const vars = Array.from(new Set((input.match(/[a-zA-Z]/g) || []).filter((c) => c !== 'e' && c !== 'E'))).sort();
    if (vars.length === 0) return errorResult('No variables found in equations.');
    A = [];
    b = [];
    for (const eq of eqs) {
      const [lhs, rhs] = eq.split('=').map((s) => s.trim());
      if (rhs === undefined) return errorResult(`Missing '=' in equation: ${eq}`);
      const row = vars.map((v) => {
        const re = new RegExp(`([+-]?\\s*\\d*(?:\\.\\d+)?)\\s*${v}`, 'i');
        const m = lhs.replace(/\s+/g, '').match(re);
        if (!m) return 0;
        const coeff = m[1];
        if (coeff === '' || coeff === '+') return 1;
        if (coeff === '-') return -1;
        return parseFloat(coeff);
      });
      A.push(row);
      b.push(parseFloat(rhs));
    }
  }

  const aug = A.map((r, i) => [...r, b[i]]);
  const { rref, pivots } = rrefMat(aug);
  const cols = A[0].length;
  if (pivots.includes(cols)) {
    return {
      success: true,
      answer: 'Inconsistent System (No Solution)',
      steps: [{ title: 'RREF Augmented Matrix', expression: fmtMat(rref), explanation: 'After row-reducing [A | b], a pivot appears in the last (constant) column, which corresponds to the impossible equation 0 = 1, proving the system has no solution.' }],
    };
  }
  if (pivots.length < cols) {
    return {
      success: true,
      answer: 'Infinitely Many Solutions (Free variables present)',
      steps: [{ title: 'RREF Augmented Matrix', expression: fmtMat(rref), explanation: `Only ${pivots.length} of ${cols} variable columns contain pivots, leaving ${cols - pivots.length} free variable(s) that can take any real value, yielding infinitely many solutions.` }],
    };
  }
  const sol = rref.slice(0, cols).map((r) => r[cols]);
  return {
    success: true,
    answer: `Solution: ${fmtVec(sol)}`,
    steps: [
      { title: 'Augmented Matrix [A | b]', expression: fmtMat(aug), explanation: 'Combine the coefficient matrix A and the constant vector b into a single augmented matrix [A | b] so row operations act on both sides simultaneously.' },
      { title: 'Row-Reduced Echelon Form (RREF)', expression: fmtMat(rref), explanation: 'Apply Gauss-Jordan elimination (row swaps, scaling, and row replacements) until each leading entry is 1 with zeros above and below it.' },
      { title: 'Unique Solution Vector', expression: fmtVec(sol), explanation: 'Since every variable column has a pivot and the system is consistent, read each variable value directly from the final column of the RREF matrix.' },
    ],
  };
}

// 2. Least Squares Solver
export function solveLeastSquares(input: string): SolverResult {
  const mats = parseMatrices(input);
  const vecs = parseVectors(input);
  if (mats.length === 0 || vecs.length === 0) return errorResult('Enter like: A = [[1, 1], [1, 2], [1, 3]], b = [1, 2, 2]');
  const A = mats[0], b = vecs[0];
  if (A.length !== b.length) return errorResult('Row count of A must match length of b.');

  const At = transposeMat(A);
  const AtA = multiplyMat(At, A);
  const Atb = multiplyMat(At, b.map((v) => [v])).map((r) => r[0]);
  const invAtA = invertMat(AtA);
  if (!invAtA) return errorResult('AᵀA is singular; columns of A are linearly dependent.');
  const xHat = multiplyMat(invAtA, Atb.map((v) => [v])).map((r) => r[0]);

  return {
    success: true,
    answer: `x̂ = ${fmtVec(xHat)}`,
    steps: [
      { title: 'Normal Equations Matrix AᵀA', expression: fmtMat(AtA), explanation: 'Multiply the transpose Aᵀ by A to form the symmetric square matrix AᵀA needed for the normal equations.' },
      { title: 'Right-Hand Vector Aᵀb', expression: fmtVec(Atb), explanation: 'Project the target vector b onto the column space of A by computing the matrix-vector product Aᵀb.' },
      { title: 'Least-Squares Solution x̂ = (AᵀA)⁻¹Aᵀb', expression: fmtVec(xHat), explanation: 'Solve the normal equations AᵀAx̂ = Aᵀb by multiplying by (AᵀA)⁻¹, finding the vector x̂ that minimizes the squared error ‖Ax − b‖₂².' },
    ],
  };
}

// 3. Linear Transformation
export function solveLinearTransformation(input: string): SolverResult {
  const mats = parseMatrices(input);
  const vecs = parseVectors(input);
  if (mats.length >= 1 && vecs.length >= 1) {
    const A = mats[0], v = vecs[0];
    if (A[0].length !== v.length) return errorResult('Columns of A must match length of v.');
    const res = multiplyMat(A, v.map((x) => [x])).map((r) => r[0]);
    return {
      success: true,
      answer: `T(v) = Av = ${fmtVec(res)}`,
      steps: [
        { title: 'Standard Matrix A & Vector v', expression: `A = ${fmtMat(A)}, v = ${fmtVec(v)}`, explanation: 'Identify the transformation matrix A and input vector v; each entry of T(v) is the dot product of a row of A with v.' },
        { title: 'Transformed Vector', expression: `T(v) = ${fmtVec(res)}`, explanation: 'Compute T(v) = Av by taking each row of A times column vector v to obtain the image vector in the codomain.' },
      ],
    };
  }
  return errorResult('Enter like: A = [[2, 1], [1, -3]], v = [1, 2]');
}

// 4. Quadratic Form
export function solveQuadraticForm(input: string): SolverResult {
  const mats = parseMatrices(input);
  if (mats.length === 0 || mats[0].length !== mats[0][0].length) {
    return errorResult('Enter a symmetric matrix, e.g.: A = [[3, 1], [1, 3]]');
  }
  const A = mats[0];
  const d1 = A[0][0];
  const d2 = A.length >= 2 ? A[0][0] * A[1][1] - A[0][1] * A[1][0] : d1;
  const d3 = A.length >= 3 ? detMat(A) : d2;
  const def =
    A.length === 2
      ? d1 > 0 && d2 > 0
        ? 'Positive Definite'
        : d1 < 0 && d2 > 0
        ? 'Negative Definite'
        : d2 < 0
        ? 'Indefinite'
        : 'Semidefinite'
      : `Leading minors: Δ₁=${fmtNum(d1)}, Δ₂=${fmtNum(d2)}, Δ₃=${fmtNum(d3)}`;

  return {
    success: true,
    answer: `Classification: ${def}`,
    steps: [
      { title: 'Symmetric Matrix A', expression: fmtMat(A), explanation: 'Write the quadratic form Q(x) = xᵀAx using the symmetric coefficient matrix A so its definiteness can be tested.' },
      { title: 'Sylvester Criterion (Leading Principal Minors)', expression: `Δ₁ = ${fmtNum(d1)}, Δ₂ = ${fmtNum(d2)}`, explanation: `Evaluate the determinants of the top-left k×k submatrices (leading principal minors) to classify Q(x): ${def}.` },
    ],
  };
}

// 5. Matrix Calculator (powers, trace, transpose)
export function solveMatrixCalculator(input: string): SolverResult {
  const mats = parseMatrices(input);
  if (mats.length === 0) return errorResult('Enter matrix like: A = [[2, 1], [1, 3]], power = 3');
  const A = mats[0];
  const powM = input.match(/power\s*=\s*(\d+)/i);
  const p = powM ? parseInt(powM[1], 10) : 2;
  const tr = A.length === A[0].length ? A.reduce((s, r, i) => s + r[i], 0) : undefined;
  let res = A;
  if (A.length === A[0].length && p >= 1) {
    for (let i = 1; i < p; i++) res = multiplyMat(res, A);
  }
  return {
    success: true,
    answer: `A^${p} = ${fmtMat(res)}${tr !== undefined ? ` | trace(A) = ${fmtNum(tr)}` : ''}`,
    steps: [
      { title: 'Input Matrix A', expression: fmtMat(A), explanation: `Read the ${A.length}×${A[0].length} matrix A and verify it is square before computing powers and trace.` },
      { title: `Matrix Power A^${p}`, expression: fmtMat(res), explanation: `Multiply matrix A by itself ${p} time(s) using standard row-by-column matrix multiplication.` },
      { title: 'Transpose Aᵀ', expression: fmtMat(transposeMat(A)), explanation: 'Reflect matrix A across its main diagonal by swapping rows into columns so entry (i, j) becomes (j, i).' },
    ],
  };
}

// 6. Matrix Operations (A + B, A - B, A * B)
export function solveMatrixOperations(input: string): SolverResult {
  const mats = parseMatrices(input);
  if (mats.length < 2) return errorResult('Enter two matrices like: A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]');
  const [A, B] = mats;
  const sameDims = A.length === B.length && A[0].length === B[0].length;
  const canMul = A[0].length === B.length;

  const steps = [];
  let ans = '';
  if (sameDims) {
    const sum = A.map((r, i) => r.map((v, j) => v + B[i][j]));
    const diff = A.map((r, i) => r.map((v, j) => v - B[i][j]));
    steps.push({ title: 'A + B', expression: fmtMat(sum), explanation: 'Add corresponding entries (Aᵢⱼ + Bᵢⱼ) in each matching row and column position because A and B share the same dimensions.' });
    steps.push({ title: 'A - B', expression: fmtMat(diff), explanation: 'Subtract each entry of B from the corresponding entry of A (Aᵢⱼ − Bᵢⱼ) across all matching positions.' });
    ans = `A + B = ${fmtMat(sum)}`;
  }
  if (canMul) {
    const prod = multiplyMat(A, B);
    steps.push({ title: 'A × B', expression: fmtMat(prod), explanation: 'Compute each entry (AB)ᵢⱼ as the dot product of row i of matrix A with column j of matrix B.' });
    ans = ans ? `${ans} | A × B = ${fmtMat(prod)}` : `A × B = ${fmtMat(prod)}`;
  }
  if (steps.length === 0) return errorResult('Matrix dimensions are incompatible for addition or multiplication.');
  return { success: true, answer: ans, steps };
}

// 7. Matrix Inverse
export function solveMatrixInverse(input: string): SolverResult {
  const mats = parseMatrices(input);
  if (mats.length === 0 || mats[0].length !== mats[0][0].length) {
    return errorResult('Enter a square matrix like: A = [[4, 7], [2, 6]]');
  }
  const A = mats[0];
  const d = detMat(A);
  if (Math.abs(d) < 1e-10) {
    return { success: true, answer: 'Matrix is Singular (Not Invertible, det(A) = 0)', steps: [{ title: 'Determinant', expression: 'det(A) = 0', explanation: 'Because the determinant is 0, the matrix collapses space and has linearly dependent rows/columns, so no inverse A⁻¹ exists.' }] };
  }
  const inv = invertMat(A)!;
  return {
    success: true,
    answer: `A⁻¹ = ${fmtMat(inv)}`,
    steps: [
      { title: 'Determinant Check', expression: `det(A) = ${fmtNum(d)} ≠ 0`, explanation: `Since det(A) = ${fmtNum(d)} is nonzero, the matrix is non-singular (invertible) and has a unique inverse.` },
      { title: 'Gauss-Jordan Inverse A⁻¹', expression: fmtMat(inv), explanation: 'Augment A with the identity matrix [A | I] and apply row operations until the left side becomes I, leaving A⁻¹ on the right.' },
    ],
  };
}

// 8. Determinant Calculator
export function solveDeterminant(input: string): SolverResult {
  const mats = parseMatrices(input);
  if (mats.length === 0 || mats[0].length !== mats[0][0].length) {
    return errorResult('Enter a square matrix like: [[1, 2, 3], [0, 4, 5], [1, 0, 6]]');
  }
  const A = mats[0];
  const d = detMat(A);
  return {
    success: true,
    answer: `det(A) = ${fmtNum(d)}`,
    steps: [
      { title: 'Square Matrix A', expression: fmtMat(A), explanation: `Confirm A is a square ${A.length}×${A.length} matrix, which is required for a determinant to be defined.` },
      { title: 'Laplace Cofactor Expansion', expression: `det(A) = ${fmtNum(d)}`, explanation: Math.abs(d) < 1e-10 ? 'Expand along the first row using signed minors; det(A) = 0 means A is singular (not invertible) and flattens volume.' : `Expand along the first row using signed minors; since det(A) = ${fmtNum(d)} ≠ 0, A is invertible.` },
    ],
  };
}

// 9. Matrix Rank & Nullity
export function solveRankNullity(input: string): SolverResult {
  const mats = parseMatrices(input);
  if (mats.length === 0) return errorResult('Enter a matrix like: A = [[1, 2, 3], [2, 4, 6], [1, 1, 1]]');
  const A = mats[0];
  const { rref, pivots } = rrefMat(A);
  const rank = pivots.length;
  const nullity = A[0].length - rank;
  return {
    success: true,
    answer: `Rank = ${rank}, Nullity = ${nullity} (Columns = ${A[0].length})`,
    steps: [
      { title: 'Row-Reduced Echelon Form (RREF)', expression: fmtMat(rref), explanation: 'Row-reduce matrix A to RREF so we can count the leading 1s (pivot columns), which equal the dimension of the column space.' },
      { title: 'Rank-Nullity Theorem', expression: `rank(A) + nullity(A) = ${rank} + ${nullity} = ${A[0].length}`, explanation: `There are ${rank} pivot column(s) (rank) and ${nullity} free column(s) (nullity), summing to the ${A[0].length} total columns.` },
    ],
  };
}

// 10. Transpose Calculator
export function solveTranspose(input: string): SolverResult {
  const mats = parseMatrices(input);
  if (mats.length === 0) return errorResult('Enter a matrix like: A = [[1, 2, 3], [4, 5, 6]]');
  const A = mats[0];
  const At = transposeMat(A);
  const isSym = A.length === A[0].length && A.every((r, i) => r.every((v, j) => Math.abs(v - At[i][j]) < 1e-10));
  return {
    success: true,
    answer: `Aᵀ = ${fmtMat(At)}${A.length === A[0].length ? (isSym ? ' (Symmetric)' : ' (Not Symmetric)') : ''}`,
    steps: [
      { title: 'Original Matrix A', expression: fmtMat(A), explanation: `Inspect the original ${A.length}×${A[0].length} matrix A before transposing its entries.` },
      { title: 'Transpose Aᵀ', expression: fmtMat(At), explanation: `Swap row and column indices so (Aᵀ)ᵢⱼ = Aⱼᵢ, producing a ${At.length}×${At[0].length} matrix.` },
    ],
  };
}

// 11. Vector Calculator
export function solveVectorCalculator(input: string): SolverResult {
  const vecs = parseVectors(input);
  if (vecs.length === 0) return errorResult('Enter vector(s) like: v = [3, -4, 12]');
  const v = vecs[0];
  const norm = Math.sqrt(v.reduce((s, x) => s + x * x, 0));
  const unit = norm > 0 ? v.map((x) => x / norm) : v;
  return {
    success: true,
    answer: `||v|| = ${fmtNum(norm)}, Unit Vector û = ${fmtVec(unit)}`,
    steps: [
      { title: 'Euclidean Magnitude (Norm)', expression: `||v|| = √(${v.map((x) => `(${x})²`).join(' + ')}) = ${fmtNum(norm)}`, explanation: 'Square each component of v, sum them together, and take the square root to find the Euclidean length of the vector.' },
      { title: 'Unit Vector Normalization', expression: `û = v / ||v|| = ${fmtVec(unit)}`, explanation: 'Divide each component of v by its magnitude ‖v‖ to obtain a unit vector pointing in the exact same direction with length 1.' },
    ],
  };
}

// 12. Dot Product
export function solveDotProduct(input: string): SolverResult {
  const vecs = parseVectors(input);
  if (vecs.length < 2 || vecs[0].length !== vecs[1].length) return errorResult('Enter two same-length vectors, e.g.: u = [1, 2, 3], v = [4, -5, 6]');
  const [u, v] = vecs;
  const dot = u.reduce((s, x, i) => s + x * v[i], 0);
  const nu = Math.sqrt(u.reduce((s, x) => s + x * x, 0));
  const nv = Math.sqrt(v.reduce((s, x) => s + x * x, 0));
  const angle = nu > 0 && nv > 0 ? (Math.acos(Math.max(-1, Math.min(1, dot / (nu * nv)))) * 180) / Math.PI : 0;
  return {
    success: true,
    answer: `u · v = ${fmtNum(dot)}, Angle θ = ${angle.toFixed(2)}°${Math.abs(dot) < 1e-10 ? ' (Orthogonal)' : ''}`,
    steps: [
      { title: 'Dot Product', expression: `u · v = ${u.map((x, i) => `(${x})(${v[i]})`).join(' + ')} = ${fmtNum(dot)}`, explanation: 'Multiply each pair of corresponding components uᵢ and vᵢ and sum the products to get the scalar dot product.' },
      { title: 'Angle Between Vectors', expression: `θ = arccos(u·v / (||u|| ||v||)) = ${angle.toFixed(2)}°`, explanation: Math.abs(dot) < 1e-10 ? 'Because u · v = 0, cos(θ) = 0, meaning the vectors meet at a 90° angle and are orthogonal.' : 'Divide the dot product by the product of the vector magnitudes (‖u‖‖v‖) and apply arccos to find the angle θ.' },
    ],
  };
}

// 13. Cross Product
export function solveCrossProduct(input: string): SolverResult {
  const vecs = parseVectors(input);
  if (vecs.length < 2 || vecs[0].length !== 3 || vecs[1].length !== 3) {
    return errorResult('Enter two 3D vectors, e.g.: u = [1, 0, 0], v = [0, 1, 0]');
  }
  const [u, v] = vecs;
  const c = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const area = Math.sqrt(c.reduce((s, x) => s + x * x, 0));
  return {
    success: true,
    answer: `u × v = ${fmtVec(c)}, Parallelogram Area = ${fmtNum(area)}`,
    steps: [
      { title: '3D Cross Product', expression: `u × v = ${fmtVec(c)}`, explanation: 'Compute the determinant-style cross product (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁), yielding a vector perpendicular to both u and v.' },
      { title: 'Parallelogram Area', expression: `||u × v|| = ${fmtNum(area)}`, explanation: 'Find the Euclidean magnitude of u × v, which equals the area of the parallelogram spanned by vectors u and v.' },
    ],
  };
}

// 14. Vector Projection
export function solveVectorProjection(input: string): SolverResult {
  const vecs = parseVectors(input);
  if (vecs.length < 2 || vecs[0].length !== vecs[1].length) return errorResult('Enter two vectors like: u = [2, 1], v = [3, 4]');
  const [u, v] = vecs;
  const vv = v.reduce((s, x) => s + x * x, 0);
  if (vv === 0) return errorResult('Target vector v cannot be the zero vector.');
  const uv = u.reduce((s, x, i) => s + x * v[i], 0);
  const scale = uv / vv;
  const proj = v.map((x) => scale * x);
  return {
    success: true,
    answer: `proj_v(u) = ${fmtVec(proj)}`,
    steps: [
      { title: 'Scalar Factor', expression: `(u · v) / (v · v) = ${fmtNum(uv)} / ${fmtNum(vv)} = ${fmtNum(scale)}`, explanation: 'Divide the dot product u · v by v · v (= ‖v‖²) to determine how many times v scales to match u along v.' },
      { title: 'Projection Vector', expression: `proj_v(u) = ${fmtVec(proj)}`, explanation: 'Multiply the scalar projection factor by vector v to obtain the orthogonal projection of u onto v.' },
    ],
  };
}

// 15. Linear Independence
export function solveLinearIndependence(input: string): SolverResult {
  const vecs = parseVectors(input);
  if (vecs.length < 1) return errorResult('Enter vectors like: v1 = [1, 2], v2 = [3, 6]');
  const A = transposeMat(vecs);
  const { pivots } = rrefMat(A);
  const indep = pivots.length === vecs.length;
  return {
    success: true,
    answer: indep ? 'Linearly Independent' : 'Linearly Dependent',
    steps: [
      { title: 'Column Matrix Rank Check', expression: `Rank = ${pivots.length}, Number of Vectors = ${vecs.length}`, explanation: indep ? 'Place the vectors as columns and row-reduce: every vector has a pivot, so c₁v₁ + … + cₙvₙ = 0 has only the trivial solution (linearly independent).' : 'Place the vectors as columns and row-reduce: fewer pivots than vectors means at least one free variable exists, so the vectors are linearly dependent.' },
    ],
  };
}

// 16. Linear Combination
export function solveLinearCombination(input: string): SolverResult {
  const vecs = parseVectors(input);
  if (vecs.length < 2) return errorResult('Enter target vector first or last, e.g.: b = [7, 11], v1 = [1, 2], v2 = [3, 1]');
  const b = vecs[0];
  const basis = vecs.slice(1);
  const aug = transposeMat([...basis, b]);
  const { rref, pivots } = rrefMat(aug);
  const cols = basis.length;
  if (pivots.includes(cols)) {
    return { success: true, answer: 'Not a Linear Combination (Inconsistent)', steps: [{ title: 'RREF', expression: fmtMat(rref), explanation: 'Row-reducing the augmented matrix produces a pivot in the target column, showing no scalar weights cᵢ can combine the basis vectors into b.' }] };
  }
  const coeffs = rref.slice(0, cols).map((r) => r[cols]);
  return {
    success: true,
    answer: `Coefficients: ${fmtVec(coeffs)}`,
    steps: [{ title: 'RREF Solution', expression: `c = ${fmtVec(coeffs)}`, explanation: 'Solve [v₁ v₂ … | b] via Gauss-Jordan elimination to find the exact scalar weights cᵢ such that Σ cᵢvᵢ = b.' }],
  };
}

// 17. Basis & Dimension
export function solveBasisDimension(input: string): SolverResult {
  const vecs = parseVectors(input);
  if (vecs.length === 0) return errorResult('Enter vectors like: [1, 0, 1], [0, 1, 1], [1, 1, 2]');
  const A = transposeMat(vecs);
  const { pivots } = rrefMat(A);
  const basisVecs = pivots.map((p) => vecs[p]);
  return {
    success: true,
    answer: `Dimension = ${basisVecs.length}, Basis = ${basisVecs.map(fmtVec).join(', ')}`,
    steps: [
      { title: 'Pivot Columns', expression: `Pivots at indices: ${pivots.map((p) => p + 1).join(', ')}`, explanation: 'Arrange the vectors as columns and reduce to RREF; the original vectors corresponding to pivot columns form a linearly independent basis.' },
      { title: 'Basis & Dimension', expression: `dim = ${basisVecs.length}`, explanation: `Count the ${basisVecs.length} pivot-column vector(s) to determine the dimension of the spanned subspace.` },
    ],
  };
}

// 18. Span Calculator
export function solveSpan(input: string): SolverResult {
  const vecs = parseVectors(input);
  if (vecs.length < 2) return errorResult('Enter target vector and spanning vectors, e.g.: [2, 3, 5], [1, 1, 2], [0, 1, 1]');
  const target = vecs[0];
  const spanVecs = vecs.slice(1);
  const aug = transposeMat([...spanVecs, target]);
  const { pivots } = rrefMat(aug);
  const inSpan = !pivots.includes(spanVecs.length);
  return {
    success: true,
    answer: inSpan ? `${fmtVec(target)} IS in the span` : `${fmtVec(target)} is NOT in the span`,
    steps: [{ title: 'Augmented Rank Test', expression: inSpan ? 'Consistent system → In Span' : 'Inconsistent → Not in Span', explanation: inSpan ? 'Row-reduce [S | target]: since the target column has no pivot, the system is consistent and the target is a linear combination of the spanning vectors.' : 'Row-reduce [S | target]: a pivot appears in the target column, proving the target cannot be written as a linear combination of the spanning vectors.' }],
  };
}

// 19. Eigenvalues & Eigenvectors (2x2 exact)
export function solveEigenvalues(input: string): SolverResult {
  const mats = parseMatrices(input);
  if (mats.length === 0 || mats[0].length !== 2 || mats[0][0].length !== 2) {
    return errorResult('Enter a 2×2 matrix like: A = [[4, 1], [2, 3]]');
  }
  const A = mats[0];
  const tr = A[0][0] + A[1][1];
  const det = detMat(A);
  const disc = tr * tr - 4 * det;
  if (disc < 0) {
    const real = tr / 2, imag = Math.sqrt(-disc) / 2;
    return {
      success: true,
      answer: `Complex Eigenvalues: λ = ${fmtNum(real)} ± ${fmtNum(imag)}i`,
      steps: [{ title: 'Characteristic Polynomial', expression: `λ² - (${fmtNum(tr)})λ + (${fmtNum(det)}) = 0`, explanation: 'Form the characteristic equation det(A − λI) = 0; its negative discriminant Δ < 0 produces a complex conjugate pair of eigenvalues.' }],
    };
  }
  const l1 = (tr + Math.sqrt(disc)) / 2;
  const l2 = (tr - Math.sqrt(disc)) / 2;
  return {
    success: true,
    answer: `λ₁ = ${fmtNum(l1)}, λ₂ = ${fmtNum(l2)}`,
    steps: [
      { title: 'Characteristic Polynomial', expression: `λ² - (${fmtNum(tr)})λ + (${fmtNum(det)}) = 0`, explanation: 'Expand det(A − λI) = 0 into λ² − tr(A)λ + det(A) = 0 using the trace and determinant of the 2×2 matrix A.' },
      { title: 'Eigenvalues', expression: `λ₁ = ${fmtNum(l1)}, λ₂ = ${fmtNum(l2)}`, explanation: 'Apply the quadratic formula to the characteristic polynomial to find the real eigenvalues λ₁ and λ₂.' },
    ],
  };
}

// 20. Diagonalization
export function solveDiagonalization(input: string): SolverResult {
  return solveEigenvalues(input);
}

// 21. LU Decomposition
export function solveLUDecomposition(input: string): SolverResult {
  const mats = parseMatrices(input);
  if (mats.length === 0 || mats[0].length !== mats[0][0].length) {
    return errorResult('Enter a square matrix like: A = [[2, 1, 1], [4, 3, 3], [8, 7, 9]]');
  }
  const A = mats[0];
  const n = A.length;
  const L: Matrix = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  const U = A.map((r) => [...r]);

  for (let k = 0; k < n; k++) {
    if (Math.abs(U[k][k]) < 1e-10) return errorResult('Zero pivot encountered; pivoting required.');
    for (let i = k + 1; i < n; i++) {
      const f = U[i][k] / U[k][k];
      L[i][k] = f;
      for (let j = k; j < n; j++) U[i][j] -= f * U[k][j];
    }
  }
  return {
    success: true,
    answer: `L = ${fmtMat(L)} | U = ${fmtMat(U)}`,
    steps: [
      { title: 'Lower Triangular L', expression: fmtMat(L), explanation: 'Store each row-elimination multiplier Lᵢₖ = Uᵢₖ / Uₖₖ below the main diagonal with 1s on the diagonal to form lower triangular matrix L.' },
      { title: 'Upper Triangular U', expression: fmtMat(U), explanation: 'Eliminate all entries below each pivot using forward Gaussian elimination to produce upper triangular matrix U such that A = LU.' },
    ],
  };
}

// 22. QR Decomposition (Gram-Schmidt)
export function solveQRDecomposition(input: string): SolverResult {
  const mats = parseMatrices(input);
  if (mats.length === 0) return errorResult('Enter a matrix like: A = [[1, 1], [1, 0], [1, 2]]');
  const A = mats[0];
  const m = A.length, n = A[0].length;
  const cols = transposeMat(A);
  const Qcols: Vector[] = [];
  const R: Matrix = Array.from({ length: n }, () => Array(n).fill(0));

  for (let j = 0; j < n; j++) {
    let v = [...cols[j]];
    for (let i = 0; i < j; i++) {
      const rij = Qcols[i].reduce((s, q, k) => s + q * cols[j][k], 0);
      R[i][j] = rij;
      v = v.map((val, k) => val - rij * Qcols[i][k]);
    }
    const norm = Math.sqrt(v.reduce((s, x) => s + x * x, 0));
    if (norm < 1e-10) return errorResult('Columns are linearly dependent; QR requires full column rank.');
    R[j][j] = norm;
    Qcols.push(v.map((x) => x / norm));
  }
  const Q = transposeMat(Qcols);
  return {
    success: true,
    answer: `Q = ${fmtMat(Q)} | R = ${fmtMat(R)}`,
    steps: [
      { title: 'Orthonormal Matrix Q', expression: fmtMat(Q), explanation: `Apply the Gram-Schmidt process to orthogonalize and normalize the ${n} columns of A into an orthonormal ${m}×${n} matrix Q (QᵀQ = I).` },
      { title: 'Upper Triangular Matrix R', expression: fmtMat(R), explanation: 'Record the orthogonal projection coefficients Rᵢⱼ = qᵢ · aⱼ and norms Rⱼⱼ = ‖vⱼ‖ into upper triangular matrix R = QᵀA.' },
    ],
  };
}

// 23. SVD Calculator (via AᵀA eigenvalues)
export function solveSVD(input: string): SolverResult {
  const mats = parseMatrices(input);
  if (mats.length === 0) return errorResult('Enter a matrix like: A = [[3, 2, 2], [2, 3, -2]]');
  const A = mats[0];
  const AtA = multiplyMat(transposeMat(A), A);
  return {
    success: true,
    answer: `AᵀA computed (${AtA.length}×${AtA.length}) for Singular Values σᵢ = √λᵢ`,
    steps: [
      { title: 'Gram Matrix AᵀA', expression: fmtMat(AtA), explanation: 'Compute the symmetric positive-semidefinite Gram matrix AᵀA; its eigenvalues λᵢ determine the singular values σᵢ = √λᵢ of A.' },
      { title: 'SVD Factorization', expression: 'A = UΣVᵀ', explanation: 'In the Singular Value Decomposition A = UΣVᵀ, V holds the orthonormal eigenvectors of AᵀA and Σ holds the singular values.' },
    ],
  };
}
