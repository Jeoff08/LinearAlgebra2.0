// Gec4CalculatorData.ts — Registry of all 42 GEC 4 Calculators (Chapters 1 to 12)
import {
  Calculator,
  Layers,
  GitBranch,
  Hash,
  Binary,
  TrendingUp,
  PieChart,
  BarChart2,
  Compass,
  Box,
  Shapes,
  Sparkles,
  Repeat,
  Sigma,
  Target,
} from 'lucide-react';
import type { CalculatorDefinition, TopicQueryItem } from './CalculatorData';
import type { SolverFunction } from './SolverTypes';

import {
  solveBasicSets,
  solveSubsets,
  solveVennTwoSets,
  solveSetOpsTwo,
  solveSetOpsThree,
  solveStatementNegation,
  solveCompoundStatement,
  solveTruthTable,
  solveConditionalBiconditional,
  solveEquivalentStatements,
  solveDeMorgans,
  solveLogicalArgument,
} from '../Solver/Gec4Solvers/SetsAndLogicSolvers';
import {
  solvePrimeComposite,
  solveOrderOfOperations,
  solveClockArithmetic,
  solveExponentsScientific,
  solveArithmeticSequence,
  solveGeometricSequence,
  solveBaseConverter,
  solveLinearEquationGec4,
  solveQuadraticEquationGec4,
  solveRatiosProportions,
  solveSystemTwoLinear,
} from '../Solver/Gec4Solvers/NumbersAndAlgebraSolvers';
import {
  solvePercent,
  solveDiscountMarkupTax,
  solveSimpleInterest,
  solveCompoundInterest,
  solveLoanPayment,
  solveCounting,
  solveProbabilityOdds,
  solveBinomial,
  solveExpectedValue,
  solveStatsSummary,
  solveNormalZScore,
  solveCorrelationRegression,
} from '../Solver/Gec4Solvers/FinanceAndProbStatsSolvers';
import {
  solveMetricConverter,
  solveTemperatureConverter,
  solveAreaPerimeter,
  solveVolumeSurfaceArea,
  solveRightTriangle,
  solveApportionmentHamilton,
  solveGraphCounting,
} from '../Solver/Gec4Solvers/MeasurementGeometryVotingGraphSolvers';

export const GEC4_SOLVER_REGISTRY: Record<string, SolverFunction> = {
  'gec4-basic-sets': solveBasicSets,
  'gec4-subsets': solveSubsets,
  'gec4-venn-two': solveVennTwoSets,
  'gec4-set-ops-two': solveSetOpsTwo,
  'gec4-set-ops-three': solveSetOpsThree,
  'gec4-statements-negation': solveStatementNegation,
  'gec4-compound-statements': solveCompoundStatement,
  'gec4-truth-table': solveTruthTable,
  'gec4-conditional-biconditional': solveConditionalBiconditional,
  'gec4-equivalent-statements': solveEquivalentStatements,
  'gec4-de-morgans': solveDeMorgans,
  'gec4-logical-arguments': solveLogicalArgument,
  'gec4-prime-composite': solvePrimeComposite,
  'gec4-order-of-operations': solveOrderOfOperations,
  'gec4-clock-arithmetic': solveClockArithmetic,
  'gec4-exponents-scientific': solveExponentsScientific,
  'gec4-arithmetic-sequence': solveArithmeticSequence,
  'gec4-geometric-sequence': solveGeometricSequence,
  'gec4-base-converter': solveBaseConverter,
  'gec4-linear-equation': solveLinearEquationGec4,
  'gec4-quadratic-equation': solveQuadraticEquationGec4,
  'gec4-ratios-proportions': solveRatiosProportions,
  'gec4-system-two-linear': solveSystemTwoLinear,
  'gec4-percent': solvePercent,
  'gec4-discount-markup-tax': solveDiscountMarkupTax,
  'gec4-simple-interest': solveSimpleInterest,
  'gec4-compound-interest': solveCompoundInterest,
  'gec4-loan-payment': solveLoanPayment,
  'gec4-counting': solveCounting,
  'gec4-probability-odds': solveProbabilityOdds,
  'gec4-binomial-distribution': solveBinomial,
  'gec4-expected-value': solveExpectedValue,
  'gec4-stats-summary': solveStatsSummary,
  'gec4-normal-zscore': solveNormalZScore,
  'gec4-correlation-regression': solveCorrelationRegression,
  'gec4-metric-converter': solveMetricConverter,
  'gec4-temperature-converter': solveTemperatureConverter,
  'gec4-area-perimeter': solveAreaPerimeter,
  'gec4-volume-surface-area': solveVolumeSurfaceArea,
  'gec4-right-triangle': solveRightTriangle,
  'gec4-apportionment-hamilton': solveApportionmentHamilton,
  'gec4-graph-counting': solveGraphCounting,
};

