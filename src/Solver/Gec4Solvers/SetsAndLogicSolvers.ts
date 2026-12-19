// SetsAndLogicSolvers.ts — GEC 4 Chapters 1 & 2 (Calculators 1-12)
import { type SolverResult, errorResult } from '../../Calculus_One_Calculator/SolverTypes';

function parseSetList(raw: string): string[] {
  const cleaned = raw.replace(/[{}[\]()]/g, '').trim();
  if (!cleaned) return [];
  const items = cleaned.split(',').map((s) => s.trim()).filter(Boolean);
  return Array.from(new Set(items));
}

function extractNamedSets(input: string): Record<string, string[]> {
  const sets: Record<string, string[]> = {};
  const regex = /([A-Za-z])\s*=\s*\{([^}]*)\}/g;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(input)) !== null) {
    sets[m[1].toUpperCase()] = parseSetList(m[2]);
  }
  return sets;
}

// 1. Basic Set Concepts (cardinality, membership, equal sets)
export function solveBasicSets(input: string): SolverResult {
  const trimmed = input.trim();
  if (!trimmed) return errorResult('Enter sets like: A = {1, 2, 3}, B = {3, 2, 1}, x = 2');

  const sets = extractNamedSets(trimmed);
  const names = Object.keys(sets);
  if (names.length === 0) {
    const single = parseSetList(trimmed);
    if (single.length === 0) return errorResult('Could not parse any set. Example: A = {1, 2, 3}, B = {3, 2, 1}, x = 2');
    return {
      success: true,
      answer: `n(A) = ${single.length}, A = {${single.join(', ')}}`,
      steps: [
        { title: 'Distinct Elements', expression: `{${single.join(', ')}}`, explanation: 'In set theory, each distinct element is listed only once, so repeated values are removed without changing the set.' },
        { title: 'Cardinality', expression: `n(A) = ${single.length}`, explanation: `Cardinality n(A) counts the unique elements in the set, giving ${single.length} distinct element(s) here.` },
      ],
    };
  }

  const aName = names[0];
  const aSet = sets[aName];
  const bName = names[1];
  const bSet = bName ? sets[bName] : undefined;
  const xMatch = trimmed.match(/x\s*=\s*([^\s,;]+)/i);
  const xVal = xMatch ? xMatch[1].trim() : undefined;

  const steps = [
    {
      title: `Set ${aName} Cardinality`,
      expression: `${aName} = {${aSet.join(', ')}}, n(${aName}) = ${aSet.length}`,
      explanation: `Cardinality n(${aName}) measures the size of set ${aName} by counting its ${aSet.length} unique element(s).`,
    },
  ];

  const summaryParts = [`n(${aName}) = ${aSet.length}`];

  if (xVal !== undefined) {
    const isMember = aSet.includes(xVal);
    steps.push({
      title: 'Membership Check',
      expression: `${xVal} ${isMember ? '∈' : '∉'} ${aName}`,
      explanation: isMember
        ? `Since ${xVal} appears inside ${aName}, we use the membership symbol ∈ to show it belongs to the set.`
        : `Since ${xVal} does not appear inside ${aName}, we use ∉ to show it is not a member of the set.`,
    });
    summaryParts.push(`${xVal} ${isMember ? '∈' : '∉'} ${aName}`);
  }

  if (bSet) {
    const isEqual = aSet.length === bSet.length && aSet.every((el) => bSet.includes(el));
    const isEquivalent = aSet.length === bSet.length;
    steps.push({
      title: `Set ${bName} Cardinality`,
      expression: `${bName} = {${bSet.join(', ')}}, n(${bName}) = ${bSet.length}`,
      explanation: `Cardinality n(${bName}) counts the ${bSet.length} distinct element(s) in ${bName} so we can compare both sets.`,
    });
    steps.push({
      title: 'Equal & Equivalent Comparison',
      expression: `${aName} ${isEqual ? '=' : '≠'} ${bName} (${isEquivalent ? 'Equivalent' : 'Not Equivalent'})`,
      explanation: isEqual
        ? 'Sets are equal (=) when they contain the exact same elements regardless of order, which also makes them equivalent.'
        : isEquivalent
        ? 'Sets are equivalent when they have the same cardinality (element count), even though their actual elements differ.'
        : 'Because their cardinalities and elements differ, the sets are neither equal nor equivalent.',
    });
    summaryParts.push(`${aName} ${isEqual ? '=' : '≠'} ${bName}`);
  }

  return {
    success: true,
    answer: summaryParts.join(' | '),
    steps,
  };
}

