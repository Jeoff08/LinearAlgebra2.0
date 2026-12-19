// LinearAlgebraCalculatorData.ts — Registry and solverType mapping for all 23 Linear Algebra calculators
import type { ComponentType } from 'react';
import {
  Calculator,
  Layers,
  GitBranch,
  Hash,
  Binary,
  TrendingUp,
  Sparkles,
  Repeat,
  Sigma,
  Target,
  Box,
  Compass,
} from 'lucide-react';
import type { SolverFunction } from '../Calculus_One_Calculator/SolverTypes';
import {
  solveSystemOfEquations,
  solveLeastSquares,
  solveLinearTransformation,
  solveQuadraticForm,
  solveMatrixCalculator,
  solveMatrixOperations,
  solveMatrixInverse,
  solveDeterminant,
  solveRankNullity,
  solveTranspose,
  solveVectorCalculator,
  solveDotProduct,
  solveCrossProduct,
  solveVectorProjection,
  solveLinearIndependence,
  solveLinearCombination,
  solveBasisDimension,
  solveSpan,
  solveEigenvalues,
  solveDiagonalization,
  solveLUDecomposition,
  solveQRDecomposition,
  solveSVD,
} from '../Solver/LinearAlgebraSolvers';

export interface LinearAlgebraCalculatorDefinition {
  id: string;
  name: string;
  description: string;
  category: 'equations' | 'matrices' | 'vectors' | 'decompositions';
  categoryLabel: string;
  solverType: string;
  example: string;
  placeholder: string;
  badge?: string;
  icon: ComponentType<{ className?: string }>;
  image?: string;
}