export const GEC4_CALCULATOR_DEFINITIONS: CalculatorDefinition[] = [
  // Chapter 1: Sets
  { id: 'gec4-basic-sets', name: 'Basic Set Concepts', description: 'Compute set cardinality n(A), check element membership, and test equal or equivalent sets.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 1', solverType: 'gec4-basic-sets', example: 'A = {1, 2, 3}, B = {3, 2, 1}, x = 2', placeholder: 'e.g. A = {1, 2, 3}, B = {3, 2, 1}, x = 2', badge: 'ch 1: sets', "image": "", icon: Layers },
  { id: 'gec4-subsets', name: 'Subsets Calculator', description: 'Determine subset (⊆) and proper subset (⊂) relations plus total subset counts 2ⁿ and 2ⁿ - 1.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 1', solverType: 'gec4-subsets', example: 'A = {1, 2}, B = {1, 2, 3}', placeholder: 'e.g. A = {1, 2}, B = {1, 2, 3}', badge: 'ch 1: sets', "image": "", icon: Layers },
  { id: 'gec4-venn-two', name: 'Venn Diagrams (Two Sets)', description: 'Solve two-set Venn diagram region counts: only A, only B, union, and neither.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 1', solverType: 'gec4-venn-two', example: 'n(U)=50, n(A)=25, n(B)=20, n(A∩B)=8', placeholder: 'e.g. n(U)=50, n(A)=25, n(B)=20, n(A∩B)=8', badge: 'ch 1: sets', "image": "", icon: PieChart },
  { id: 'gec4-set-ops-two', name: 'Set Operations (Two Sets)', description: 'Compute union (A ∪ B), intersection (A ∩ B), differences (A - B, B - A), and complement.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 1', solverType: 'gec4-set-ops-two', example: 'A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, U = {1, 2, 3, 4, 5, 6, 7}', placeholder: 'e.g. A = {1, 2, 3, 4}, B = {3, 4, 5, 6}', badge: 'ch 1: sets', "image": "", icon: Layers },
  { id: 'gec4-set-ops-three', name: 'Set Operations (Three Sets)', description: 'Compute triple union, triple intersection, (A ∪ B) ∩ C, and (A - B) ∪ C.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 1', solverType: 'gec4-set-ops-three', example: 'A = {1, 2, 3}, B = {2, 3, 4}, C = {3, 4, 5}', placeholder: 'e.g. A = {1, 2, 3}, B = {2, 3, 4}, C = {3, 4, 5}', badge: 'ch 1: sets', "image": "", icon: Layers },

  // Chapter 2: Logic
  { id: 'gec4-statements-negation', name: 'Statements & Quantifier Negation', description: 'Negate universal ("All"), existential ("Some"), "No", and inequality statements.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 2', solverType: 'gec4-statements-negation', example: 'All students passed', placeholder: 'e.g. All students passed  or  x > 5', badge: 'ch 2: logic', "image": "", icon: Sparkles },
  { id: 'gec4-compound-statements', name: 'Compound Statements (AND, OR, NOT)', description: 'Evaluate truth values of compound logical statements for given p, q, r assignments.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 2', solverType: 'gec4-compound-statements', example: 'p = true, q = false; p && !q', placeholder: 'e.g. p = true, q = false; p && !q', badge: 'ch 2: logic', "image": "", icon: Binary },
  { id: 'gec4-truth-table', name: 'Truth Table Constructor', description: 'Generate full 2ⁿ truth tables and classify tautologies, contradictions, and contingencies.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 2', solverType: 'gec4-truth-table', example: '(p && !q) || p', placeholder: 'e.g. (p && !q) || p', badge: 'ch 2: logic', "image": "", icon: Binary },
  { id: 'gec4-conditional-biconditional', name: 'Conditional & Biconditional Truth Table', description: 'Evaluate p → q, p ↔ q, converse, inverse, and contrapositive truth tables.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 2', solverType: 'gec4-conditional-biconditional', example: 'p -> q', placeholder: 'e.g. p -> q  or  p <-> q', badge: 'ch 2: logic', "image": "", icon: GitBranch },
  { id: 'gec4-equivalent-statements', name: 'Equivalent Statements Checker', description: 'Compare truth tables of two compound statements to verify logical equivalence (≡).', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 2', solverType: 'gec4-equivalent-statements', example: 'p -> q, !p || q', placeholder: 'e.g. p -> q, !p || q', badge: 'ch 2: logic', "image": "", icon: Repeat },
  { id: 'gec4-de-morgans', name: "De Morgan's Laws Solver", description: "Apply De Morgan's Laws to negate conjunctions, disjunctions, and set expressions.", category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 2', solverType: 'gec4-de-morgans', example: '!(p && q)', placeholder: 'e.g. !(p && q)  or  !(p || q)', badge: 'ch 2: logic', "image": "", icon: Repeat },
  { id: 'gec4-logical-arguments', name: 'Logical Arguments Validity Checker', description: 'Test deductive arguments (premises => conclusion) for validity or counterexamples.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 2', solverType: 'gec4-logical-arguments', example: 'p -> q, p => q', placeholder: 'e.g. p -> q, p => q', badge: 'ch 2: logic', "image": "", icon: Target },

  // Chapter 3: Real Number Systems
  { id: 'gec4-prime-composite', name: 'Prime, Composite, GCD & LCM', description: 'Classify prime/composite numbers, list all factors, prime factorize, and find GCD & LCM.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 3', solverType: 'gec4-prime-composite', example: '36, 48', placeholder: 'e.g. 36, 48  or  29', badge: 'ch 3: numbers', "image": "", icon: Hash },
  { id: 'gec4-order-of-operations', name: 'Order of Operations (PEMDAS)', description: 'Evaluate arithmetic expressions step-by-step following PEMDAS precedence.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 3', solverType: 'gec4-order-of-operations', example: '3 + 4 * (2^3 - 5) / 2', placeholder: 'e.g. 3 + 4 * (2^3 - 5) / 2', badge: 'ch 3: numbers', "image": "", icon: Calculator },
  { id: 'gec4-clock-arithmetic', name: 'Clock Arithmetic (Modular)', description: 'Compute modular arithmetic and 12-hour clock equivalents.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 3', solverType: 'gec4-clock-arithmetic', example: '17 + 9 mod 12', placeholder: 'e.g. 17 + 9 mod 12', badge: 'ch 3: numbers', "image": "", icon: Repeat },
  { id: 'gec4-exponents-scientific', name: 'Exponents & Scientific Notation', description: 'Evaluate exponent expressions and convert between standard form and scientific notation.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 3', solverType: 'gec4-exponents-scientific', example: '0.00045', placeholder: 'e.g. 0.00045  or  2^5 * 2^3', badge: 'ch 3: numbers', "image": "", icon: Sparkles },
  { id: 'gec4-arithmetic-sequence', name: 'Arithmetic Sequence Solver', description: 'Find the nth term aₙ and partial sum Sₙ of an arithmetic sequence.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 3', solverType: 'gec4-arithmetic-sequence', example: 'a1=3, d=4, n=10', placeholder: 'e.g. a1=3, d=4, n=10', badge: 'ch 3: numbers', "image": "", icon: Sigma },
  { id: 'gec4-geometric-sequence', name: 'Geometric Sequence Solver', description: 'Find the nth term aₙ and partial sum Sₙ of a geometric sequence.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 3', solverType: 'gec4-geometric-sequence', example: 'a1=2, r=3, n=5', placeholder: 'e.g. a1=2, r=3, n=5', badge: 'ch 3: numbers', "image": "", icon: Sigma },

  // Chapter 4: Number Representation
  { id: 'gec4-base-converter', name: 'Base Converter', description: 'Convert numbers between any positional bases (binary, octal, decimal, hexadecimal, base 2-36).', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 4', solverType: 'gec4-base-converter', example: '45 base 10 to 2', placeholder: 'e.g. 45 base 10 to 2  or  2F base 16 to 10', badge: 'ch 4: numeration', "image": "", icon: Binary },

  // Chapter 5: Algebra
  { id: 'gec4-linear-equation', name: 'Linear Equation Solver (ax + b = c)', description: 'Solve one-variable linear equations step-by-step.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 5', solverType: 'gec4-linear-equation', example: '3x + 5 = 20', placeholder: 'e.g. 3x + 5 = 20', badge: 'ch 5: algebra', "image": "", icon: TrendingUp },
  { id: 'gec4-quadratic-equation', name: 'Quadratic Equation Solver', description: 'Solve ax² + bx + c = 0 with discriminant analysis and real or complex roots.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 5', solverType: 'gec4-quadratic-equation', example: 'x^2 - 5x + 6 = 0', placeholder: 'e.g. x^2 - 5x + 6 = 0', badge: 'ch 5: algebra', "image": "", icon: TrendingUp },
  { id: 'gec4-ratios-proportions', name: 'Ratios & Proportions Solver', description: 'Solve proportions a/b = c/x using cross-multiplication.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 5', solverType: 'gec4-ratios-proportions', example: '3/4 = 12/x', placeholder: 'e.g. 3/4 = 12/x', badge: 'ch 5: algebra', "image": "", icon: Calculator },
  { id: 'gec4-system-two-linear', name: 'System of Two Linear Equations', description: 'Solve two simultaneous linear equations in x and y.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 5', solverType: 'gec4-system-two-linear', example: '2x + y = 5; x - y = 1', placeholder: 'e.g. 2x + y = 5; x - y = 1', badge: 'ch 5: algebra', "image": "", icon: Layers },

  // Chapter 6: Money Management
  { id: 'gec4-percent', name: 'Percent Calculator', description: 'Compute percentage of a base or percent increase/decrease between values.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 6', solverType: 'gec4-percent', example: '25% of 160', placeholder: 'e.g. 25% of 160  or  change 80 to 100', badge: 'ch 6: finance', "image": "", icon: PieChart },
  { id: 'gec4-discount-markup-tax', name: 'Discount, Markup & Sales Tax', description: 'Calculate markup, discount amount, sale price, sales tax, and final total.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 6', solverType: 'gec4-discount-markup-tax', example: 'price=1200, discount=20%, tax=12%', placeholder: 'e.g. price=1200, discount=20%, tax=12%', badge: 'ch 6: finance', "image": "", icon: Calculator },
  { id: 'gec4-simple-interest', name: 'Simple Interest Calculator', description: 'Calculate simple interest I = Prt and total maturity amount A = P + I.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 6', solverType: 'gec4-simple-interest', example: 'P=10000, r=5%, t=3', placeholder: 'e.g. P=10000, r=5%, t=3', badge: 'ch 6: finance', "image": "", icon: TrendingUp },
  { id: 'gec4-compound-interest', name: 'Compound Interest Calculator', description: 'Compute compound amount A = P(1 + r/n)^(nt) and total interest earned.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 6', solverType: 'gec4-compound-interest', example: 'P=10000, r=6%, n=4, t=5', placeholder: 'e.g. P=10000, r=6%, n=4, t=5', badge: 'ch 6: finance', "image": "", icon: TrendingUp },
  { id: 'gec4-loan-payment', name: 'Loan Payment Calculator', description: 'Compute periodic loan payments, total amount paid, and total interest.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 6', solverType: 'gec4-loan-payment', example: 'P=100000, r=6%, n=12, t=5', placeholder: 'e.g. P=100000, r=6%, n=12, t=5', badge: 'ch 6: finance', "image": "", icon: Calculator },

  // Chapter 7: Probability
  { id: 'gec4-counting', name: 'Factorial, Permutations & Combinations', description: 'Evaluate n!, P(n, r), and C(n, r) with step-by-step formulas.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 7', solverType: 'gec4-counting', example: 'n=8, r=3', placeholder: 'e.g. n=8, r=3  or  6!', badge: 'ch 7: probability', "image": "", icon: Hash },
  { id: 'gec4-probability-odds', name: 'Basic Probability & Odds', description: 'Compute P(E), complement P(E\'), odds in favor, and odds against.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 7', solverType: 'gec4-probability-odds', example: 'favorable=3, total=10', placeholder: 'e.g. favorable=3, total=10  or  p=0.25', badge: 'ch 7: probability', "image": "", icon: PieChart },
  { id: 'gec4-binomial-distribution', name: 'Binomial Distribution Calculator', description: 'Calculate P(X = k), mean np, and standard deviation √(npq).', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 7', solverType: 'gec4-binomial-distribution', example: 'n=10, k=3, p=0.4', placeholder: 'e.g. n=10, k=3, p=0.4', badge: 'ch 7: probability', "image": "", icon: BarChart2 },
  { id: 'gec4-expected-value', name: 'Expected Value Calculator', description: 'Compute expected value E(X) = Σ x·P(x) for discrete outcomes.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 7', solverType: 'gec4-expected-value', example: '100:0.2, -20:0.8', placeholder: 'e.g. 100:0.2, -20:0.8', badge: 'ch 7: probability', "image": "", icon: Sigma },

  // Chapter 8: Statistics
  { id: 'gec4-stats-summary', name: 'Mean, Median, Mode & Std Dev', description: 'Compute mean, median, mode, range, sample SD, and population SD.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 8', solverType: 'gec4-stats-summary', example: '12, 15, 18, 15, 20, 25', placeholder: 'e.g. 12, 15, 18, 15, 20, 25', badge: 'ch 8: statistics', "image": "", icon: BarChart2 },
  { id: 'gec4-normal-zscore', name: 'Normal Distribution (z-Score)', description: 'Calculate z = (x - μ) / σ and cumulative probability under the normal curve.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 8', solverType: 'gec4-normal-zscore', example: 'x=85, mean=75, sd=5', placeholder: 'e.g. x=85, mean=75, sd=5', badge: 'ch 8: statistics', "image": "", icon: BarChart2 },
  { id: 'gec4-correlation-regression', name: 'Correlation & Regression Line', description: 'Compute Pearson r, r², and least-squares regression line ŷ = mx + b.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 8', solverType: 'gec4-correlation-regression', example: '(1,2), (2,4), (3,5), (4,8)', placeholder: 'e.g. (1,2), (2,4), (3,5), (4,8)', badge: 'ch 8: statistics', "image": "", icon: TrendingUp },

  // Chapter 9: Metric Measurement
  { id: 'gec4-metric-converter', name: 'Metric Unit Converter', description: 'Convert between metric length, mass, and volume units (km/m/cm/mm, kg/g/mg, kL/L/mL).', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 9', solverType: 'gec4-metric-converter', example: '5.5 km to m', placeholder: 'e.g. 5.5 km to m  or  2500 mg to g', badge: 'ch 9: measurement', "image": "", icon: Compass },
  { id: 'gec4-temperature-converter', name: 'Temperature Converter', description: 'Convert temperatures simultaneously across Celsius (°C), Fahrenheit (°F), and Kelvin (K).', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 9', solverType: 'gec4-temperature-converter', example: '100 C', placeholder: 'e.g. 100 C  or  212 F  or  300 K', badge: 'ch 9: measurement', "image": "", icon: Compass },

  // Chapter 10: Geometry
  { id: 'gec4-area-perimeter', name: 'Area & Perimeter Calculator', description: 'Compute area and perimeter/circumference for rectangles, circles, and triangles.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 10', solverType: 'gec4-area-perimeter', example: 'rectangle l=8, w=5', placeholder: 'e.g. rectangle l=8, w=5  or  circle r=4', badge: 'ch 10: geometry', "image": "", icon: Shapes },
  { id: 'gec4-volume-surface-area', name: 'Volume & Surface Area Calculator', description: 'Compute volume and surface area for boxes, cubes, cylinders, and spheres.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 10', solverType: 'gec4-volume-surface-area', example: 'cylinder r=3, h=7', placeholder: 'e.g. box l=4, w=3, h=5  or  sphere r=5', badge: 'ch 10: geometry', "image": "", icon: Box },
  { id: 'gec4-right-triangle', name: 'Right Triangle (Pythagorean & Trig)', description: 'Solve missing sides, acute angles, and sin/cos/tan ratios in a right triangle.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 10', solverType: 'gec4-right-triangle', example: 'a=3, b=4', placeholder: 'e.g. a=3, b=4  or  a=5, c=13', badge: 'ch 10: geometry', "image": "", icon: Shapes },

  // Chapter 11: Voting and Apportionment
  { id: 'gec4-apportionment-hamilton', name: 'Apportionment (Hamilton Method)', description: 'Compute standard divisor, standard quotas, lower quotas, and Hamilton seat allocation.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 11', solverType: 'gec4-apportionment-hamilton', example: 'seats=10, pop=120, 250, 430', placeholder: 'e.g. seats=10, pop=120, 250, 430', badge: 'ch 11: voting', "image": "", icon: PieChart },

  // Chapter 12: Graph Theory
  { id: 'gec4-graph-counting', name: 'Graph Counting (Complete Graphs & Trees)', description: 'Compute edges in Kₙ, edges in an n-vertex tree, and distinct Hamilton circuits.', category: 'GEC 4', categoryLabel: 'GEC 4 · Chapter 12', solverType: 'gec4-graph-counting', example: 'n=6', placeholder: 'e.g. n=6  or  K6', badge: 'ch 12: graphs', "image": "", icon: GitBranch },
];

export function getGec4DefinitionForTopic(topic: TopicQueryItem): CalculatorDefinition {
  const low = (topic.id + ' ' + topic.title + ' ' + (topic.summary || '')).toLowerCase();
  const find = (id: string) => GEC4_CALCULATOR_DEFINITIONS.find((d) => d.id === id) || GEC4_CALCULATOR_DEFINITIONS[0];

  if (low.includes('venn')) return find('gec4-venn-two');
  if (low.includes('three sets')) return find('gec4-set-ops-three');
  if (low.includes('two sets') || low.includes('set operations')) return find('gec4-set-ops-two');
  if (low.includes('subset')) return find('gec4-subsets');
  if (low.includes('set')) return find('gec4-basic-sets');
  if (low.includes('morgan')) return find('gec4-de-morgans');
  if (low.includes('argument')) return find('gec4-logical-arguments');
  if (low.includes('equivalent')) return find('gec4-equivalent-statements');
  if (low.includes('conditional') || low.includes('biconditional')) return find('gec4-conditional-biconditional');
  if (low.includes('truth table')) return find('gec4-truth-table');
  if (low.includes('compound')) return find('gec4-compound-statements');
  if (low.includes('statement') || low.includes('quantifier')) return find('gec4-statements-negation');
  if (low.includes('prime') || low.includes('composite')) return find('gec4-prime-composite');
  if (low.includes('order of operations')) return find('gec4-order-of-operations');
  if (low.includes('clock')) return find('gec4-clock-arithmetic');
  if (low.includes('exponent') || low.includes('scientific')) return find('gec4-exponents-scientific');
  if (low.includes('arithmetic sequence')) return find('gec4-arithmetic-sequence');
  if (low.includes('geometric sequence')) return find('gec4-geometric-sequence');
  if (low.includes('base') || low.includes('numeration') || low.includes('hindu')) return find('gec4-base-converter');
  if (low.includes('quadratic')) return find('gec4-quadratic-equation');
  if (low.includes('ratio') || low.includes('proportion')) return find('gec4-ratios-proportions');
  if (low.includes('system')) return find('gec4-system-two-linear');
  if (low.includes('linear')) return find('gec4-linear-equation');
  if (low.includes('discount') || low.includes('markup') || low.includes('tax')) return find('gec4-discount-markup-tax');
  if (low.includes('simple interest')) return find('gec4-simple-interest');
  if (low.includes('compound interest')) return find('gec4-compound-interest');
  if (low.includes('loan') || low.includes('credit') || low.includes('car') || low.includes('homeownership')) return find('gec4-loan-payment');
  if (low.includes('percent')) return find('gec4-percent');
  if (low.includes('binomial')) return find('gec4-binomial-distribution');
  if (low.includes('expected value')) return find('gec4-expected-value');
  if (low.includes('permut') || low.includes('combin') || low.includes('counting')) return find('gec4-counting');
  if (low.includes('probab') || low.includes('odds')) return find('gec4-probability-odds');
  if (low.includes('normal')) return find('gec4-normal-zscore');
  if (low.includes('correlation') || low.includes('regression') || low.includes('scatter')) return find('gec4-correlation-regression');
  if (low.includes('mean') || low.includes('median') || low.includes('standard deviation') || low.includes('percentile') || low.includes('data')) return find('gec4-stats-summary');
  if (low.includes('temperature')) return find('gec4-temperature-converter');
  if (low.includes('metric') || low.includes('measuring')) return find('gec4-metric-converter');
  if (low.includes('trigonometry') || low.includes('triangle')) return find('gec4-right-triangle');
  if (low.includes('volume') || low.includes('surface area')) return find('gec4-volume-surface-area');
  if (low.includes('area') || low.includes('perimeter') || low.includes('polygon')) return find('gec4-area-perimeter');
  if (low.includes('apportionment') || low.includes('voting')) return find('gec4-apportionment-hamilton');
  if (low.includes('graph') || low.includes('euler') || low.includes('hamilton') || low.includes('tree')) return find('gec4-graph-counting');

  return GEC4_CALCULATOR_DEFINITIONS[0];
}