// 2. Subsets
export function solveSubsets(input: string): SolverResult {
  const trimmed = input.trim();
  if (!trimmed) return errorResult('Enter sets like: A = {1, 2}, B = {1, 2, 3}');

  const sets = extractNamedSets(trimmed);
  const names = Object.keys(sets);
  const aName = names[0] || 'A';
  const aSet = names[0] ? sets[aName] : parseSetList(trimmed);
  if (aSet.length === 0 && !trimmed.includes('{}')) {
    return errorResult('Enter a valid set. Example: A = {1, 2}, B = {1, 2, 3}');
  }

  const totalSubsets = Math.pow(2, aSet.length);
  const properSubsets = totalSubsets - 1;
  const steps = [
    {
      title: 'Cardinality of Set',
      expression: `n(${aName}) = ${aSet.length}`,
      explanation: `First find the cardinality n(${aName}) = ${aSet.length}, because the number of subsets depends directly on how many elements are in the set.`,
    },
    {
      title: 'Total Subsets Formula',
      expression: `2^n = 2^${aSet.length} = ${totalSubsets}`,
      explanation: 'Each of the n elements has 2 independent choices (include or exclude), yielding 2^n total subsets including the empty set and the set itself.',
    },
    {
      title: 'Proper Subsets Formula',
      expression: `2^n - 1 = ${totalSubsets} - 1 = ${properSubsets}`,
      explanation: 'A proper subset must be strictly smaller than the original set, so we subtract 1 from the total to exclude the set itself.',
    },
  ];

  let answer = `Total Subsets = ${totalSubsets}, Proper Subsets = ${properSubsets}`;

  if (names.length >= 2) {
    const bName = names[1];
    const bSet = sets[bName];
    const isSubset = aSet.every((el) => bSet.includes(el));
    const isProper = isSubset && aSet.length < bSet.length;
    steps.push({
      title: `Subset Relation (${aName} vs ${bName})`,
      expression: `${aName} ${isSubset ? '⊆' : '⊈'} ${bName}${isSubset ? (isProper ? `, ${aName} ⊂ ${bName}` : `, ${aName} = ${bName}`) : ''}`,
      explanation: isProper
        ? `Every element of ${aName} belongs to ${bName} and ${bName} has extra elements, making ${aName} both a subset (⊆) and a proper subset (⊂).`
        : isSubset
        ? `Every element of ${aName} belongs to ${bName} with no extra elements in ${bName}, so ${aName} is a subset (⊆) and equal to ${bName}.`
        : `At least one element of ${aName} is missing from ${bName}, so ${aName} cannot be a subset (⊈) of ${bName}.`,
    });
    answer = `${aName} ${isSubset ? '⊆' : '⊈'} ${bName}${isProper ? ` (${aName} ⊂ ${bName})` : ''} | ${answer}`;
  }

  return { success: true, answer, steps };
}

// 3. Understanding Venn Diagrams (two sets)
export function solveVennTwoSets(input: string): SolverResult {
  const num = (re: RegExp) => {
    const m = input.match(re);
    return m ? parseFloat(m[1]) : undefined;
  };
  const nU = num(/n\(U\)\s*=\s*(-?\d+(?:\.\d+)?)/i);
  const nA = num(/n\(A\)\s*=\s*(-?\d+(?:\.\d+)?)/i);
  const nB = num(/n\(B\)\s*=\s*(-?\d+(?:\.\d+)?)/i);
  const nInter = num(/n\(A\s*(?:∩|&|and|inter)\s*B\)\s*=\s*(-?\d+(?:\.\d+)?)/i);

  if (nA === undefined || nB === undefined || nInter === undefined) {
    return errorResult('Enter counts like: n(U)=50, n(A)=25, n(B)=20, n(A∩B)=8');
  }

  const onlyA = nA - nInter;
  const onlyB = nB - nInter;
  const union = nA + nB - nInter;
  const neither = nU !== undefined ? nU - union : undefined;

  const steps = [
    { title: 'Only in A (A - B)', expression: `n(A) - n(A ∩ B) = ${nA} - ${nInter} = ${onlyA}`, explanation: 'Subtract the intersection n(A ∩ B) from n(A) so elements belonging to both sets are not counted in the A-only region.' },
    { title: 'Only in B (B - A)', expression: `n(B) - n(A ∩ B) = ${nB} - ${nInter} = ${onlyB}`, explanation: 'Subtract the intersection n(A ∩ B) from n(B) to isolate the elements that belong exclusively to set B.' },
    { title: 'Union n(A ∪ B)', expression: `${onlyA} + ${nInter} + ${onlyB} = ${union}`, explanation: 'Add the three disjoint Venn regions (only A, overlap A ∩ B, and only B) to find the union without double-counting.' },
  ];
  if (neither !== undefined && nU !== undefined) {
    steps.push({
      title: 'Neither A nor B',
      expression: `n(U) - n(A ∪ B) = ${nU} - ${union} = ${neither}`,
      explanation: 'Subtract the union n(A ∪ B) from the universal set n(U) to count elements lying outside both circles.',
    });
  }

  return {
    success: true,
    answer: `Only A = ${onlyA}, Only B = ${onlyB}, A ∪ B = ${union}${neither !== undefined ? `, Neither = ${neither}` : ''}`,
    steps,
  };
}