export const LINEAR_ALGEBRA_CALCULATOR_DEFINITIONS: LinearAlgebraCalculatorDefinition[] = [
  // Linear Systems
  { id: 'equations', name: 'System of Linear Equations', description: 'Solve n equations with n variables using step-by-step Gaussian elimination.', category: 'equations', categoryLabel: 'Linear Systems', solverType: 'equations', example: '2x + y - z = 8, -3x - y + 2z = -11, -2x + y + 2z = -3', placeholder: 'e.g. 2x + y = 5, x - y = 1', badge: 'equations', "image": "", icon: Calculator },
  { id: 'leastsquares', name: 'Least Squares Solver', description: 'Find best-fit solutions for overdetermined systems using normal equations.', category: 'equations', categoryLabel: 'Linear Systems', solverType: 'leastsquares', example: 'A = [[1, 1], [1, 2], [1, 3]], b = [1, 2, 2]', placeholder: 'e.g. A = [[1, 1], [1, 2], [1, 3]], b = [1, 2, 2]', badge: 'equations', "image": "", icon: TrendingUp },
  { id: 'transformation', name: 'Linear Transformation', description: 'Compute standard matrix representations T(v) = Av and mappings.', category: 'equations', categoryLabel: 'Linear Systems', solverType: 'transformation', example: 'A = [[2, 1], [1, -3]], v = [1, 2]', placeholder: 'e.g. A = [[2, 1], [1, -3]], v = [1, 2]', badge: 'equations', "image": "", icon: GitBranch },
  { id: 'quadratic', name: 'Quadratic Form', description: 'Analyze matrix xᵀAx definiteness and principal axis theorem.', category: 'equations', categoryLabel: 'Linear Systems', solverType: 'quadratic', example: 'A = [[3, 1], [1, 3]]', placeholder: 'e.g. A = [[3, 1], [1, 3]]', badge: 'equations', "image": "", icon: Sigma },

  // Matrices & Inverses
  { id: 'matrix', name: 'Matrix Calculator', description: 'Compute matrix powers, scalar multiplication, trace, and transpose.', category: 'matrices', categoryLabel: 'Matrices & Inverses', solverType: 'matrix', example: 'A = [[2, 1], [1, 3]], power = 3', placeholder: 'e.g. A = [[2, 1], [1, 3]], power = 3', badge: 'matrices', "image": "", icon: Box },
  { id: 'matrixops', name: 'Matrix Operations', description: 'Perform addition, subtraction, scalar ops, and multiplication with steps.', category: 'matrices', categoryLabel: 'Matrices & Inverses', solverType: 'matrixops', example: 'A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]', placeholder: 'e.g. A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]', badge: 'matrices', "image": "", icon: Binary },
  { id: 'inverse', name: 'Matrix Inverse (A⁻¹)', description: 'Invert 2x2, 3x3, 4x4, and nxn matrices step-by-step.', category: 'matrices', categoryLabel: 'Matrices & Inverses', solverType: 'inverse', example: 'A = [[4, 7], [2, 6]]', placeholder: 'e.g. A = [[4, 7], [2, 6]]', badge: 'matrices', "image": "", icon: Repeat },
  { id: 'determinant', name: 'Determinant Calculator', description: 'Compute matrix determinants using Laplace cofactor expansion.', category: 'matrices', categoryLabel: 'Matrices & Inverses', solverType: 'determinant', example: '[[1, 2, 3], [0, 4, 5], [1, 0, 6]]', placeholder: 'e.g. [[1, 2, 3], [0, 4, 5], [1, 0, 6]]', badge: 'essential', "image": "", icon: Hash },
  { id: 'rank', name: 'Matrix Rank & Nullity', description: 'Determine the rank, nullity, pivot columns, and verify the rank-nullity theorem.', category: 'matrices', categoryLabel: 'Matrices & Inverses', solverType: 'rank', example: 'A = [[1, 2, 3], [2, 4, 6], [1, 1, 1]]', placeholder: 'e.g. A = [[1, 2, 3], [2, 4, 6], [1, 1, 1]]', badge: 'matrices', "image": "", icon: Layers },
  { id: 'transpose', name: 'Transpose Calculator', description: 'Calculate matrix transpose Aᵀ and verify matrix symmetry.', category: 'matrices', categoryLabel: 'Matrices & Inverses', solverType: 'transpose', example: 'A = [[1, 2, 3], [4, 5, 6]]', placeholder: 'e.g. A = [[1, 2, 3], [4, 5, 6]]', badge: 'matrices', "image": "", icon: Repeat },

  // Vectors & Spaces
  { id: 'vector', name: 'Vector Calculator', description: 'Calculate vector lengths, magnitudes, and unit vector normalizations in ℝⁿ.', category: 'vectors', categoryLabel: 'Vectors & Spaces', solverType: 'vector', example: 'v = [3, -4, 12]', placeholder: 'e.g. v = [3, -4, 12]', badge: 'vectors', "image": "", icon: Compass },
  { id: 'dot', name: 'Dot Product (u · v)', description: 'Compute inner product u·v, angles between vectors, and orthogonality tests.', category: 'vectors', categoryLabel: 'Vectors & Spaces', solverType: 'dot', example: 'u = [1, 2, 3], v = [4, -5, 6]', placeholder: 'e.g. u = [1, 2, 3], v = [4, -5, 6]', badge: 'vectors', "image": "", icon: Target },
  { id: 'cross', name: 'Cross Product (u × v)', description: 'Calculate 3D vector normal cross product u×v and parallelogram areas.', category: 'vectors', categoryLabel: 'Vectors & Spaces', solverType: 'cross', example: 'u = [1, 0, 0], v = [0, 1, 0]', placeholder: 'e.g. u = [1, 0, 0], v = [0, 1, 0]', badge: 'vectors', "image": "", icon: Compass },
  { id: 'projection', name: 'Vector Projection (proj)', description: 'Calculate orthogonal projections of vectors onto lines and subspaces.', category: 'vectors', categoryLabel: 'Vectors & Spaces', solverType: 'projection', example: 'u = [2, 1], v = [3, 4]', placeholder: 'e.g. u = [2, 1], v = [3, 4]', badge: 'vectors', "image": "", icon: TrendingUp },
  { id: 'independence', name: 'Linear Independence', description: 'Test sets of vectors to determine if they are linearly independent or dependent.', category: 'vectors', categoryLabel: 'Vectors & Spaces', solverType: 'independence', example: 'v1 = [1, 2], v2 = [3, 6]', placeholder: 'e.g. v1 = [1, 2], v2 = [3, 6]', badge: 'vectors', "image": "", icon: Layers },
  { id: 'combination', name: 'Linear Combination', description: 'Express a target vector b as a linear combination of given vectors.', category: 'vectors', categoryLabel: 'Vectors & Spaces', solverType: 'combination', example: 'b = [7, 11], v1 = [1, 2], v2 = [3, 1]', placeholder: 'e.g. b = [7, 11], v1 = [1, 2], v2 = [3, 1]', badge: 'vectors', "image": "", icon: Sparkles },
  { id: 'basis', name: 'Basis & Dimension', description: 'Extract a linearly independent basis for a spanning set and find dimension.', category: 'vectors', categoryLabel: 'Vectors & Spaces', solverType: 'basis', example: '[1, 0, 1], [0, 1, 1], [1, 1, 2]', placeholder: 'e.g. [1, 0, 1], [0, 1, 1], [1, 1, 2]', badge: 'vectors', "image": "", icon: Layers },
  { id: 'span', name: 'Span Calculator', description: 'Determine whether a given vector belongs to span(v₁,...,vₖ) using rank tests.', category: 'vectors', categoryLabel: 'Vectors & Spaces', solverType: 'span', example: '[2, 3, 5], [1, 1, 2], [0, 1, 1]', placeholder: 'e.g. [2, 3, 5], [1, 1, 2], [0, 1, 1]', badge: 'vectors', "image": "", icon: Layers },

  // Eigen & Decompositions
  { id: 'eigen', name: 'Eigenvalues & Eigenvectors', description: 'Find eigenvalues and characteristic polynomial with step-by-step solutions.', category: 'decompositions', categoryLabel: 'Decompositions', solverType: 'eigen', example: 'A = [[4, 1], [2, 3]]', placeholder: 'e.g. A = [[4, 1], [2, 3]]', badge: 'vectors', "image": "", icon: Sparkles },
  { id: 'diagonalization', name: 'Matrix Diagonalization (PDP⁻¹)', description: 'Analyze square matrices A = PDP⁻¹ via eigenvalues.', category: 'decompositions', categoryLabel: 'Decompositions', solverType: 'diagonalization', example: 'A = [[1, 3], [3, 1]]', placeholder: 'e.g. A = [[1, 3], [3, 1]]', badge: 'decompositions', "image": "", icon: GitBranch },
  { id: 'lu', name: 'LU Decomposition (PA = LU)', description: 'Factorize matrices into Lower and Upper triangular matrices.', category: 'decompositions', categoryLabel: 'Decompositions', solverType: 'lu', example: 'A = [[2, 1, 1], [4, 3, 3], [8, 7, 9]]', placeholder: 'e.g. A = [[2, 1, 1], [4, 3, 3], [8, 7, 9]]', badge: 'decompositions', "image": "", icon: Box },
  { id: 'qr', name: 'QR Decomposition (A = QR)', description: 'Decompose matrices into orthogonal Q and upper triangular R via Gram-Schmidt.', category: 'decompositions', categoryLabel: 'Decompositions', solverType: 'qr', example: 'A = [[1, 1], [1, 0], [1, 2]]', placeholder: 'e.g. A = [[1, 1], [1, 0], [1, 2]]', badge: 'decompositions', "image": "", icon: Box },
  { id: 'svd', name: 'SVD Calculator (UΣVᵀ)', description: 'Analyze Singular Value Decomposition A = UΣVᵀ via Gram matrix AᵀA.', category: 'decompositions', categoryLabel: 'Decompositions', solverType: 'svd', example: 'A = [[3, 2, 2], [2, 3, -2]]', placeholder: 'e.g. A = [[3, 2, 2], [2, 3, -2]]', badge: 'decompositions', "image": "", icon: Sigma },
];