// 4. Set Operations with Two Sets
export function solveSetOpsTwo(input: string): SolverResult {
  const sets = extractNamedSets(input);
  const aSet = sets['A'];
  const bSet = sets['B'];
  if (!aSet || !bSet) {
    return errorResult('Enter two sets like: A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, U = {1, 2, 3, 4, 5, 6, 7}');
  }
  const uSet = sets['U'] || Array.from(new Set([...aSet, ...bSet]));
  const union = Array.from(new Set([...aSet, ...bSet]));
  const inter = aSet.filter((x) => bSet.includes(x));
  const diffAB = aSet.filter((x) => !bSet.includes(x));
  const diffBA = bSet.filter((x) => !aSet.includes(x));
  const compA = uSet.filter((x) => !aSet.includes(x));

  return {
    success: true,
    answer: `A ∪ B = {${union.join(', ')}}, A ∩ B = {${inter.join(', ')}}, A - B = {${diffAB.join(', ')}}`,
    steps: [
      { title: 'Union (A ∪ B)', expression: `{${union.join(', ')}}`, explanation: 'The union (A ∪ B) combines every distinct element from A and B, listing any shared elements only once.' },
      { title: 'Intersection (A ∩ B)', expression: `{${inter.join(', ')}}`, explanation: 'The intersection (A ∩ B) keeps only the elements that appear in both A and B simultaneously.' },
      { title: 'Difference (A - B)', expression: `{${diffAB.join(', ')}}`, explanation: 'The set difference (A - B) starts with set A and removes any elements that also belong to set B.' },
      { title: 'Difference (B - A)', expression: `{${diffBA.join(', ')}}`, explanation: 'The set difference (B - A) starts with set B and removes any elements that also belong to set A.' },
      { title: "Complement (A')", expression: `{${compA.join(', ')}}`, explanation: "The complement (A') collects every element from the universal set U that is not a member of set A." },
    ],
  };
}

// 5. Set Operations with Three Sets
export function solveSetOpsThree(input: string): SolverResult {
  const sets = extractNamedSets(input);
  const a = sets['A'];
  const b = sets['B'];
  const c = sets['C'];
  if (!a || !b || !c) {
    return errorResult('Enter three sets like: A = {1, 2, 3}, B = {2, 3, 4}, C = {3, 4, 5}');
  }

  const unionAll = Array.from(new Set([...a, ...b, ...c]));
  const interAll = a.filter((x) => b.includes(x) && c.includes(x));
  const aUnionBInterC = Array.from(new Set([...a, ...b])).filter((x) => c.includes(x));
  const aMinusBUnionC = Array.from(new Set([...a.filter((x) => !b.includes(x)), ...c]));

  return {
    success: true,
    answer: `A ∪ B ∪ C = {${unionAll.join(', ')}}, A ∩ B ∩ C = {${interAll.join(', ')}}`,
    steps: [
      { title: 'Triple Union (A ∪ B ∪ C)', expression: `{${unionAll.join(', ')}}`, explanation: 'The triple union (A ∪ B ∪ C) gathers every unique element found in at least one of the three sets.' },
      { title: 'Triple Intersection (A ∩ B ∩ C)', expression: `{${interAll.join(', ')}}`, explanation: 'The triple intersection (A ∩ B ∩ C) selects only the elements common to all three sets A, B, and C.' },
      { title: '(A ∪ B) ∩ C', expression: `{${aUnionBInterC.join(', ')}}`, explanation: 'First form the union (A ∪ B), then intersect with C to keep elements that are in C and also in A or B.' },
      { title: '(A - B) ∪ C', expression: `{${aMinusBUnionC.join(', ')}}`, explanation: "First remove B's elements from A to get (A - B), then take the union with C to include every element of C." },
    ],
  };
}

// 6. Statements and Quantifiers (negation)
export function solveStatementNegation(input: string): SolverResult {
  const t = input.trim();
  if (!t) return errorResult('Enter a quantified statement like: "All students passed" or "Some dogs bark" or "x > 5"');

  let negated = '';
  let rule = '';
  if (/^all\s+(.+?)\s+(are|is|have|can|will|do)\s+(.+)$/i.test(t)) {
    const m = t.match(/^all\s+(.+?)\s+(are|is|have|can|will|do)\s+(.+)$/i)!;
    negated = `Some ${m[1]} ${m[2]} not ${m[3]}`;
    rule = 'Negation of Universal ("All A are B") → Existential ("Some A are not B")';
  } else if (/^no\s+(.+?)\s+(are|is|have|can|will|do)\s+(.+)$/i.test(t)) {
    const m = t.match(/^no\s+(.+?)\s+(are|is|have|can|will|do)\s+(.+)$/i)!;
    negated = `Some ${m[1]} ${m[2]} ${m[3]}`;
    rule = 'Negation of "No A are B" → "Some A are B"';
  } else if (/^some\s+(.+?)\s+(are|is|have|can|will|do)\s+not\s+(.+)$/i.test(t)) {
    const m = t.match(/^some\s+(.+?)\s+(are|is|have|can|will|do)\s+not\s+(.+)$/i)!;
    negated = `All ${m[1]} ${m[2]} ${m[3]}`;
    rule = 'Negation of "Some A are not B" → "All A are B"';
  } else if (/^some\s+(.+?)\s+(are|is|have|can|will|do)\s+(.+)$/i.test(t)) {
    const m = t.match(/^some\s+(.+?)\s+(are|is|have|can|will|do)\s+(.+)$/i)!;
    negated = `No ${m[1]} ${m[2]} ${m[3]}`;
    rule = 'Negation of "Some A are B" → "No A are B"';
  } else if (/>=|<=|!=|==|>|<|=/.test(t)) {
    negated = t
      .replace(/>=/g, '§LT§').replace(/<=/g, '§GT§')
      .replace(/!=/g, '§EQ§').replace(/=/g, '≠')
      .replace(/>/g, '≤').replace(/</g, '≥')
      .replace(/§LT§/g, '<').replace(/§GT§/g, '>').replace(/§EQ§/g, '=');
    rule = 'Relational Negation: flip inequality/equality to its logical complement';
  } else {
    negated = `It is not the case that: "${t}"`;
    rule = 'General Statement Negation (~p)';
  }

  return {
    success: true,
    answer: negated,
    steps: [
      { title: 'Original Statement', expression: t, explanation: 'Examine the statement to spot its quantifier ("All", "Some", "No") or relational operator (=, >, <) before negating.' },
      { title: 'Negation Rule', expression: rule, explanation: 'Use quantifier duality (swapping universal and existential quantifiers with negation) or flip the inequality to its complement.' },
      { title: 'Negated Statement', expression: negated, explanation: 'The resulting negated statement is false whenever the original statement is true, and true whenever it is false.' },
    ],
  };
}

// Helper: parse boolean expression with p, q, r
function evalLogicExpr(exprRaw: string, env: Record<string, boolean>): boolean {
  let s = exprRaw
    .replace(/<->|↔|≡/g, ' === ')
    .replace(/->|→|⇒/g, ' <= ') // Wait: in JS, false <= false is true, false <= true is true, true <= false is false, true <= true is true!
    .replace(/∧|&&|\bAND\b/gi, ' && ')
    .replace(/∨|\|\||\bOR\b/gi, ' || ')
    .replace(/⊕|\^|\bXOR\b/gi, ' !== ')
    .replace(/~|¬|!|\bNOT\b\s*/gi, '!');

  // Replace variables p, q, r, s safely
  s = s.replace(/\b([pqrs])\b/gi, (_, v) => String(Boolean(env[v.toLowerCase()])));
  // Evaluate safely (only booleans and operators allowed)
  if (!/^[truefalse\s!&|<>=()]+$/.test(s)) {
    throw new Error('Invalid logical expression');
  }
  // eslint-disable-next-line no-new-func
  return Boolean(new Function(`return (${s});`)());
}