export const LINEAR_ALGEBRA_SOLVER_REGISTRY: Record<string, SolverFunction> = {
  equations: solveSystemOfEquations,
  leastsquares: solveLeastSquares,
  transformation: solveLinearTransformation,
  quadratic: solveQuadraticForm,
  matrix: solveMatrixCalculator,
  matrixops: solveMatrixOperations,
  inverse: solveMatrixInverse,
  determinant: solveDeterminant,
  rank: solveRankNullity,
  transpose: solveTranspose,
  vector: solveVectorCalculator,
  dot: solveDotProduct,
  cross: solveCrossProduct,
  projection: solveVectorProjection,
  independence: solveLinearIndependence,
  combination: solveLinearCombination,
  basis: solveBasisDimension,
  span: solveSpan,
  eigen: solveEigenvalues,
  diagonalization: solveDiagonalization,
  lu: solveLUDecomposition,
  qr: solveQRDecomposition,
  svd: solveSVD,
};

export function getLinearAlgebraSolver(solverType: string): SolverFunction | undefined {
  return LINEAR_ALGEBRA_SOLVER_REGISTRY[solverType];
}

export function getLinearAlgebraDefinitionById(id: string): LinearAlgebraCalculatorDefinition {
  return (
    LINEAR_ALGEBRA_CALCULATOR_DEFINITIONS.find((d) => d.id === id) ||
    LINEAR_ALGEBRA_CALCULATOR_DEFINITIONS[0]
  );
}