function getVars(expr: string): string[] {
  const found = new Set<string>();
  const m = expr.match(/\b([pqrs])\b/gi) || [];
  m.forEach((v) => found.add(v.toLowerCase()));
  return Array.from(found).sort();
}

function generateTruthRows(vars: string[]): Array<Record<string, boolean>> {
  const n = vars.length;
  const rows: Array<Record<string, boolean>> = [];
  for (let i = 0; i < Math.pow(2, n); i++) {
    const row: Record<string, boolean> = {};
    for (let j = 0; j < n; j++) {
      row[vars[j]] = !Boolean((i >> (n - 1 - j)) & 1);
    }
    rows.push(row);
  }
  return rows;
}

// 7. Compound Statements (and, or, not)
export function solveCompoundStatement(input: string): SolverResult {
  const parts = input.split(';').map((s) => s.trim()).filter(Boolean);
  const expr = parts[parts.length - 1] || input;
  const env: Record<string, boolean> = { p: true, q: false, r: true };
  const assignRe = /([pqrs])\s*=\s*(true|false|t|f|1|0)/gi;
  let m: RegExpExecArray | null;
  while ((m = assignRe.exec(input)) !== null) {
    const val = m[2].toLowerCase();
    env[m[1].toLowerCase()] = val === 'true' || val === 't' || val === '1';
  }
  const cleanExpr = expr.replace(/([pqrs])\s*=\s*(true|false|t|f|1|0)\s*,?\s*/gi, '').trim() || 'p && !q';

  try {
    const val = evalLogicExpr(cleanExpr, env);
    const vars = getVars(cleanExpr);
    return {
      success: true,
      answer: `${cleanExpr} = ${val ? 'TRUE (T)' : 'FALSE (F)'}`,
      steps: [
        {
          title: 'Given Truth Values',
          expression: vars.map((v) => `${v} = ${env[v] ? 'T' : 'F'}`).join(', ') || 'p = T, q = F',
          explanation: 'Replace each propositional variable (p, q, r) with its assigned truth value (T or F) before evaluating operators.',
        },
        {
          title: 'Evaluate Compound Connectives',
          expression: `${cleanExpr} → ${val ? 'T' : 'F'}`,
          explanation: 'Evaluate logical connectives by precedence: first negation (~), then conjunction (∧), and finally disjunction (∨).',
        },
      ],
    };
  } catch {
    return errorResult('Enter like: p = true, q = false; p && !q  (supports &&/AND, ||/OR, !/NOT)');
  }
}

// 8. Constructing Truth Tables
export function solveTruthTable(input: string): SolverResult {
  const expr = input.trim() || '(p && !q) || p';
  const vars = getVars(expr);
  if (vars.length === 0) return errorResult('Include statement variables p, q, or r. Example: (p && !q) || p');

  try {
    const rows = generateTruthRows(vars);
    const results = rows.map((r) => evalLogicExpr(expr, r));
    const allTrue = results.every(Boolean);
    const allFalse = results.every((v) => !v);
    const classification = allTrue ? 'Tautology (always True)' : allFalse ? 'Contradiction (always False)' : 'Contingency (mixed T/F)';
    const tableStr = rows
      .map((r, i) => `${vars.map((v) => (r[v] ? 'T' : 'F')).join(' | ')} || ${results[i] ? 'T' : 'F'}`)
      .join('\n');

    return {
      success: true,
      answer: `${classification} (${results.filter(Boolean).length}/${results.length} True)`,
      steps: [
        { title: 'Header', expression: `${vars.join(' | ')} || ${expr}`, explanation: `With ${vars.length} variable(s), there are 2^${vars.length} = ${rows.length} possible T/F combinations to list as rows.` },
        { title: 'Truth Table Rows', expression: tableStr, explanation: "Substitute each row's T/F values into the expression and apply connective precedence to compute the output column." },
        { title: 'Classification', expression: classification, explanation: 'Inspect the final column: all T means a tautology, all F means a contradiction, and a mix of T and F is a contingency.' },
      ],
    };
  } catch {
    return errorResult('Could not parse expression. Example: (p && !q) || p');
  }
}

// 9. Truth Tables for the Conditional and Biconditional
export function solveConditionalBiconditional(input: string): SolverResult {
  const expr = input.trim() || 'p -> q';
  const vars = getVars(expr);
  if (vars.length === 0) return errorResult('Enter conditional/biconditional like: p -> q  or  p <-> q');

  try {
    const rows = generateTruthRows(vars);
    const results = rows.map((r) => evalLogicExpr(expr, r));
    const tableStr = rows
      .map((r, i) => `${vars.map((v) => (r[v] ? 'T' : 'F')).join(' | ')} || ${results[i] ? 'T' : 'F'}`)
      .join('\n');

    return {
      success: true,
      answer: `${results.every(Boolean) ? 'Tautology' : `${results.filter(Boolean).length}/${results.length} True`}`,
      steps: [
        { title: 'Truth Table', expression: `${vars.join(' | ')} || ${expr}\n${tableStr}`, explanation: 'A conditional p → q is False only when a True hypothesis leads to a False conclusion, while p ↔ q is True whenever both sides match.' },
        { title: 'Related Conditional Forms (for p → q)', expression: 'Converse: q → p | Inverse: ~p → ~q | Contrapositive: ~q → ~p', explanation: 'Swapping and negating p → q produces the contrapositive (~q → ~p), which always shares the exact same truth table as p → q.' },
      ],
    };
  } catch {
    return errorResult('Enter like: p -> q or (p -> q) <-> (!q -> !p)');
  }
}

// 10. Equivalent Statements
export function solveEquivalentStatements(input: string): SolverResult {
  const parts = input.split(/,|===|≡|vs/i).map((s) => s.trim()).filter(Boolean);
  if (parts.length < 2) {
    return errorResult('Enter two statements separated by a comma, e.g.: p -> q, !p || q');
  }
  const [e1, e2] = parts;
  const vars = Array.from(new Set([...getVars(e1), ...getVars(e2)])).sort();
  if (vars.length === 0) return errorResult('Include variables p, q, or r.');

  try {
    const rows = generateTruthRows(vars);
    const r1 = rows.map((r) => evalLogicExpr(e1, r));
    const r2 = rows.map((r) => evalLogicExpr(e2, r));
    const equivalent = r1.every((v, i) => v === r2[i]);

    return {
      success: true,
      answer: equivalent ? `${e1} ≡ ${e2} (Logically Equivalent)` : `${e1} ≢ ${e2} (NOT Equivalent)`,
      steps: [
        {
          title: 'Truth Table Comparison',
          expression: rows.map((r, i) => `${vars.map((v) => (r[v] ? 'T' : 'F')).join(' ')} | ${r1[i] ? 'T' : 'F'} vs ${r2[i] ? 'T' : 'F'}`).join('\n'),
          explanation: 'Evaluate both expressions across all truth-value combinations so their final output columns can be compared row by row.',
        },
        {
          title: 'Conclusion',
          expression: equivalent ? 'Identical truth columns → Equivalent (≡)' : 'Differing truth columns → Not Equivalent (≢)',
          explanation: equivalent
            ? 'Because both expressions produce identical truth values in every single row, they are logically equivalent (≡).'
            : 'Because at least one row gives different truth values, the two statements are not logically equivalent (≢).',
        },
      ],
    };
  } catch {
    return errorResult('Enter two valid expressions separated by a comma, e.g.: p -> q, !p || q');
  }
}

// 11. De Morgan's Laws
export function solveDeMorgans(input: string): SolverResult {
  const t = input.trim() || '!(p && q)';
  let transformed = t;
  let law = '';

  if (/!\s*\(\s*([^)]+?)\s*(&&|∧|AND)\s*([^)]+?)\s*\)/i.test(t)) {
    const m = t.match(/!\s*\(\s*([^)]+?)\s*(&&|∧|AND)\s*([^)]+?)\s*\)/i)!;
    transformed = `!${m[1].trim()} || !${m[3].trim()}`;
    law = "De Morgan's Law: ~(p ∧ q) ≡ ~p ∨ ~q";
  } else if (/!\s*\(\s*([^)]+?)\s*(\|\||∨|OR)\s*([^)]+?)\s*\)/i.test(t)) {
    const m = t.match(/!\s*\(\s*([^)]+?)\s*(\|\||∨|OR)\s*([^)]+?)\s*\)/i)!;
    transformed = `!${m[1].trim()} && !${m[3].trim()}`;
    law = "De Morgan's Law: ~(p ∨ q) ≡ ~p ∧ ~q";
  } else if (/\(\s*A\s*∪\s*B\s*\)'/i.test(t)) {
    transformed = "A' ∩ B'";
    law = "Set De Morgan's Law: (A ∪ B)' = A' ∩ B'";
  } else if (/\(\s*A\s*∩\s*B\s*\)'/i.test(t)) {
    transformed = "A' ∪ B'";
    law = "Set De Morgan's Law: (A ∩ B)' = A' ∪ B'";
  } else {
    transformed = `~(${t})`;
    law = "De Morgan's Laws distribute negation and flip ∧ ↔ ∨ (or ∪ ↔ ∩).";
  }

  return {
    success: true,
    answer: `${t} ≡ ${transformed}`,
    steps: [
      { title: 'Original Expression', expression: t, explanation: 'Spot the negation applied outside a grouped conjunction (AND/∩) or disjunction (OR/∪) to prepare for distribution.' },
      { title: 'Apply De Morgan’s Law', expression: law, explanation: "De Morgan's Law distributes the negation onto each individual component and flips the connective between AND (∧) and OR (∨)." },
      { title: 'Equivalent Form', expression: transformed, explanation: 'The transformed expression has the exact same truth values as the original for all inputs, confirming logical equivalence.' },
    ],
  };
}

// 12. Logical Arguments (valid or invalid)
export function solveLogicalArgument(input: string): SolverResult {
  const t = input.trim() || 'p -> q, p => q';
  const splitArrow = t.split(/=>|∴|therefore/i).map((s) => s.trim());
  if (splitArrow.length < 2) {
    return errorResult('Enter premises and conclusion separated by =>, e.g.: p -> q, p => q');
  }
  const premises = splitArrow[0].split(',').map((s) => s.trim()).filter(Boolean);
  const conclusion = splitArrow[1];
  const vars = Array.from(new Set([...premises.flatMap(getVars), ...getVars(conclusion)])).sort();
  if (vars.length === 0) return errorResult('Include variables p, q, or r. Example: p -> q, p => q');

  try {
    const rows = generateTruthRows(vars);
    const counterExamples: string[] = [];
    const criticalRows: string[] = [];

    rows.forEach((r) => {
      const premTrue = premises.every((p) => evalLogicExpr(p, r));
      const concTrue = evalLogicExpr(conclusion, r);
      const rowLabel = vars.map((v) => `${v}=${r[v] ? 'T' : 'F'}`).join(', ');
      if (premTrue) {
        criticalRows.push(`${rowLabel} → Conclusion: ${concTrue ? 'T' : 'F'}`);
        if (!concTrue) counterExamples.push(rowLabel);
      }
    });

    const isValid = counterExamples.length === 0;
    return {
      success: true,
      answer: isValid ? 'VALID Argument' : `INVALID Argument (Counterexample: ${counterExamples[0]})`,
      steps: [
        { title: 'Premises & Conclusion', expression: `Premises: ${premises.join(' ; ')} | Conclusion: ${conclusion}`, explanation: 'List all premises and the conclusion; an argument is valid only if true premises never lead to a false conclusion.' },
        { title: 'Critical Rows (All Premises True)', expression: criticalRows.join('\n') || 'None (vacuously valid)', explanation: 'Filter the truth table to critical rows where every premise is True, then check whether the conclusion is also True.' },
        {
          title: 'Validity Verdict',
          expression: isValid ? 'VALID' : `INVALID (fails at ${counterExamples.join(' ; ')})`,
          explanation: isValid
            ? 'Every critical row yields a True conclusion, so no counterexample exists and the argument is valid.'
            : 'At least one critical row has True premises and a False conclusion, providing a counterexample that proves invalidity.',
        },
      ],
    };
  } catch {
    return errorResult('Enter argument like: p -> q, p => q  or  p -> q, !q => !p');
  }
}
