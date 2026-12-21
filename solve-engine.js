/* StudyFlow Solve engine v192 (built from web/solve) */
/* StudyFlow Solve: offline, step-by-step solvers for Senior High School subjects.
   Pure calculation, no network. Uses math.js (vendor/math.js, Apache-2.0) for exact arithmetic, units and algebra.
   The same file runs in the web app and, from the app's own files, in the Android app.
   Each answer is { ok, subject, title, steps:[{t,m}], answer, topic } where t is plain text and m is a line of maths
   written with ^ for powers and sqrt() for roots; the app escapes it and formats it. */
(function (G) {
'use strict';
const M = G.math;
const S = (t, m) => (m === undefined ? { t } : { t, m });

/* ---------- numbers ---------- */
const isFr = x => x && typeof x === 'object' && typeof x.toFraction === 'function';
const fr = x => (isFr(x) ? x : M.fraction(typeof x === 'number' ? +x.toPrecision(12) : x));
const val = x => (isFr(x) ? x.valueOf() : +x);
// A readable number: whole numbers as they are, others to 4 decimal places, very large or small in standard form.
function nf(x, dp) {
  x = val(x); if (!isFinite(x)) return String(x);
  if (Math.abs(x) < 1e-12) return '0';
  const a = Math.abs(x);
  if (a >= 1e9 || a < 1e-4) return stdf(x, 4);
  const r = +x.toFixed(dp === undefined ? 4 : dp);
  return String(Object.is(r, -0) ? 0 : r);
}
function stdf(x, sf) {
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x))), m = +(x / Math.pow(10, e)).toPrecision(sf || 4);
  return m === 10 ? `1 × 10^${e + 1}` : `${m} × 10^${e}`;
}
// Exact fraction text: 7/12, -3, 1/2. Mixed form available with mixed().
function ft(x) { x = fr(x); return x.toFraction(); }
function mixed(x) { x = fr(x); const v = x.valueOf(); if (Number.isInteger(v) || Math.abs(v) < 1) return ft(x); return x.toFraction(true); }
const isInt = x => Number.isInteger(+val(x).toFixed(10));
// Show a value as a fraction when that is short and exact, otherwise as a decimal.
function nice(x) {
  if (isFr(x)) { const s = ft(x); return s.length <= 9 ? s : nf(x); }
  return nf(x);
}
function nums(s) { return (String(s).replace(/(\d),(\d{3})(?!\d)/g, '$1$2').match(/-?\d+(?:\.\d+)?(?:e-?\d+)?/gi) || []).map(Number); }
const sum = a => a.reduce((p, c) => p + c, 0);
const gcd2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };

/* ---------- expressions ---------- */
const FUN = new Set(['sqrt', 'sin', 'cos', 'tan', 'log', 'log10', 'ln', 'exp', 'abs', 'pi', 'e', 'asin', 'acos', 'atan', 'deg', 'rad', 'cbrt', 'nthRoot', 'i']);
// Turn what a student types into something math.js reads: ×, ÷, ², √, π, "log" meaning base 10, "2 x 3".
function norm(s) {
  return String(s)
    .replace(/[×✕✖⋅·]/g, '*').replace(/÷/g, '/').replace(/[−–—]/g, '-').replace(/[“”]/g, '"')
    .replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁴/g, '^4').replace(/¹/g, '^1').replace(/⁰/g, '^0')
    .replace(/√\s*\(/g, 'sqrt(').replace(/√\s*([0-9.]+|[a-z])/gi, 'sqrt($1)').replace(/∛\s*\(?([0-9.]+)\)?/g, 'cbrt($1)')
    .replace(/π/g, 'pi').replace(/GH₵/gi, '').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/≠/g, '!=')
    .replace(/(\d)\s+[xX]\s+(?=\d)/g, '$1*')
    .replace(/\bln\s*\(/g, 'log(').replace(/\bln\s+([0-9.]+)/g, 'log($1)')
    .replace(/\blog_?\s*(\d+)\s*\(/g, 'LOGB$1(').replace(/\blog_?(\d+)\s+([0-9.]+)/g, 'LOGB$1($2)')
    .replace(/\blog\s*\(/g, 'log10(').replace(/\blog\s+([0-9.]+)/g, 'log10($1)')
    .replace(/LOGB(\d+)\(([^()]*)\)/g, 'log($2, $1)')
    .replace(/\s+/g, ' ').trim();
}
// Pretty maths for display: 3 * x ^ 2 -> 3x^2.
function pretty(n) {
  let s = typeof n === 'string' ? n : n.toString({ parenthesis: 'auto', implicit: 'hide' });
  s = s.replace(/\bpi\b/g, 'π').replace(/\s*\^\s*/g, '^').replace(/([a-z0-9π])\s*\*\s*(?=[a-zπ(√])/gi, '$1').replace(/\)\s*\*\s*\(/g, ')(')
       .replace(/\s*\*\s*/g, ' × ').replace(/\s*\/\s*/g, '/').replace(/\+\s*-/g, '- ').replace(/\s+/g, ' ').trim();
  return s;
}
function vars(node) {
  const seen = new Set();
  node.filter(n => n.isSymbolNode).forEach(n => { if (!FUN.has(n.name) && !(n.name in M && typeof M[n.name] === 'function')) seen.add(n.name); });
  return [...seen];
}
function parseSafe(s) { try { return M.parse(s); } catch (e) { return null; } }

/* ---------- polynomials ---------- */
// Coefficients [c0, c1, c2, ...] (exact fractions) of a polynomial in v, or null.
function poly(expr, v) {
  try {
    const r = M.rationalize(expr, {}, true);
    if (!r.coefficients || !r.coefficients.length) {
      const vs = r.variables || []; if (vs.length) return null;
      return [fr(M.evaluate(r.expression.toString()))];
    }
    if (r.variables && r.variables.length && r.variables[0] !== v) return null;
    // a rational expression (x in a denominator) is not a polynomial
    if (r.expression.isOperatorNode && r.expression.op === '/' && vars(r.expression.args[1]).length) return null;
    return r.coefficients.map(c => fr(c));
  } catch (e) { return null; }
}
const deg = c => { let d = c.length - 1; while (d > 0 && val(c[d]) === 0) d--; return d; };
// Write coefficients back as a polynomial: 2x^2 - 5x + 3.
function polyText(c, v) {
  v = v || 'x'; let out = '';
  for (let k = c.length - 1; k >= 0; k--) {
    const a = fr(c[k]); if (val(a) === 0) continue;
    const neg = val(a) < 0, ab = a.abs(), one = val(ab) === 1 && k > 0;
    const coef = one ? '' : (k > 0 && !isInt(ab) ? '(' + ft(ab) + ')' : ft(ab));
    const term = coef + (k === 0 ? '' : k === 1 ? v : v + '^' + k);
    out += out ? (neg ? ' - ' : ' + ') + term : (neg ? '-' : '') + term;
  }
  return out || '0';
}
// Linear in several variables: { coeff: {x: Fraction, y: ...}, c: Fraction } or null if not linear.
function linear(expr, vs) {
  try {
    const node = typeof expr === 'string' ? M.parse(expr) : expr, f = node.compile();
    const at = o => { const sc = {}; vs.forEach(v => (sc[v] = o[v] || 0)); return f.evaluate(sc); };
    const c0 = at({}); const coeff = {};
    vs.forEach(v => { coeff[v] = at({ [v]: 1 }) - c0; });
    // check it really is linear at two random points
    for (let t = 0; t < 2; t++) {
      const p = {}; vs.forEach(v => (p[v] = Math.random() * 7 - 3));
      const want = c0 + sum(vs.map(v => coeff[v] * p[v]));
      if (Math.abs(at(p) - want) > 1e-7 * (1 + Math.abs(want))) return null;
    }
    const cc = {}; vs.forEach(v => (cc[v] = fr(coeff[v])));
    return { coeff: cc, c: fr(c0) };
  } catch (e) { return null; }
}
// Simplify a square root: sqrt(72) -> 6 sqrt(2). Returns [outside, inside].
function surd(n) {
  n = Math.round(n); let out = 1, inn = n;
  for (let k = Math.floor(Math.sqrt(n)); k > 1; k--) if (inn % (k * k) === 0) { out *= k; inn /= k * k; k = Math.floor(Math.sqrt(inn)) + 1; }
  return [out, inn];
}
const surdText = (o, i) => (i === 1 ? String(o) : (o === 1 ? '' : o) + 'sqrt(' + i + ')');

/* ---------- registry ---------- */
const ROUTES = [];   // [{name, test(q, raw) -> answer|null}] tried in order by ask()
const TOOLS = [];    // calculators shown as forms: {id, subject, name, topic, fields:[{k,label,unit,ph}], run(v)}
function route(name, fn) { ROUTES.push({ name, fn }); }
function tool(t) { TOOLS.push(t); }
function done(subject, title, steps, answer, topic) { return { ok: true, subject, title, steps, answer, topic: topic || title }; }
function fail(msg) { return { ok: false, msg }; }

G.__SF = { M, S, fr, val, nf, stdf, ft, mixed, isInt, nice, nums, sum, gcd2, norm, pretty, vars, parseSafe, poly, deg, polyText, linear, surd, surdText, route, tool, done, fail, ROUTES, TOOLS, isFr };
})(typeof window !== 'undefined' ? window : globalThis);

/* Solve: algebra. Linear, quadratic and cubic equations, simultaneous equations, inequalities, expressions. */
(function (G) {
'use strict';
const { M, S, fr, val, nf, ft, isInt, nice, norm, pretty, vars, parseSafe, poly, deg, polyText, linear, surd, surdText, route, done, fail } = G.__SF;
const CM = 'Mathematics';

/* ---------- one equation in one unknown ---------- */
function solveLinear(lhs, rhs, v, show) {
  const L = poly(lhs, v), R = poly(rhs, v); if (!L || !R) return null;
  const a1 = fr(L[1] || 0), b1 = fr(L[0] || 0), a2 = fr(R[1] || 0), b2 = fr(R[0] || 0);
  const steps = [S('Write the equation', show)];
  const simp = polyText([b1, a1], v) + ' = ' + polyText([b2, a2], v);
  if (simp.replace(/\s/g, '') !== show.replace(/\s/g, '')) steps.push(S('Expand brackets and collect like terms on each side', simp));
  let A = a1, B = b1;
  if (val(a2) !== 0) { A = a1.sub(a2); steps.push(S(`${val(a2) > 0 ? 'Subtract' : 'Add'} ${polyText([0, a2.abs()], v)} ${val(a2) > 0 ? 'from' : 'to'} both sides`, polyText([b1, A], v) + ' = ' + ft(b2))); }
  if (val(A) === 0) return val(b1) === val(b2) ? done(CM, 'Linear equation', steps.concat(S('Both sides are always equal')), 'Every value of ' + v + ' works', 'Linear equations')
                                                : done(CM, 'Linear equation', steps.concat(S('The ' + v + ' terms cancel and the numbers do not match')), 'No solution', 'Linear equations');
  let rhsV = b2;
  if (val(B) !== 0) { rhsV = b2.sub(B); steps.push(S(`${val(B) > 0 ? 'Subtract' : 'Add'} ${ft(B.abs())} ${val(B) > 0 ? 'from' : 'to'} both sides`, polyText([0, A], v) + ' = ' + ft(rhsV))); }
  const x = rhsV.div(A);
  if (val(A) !== 1) steps.push(S(`Divide both sides by ${ft(A)}`, `${v} = ${ft(rhsV)}/${ft(A)}`.replace('/1', '')));
  const ans = `${v} = ${ft(x)}` + (isInt(x) ? '' : ` (≈ ${nf(x)})`);
  steps.push(S('So', ans));
  try { const chk = M.evaluate(lhs, { [v]: val(x) }); steps.push(S(`Check: put ${v} = ${ft(x)} into the left side`, `${nf(chk)} = ${nf(M.evaluate(rhs, { [v]: val(x) }))}`)); } catch (e) {}
  return done(CM, 'Linear equation', steps, ans, 'Linear equations');
}

function quadSteps(a, b, c, v, steps) {
  a = fr(a); b = fr(b); c = fr(c);
  steps.push(S(`Compare with a${v}^2 + b${v} + c = 0: a = ${ft(a)}, b = ${ft(b)}, c = ${ft(c)}`));
  const D = b.mul(b).sub(a.mul(c).mul(4));
  steps.push(S('Discriminant: b^2 - 4ac', `(${ft(b)})^2 - 4(${ft(a)})(${ft(c)}) = ${ft(D)}`));
  const allInt = [a, b, c].every(isInt);
  const Dv = val(D);
  if (Dv < 0) {
    const [o, i] = surd(-Dv);
    steps.push(S('The discriminant is negative, so there are no real roots'));
    let cx;
    if ([a, b].every(isInt)) { const B = -Math.round(val(b)), A2 = 2 * Math.round(val(a)), g = [B, o, A2].reduce((p, q) => { p = Math.abs(p); q = Math.abs(q); while (q) [p, q] = [q, p % q]; return p; }) || 1;
      const im = (o / g === 1 ? '' : o / g) + (i === 1 ? '' : 'sqrt(' + i + ')') + 'i'; cx = A2 / g === 1 ? `${v} = ${B / g} ± ${im}` : `${v} = (${B / g} ± ${im}) / ${A2 / g}`; }
    else cx = `${v} = ${nf(-val(b) / (2 * val(a)))} ± ${nf(Math.sqrt(-Dv) / Math.abs(2 * val(a)))}i`;
    steps.push(S('Using complex numbers (Elective Maths)', cx));
    return { ans: 'No real roots (' + cx + ')' };
  }
  const sq = Math.sqrt(Dv);
  if (allInt && Number.isInteger(Math.round(sq * 1e9) / 1e9)) {
    // rational roots: factorise
    const r1 = b.neg().add(Math.round(sq)).div(a.mul(2)), r2 = b.neg().sub(Math.round(sq)).div(a.mul(2));
    const fac = r => { const f = fr(r); const n = Math.round(val(f) * 1e9) / 1e9; // (x - r) or (qx - p)
      const s = ft(f); if (!s.includes('/')) return `(${v} ${n >= 0 ? '-' : '+'} ${Math.abs(n)})`.replace(` - 0)`, ')').replace(` + 0)`, ')');
      const [p, q] = s.replace('-', '').split('/'); return `(${q}${v} ${val(f) >= 0 ? '-' : '+'} ${p})`; };
    let k = a; const f1 = fac(r1), f2 = fac(r2);
    // leading factor left over after the two brackets
    const lead = (s => s.includes('/') ? fr(s.split('/')[1]) : fr(1));
    k = a.div(lead(ft(r1))).div(lead(ft(r2)));
    const pre = val(k) === 1 ? '' : val(k) === -1 ? '-' : ft(k);
    steps.push(S('The discriminant is a perfect square, so the quadratic factorises', `${pre}${f1}${r1.equals(r2) ? '^2' : f2} = 0`));
    if (r1.equals(r2)) { steps.push(S('Both brackets give the same value', `${v} = ${ft(r1)}`)); return { ans: `${v} = ${ft(r1)} (repeated root)` }; }
    steps.push(S('Set each bracket to zero', `${v} = ${ft(r1)}  or  ${v} = ${ft(r2)}`));
    const lo = val(r1) < val(r2) ? r1 : r2, hi = lo === r1 ? r2 : r1;
    return { ans: `${v} = ${ft(lo)} or ${v} = ${ft(hi)}` };
  }
  steps.push(S('Use the quadratic formula', `${v} = (-b ± sqrt(b^2 - 4ac)) / 2a`));
  steps.push(S('Substitute', `${v} = (${ft(b.neg())} ± sqrt(${ft(D)})) / ${ft(a.mul(2))}`));
  let exact = '';
  if (allInt) { const [o, i] = surd(Dv); if (o > 1) steps.push(S('Simplify the root', `sqrt(${Dv}) = ${surdText(o, i)}`));
    // divide through by the common factor where possible
    const g = [Math.round(val(b)), o, Math.round(val(a)) * 2].reduce((p, q) => { p = Math.abs(p); q = Math.abs(q); while (q) [p, q] = [q, p % q]; return p; });
    const nb = -Math.round(val(b)) / g, no = o / g, den = Math.round(val(a)) * 2 / g;
    exact = den === 1 ? `${v} = ${nb} ± ${surdText(no, i)}` : `${v} = (${nb} ± ${surdText(no, i)}) / ${den}`;
    steps.push(S('Exact roots', exact)); }
  const x1 = (-val(b) + sq) / (2 * val(a)), x2 = (-val(b) - sq) / (2 * val(a));
  steps.push(S('As decimals', `${v} ≈ ${nf(Math.min(x1, x2), 3)}  or  ${v} ≈ ${nf(Math.max(x1, x2), 3)}`));
  return { ans: (exact ? exact + ', so ' : '') + `${v} ≈ ${nf(Math.min(x1, x2), 3)} or ${v} ≈ ${nf(Math.max(x1, x2), 3)}` };
}

function solveOne(lhs, rhs, v, show) {
  const P = poly(`(${lhs}) - (${rhs})`, v);
  if (!P) return null;
  const d = deg(P);
  if (d <= 1) return solveLinear(lhs, rhs, v, show);
  const steps = [S('Write the equation', show)];
  const std = polyText(P, v) + ' = 0';
  if (std.replace(/\s/g, '') !== show.replace(/\s/g, '')) steps.push(S('Bring every term to one side and simplify', std));
  if (d === 2) { const r = quadSteps(P[2], P[1], P[0], v, steps); return done(CM, 'Quadratic equation', steps, r.ans, 'Quadratic equations'); }
  if (d === 3) return cubic(P, v, steps);
  // degree 4 and above: numerical roots
  const roots = numRoots(P.map(val));
  steps.push(S(`A degree-${d} equation: find where the left side equals zero`));
  return done(CM, 'Polynomial equation', steps, roots.length ? roots.map(r => `${v} ≈ ${nf(r, 3)}`).join(', ') : 'No real roots', 'Polynomials');
}

// Cubic: try factors of the constant term (factor theorem), then solve the quadratic that is left.
function cubic(P, v, steps) {
  const ints = P.every(isInt) ? P.map(c => Math.round(val(c))) : null;
  const f = x => P.reduce((s, c, k) => s + val(c) * Math.pow(x, k), 0);
  if (ints && ints[0] !== 0) {
    const divs = n => { n = Math.abs(n); const o = []; for (let i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; };
    const cands = [];
    divs(ints[0]).forEach(p => divs(ints[3]).forEach(q => { cands.push(p / q, -p / q); }));
    const root = cands.find(c => Math.abs(f(c)) < 1e-9);
    if (root !== undefined) {
      const r = fr(root);
      steps.push(S(`Factor theorem: try factors of ${ints[0]}. f(${ft(r)}) = 0, so (${v} ${val(r) >= 0 ? '-' : '+'} ${ft(r.abs())}) is a factor`));
      // synthetic division
      const a = fr(P[3]), b = fr(P[2]).add(a.mul(r)), c = fr(P[1]).add(b.mul(r));
      steps.push(S('Divide by that factor', `(${v} ${val(r) >= 0 ? '-' : '+'} ${ft(r.abs())})(${polyText([c, b, a], v)}) = 0`));
      const rr = quadSteps(a, b, c, v, steps);
      return done(CM, 'Cubic equation', steps, /^No real roots/.test(rr.ans) ? `${v} = ${ft(r)} (the other two roots are not real: ${rr.ans.replace(/^No real roots \((.*)\)$/, '$1')})` : `${v} = ${ft(r)}, ` + rr.ans, 'Polynomials and the factor theorem');
    }
  }
  const roots = numRoots(P.map(val));
  steps.push(S('No whole-number factor, so the roots are found numerically'));
  return done(CM, 'Cubic equation', steps, roots.map(x => `${v} ≈ ${nf(x, 3)}`).join(', '), 'Polynomials and the factor theorem');
}
// Real roots of a polynomial by bisection between sign changes.
function numRoots(c) {
  const f = x => c.reduce((s, a, k) => s + a * Math.pow(x, k), 0), out = [];
  const lim = 1 + Math.max(...c.slice(0, -1).map(a => Math.abs(a / c[c.length - 1])));
  let px = -lim, pf = f(px);
  for (let i = 1; i <= 4000; i++) {
    const x = -lim + (2 * lim * i) / 4000, fx = f(x);
    if (Math.abs(fx) < 1e-12) { if (!out.some(r => Math.abs(r - x) < 1e-6)) out.push(x); }
    else if (pf * fx < 0) { let a = px, b = x; for (let k = 0; k < 80; k++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } const r = (a + b) / 2; if (!out.some(q => Math.abs(q - r) < 1e-6)) out.push(r); }
    px = x; pf = fx;
  }
  return out;
}

/* ---------- simultaneous equations ---------- */
function system(eqs, vs) {
  const rows = [];
  for (const e of eqs) { const [l, r] = e.split('='); const L = linear(`(${l}) - (${r})`, vs); if (!L) return null; rows.push(L); }
  const steps = eqs.map((e, i) => S(`Equation (${i + 1})`, pretty(e)));
  if (vs.length === 2 && rows.length === 2) {
    const [x, y] = vs;
    const a1 = rows[0].coeff[x], b1 = rows[0].coeff[y], c1 = rows[0].c.neg(), a2 = rows[1].coeff[x], b2 = rows[1].coeff[y], c2 = rows[1].c.neg();
    const lin = (a, b, c) => `${polyText([0, a], x)} ${val(b) < 0 ? '-' : '+'} ${polyText([0, b.abs()], y)} = ${ft(c)}`.replace(/^0 \+ /, '');
    steps.push(S('Arrange both as ax + by = c', lin(a1, b1, c1) + '   and   ' + lin(a2, b2, c2)));
    const D = a1.mul(b2).sub(a2.mul(b1));
    if (val(D) === 0) return done(CM, 'Simultaneous equations', steps.concat(S('The equations are parallel lines')), 'No single solution (the lines are parallel or the same)', 'Simultaneous linear equations');
    // elimination of x
    steps.push(S(`Multiply (1) by ${ft(a2)} and (2) by ${ft(a1)} so the ${x} terms match`,
      `${lin(a1.mul(a2), b1.mul(a2), c1.mul(a2))}   and   ${lin(a2.mul(a1), b2.mul(a1), c2.mul(a1))}`));
    const by = b1.mul(a2).sub(b2.mul(a1)), cy = c1.mul(a2).sub(c2.mul(a1));
    steps.push(S('Subtract to remove ' + x, `${polyText([0, by], y)} = ${ft(cy)}`));
    const Y = cy.div(by); steps.push(S('Divide', `${y} = ${ft(Y)}`));
    const X = c1.sub(b1.mul(Y)).div(a1.equals(0) ? a2 : a1);
    const X2 = val(a1) !== 0 ? c1.sub(b1.mul(Y)).div(a1) : c2.sub(b2.mul(Y)).div(a2);
    steps.push(S(`Put ${y} = ${ft(Y)} into equation (${val(a1) !== 0 ? 1 : 2})`, `${x} = ${ft(X2)}`));
    return done(CM, 'Simultaneous equations', steps, `${x} = ${ft(X2)}, ${y} = ${ft(Y)}`, 'Simultaneous linear equations');
  }
  // three or more unknowns: elimination with matrices
  const A = rows.map(r => vs.map(v => val(r.coeff[v]))), b = rows.map(r => -val(r.c));
  try {
    const sol = M.lusolve(A, b).map(r => r[0]);
    steps.push(S('Eliminate one unknown at a time (written here as a matrix calculation)', `A × [${vs.join(', ')}] = [${b.map(n => nf(n)).join(', ')}]`));
    return done(CM, 'Simultaneous equations', steps, vs.map((v, i) => `${v} = ${nice(fr(sol[i]))}`).join(', '), 'Simultaneous linear equations');
  } catch (e) { return done(CM, 'Simultaneous equations', steps, 'No single solution', 'Simultaneous linear equations'); }
}

/* ---------- inequalities ---------- */
function inequality(s) {
  const m = s.match(/^(.*?)(<=|>=|<|>)(.*)$/); if (!m) return null;
  const [, l, op, r] = m; const n = parseSafe(`(${l}) - (${r})`); if (!n) return null;
  const vs = vars(n); if (vs.length !== 1) return null; const v = vs[0];
  const P = poly(`(${l}) - (${r})`, v); if (!P) return null;
  const steps = [S('Write the inequality', pretty(s))];
  const flip = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' }, sym = { '<': '<', '>': '>', '<=': '≤', '>=': '≥' };
  if (deg(P) <= 1) {
    const a = fr(P[1] || 0), c = fr(P[0] || 0);
    steps.push(S('Collect terms on one side', `${polyText([c, a], v)} ${sym[op]} 0`));
    if (val(a) === 0) return done(CM, 'Linear inequality', steps, val(c) < 0 === (op[0] === '<') ? 'True for every ' + v : 'No solution', 'Linear inequalities');
    steps.push(S(`${val(c) > 0 ? 'Subtract' : 'Add'} ${ft(c.abs())} on both sides`, `${polyText([0, a], v)} ${sym[op]} ${ft(c.neg())}`));
    let o = op; if (val(a) < 0) { o = flip[op]; steps.push(S(`Divide by ${ft(a)}. Dividing by a negative number reverses the sign`)); }
    else steps.push(S(`Divide both sides by ${ft(a)}`));
    const x = c.neg().div(a);
    return done(CM, 'Linear inequality', steps.concat(S('So', `${v} ${sym[o]} ${ft(x)}`)), `${v} ${sym[o]} ${ft(x)}`, 'Linear inequalities');
  }
  if (deg(P) === 2) {
    const a = val(P[2]), b = val(P[1] || 0), c = val(P[0] || 0), D = b * b - 4 * a * c;
    steps.push(S('Solve the matching equation first', `${polyText(P, v)} = 0`));
    if (D < 0) return done(CM, 'Quadratic inequality', steps.concat(S('No real roots, so the expression keeps one sign')), (a > 0) === (op[0] === '>') ? 'True for every ' + v : 'No solution', 'Quadratic inequalities');
    const r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a), lo = Math.min(r1, r2), hi = Math.max(r1, r2);
    steps.push(S('Roots', `${v} = ${nf(lo)}, ${v} = ${nf(hi)}`));
    const between = (a > 0) === (op[0] === '<'); const eq = op.length === 2;
    steps.push(S(`The graph is a ${a > 0 ? 'U' : 'n'} shape, so it is ${op[0] === '<' ? 'below' : 'above'} zero ${between ? 'between' : 'outside'} the roots`));
    const ans = between ? `${nf(lo)} ${eq ? '≤' : '<'} ${v} ${eq ? '≤' : '<'} ${nf(hi)}` : `${v} ${eq ? '≤' : '<'} ${nf(lo)} or ${v} ${eq ? '≥' : '>'} ${nf(hi)}`;
    return done(CM, 'Quadratic inequality', steps, ans, 'Quadratic inequalities');
  }
  return null;
}

/* ---------- routes ---------- */
// Simultaneous: two or more equations separated by "and", ";" or ","
route('system', Q => {
  const parts = Q.n.split(/\s*(?:;|\band\b|,(?![^()]*\)))\s*/).filter(p => p.includes('=') && !/[<>]/.test(p));
  if (parts.length < 2) return null;
  const vs = new Set(); for (const p of parts) { const n = parseSafe(p.replace('=', '-(') + ')'); if (!n) return null; vars(n).forEach(v => vs.add(v)); }
  if (vs.size < 2 || vs.size > 4) return null;
  return system(parts, [...vs].sort());
});
route('inequality', Q => (/(<=|>=|<|>)/.test(Q.n) && !/->|=>/.test(Q.n) ? inequality(Q.n) : null));
route('equation', Q => {
  const s = Q.n; if ((s.match(/=/g) || []).length !== 1 || /[<>!]/.test(s)) return null;
  const [l, r] = s.split('='); if (!l.trim() || !r.trim()) return null;
  const n = parseSafe(`(${l}) - (${r})`); if (!n) return null;
  let vs = vars(n); if (Q.want && vs.includes(Q.want)) vs = [Q.want];
  if (vs.length !== 1) return null;
  if (/\b(sin|cos|tan)\b/.test(s)) return null;   // trig equations have their own route
  return solveOne(l, r, vs[0], pretty(l) + ' = ' + pretty(r));
});

// Factorise, expand, simplify
route('factorise', Q => {
  const m = Q.low.match(/^(?:factori[sz]e|factor)\s+(.+)$/); if (!m) return null;
  const e = norm(m[1]); const n = parseSafe(e); if (!n) return null; const vs = vars(n); if (vs.length !== 1) return null;
  const v = vs[0], P = poly(e, v); if (!P) return null;
  const steps = [S('Expression', pretty(e))];
  const d = deg(P);
  // common factor first
  const ints = P.every(isInt) ? P.map(c => Math.round(val(c))) : null;
  let g = ints ? ints.reduce((a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; }) : 1;
  let low = 0; while (low < d && val(P[low]) === 0) low++;
  let Q2 = P.slice(low).map(c => fr(c).div(g));
  const pre = (g !== 1 ? g : '') + (low ? (low === 1 ? v : `${v}^${low}`) : '');
  if (pre) steps.push(S('Take out the common factor', `${pre}(${polyText(Q2, v)})`));
  const dd = deg(Q2);
  if (dd === 2) {
    const a = Q2[2], b = Q2[1] || fr(0), c = Q2[0] || fr(0), D = val(b.mul(b).sub(a.mul(c).mul(4)));
    if (D >= 0 && Number.isInteger(Math.round(Math.sqrt(D) * 1e9) / 1e9) && [a, b, c].every(isInt)) {
      const s = Math.round(Math.sqrt(D)), A = Math.round(val(a)), B = Math.round(val(b)), C = Math.round(val(c));
      // split the middle term: find p, q with p*q = a*c and p + q = b
      let p, q; for (let i = -Math.abs(A * C) - Math.abs(B) - 1; i <= Math.abs(A * C) + Math.abs(B) + 1; i++) { if (i !== 0 && (A * C) % i === 0 && i + (A * C) / i === B) { p = i; q = (A * C) / i; break; } if (i === 0 && A * C === 0 && B === 0) { p = 0; q = 0; break; } }
      if (p !== undefined && A * C !== 0) steps.push(S(`Find two numbers that multiply to ac = ${A * C} and add to b = ${B}: ${p} and ${q}`, `${polyText([0, 0, A], v)} ${p < 0 ? '-' : '+'} ${Math.abs(p)}${v} ${q < 0 ? '-' : '+'} ${Math.abs(q)}${v} ${C < 0 ? '-' : '+'} ${Math.abs(C)}`));
      const r1 = (-B + s) / (2 * A), r2 = (-B - s) / (2 * A);
      const br = r => { const f = fr(r), t = ft(f); if (!t.includes('/')) return `(${v} ${r > 0 ? '-' : '+'} ${Math.abs(r)})`.replace(/ [-+] 0\)/, ')'); const [nn, dd2] = t.replace('-', '').split('/'); return `(${dd2}${v} ${r > 0 ? '-' : '+'} ${nn})`; };
      const k = fr(A).div(fr(ft(fr(r1)).includes('/') ? ft(fr(r1)).split('/')[1] : 1)).div(fr(ft(fr(r2)).includes('/') ? ft(fr(r2)).split('/')[1] : 1));
      const kk = val(k) === 1 ? '' : val(k) === -1 ? '-' : ft(k);
      const res = (pre ? pre : '') + kk + (r1 === r2 ? br(r1) + '^2' : br(r1) + br(r2));
      steps.push(S('Factorised', res));
      return done(CM, 'Factorisation', steps, res, 'Factorisation');
    }
    if (D < 0 || true) { const res = pre ? `${pre}(${polyText(Q2, v)})` : polyText(Q2, v); steps.push(S('The quadratic part has no whole-number factors')); return done(CM, 'Factorisation', steps, res, 'Factorisation'); }
  }
  // higher degree: use rational roots
  const roots = numRoots(Q2.map(val)).filter(r => Math.abs(r - Math.round(r * 6) / 6) < 1e-9).map(r => Math.round(r * 6) / 6);
  if (roots.length) { const res = (pre || '') + (val(Q2[dd]) !== 1 ? ft(Q2[dd]) : '') + roots.map(r => `(${v} ${r > 0 ? '-' : '+'} ${ft(fr(Math.abs(r)))})`).join('') + (roots.length < dd ? '(...)' : '');
    steps.push(S('Using the factor theorem on each root', roots.map(r => `f(${ft(fr(r))}) = 0`).join(', ')));
    return done(CM, 'Factorisation', steps, res, 'Factorisation'); }
  return done(CM, 'Factorisation', steps, pre ? `${pre}(${polyText(Q2, v)})` : pretty(e), 'Factorisation');
});
route('expand', Q => {
  const m = Q.low.match(/^(?:expand|multiply out|remove the brackets in|simplify)\s+(.+)$/); if (!m) return null;
  const e = norm(m[1]); const n = parseSafe(e); if (!n || e.includes('=')) return null;
  const vs = vars(n); if (!vs.length) return null;
  try {
    const r = M.rationalize(e); const s = M.simplify(e);
    const out = /expand|multiply|brackets/.test(Q.low) ? pretty(r) : pretty(s.toString().length <= r.toString().length ? s : r);
    return done(CM, /expand|multiply|brackets/.test(Q.low) ? 'Expanding brackets' : 'Simplifying', [S('Expression', pretty(e)), S('Multiply out every bracket and collect like terms', out)], out, 'Algebraic expressions');
  } catch (e2) { return null; }
});
// Change the subject of a formula, e.g. "make r the subject of A = pi r^2" (common forms only)
route('subject', Q => {
  const m = Q.raw.match(/make\s+([a-zA-Z])\s+the\s+subject\s+(?:of\s+)?(?:the\s+formula\s+)?(.+)$/i); if (!m) return null;
  const v = m[1], e = norm(m[2]); if (!e.includes('=')) return null;
  let [l, r] = e.split('=').map(s => s.trim());
  if (vars(M.parse(l)).includes(v) && !vars(M.parse(r)).includes(v)) [l, r] = [r, l];
  const steps = [S('Formula', pretty(e))];
  const zero = node => node.transform(n => (n.isSymbolNode && n.name === v ? new M.ConstantNode(0) : n));
  try {
    const n = M.parse(r), d1 = M.derivative(n, v), d2 = M.derivative(d1, v);
    if (d1.toString() === '0') return null;
    if (d2.toString() === '0') {           // the unknown appears once, to the first power
      const rest = M.simplify(zero(n)), coef = M.simplify(d1);
      if (rest.toString() !== '0') steps.push(S(`Move the terms without ${v} to the other side`, `${pretty(coef.toString() === '1' ? v : '(' + coef + ')' + v)} = ${pretty(l)} - (${pretty(rest)})`));
      const sol = M.simplify(`(${l} - (${rest})) / (${coef})`);
      if (coef.toString() !== '1') steps.push(S(`Divide both sides by ${pretty(coef)}`));
      return done(CM, 'Change of subject', steps, `${v} = ${pretty(sol)}`, 'Change of subject');
    }
    if (M.derivative(d2, v).toString() === '0' && M.simplify(zero(d1)).toString() === '0') {   // only v^2 appears
      const k = M.simplify(`(${d2}) / 2`), rest = M.simplify(zero(n));
      const inside = M.simplify(`(${l} - (${rest})) / (${k})`);
      steps.push(S(`Get ${v}^2 on its own`, `${v}^2 = ${pretty(inside)}`), S('Take the square root of both sides'));
      return done(CM, 'Change of subject', steps, `${v} = sqrt(${pretty(inside)})`, 'Change of subject');
    }
  } catch (e2) {}
  return null;
});

G.__SF.alg = { solveOne, system, inequality, quadSteps, numRoots };
})(typeof window !== 'undefined' ? window : globalThis);

/* Solve: number work, statistics, sequences, trigonometry, mensuration, calculus, matrices, units. */
(function (G) {
'use strict';
const { M, S, fr, val, nf, stdf, ft, mixed, isInt, nice, nums, sum, gcd2, norm, pretty, vars, parseSafe, poly, deg, polyText, surd, surdText, route, tool, done } = G.__SF;
const CM = 'Mathematics', EM = 'Additional Mathematics';
const MF = M.create(M.all, { number: 'Fraction' });

/* ---------- arithmetic ---------- */
// Fractions and plain sums, with the working for adding or subtracting two fractions.
route('arith', Q => {
  let s = Q.n.replace(/^(?:what is|calculate|evaluate|work out|simplify|find)\s+/i, '').replace(/\?$/, '');
  // mixed numbers: 2 1/3 -> (2 + 1/3)
  s = s.replace(/(\d+)\s+(\d+)\/(\d+)/g, '($1 + $2/$3)');
  if (!/^[\d\s+\-*/^().,%]+$/.test(s) || !/[+\-*/^]/.test(s.replace(/^-/, ''))) return null;
  const n = parseSafe(s.replace(/%/g, '/100')); if (!n) return null;
  let v; try { v = MF.evaluate(s.replace(/%/g, '/100')); } catch (e) { try { v = M.evaluate(s.replace(/%/g, '/100')); } catch (e2) { return null; } }
  const steps = [S('Work it out in the order BODMAS: brackets, powers, division and multiplication, then addition and subtraction', pretty(s))];
  const two = s.match(/^\(?\s*(\d+)\s*\/\s*(\d+)\s*\)?\s*([+-])\s*\(?\s*(\d+)\s*\/\s*(\d+)\s*\)?$/);
  if (two) {
    const [, a, b, op, c, d] = two.map((x, i) => (i && i !== 3 ? +x : x)); const L = b * d / gcd2(b, d);
    steps.push(S(`Lowest common denominator of ${b} and ${d} is ${L}`, `${a}/${b} = ${a * L / b}/${L},  ${c}/${d} = ${c * L / d}/${L}`));
    steps.push(S(op === '+' ? 'Add the numerators' : 'Subtract the numerators', `${a * L / b} ${op} ${c * L / d} = ${op === '+' ? a * L / b + c * L / d : a * L / b - c * L / d}, over ${L}`));
  }
  const isF = v && typeof v.toFraction === 'function';
  const ans = isF ? (isInt(v) ? ft(v) : `${ft(v)}${Math.abs(val(v)) > 1 ? ' = ' + mixed(v) : ''} ≈ ${nf(v)}`) : nf(typeof v === 'number' ? v : val(v));
  steps.push(S('Answer', ans));
  return done(CM, 'Arithmetic', steps, ans, 'Number and numeration');
});

/* ---------- percentages, ratio, interest ---------- */
route('percent', Q => {
  const l = Q.low.replace(/,(\d{3})/g, '$1'); let m;
  if ((m = l.match(/(-?[\d.]+)\s*%\s*of\s*(?:gh[₵¢c]?|₵|\$)?\s*(-?[\d.]+)/))) { const p = +m[1], x = +m[2], r = p * x / 100;
    return done(CM, 'Percentage of an amount', [S(`${p}% means ${p} out of 100`), S('Multiply', `${p}/100 × ${x} = ${nf(r)}`)], nf(r), 'Percentages'); }
  if ((m = l.match(/(?:what )?(?:percent(?:age)?)\s*(?:is|of)?\s*([\d.]+)\s*(?:of|out of)\s*([\d.]+)/)) || (m = l.match(/([\d.]+)\s*(?:as a percentage of|out of|as a % of)\s*([\d.]+)/))) {
    const a = +m[1], b = +m[2], r = a / b * 100;
    return done(CM, 'One amount as a percentage of another', [S('Write it as a fraction and multiply by 100', `${a}/${b} × 100 = ${nf(r, 2)}%`)], nf(r, 2) + '%', 'Percentages'); }
  if ((m = l.match(/(increase|decrease|reduce)\s*(?:gh[₵¢c]?|₵|\$)?\s*([\d.]+)\s*by\s*([\d.]+)\s*%/))) { const up = m[1] === 'increase', x = +m[2], p = +m[3], k = up ? 1 + p / 100 : 1 - p / 100;
    return done(CM, `Percentage ${up ? 'increase' : 'decrease'}`, [S(`The new amount is ${up ? 100 + p : 100 - p}% of the old`), S('Multiply', `${x} × ${nf(k)} = ${nf(x * k)}`)], nf(x * k), 'Percentages'); }
  if ((m = l.match(/percentage (?:change|increase|decrease|error)\s*(?:from)?\s*([\d.]+)\s*to\s*([\d.]+)/))) { const a = +m[1], b = +m[2], r = (b - a) / a * 100;
    return done(CM, 'Percentage change', [S('Change ÷ original × 100', `(${b} - ${a}) / ${a} × 100 = ${nf(r, 2)}%`)], `${nf(r, 2)}% ${r >= 0 ? 'increase' : 'decrease'}`, 'Percentages'); }
  if ((m = l.match(/cost price\s*(?:of|is|=)?\s*(?:gh[₵¢c]?|₵)?\s*([\d.]+).*?selling price\s*(?:of|is|=)?\s*(?:gh[₵¢c]?|₵)?\s*([\d.]+)/)) || (m = l.match(/bought (?:for|at)\s*(?:gh[₵¢c]?|₵)?\s*([\d.]+).*?sold (?:for|at)\s*(?:gh[₵¢c]?|₵)?\s*([\d.]+)/))) {
    const cp = +m[1], sp = +m[2], pr = sp - cp, r = pr / cp * 100;
    return done(CM, pr >= 0 ? 'Profit percent' : 'Loss percent', [S(pr >= 0 ? 'Profit = selling price - cost price' : 'Loss = cost price - selling price', `${nf(Math.abs(pr))}`), S('Percentage = profit or loss ÷ cost price × 100', `${nf(Math.abs(pr))} / ${cp} × 100 = ${nf(Math.abs(r), 2)}%`)], `${pr >= 0 ? 'Profit' : 'Loss'} of ${nf(Math.abs(r), 2)}%`, 'Percentages');
  }
  return null;
});
route('ratio', Q => {
  const l = Q.low; let m;
  if ((m = l.match(/(?:share|divide)\s*(?:gh[₵¢c]?|₵|\$)?\s*([\d.,]+)\s*(?:between .*? )?(?:in|into)?\s*(?:the)?\s*(?:ratio)?\s*([\d.]+(?:\s*:\s*[\d.]+)+)/))) {
    const tot = +m[1].replace(/,/g, ''), parts = m[2].split(':').map(Number), T = sum(parts);
    const sh = parts.map(p => p / T * tot);
    return done(CM, 'Sharing in a ratio', [S('Add the parts', `${parts.join(' + ')} = ${T}`), ...parts.map((p, i) => S(`Share ${i + 1}`, `${p}/${T} × ${tot} = ${nf(sh[i])}`))], sh.map(x => nf(x)).join(' : '), 'Ratio and proportion');
  }
  if ((m = l.match(/(?:simplify)\s*(?:the ratio)?\s*([\d.]+(?:\s*:\s*[\d.]+)+)/))) {
    let p = m[1].split(':').map(Number); const k = Math.pow(10, Math.max(...p.map(x => (String(x).split('.')[1] || '').length))); p = p.map(x => Math.round(x * k));
    const g = p.reduce(gcd2); const r = p.map(x => x / g);
    return done(CM, 'Simplifying a ratio', [S(`Divide every part by the highest common factor, ${g}`, r.join(' : '))], r.join(' : '), 'Ratio and proportion');
  }
  return null;
});
function interest(kind, P, R, T) {
  if (kind === 'simple') { const I = P * R * T / 100;
    return done(CM, 'Simple interest', [S('Simple interest = P × R × T / 100', `${nf(P)} × ${R} × ${T} / 100 = ${nf(I, 2)}`), S('Amount = principal + interest', `${nf(P)} + ${nf(I, 2)} = ${nf(P + I, 2)}`)], `Interest ${nf(I, 2)}, amount ${nf(P + I, 2)}`, 'Simple and compound interest'); }
  const A = P * Math.pow(1 + R / 100, T);
  return done(CM, 'Compound interest', [S('Amount = P(1 + R/100)^n', `${nf(P)} × (1 + ${R}/100)^${T} = ${nf(A, 2)}`), S('Compound interest = amount - principal', `${nf(A, 2)} - ${nf(P)} = ${nf(A - P, 2)}`)], `Amount ${nf(A, 2)}, interest ${nf(A - P, 2)}`, 'Simple and compound interest');
}
route('interest', Q => {
  const l = Q.low.replace(/,(\d{3})/g, '$1'); const m = l.match(/(simple|compound)\s+interest/); if (!m) return null;
  const R = (l.match(/([\d.]+)\s*%/) || [])[1]; const T = (l.match(/([\d.]+)\s*(years?|yrs?|months?)/) || []);
  const P = nums(l.replace(/([\d.]+)\s*%/, '').replace(/([\d.]+)\s*(years?|yrs?|months?)/, '')).filter(x => x > 0)[0];
  if (!R || !T[1] || !P) return null;
  return interest(m[1], P, +R, /month/.test(T[2]) ? +T[1] / 12 : +T[1]);
});
tool({ id: 'interest', subject: CM, name: 'Simple or compound interest', topic: 'Simple and compound interest',
  fields: [{ k: 'P', label: 'Principal', unit: 'GH₵' }, { k: 'R', label: 'Rate', unit: '% per year' }, { k: 'T', label: 'Time', unit: 'years' }, { k: 'kind', label: 'Type', opts: ['simple', 'compound'] }],
  run: v => interest(v.kind || 'simple', +v.P, +v.R, +v.T) });

/* ---------- indices, logs, surds, standard form, rounding ---------- */
route('surd', Q => {
  const m = Q.n.match(/^(?:simplify\s+)?sqrt\((\d+)\)$/i) || Q.n.match(/^(?:simplify\s+)?(\d+)\s*\*?\s*sqrt\((\d+)\)$/i); if (!m) return null;
  const k = m.length === 3 ? +m[1] : 1, n = m.length === 3 ? +m[2] : +m[1]; const [o, i] = surd(n);
  const steps = [S('Find the largest square number that divides ' + n, `${n} = ${o * o} × ${i}`), S('Take its square root outside', `sqrt(${n}) = ${surdText(o, i)}`)];
  const ans = i === 1 ? String(k * o) : surdText(k * o, i);
  if (k !== 1) steps.push(S('Multiply by ' + k, ans));
  return done(CM, 'Surds', steps, ans + (i === 1 ? '' : ` ≈ ${nf(k * Math.sqrt(n))}`), 'Surds');
});
route('rationalise', Q => {
  const m = Q.n.match(/^(?:rationali[sz]e\s+)?(\d+)\s*\/\s*sqrt\((\d+)\)$/i); if (!m || !/rationali|\/\s*sqrt/.test(Q.n)) return null;
  const a = +m[1], b = +m[2]; const g = gcd2(a, b);
  return done(CM, 'Rationalising the denominator', [S('Multiply top and bottom by sqrt(' + b + ')', `${a}/sqrt(${b}) × sqrt(${b})/sqrt(${b}) = ${a}sqrt(${b})/${b}`), ...(g > 1 ? [S('Simplify', `${a / g === 1 ? '' : a / g}sqrt(${b})/${b / g}`)] : [])],
    `${a / g === 1 ? '' : a / g}sqrt(${b})${b / g === 1 ? '' : '/' + b / g}`, 'Surds');
});
route('stdform', Q => {
  let m = Q.low.match(/(-?[\d.,]+)\s*(?:in|into|to|as)?\s*(?:standard form|scientific notation|standard index form)/) || Q.low.match(/(?:standard form|scientific notation)\s*(?:of)?\s*(-?[\d.,]+)/);
  if (!m) return null; const x = +m[1].replace(/,/g, ''); if (!isFinite(x) || x === 0) return null;
  const e = Math.floor(Math.log10(Math.abs(x))), a = +(x / Math.pow(10, e)).toPrecision(10);
  return done(CM, 'Standard form', [S('Move the decimal point so one non-zero digit is before it', `${a}`), S(`It moved ${Math.abs(e)} place${Math.abs(e) === 1 ? '' : 's'} ${e >= 0 ? 'left, so the power is positive' : 'right, so the power is negative'}`)], `${a} × 10^${e}`, 'Standard form');
});
route('round', Q => {
  const m = Q.low.match(/(?:round|correct|write|express)?\s*(-?[\d.]+)\s*(?:to|correct to|in)\s*(\d+)\s*(decimal places?|d\.?p\.?|significant figures?|s\.?f\.?)/); if (!m) return null;
  const x = +m[1], n = +m[2], dp = /dec|d\.?p/.test(m[3]);
  const r = dp ? x.toFixed(n) : (+x.toPrecision(n)).toString();
  return done(CM, dp ? 'Decimal places' : 'Significant figures', [S(dp ? `Look at digit ${n + 1} after the point: 5 or more rounds up` : `Keep ${n} significant figure${n === 1 ? '' : 's'}, counting from the first non-zero digit`), S('Answer', r)], r, 'Approximation');
});
route('log', Q => {
  if (!/\blog|\bln\b/.test(Q.low) || Q.n.includes('=')) return null;
  let s = Q.n.replace(/^(?:evaluate|find|calculate|simplify|what is)\s+/i, '').replace(/log base (\d+) of\s*([0-9.]+)/i, 'log($2, $1)');
  try { const v = M.evaluate(s); if (typeof v !== 'number') return null;
    const steps = [S('Expression', pretty(s))];
    const one = s.match(/^log10\(([\d.]+)\)$/); if (one) { const k = Math.log10(+one[1]); if (isInt(k)) steps.push(S(`${one[1]} = 10^${Math.round(k)}`)); }
    const lb = s.match(/^log\(([\d.]+),\s*(\d+)\)$/); if (lb) { const k = Math.log(+lb[1]) / Math.log(+lb[2]); if (isInt(+k.toFixed(9))) steps.push(S(`${lb[1]} = ${lb[2]}^${Math.round(k)}`)); }
    steps.push(S('Value', nf(v)));
    return done(CM, 'Logarithms', steps, nf(v), 'Logarithms'); } catch (e) { return null; }
});
route('indices', Q => {
  // a^m × a^n, a^m ÷ a^n with the same number base: show the law, then the value
  const m = Q.n.match(/^(\d+)\^(-?\d+)\s*([*/])\s*\1\^(-?\d+)$/); if (!m) return null;
  const a = +m[1], p = +m[2], q = +m[4], mul = m[3] === '*', e = mul ? p + q : p - q;
  const value = MF.evaluate(`${a}^${e}`);
  return done(CM, 'Laws of indices', [S(mul ? 'Same base, multiplying: add the powers' : 'Same base, dividing: subtract the powers', `${a}^${p} ${mul ? '×' : '÷'} ${a}^${q} = ${a}^${e}`), S('Value', ft(value))], `${a}^${e} = ${ft(value)}`, 'Indices');
});

/* ---------- number bases, HCF and LCM, primes ---------- */
const BASE = { binary: 2, bin: 2, octal: 8, oct: 8, decimal: 10, denary: 10, dec: 10, hex: 16, hexadecimal: 16 };
const DIG = '0123456789ABCDEF';
function toDec(str, b) { let v = 0; for (const ch of str.toUpperCase()) { const d = DIG.indexOf(ch); if (d < 0 || d >= b) return NaN; v = v * b + d; } return v; }
function baseConv(str, from, to) {
  str = String(str).toUpperCase(); const steps = [];
  let dec = toDec(str, from); if (isNaN(dec)) return null;
  if (from !== 10) {
    const terms = [...str].map((ch, i) => `${DIG.indexOf(ch)}×${from}^${str.length - 1 - i}`);
    steps.push(S(`Multiply each digit by its place value in base ${from}`, `${terms.join(' + ')} = ${dec}`));
  }
  if (to === 10) return done(CM, 'Number bases', steps.length ? steps : [S('Already in base 10')], `${str}${from === 10 ? '' : '_' + from} = ${dec}_10`, 'Number bases');
  let n = dec, out = '', rows = [];
  if (n === 0) out = '0';
  while (n > 0) { rows.push(`${n} ÷ ${to} = ${Math.floor(n / to)} remainder ${DIG[n % to]}`); out = DIG[n % to] + out; n = Math.floor(n / to); }
  steps.push(S(`Divide by ${to} again and again, keeping the remainders`, rows.join('\n')));
  steps.push(S('Read the remainders from the bottom up', out));
  return done(CM, 'Number bases', steps, `${str}_${from} = ${out}_${to}`, 'Number bases');
}
route('bases', Q => {
  const l = Q.low.replace(/₂/g, '_2').replace(/₈/g, '_8').replace(/₁₀/g, '_10');
  const bw = '(\\d+|binary|bin|octal|oct|decimal|denary|dec|hexadecimal|hex)';
  let m = l.match(new RegExp(`(?:convert\\s+)?\\(?([0-9a-f]+)\\)?\\s*(?:_|base\\s*|in base\\s*|from base\\s*)(\\d+)\\s*(?:to|into|in)\\s*(?:base\\s*)?${bw}`))
       || l.match(new RegExp(`(?:convert\\s+)?([0-9a-f]+)\\s+(?:from\\s+)?${bw}\\s+(?:to|into)\\s+(?:base\\s*)?${bw}`))
       || l.match(/(?:convert\s+)?(\d+)\s*(?:to|into|in)\s*(?:base\s*(\d+)|(binary|octal|hexadecimal|hex|denary)\b)/);
  if (!m) return null;
  const b = w => (BASE[w] || +w);
  let from = 10, to, num = m[1];
  if (m.length === 4 && m[3] !== undefined && !/^(binary|octal|hexadecimal|hex|denary)$/.test(m[3])) { from = b(m[2]); to = b(m[3]); } else { to = b(m[2] || m[3]); }
  if (!/base|binary|octal|hex|denary|decimal|_\d/.test(l) || /decimal place/.test(l)) return null;
  if (!(from >= 2 && from <= 16 && to >= 2 && to <= 16)) return null;
  return baseConv(num, from, to);
});
function primeFactors(n) { const f = []; let d = 2; while (n > 1 && d * d <= n) { while (n % d === 0) { f.push(d); n /= d; } d++; } if (n > 1) f.push(n); return f; }
const pf = n => { const f = primeFactors(n), c = {}; f.forEach(p => (c[p] = (c[p] || 0) + 1)); return Object.entries(c).map(([p, k]) => (k > 1 ? `${p}^${k}` : p)).join(' × '); };
route('hcf', Q => {
  const l = Q.low; const isH = /hcf|gcd|gcf|highest common|greatest common/.test(l), isL = /lcm|lowest common multiple|least common multiple|l\.c\.m/.test(l);
  if (!isH && !isL) return null; const ns = nums(l).filter(x => x > 0 && Number.isInteger(x)); if (ns.length < 2) return null;
  const steps = ns.map(n => S(`Prime factors of ${n}`, `${n} = ${pf(n)}`));
  const out = [];
  if (isH) { const h = ns.reduce(gcd2); steps.push(S('HCF: multiply the common prime factors, lowest powers', String(h))); out.push(`HCF = ${h}`); }
  if (isL) { const L = ns.reduce((a, b) => a * b / gcd2(a, b)); steps.push(S('LCM: multiply every prime factor, highest powers', String(L))); out.push(`LCM = ${L}`); }
  return done(CM, isH && isL ? 'HCF and LCM' : isH ? 'Highest common factor' : 'Lowest common multiple', steps, out.join(', '), 'Factors and multiples');
});
route('primes', Q => {
  const m = Q.low.match(/prime factors?(?:isation|ization)?\s*(?:of)?\s*(\d+)/) || Q.low.match(/(\d+)\s*(?:as a product of|in) prime factors/); if (!m) return null;
  const n = +m[1]; if (n < 2) return null;
  let x = n; const rows = []; let d = 2; while (x > 1) { if (x % d === 0) { rows.push(`${x} ÷ ${d} = ${x / d}`); x /= d; } else d++; }
  return done(CM, 'Prime factorisation', [S('Keep dividing by the smallest prime that goes in', rows.join('\n'))], `${n} = ${pf(n)}`, 'Factors and multiples');
});
route('isprime', Q => { const m = Q.low.match(/is\s+(\d+)\s+(?:a\s+)?prime/); if (!m) return null; const n = +m[1]; const f = primeFactors(n);
  return done(CM, 'Prime numbers', [S(f.length === 1 ? `${n} has no factors other than 1 and itself` : `${n} = ${pf(n)}`)], f.length === 1 && n > 1 ? `Yes, ${n} is prime` : `No, ${n} is not prime`, 'Factors and multiples'); });

/* ---------- sequences ---------- */
route('sequence', Q => {
  const l = Q.low; if (!/term|sequence|series|progression|a\.p|g\.p|sum of the first/.test(l)) return null;
  const list = (l.match(/(-?[\d.\/]+(?:\s*,\s*-?[\d.\/]+){2,})/) || [])[1]; if (!list) return null;
  const a = list.split(',').map(s => M.evaluate(s.trim()));
  const nW = (l.match(/(\d+)\s*(?:st|nd|rd|th)\s*term/) || l.match(/sum of (?:the )?first\s*(\d+)/) || l.match(/n\s*=\s*(\d+)/) || [])[1];
  const d = a[1] - a[0], r = a[1] / a[0];
  const isAP = a.every((x, i) => i === 0 || Math.abs(x - a[i - 1] - d) < 1e-9), isGP = a[0] !== 0 && a.every((x, i) => i === 0 || Math.abs(x / a[i - 1] - r) < 1e-9);
  const steps = [S('Sequence', a.map(x => nf(x)).join(', ') + ', ...')];
  const n = nW ? +nW : null, wantSum = /sum/.test(l);
  if (isAP) {
    steps.push(S('The difference between terms is the same, so it is an arithmetic progression', `a = ${nf(a[0])}, d = ${nf(d)}`));
    steps.push(S('nth term', `Tn = a + (n - 1)d = ${nf(a[0])} + (n - 1)(${nf(d)}) = ${pretty(M.rationalize(`${a[0]} + (n-1)*${d}`).toString())}`));
    let ans = `Tn = ${pretty(M.rationalize(`${a[0]} + (n-1)*${d}`).toString())}`;
    if (n && !wantSum) { const t = a[0] + (n - 1) * d; steps.push(S(`Term ${n}`, `${nf(a[0])} + ${n - 1} × ${nf(d)} = ${nf(t)}`)); ans = `T${n} = ${nf(t)}`; }
    if (n && wantSum) { const s = n / 2 * (2 * a[0] + (n - 1) * d); steps.push(S('Sum of n terms: Sn = n/2 (2a + (n - 1)d)', `${n}/2 × (2 × ${nf(a[0])} + ${n - 1} × ${nf(d)}) = ${nf(s)}`)); ans = `S${n} = ${nf(s)}`; }
    return done(CM, 'Arithmetic progression', steps, ans, 'Sequences and series');
  }
  if (isGP) {
    steps.push(S('Each term is the one before multiplied by the same number, so it is a geometric progression', `a = ${nf(a[0])}, r = ${nf(r)}`));
    steps.push(S('nth term', `Tn = ar^(n - 1) = ${nf(a[0])} × ${nf(r)}^(n - 1)`));
    let ans = `Tn = ${nf(a[0])} × ${nf(r)}^(n - 1)`;
    if (n && !wantSum) { const t = a[0] * Math.pow(r, n - 1); steps.push(S(`Term ${n}`, `${nf(a[0])} × ${nf(r)}^${n - 1} = ${nf(t)}`)); ans = `T${n} = ${nf(t)}`; }
    if (n && wantSum) { const s = r === 1 ? a[0] * n : a[0] * (Math.pow(r, n) - 1) / (r - 1); steps.push(S('Sum of n terms: Sn = a(r^n - 1)/(r - 1)', `${nf(a[0])}(${nf(r)}^${n} - 1)/(${nf(r)} - 1) = ${nf(s)}`)); ans = `S${n} = ${nf(s)}`; }
    if (/infinity|sum to infinity/.test(l) && Math.abs(r) < 1) { const s = a[0] / (1 - r); steps.push(S('Sum to infinity: a/(1 - r), because |r| < 1', `${nf(a[0])}/(1 - ${nf(r)}) = ${nf(s)}`)); ans = `S∞ = ${nf(s)}`; }
    return done(CM, 'Geometric progression', steps, ans, 'Sequences and series');
  }
  return null;
});

/* ---------- statistics ---------- */
function stats(a, want) {
  const n = a.length, s = sum(a), mean = s / n, sorted = [...a].sort((x, y) => x - y);
  const med = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  const cnt = {}; a.forEach(x => (cnt[x] = (cnt[x] || 0) + 1)); const top = Math.max(...Object.values(cnt));
  const modes = top > 1 ? Object.keys(cnt).filter(k => cnt[k] === top).map(Number) : [];
  const variance = sum(a.map(x => (x - mean) * (x - mean))) / n, sd = Math.sqrt(variance);
  const steps = [S('Data in order', sorted.map(x => nf(x)).join(', ')), S('Number of values', `n = ${n}`)];
  const ans = [];
  const all = !want.length;
  if (all || want.includes('mean')) { steps.push(S('Mean = sum ÷ number of values', `${nf(s)} ÷ ${n} = ${nf(mean)}`)); ans.push(`mean ${nf(mean)}`); }
  if (all || want.includes('median')) { steps.push(S(n % 2 ? 'Median: the middle value' : 'Median: the average of the two middle values', nf(med))); ans.push(`median ${nf(med)}`); }
  if (all || want.includes('mode')) { steps.push(S('Mode: the most frequent value', modes.length ? modes.map(x => nf(x)).join(', ') + ` (appears ${top} times)` : 'No value repeats, so there is no mode')); ans.push(`mode ${modes.length ? modes.map(x => nf(x)).join(', ') : 'none'}`); }
  if (all || want.includes('range')) { steps.push(S('Range = largest - smallest', `${nf(sorted[n - 1])} - ${nf(sorted[0])} = ${nf(sorted[n - 1] - sorted[0])}`)); ans.push(`range ${nf(sorted[n - 1] - sorted[0])}`); }
  if (all || want.includes('variance') || want.includes('sd')) {
    steps.push(S('Variance = average of (x - mean)^2', `${nf(variance)}`)); steps.push(S('Standard deviation = sqrt(variance)', nf(sd)));
    if (want.includes('variance')) ans.push(`variance ${nf(variance)}`); if (all || want.includes('sd')) ans.push(`standard deviation ${nf(sd)}`);
  }
  return done(CM, 'Statistics', steps, ans.join(', '), 'Statistics');
}
route('stats', Q => {
  const l = Q.low; const want = [];
  if (/\bmean\b|average/.test(l)) want.push('mean'); if (/median/.test(l)) want.push('median'); if (/\bmode\b/.test(l)) want.push('mode');
  if (/\brange\b/.test(l)) want.push('range'); if (/variance/.test(l)) want.push('variance'); if (/standard deviation|\bs\.?d\b|\bstd\b/.test(l)) want.push('sd');
  if (!want.length && !/statistic|data/.test(l)) return null;
  const a = nums(l.replace(/\d+\s*(?:st|nd|rd|th)\b/g, '')); if (a.length < 2) return null;
  return stats(a, want);
});
tool({ id: 'stats', subject: CM, name: 'Mean, median, mode and range', topic: 'Statistics', fields: [{ k: 'data', label: 'Numbers', ph: '4, 7, 7, 9, 12' }], run: v => stats(nums(v.data), []) });

/* ---------- trigonometry and Pythagoras ---------- */
route('trigval', Q => {
  // Inverse ratios (sin⁻¹ on the keypad): the angle, in degrees
  const inv = Q.n.match(/^a(sin|cos|tan)\s*\(?\s*(-?[\d./]+|sqrt\(\d+\)\/\d+)\s*\)?$/i);
  if (inv) { const f = inv[1].toLowerCase(), k = M.evaluate(inv[2]);
    if (f !== 'tan' && Math.abs(k) > 1) return done(CM, 'Inverse trigonometric ratio', [S(`${f} of an angle is always between -1 and 1`)], 'No angle', 'Trigonometry');
    const deg = (f === 'sin' ? Math.asin(k) : f === 'cos' ? Math.acos(k) : Math.atan(k)) * 180 / Math.PI;
    return done(CM, 'Inverse trigonometric ratio', [S(`Find the angle whose ${f} is ${nf(k)}`, `${f}^-1(${nf(k)})`), S('Use the inverse key in degrees', `${nf(deg, 2)}°`)], `${nf(deg, 2)}°`, 'Trigonometry'); }
  if (!/\b(sin|cos|tan)\b/.test(Q.low) || Q.n.includes('=')) return null;
  const s = Q.n.replace(/^(?:find|evaluate|what is|calculate)\s+/i, '').replace(/\b(sin|cos|tan)\s*\(?\s*([\d.]+)\s*°?\s*\)?/g, '$1($2 deg)');
  try { const v = M.evaluate(s); if (typeof v !== 'number') return null;
    return done(CM, 'Trigonometric ratios', [S('Angles are in degrees', pretty(s.replace(/ deg/g, '°'))), S('Value', nf(v))], nf(v), 'Trigonometry'); } catch (e) { return null; }
});
route('trigeq', Q => {
  const m = Q.n.match(/^(sin|cos|tan)\s*\(?\s*([a-zθ])\s*\)?\s*=\s*(-?[\d./]+|sqrt\(\d+\)\/\d+)$/i); if (!m) return null;
  const f = m[1], v = m[2], k = M.evaluate(m[3]);
  if ((f !== 'tan') && Math.abs(k) > 1) return done(CM, 'Trigonometric equation', [S(`${f} is always between -1 and 1`)], 'No solution', 'Trigonometry');
  const base = (f === 'sin' ? Math.asin(k) : f === 'cos' ? Math.acos(k) : Math.atan(k)) * 180 / Math.PI;
  let sols = f === 'sin' ? [base, 180 - base] : f === 'cos' ? [base, 360 - base] : [base, base + 180];
  sols = [...new Set(sols.map(x => +(((x % 360) + 360) % 360).toFixed(2)))].sort((a, b) => a - b);
  return done(CM, 'Trigonometric equation', [S(`Basic angle: ${f}^-1(${nf(k)})`, `${nf(Math.abs(base), 2)}°`), S(`${f} is ${k >= 0 ? 'positive' : 'negative'} in ${f === 'sin' ? (k >= 0 ? 'quadrants 1 and 2' : 'quadrants 3 and 4') : f === 'cos' ? (k >= 0 ? 'quadrants 1 and 4' : 'quadrants 2 and 3') : (k >= 0 ? 'quadrants 1 and 3' : 'quadrants 2 and 4')}`)],
    sols.map(x => `${v} = ${nf(x, 2)}°`).join(' or ') + ' (for 0° to 360°)', 'Trigonometry');
});
function pyth(a, b, hyp) {
  if (hyp) { const c = Math.sqrt(a * a + b * b);
    return done(CM, "Pythagoras' theorem", [S('Hypotenuse^2 = a^2 + b^2', `c^2 = ${a}^2 + ${b}^2 = ${a * a + b * b}`), S('Square root', `c = sqrt(${a * a + b * b}) = ${nf(c)}`)], `Hypotenuse = ${nf(c)}`, "Pythagoras' theorem"); }
  const h = Math.max(a, b), o = Math.min(a, b), x = Math.sqrt(h * h - o * o);
  return done(CM, "Pythagoras' theorem", [S('Other side^2 = hypotenuse^2 - known side^2', `${h}^2 - ${o}^2 = ${h * h - o * o}`), S('Square root', `sqrt(${h * h - o * o}) = ${nf(x)}`)], `Missing side = ${nf(x)}`, "Pythagoras' theorem");
}
route('pythag', Q => {
  const l = Q.low; if (!/hypotenuse|pythagoras|right[- ]angled? triangle|missing side|ladder/.test(l)) return null;
  const n = nums(l).filter(x => x > 0); if (n.length < 2) return null;
  const hypGiven = /hypotenuse\s*(?:is|=|of)?\s*[\d.]+/.test(l) || /ladder/.test(l);
  return pyth(n[0], n[1], !hypGiven);
});
tool({ id: 'pyth', subject: CM, name: "Pythagoras' theorem", topic: "Pythagoras' theorem",
  fields: [{ k: 'a', label: 'One side' }, { k: 'b', label: 'Other side' }, { k: 'mode', label: 'Find', opts: ['hypotenuse', 'a shorter side (enter the hypotenuse above)'] }],
  run: v => pyth(+v.a, +v.b, (v.mode || 'hypotenuse') === 'hypotenuse') });
tool({ id: 'trig', subject: CM, name: 'Sine and cosine rule', topic: 'Trigonometry',
  fields: [{ k: 'kind', label: 'Rule', opts: ['sine rule: find side a', 'cosine rule: find side a', 'cosine rule: find angle A'] }, { k: 'a', label: 'Side a (for angle A)' }, { k: 'b', label: 'Side b' }, { k: 'c', label: 'Side c' }, { k: 'A', label: 'Angle A', unit: '°' }, { k: 'B', label: 'Angle B', unit: '°' }],
  run: v => {
    const r = d => d * Math.PI / 180, kind = v.kind || 'sine rule: find side a';
    if (kind.startsWith('sine')) { const a = +v.b * Math.sin(r(+v.A)) / Math.sin(r(+v.B));
      return done(CM, 'Sine rule', [S('a/sin A = b/sin B', `a = ${v.b} × sin ${v.A}° / sin ${v.B}°`), S('Value', nf(a))], `a = ${nf(a)}`, 'Trigonometry'); }
    if (kind.includes('side')) { const a2 = (+v.b) ** 2 + (+v.c) ** 2 - 2 * v.b * v.c * Math.cos(r(+v.A));
      return done(CM, 'Cosine rule', [S('a^2 = b^2 + c^2 - 2bc cos A', `${v.b}^2 + ${v.c}^2 - 2(${v.b})(${v.c})cos ${v.A}° = ${nf(a2)}`), S('Square root', nf(Math.sqrt(a2)))], `a = ${nf(Math.sqrt(a2))}`, 'Trigonometry'); }
    const cA = ((+v.b) ** 2 + (+v.c) ** 2 - (+v.a) ** 2) / (2 * v.b * v.c); const A = Math.acos(cA) * 180 / Math.PI;
    return done(CM, 'Cosine rule', [S('cos A = (b^2 + c^2 - a^2) / 2bc', `${nf(cA)}`), S('A = cos^-1 of that', `${nf(A, 2)}°`)], `A = ${nf(A, 2)}°`, 'Trigonometry');
  } });

/* ---------- mensuration ---------- */
const SHAPES = {
  circle: { area: ['pi r^2', ['r']], circumference: ['2 pi r', ['r']], perimeter: ['2 pi r', ['r']] },
  semicircle: { area: ['pi r^2 / 2', ['r']], perimeter: ['pi r + 2r', ['r']] },
  rectangle: { area: ['l w', ['l', 'w']], perimeter: ['2(l + w)', ['l', 'w']] },
  square: { area: ['s^2', ['s']], perimeter: ['4s', ['s']] },
  triangle: { area: ['b h / 2', ['b', 'h']] },
  parallelogram: { area: ['b h', ['b', 'h']] },
  trapezium: { area: ['(a + b) h / 2', ['a', 'b', 'h']] },
  rhombus: { area: ['p q / 2', ['p', 'q']] },
  cube: { volume: ['s^3', ['s']], 'surface area': ['6 s^2', ['s']] },
  cuboid: { volume: ['l w h', ['l', 'w', 'h']], 'surface area': ['2(l w + l h + w h)', ['l', 'w', 'h']] },
  cylinder: { volume: ['pi r^2 h', ['r', 'h']], 'curved surface area': ['2 pi r h', ['r', 'h']], 'surface area': ['2 pi r (r + h)', ['r', 'h']] },
  cone: { volume: ['pi r^2 h / 3', ['r', 'h']], 'curved surface area': ['pi r l', ['r', 'l']], 'surface area': ['pi r (r + l)', ['r', 'l']] },
  sphere: { volume: ['4/3 pi r^3', ['r']], 'surface area': ['4 pi r^2', ['r']] },
  hemisphere: { volume: ['2/3 pi r^3', ['r']], 'surface area': ['3 pi r^2', ['r']] },
  pyramid: { volume: ['l w h / 3', ['l', 'w', 'h']] },
  sector: { area: ['theta / 360 pi r^2', ['theta', 'r']], 'arc length': ['theta / 360 * 2 pi r', ['theta', 'r']] },
};
const VN = { r: 'radius', l: 'length', w: 'width', h: 'height', s: 'side', b: 'base', a: 'parallel side a', p: 'diagonal p', q: 'diagonal q', theta: 'angle' };
const VW = { r: /radius|\br\s*=/, l: /length|slant|\bl\s*=/, w: /width|breadth|\bw\s*=/, h: /height|depth|\bh\s*=/, s: /side|edge/, b: /base/, theta: /angle|°|degrees?/, a: /\ba\s*=/, p: /diagonal/, q: /diagonal/ };
function mens(shape, what, v) {
  const [f, need] = SHAPES[shape][what];
  const sc = {}; need.forEach(k => (sc[k] = +v[k]));
  const val22 = need.includes('r') && sc.r % 7 === 0;
  const ex = t => t.replace(/(\d|\)|[a-z])\s+(?=[\da-z(])/gi, '$1*').replace(/(\d|\)|[a-z])\s+(?=[\da-z(])/gi, '$1*');
  const x = M.evaluate(ex(f), sc);
  const steps = [S(`Formula for the ${what} of a ${shape}`, f.replace(/pi/g, 'π')), S('Substitute', f.replace(/pi/g, 'π').replace(/\b(r|l|w|h|s|b|a|p|q|theta)\b/g, k => sc[k]))];
  if (f.includes('pi')) { steps.push(S('Using π = 3.142', nf(M.evaluate(ex(f).replace(/pi/g, '3.142'), sc), 2)));
    if (val22) steps.push(S('Using π = 22/7 (the radius is a multiple of 7)', nf(M.evaluate(ex(f).replace(/pi/g, '(22/7)'), sc), 2))); }
  else steps.push(S('Calculate', nf(x, 2)));
  const unitPow = /volume/.test(what) ? '³' : /area/.test(what) ? '²' : '';
  return done(CM, 'Mensuration', steps, `${what[0].toUpperCase() + what.slice(1)} ≈ ${nf(x, 2)}${unitPow ? ' units' + unitPow : ''}`, 'Mensuration');
}
route('mens', Q => {
  const l = Q.low; if (/\b(density|pressure|mass of|weighs?)\b/.test(l)) return null;   // a physics question about a cube or block
  const shape = Object.keys(SHAPES).sort((a, b) => b.length - a.length).find(k => l.includes(k)); if (!shape) return null;
  const what = Object.keys(SHAPES[shape]).sort((a, b) => b.length - a.length).find(k => l.includes(k)) || (/total surface/.test(l) && SHAPES[shape]['surface area'] ? 'surface area' : null);
  if (!what) return null;
  const need = SHAPES[shape][what][1]; const v = {};
  // diameter gives the radius
  const dia = l.match(/diameter\s*(?:of|is|=)?\s*([\d.]+)/); if (dia) v.r = +dia[1] / 2;
  need.forEach(k => { if (v[k] !== undefined) return; const re = VW[k]; if (!re) return; const m = l.match(new RegExp('(?:' + re.source + ')\\s*(?:of|is|=)?\\s*([\\d.]+)')); if (m) v[k] = +m[1]; });
  const left = nums(l.replace(/diameter\s*(?:of|is|=)?\s*[\d.]+/, '')).filter(x => !Object.values(v).includes(x));
  need.forEach(k => { if (v[k] === undefined && left.length) v[k] = left.shift(); });
  if (need.some(k => v[k] === undefined || isNaN(v[k]))) return null;
  return mens(shape, what, v);
});
tool({ id: 'mens', subject: CM, name: 'Area, perimeter and volume', topic: 'Mensuration',
  fields: [{ k: 'shape', label: 'Shape', opts: Object.keys(SHAPES) }, { k: 'what', label: 'Find', opts: ['area', 'perimeter', 'circumference', 'volume', 'surface area', 'curved surface area', 'arc length'] },
    { k: 'r', label: 'Radius' }, { k: 'l', label: 'Length (slant height for a cone)' }, { k: 'w', label: 'Width' }, { k: 'h', label: 'Height' }, { k: 's', label: 'Side' }, { k: 'b', label: 'Base (side b)' }, { k: 'a', label: 'Side a' }, { k: 'theta', label: 'Angle', unit: '°' }],
  run: v => { const sh = SHAPES[v.shape] ? v.shape : 'circle'; const w = SHAPES[sh][v.what] ? v.what : Object.keys(SHAPES[sh])[0];
    const need = SHAPES[sh][w][1]; if (need.some(k => v[k] === '' || v[k] === undefined || isNaN(+v[k]))) return G.__SF.fail(`Enter the ${need.map(k => VN[k]).join(' and ')}.`); return mens(sh, w, v); } });

/* ---------- calculus (Additional Mathematics) ---------- */
route('diff', Q => {
  const l = Q.low; if (!/differentiate|derivative|d\/dx|dy\/dx|gradient function/.test(l)) return null;
  let e = Q.n.replace(/^.*?(?:differentiate|derivative of|find the derivative of|d\/dx|dy\/dx (?:of|if|for|when)?|gradient function of)\s*(?:y\s*=\s*)?/i, '').replace(/\s*with respect to\s*([a-z])\s*$/i, '');
  let at = null; const am = e.match(/\s*(?:at|when)\s*([a-z])\s*=\s*(-?[\d.]+)\s*$/i); if (am) { at = +am[2]; e = e.slice(0, am.index); }
  const n = parseSafe(e); if (!n) return null; const vs = vars(n); const v = vs.includes('x') ? 'x' : vs[0] || 'x';
  let d; try { d = M.derivative(n, v); } catch (err) { return null; }
  const steps = [S('Function', `y = ${pretty(e)}`)];
  const P = poly(e, v);
  if (P) { steps.push(S('Power rule: d/dx (a x^n) = n a x^(n - 1), term by term')); P.forEach((c, k) => { if (k && val(c)) steps.push(S(`${polyText([0, ...Array(k - 1).fill(0), c].slice(0, k + 1), v)} → ${polyText([...Array(k - 1).fill(0), fr(c).mul(k)], v)}`)); }); }
  else steps.push(S('Use the rules for each part (chain, product, quotient rules where needed)'));
  const ds = pretty(M.simplify(d));
  steps.push(S('Derivative', `dy/d${v} = ${ds}`));
  let ans = `dy/d${v} = ${ds}`;
  if (at !== null) { const g = d.evaluate({ [v]: at }); steps.push(S(`At ${v} = ${at}`, `gradient = ${nf(g)}`)); ans += `; at ${v} = ${at}, gradient = ${nf(g)}`; }
  return done(EM, 'Differentiation', steps, ans, 'Differentiation');
});
route('integ', Q => {
  const l = Q.low; if (!/integrat|integral|∫|antiderivative/.test(l)) return null;
  let e = Q.n.replace(/^.*?(?:integrate|integral of|find the integral of|antiderivative of|∫)\s*/i, '').replace(/\s*d([a-z])\s*$/i, '').replace(/\s*with respect to\s*[a-z]\s*$/i, '');
  let lim = null; const lm = e.match(/\s*(?:from|between)\s*(-?[\d.]+)\s*(?:to|and)\s*(-?[\d.]+)\s*$/i); if (lm) { lim = [+lm[1], +lm[2]]; e = e.slice(0, lm.index); }
  e = e.replace(/^\(|\)$/g, m => m);
  const n = parseSafe(e); if (!n) return null; const vs = vars(n); const v = vs[0] || 'x';
  const P = poly(e, v);
  const steps = [S('Function', pretty(e))];
  let F;
  if (P) {
    steps.push(S('Power rule for integrals: ∫ a x^n dx = a x^(n+1) / (n + 1), term by term'));
    const Fc = [fr(0), ...P.map((c, k) => fr(c).div(k + 1))];
    F = polyText(Fc, v); steps.push(S('Integrate each term', F + ' + C'));
    const Fn = x => Fc.reduce((s, c, k) => s + val(c) * Math.pow(x, k), 0);
    if (lim) { const val2 = Fn(lim[1]) - Fn(lim[0]); steps.push(S(`Substitute the limits: F(${lim[1]}) - F(${lim[0]})`, `${nf(Fn(lim[1]))} - ${nf(Fn(lim[0]))} = ${nice(fr(val2))}`));
      return done(EM, 'Definite integral', steps, nice(fr(val2)), 'Integration'); }
    return done(EM, 'Integration', steps, `${F} + C`, 'Integration');
  }
  // a few standard forms
  const std = { 'sin(x)': '-cos(x)', 'cos(x)': 'sin(x)', 'e^x': 'e^x', 'exp(x)': 'e^x', '1/x': 'ln|x|', 'x^-1': 'ln|x|', 'sec(x)^2': 'tan(x)' };
  const key = e.replace(/\s+/g, '');
  if (std[key]) { steps.push(S('Standard integral', `∫ ${key} dx = ${std[key]}`)); return done(EM, 'Integration', steps, std[key] + ' + C', 'Integration'); }
  return null;
});

/* ---------- matrices ---------- */
route('matrix', Q => {
  const l = Q.low; const m = Q.n.match(/\[\s*\[.*\]\s*\]/); if (!m || !/determinant|inverse|det|transpose|matrix/.test(l)) return null;
  let A; try { A = JSON.parse(m[0]); } catch (e) { return null; }
  const steps = [S('Matrix', JSON.stringify(A))];
  if (/inverse/.test(l)) { const d = M.det(A); if (Math.abs(d) < 1e-12) return done(EM, 'Inverse of a matrix', steps.concat(S('The determinant is 0')), 'No inverse (singular matrix)', 'Matrices');
    if (A.length === 2) steps.push(S('For a 2 × 2 matrix: swap a and d, change the signs of b and c, divide by the determinant', `det = ${nf(d)}`));
    const inv = M.inv(A).map(r => r.map(x => nice(fr(x)))); return done(EM, 'Inverse of a matrix', steps, '[' + inv.map(r => '[' + r.join(', ') + ']').join(', ') + ']', 'Matrices'); }
  if (/transpose/.test(l)) return done(EM, 'Transpose', steps, JSON.stringify(M.transpose(A)), 'Matrices');
  const d = M.det(A); if (A.length === 2) steps.push(S('det = ad - bc', `${A[0][0]}×${A[1][1]} - ${A[0][1]}×${A[1][0]}`));
  return done(EM, 'Determinant', steps, `det = ${nf(d)}`, 'Matrices');
});

/* ---------- unit conversion ---------- */
route('units', Q => {
  const m = Q.raw.match(/^(?:convert\s+)?(-?[\d.,]+)\s*([a-zA-Z°µ][a-zA-Z°µ\/^0-9 ]*?)\s+(?:to|into|in)\s+([a-zA-Z°µ][a-zA-Z°µ\/^0-9]*)\s*\??$/i); if (!m) return null;
  const U = s => s.trim().replace(/°c|degc|celsius/i, 'degC').replace(/°f|fahrenheit/i, 'degF').replace(/kelvin/i, 'K').replace(/µ/g, 'u').replace(/^sq\s*/i, '').replace(/kmh|km\/hr|kph/i, 'km/h');
  try { const x = +m[1].replace(/,/g, ''); const u = M.unit(x, U(m[2])); const out = u.to(U(m[3]));
    return done('General', 'Unit conversion', [S('Convert', `${x} ${m[2]} = ${out.format({ precision: 8 })}`)], out.format({ precision: 6 }), 'Units and measurement'); } catch (e) { return null; }
});

/* ---------- plain evaluation (last maths route) ---------- */
route('evaluate', Q => {
  const s = Q.n.replace(/^(?:what is|calculate|evaluate|work out|find)\s+/i, '').replace(/\?$/, '');
  if (!/^[\d\s+\-*/^().,%a-z]+$/i.test(s) || /[a-z]{3,}/i.test(s.replace(/sqrt|log10|log|sin|cos|tan|pi|deg|cbrt|abs/g, ''))) return null;
  const n = parseSafe(s); if (!n || vars(n).length) return null;
  try { const v = M.evaluate(s.replace(/\b(sin|cos|tan)\(([\d.]+)\)/g, '$1($2 deg)')); if (typeof v !== 'number') return null;
    return done(CM, 'Calculation', [S('Expression', pretty(s)), S('Value', nf(v, 6))], nf(v, 6), 'Number and numeration'); } catch (e) { return null; }
});

G.__SF.num = { baseConv, stats, interest, mens, SHAPES, pyth };
})(typeof window !== 'undefined' ? window : globalThis);

/* Solve: Physics formulas (with word problems), Chemistry, Biology. */
(function (G) {
'use strict';
const { M, S, fr, val, nf, stdf, ft, isInt, nice, nums, sum, gcd2, norm, pretty, vars, parseSafe, poly, route, tool, done, fail } = G.__SF;
const PH = 'Physics', CH = 'Chemistry', BI = 'Biology';
const g = 10;   // Ghanaian and WAEC questions usually take g = 10 m/s^2

/* ======================= PHYSICS ======================= */
// Each formula: an equation and its quantities [name, SI unit, words that point to it].
const PF = [
  { id: 'v_uat', topic: 'Motion', name: 'v = u + at', eq: 'v = u + a*t', q: { v: ['final velocity', 'm/s', /final (velocity|speed)|reaches|attains|velocity after|speed after/], u: ['initial velocity', 'm/s', /initial (velocity|speed)|from rest|starts? (with|at)/], a: ['acceleration', 'm/s^2', /accelerat|decelerat|retard/], t: ['time', 's', /time|how long/] } },
  { id: 's_ut', topic: 'Motion', name: 's = ut + ½at²', eq: 's = u*t + 0.5*a*t^2', q: { s: ['distance', 'm', /distance|displacement|how far|travels?|covers?/], u: ['initial velocity', 'm/s', /initial|from rest/], a: ['acceleration', 'm/s^2', /accelerat|decelerat|retard/], t: ['time', 's', /time|how long/] } },
  { id: 'v2', topic: 'Motion', name: 'v² = u² + 2as', eq: 'v^2 = u^2 + 2*a*s', q: { v: ['final velocity', 'm/s', /final|reaches|attains/], u: ['initial velocity', 'm/s', /initial|from rest/], a: ['acceleration', 'm/s^2', /accelerat|decelerat|retard/], s: ['distance', 'm', /distance|displacement|how far/] } },
  { id: 's_avg', topic: 'Motion', name: 's = ½(u + v)t', eq: 's = (u + v)/2*t', q: { s: ['distance', 'm', /distance|displacement|how far/], u: ['initial velocity', 'm/s', /initial|from rest/], v: ['final velocity', 'm/s', /final|reaches/], t: ['time', 's', /time|how long/] } },
  { id: 'speed', topic: 'Motion', name: 'speed = distance ÷ time', eq: 'v = d/t', q: { v: ['speed', 'm/s', /speed|velocity/], d: ['distance', 'm', /distance|how far/], t: ['time', 's', /time|how long/] } },
  { id: 'Fma', topic: 'Dynamics', name: 'F = ma', eq: 'F = m*a', q: { F: ['force', 'N', /force|push|pull|thrust/], m: ['mass', 'kg', /mass/], a: ['acceleration', 'm/s^2', /accelerat/] } },
  { id: 'Wmg', topic: 'Dynamics', name: 'W = mg', eq: 'W = m*g', q: { W: ['weight', 'N', /weight/], m: ['mass', 'kg', /mass/], g: ['gravity', 'm/s^2', /gravit/] }, fix: { g } },
  { id: 'mom', topic: 'Dynamics', name: 'momentum p = mv', eq: 'p = m*v', q: { p: ['momentum', 'kg m/s', /momentum/], m: ['mass', 'kg', /mass/], v: ['velocity', 'm/s', /velocity|speed/] } },
  { id: 'imp', topic: 'Dynamics', name: 'impulse Ft = mv - mu', eq: 'F*t = m*(v - u)', q: { F: ['force', 'N', /force/], t: ['time', 's', /time/], m: ['mass', 'kg', /mass/], v: ['final velocity', 'm/s', /final/], u: ['initial velocity', 'm/s', /initial/] } },
  { id: 'mom_', topic: 'Moments', name: 'moment = force × perpendicular distance', eq: 'M = F*d', q: { M: ['moment', 'N m', /moment|torque|turning effect/], F: ['force', 'N', /force|weight|load/], d: ['distance', 'm', /distance|from the pivot|from the fulcrum/] } },
  { id: 'work', topic: 'Work, energy and power', name: 'work = force × distance', eq: 'W = F*s', q: { W: ['work done', 'J', /work/], F: ['force', 'N', /force/], s: ['distance', 'm', /distance|through|moved/] } },
  { id: 'ke', topic: 'Work, energy and power', name: 'KE = ½mv²', eq: 'E = 0.5*m*v^2', q: { E: ['kinetic energy', 'J', /kinetic/], m: ['mass', 'kg', /mass/], v: ['velocity', 'm/s', /velocity|speed/] } },
  { id: 'pe', topic: 'Work, energy and power', name: 'PE = mgh', eq: 'E = m*g*h', q: { E: ['potential energy', 'J', /potential energy|gravitational/], m: ['mass', 'kg', /mass/], g: ['gravity', 'm/s^2', /gravit/], h: ['height', 'm', /height|high|raised|lifted/] }, fix: { g } },
  { id: 'pow', topic: 'Work, energy and power', name: 'power = work ÷ time', eq: 'P = W/t', q: { P: ['power', 'W', /power/], W: ['work or energy', 'J', /work|energy/], t: ['time', 's', /time|seconds|minutes/] } },
  { id: 'powFv', topic: 'Work, energy and power', name: 'power = force × velocity', eq: 'P = F*v', q: { P: ['power', 'W', /power/], F: ['force', 'N', /force/], v: ['velocity', 'm/s', /velocity|speed/] } },
  { id: 'eff', topic: 'Machines', name: 'efficiency = MA ÷ VR × 100%', eq: 'E = MA/VR*100', q: { E: ['efficiency', '', /efficien/], MA: ['mechanical advantage', '', /mechanical advantage|m\.a/], VR: ['velocity ratio', '', /velocity ratio|v\.r/] } },
  { id: 'ma', topic: 'Machines', name: 'mechanical advantage = load ÷ effort', eq: 'MA = L/E', q: { MA: ['mechanical advantage', '', /mechanical advantage/], L: ['load', 'N', /load/], E: ['effort', 'N', /effort/] } },
  { id: 'dens', topic: 'Matter', name: 'density = mass ÷ volume', eq: 'rho = m/V', q: { rho: ['density', 'kg/m^3', /density/], m: ['mass', 'kg', /mass/], V: ['volume', 'm^3', /volume/] } },
  { id: 'press', topic: 'Pressure', name: 'pressure = force ÷ area', eq: 'P = F/A', q: { P: ['pressure', 'Pa', /pressure/], F: ['force', 'N', /force|weight/], A: ['area', 'm^2', /area/] } },
  { id: 'pliq', topic: 'Pressure', name: 'pressure in a liquid = hρg', eq: 'P = h*rho*g', q: { P: ['pressure', 'Pa', /pressure/], h: ['depth', 'm', /depth|deep|height/], rho: ['density', 'kg/m^3', /density/], g: ['gravity', 'm/s^2', /gravit/] }, fix: { g } },
  { id: 'hooke', topic: 'Elasticity', name: "Hooke's law F = ke", eq: 'F = k*e', q: { F: ['force', 'N', /force|load|weight/], k: ['spring constant', 'N/m', /spring constant|force constant|stiffness/], e: ['extension', 'm', /extension|stretch/] } },
  { id: 'ohm', topic: 'Current electricity', name: "Ohm's law V = IR", eq: 'V = I*R', q: { V: ['potential difference', 'V', /voltage|potential difference|p\.d|e\.m\.f|emf/], I: ['current', 'A', /current/], R: ['resistance', 'ohm', /resistance|resistor/] } },
  { id: 'pIV', topic: 'Current electricity', name: 'electrical power P = IV', eq: 'P = I*V', q: { P: ['power', 'W', /power/], I: ['current', 'A', /current/], V: ['potential difference', 'V', /voltage|potential difference|p\.d/] } },
  { id: 'pI2R', topic: 'Current electricity', name: 'P = I²R', eq: 'P = I^2*R', q: { P: ['power', 'W', /power/], I: ['current', 'A', /current/], R: ['resistance', 'ohm', /resistance/] } },
  { id: 'pV2R', topic: 'Current electricity', name: 'P = V²/R', eq: 'P = V^2/R', q: { P: ['power', 'W', /power/], V: ['potential difference', 'V', /voltage|potential difference/], R: ['resistance', 'ohm', /resistance/] } },
  { id: 'QIt', topic: 'Current electricity', name: 'charge Q = It', eq: 'Q = I*t', q: { Q: ['charge', 'C', /charge|coulomb/], I: ['current', 'A', /current/], t: ['time', 's', /time/] } },
  { id: 'EPt', topic: 'Current electricity', name: 'energy = power × time', eq: 'E = P*t', q: { E: ['energy', 'J', /energy|heat produced|consumed/], P: ['power', 'W', /power|rated|watt/], t: ['time', 's', /time|hours?|minutes?|seconds?/] } },
  { id: 'wave', topic: 'Waves', name: 'v = fλ', eq: 'v = f*lambda', q: { v: ['wave speed', 'm/s', /speed|velocity/], f: ['frequency', 'Hz', /frequency/], lambda: ['wavelength', 'm', /wavelength/] } },
  { id: 'period', topic: 'Waves', name: 'T = 1/f', eq: 'T = 1/f', q: { T: ['period', 's', /period/], f: ['frequency', 'Hz', /frequency/] } },
  { id: 'lens', topic: 'Light', name: 'lens formula 1/f = 1/u + 1/v', eq: '1/f = 1/u + 1/v', q: { f: ['focal length', 'm', /focal/], u: ['object distance', 'm', /object/], v: ['image distance', 'm', /image/] } },
  { id: 'mag', topic: 'Light', name: 'magnification m = v/u', eq: 'm = v/u', q: { m: ['magnification', '', /magnif/], v: ['image distance', 'm', /image/], u: ['object distance', 'm', /object/] } },
  { id: 'snell', topic: 'Light', name: 'refractive index n = sin i / sin r', eq: 'n = sin(i deg)/sin(r deg)', q: { n: ['refractive index', '', /refractive index/], i: ['angle of incidence', '', /incidence/], r: ['angle of refraction', '', /refraction/] } },
  { id: 'heat', topic: 'Heat', name: 'Q = mcθ', eq: 'Q = m*c*theta', q: { Q: ['heat energy', 'J', /heat|energy/], m: ['mass', 'kg', /mass/], c: ['specific heat capacity', 'J/(kg K)', /specific heat/], theta: ['temperature change', 'K', /temperature (change|rise)|rises? by|from .* to/] } },
  { id: 'latent', topic: 'Heat', name: 'Q = mL', eq: 'Q = m*L', q: { Q: ['heat energy', 'J', /heat|energy/], m: ['mass', 'kg', /mass/], L: ['specific latent heat', 'J/kg', /latent/] } },
  { id: 'boyle', topic: 'Gas laws', name: "Boyle's law P₁V₁ = P₂V₂", eq: 'P1*V1 = P2*V2', q: { P1: ['first pressure', 'Pa', /pressure/], V1: ['first volume', 'm^3', /volume/], P2: ['second pressure', 'Pa', /pressure/], V2: ['second volume', 'm^3', /volume/] } },
  { id: 'charles', topic: 'Gas laws', name: "Charles' law V₁/T₁ = V₂/T₂ (T in kelvin)", eq: 'V1/T1 = V2/T2', q: { V1: ['first volume', 'm^3', /volume/], T1: ['first temperature', 'K', /temperature/], V2: ['second volume', 'm^3', /volume/], T2: ['second temperature', 'K', /temperature/] } },
  { id: 'halflife', topic: 'Radioactivity', name: 'N = N₀ (½)^(t/T)', eq: 'N = N0*(1/2)^(t/T)', q: { N: ['amount left', '', /left|remain/], N0: ['original amount', '', /original|initial/], t: ['time', 's', /time|after/], T: ['half-life', 's', /half.?life/] } },
];

// Turn "20 km/h", "5 cm", "300 g", "2 kΩ" into a math.js unit, or null.
function qty(num, u) {
  u = (u || '').trim().replace(/Ω|ohms?/g, 'ohm').replace(/°c|°C|degc/gi, 'K').replace(/km\/hr|kmh|kph/i, 'km/h').replace(/m\s*s\^?-2/, 'm/s^2').replace(/m\s*s\^?-1/, 'm/s').replace(/\bsecs?\b|\bseconds?\b/, 's').replace(/\bmins?\b|\bminutes?\b/, 'min').replace(/\bhours?\b|\bhrs?\b/, 'h').replace(/\bgrams?\b/, 'g').replace(/\bkilograms?\b/, 'kg').replace(/\bmetres?\b|\bmeters?\b/, 'm').replace(/\bnewtons?\b/i, 'N').replace(/\bjoules?\b/i, 'J').replace(/\bwatts?\b/i, 'W').replace(/\bvolts?\b/i, 'V').replace(/\bamps?\b|\bamperes?\b/i, 'A').replace(/cm3|cm\^3|cc/, 'cm^3').replace(/m3\b/, 'm^3').replace(/m2\b/, 'm^2').replace(/cm2\b/, 'cm^2').replace(/s2\b/, 's^2').replace(/µ/g, 'u');
  try { return M.unit(+num, u); } catch (e) { return null; }
}
function siOf(unit) { return unit ? unit.replace('kg m/s', 'kg m / s').replace('N m', 'N m') : ''; }
// Solve a formula for one unknown, given the others as plain numbers in SI units. Shows the rearranged formula.
function solveFormula(f, want, known, notes) {
  const eq = f.eq; const [l, r] = eq.split('=');
  const steps = [S(`Use ${f.name}`, eq.replace(/\*/g, ' × ').replace(/lambda/g, 'λ').replace(/rho/g, 'ρ').replace(/theta/g, 'θ').replace(/ deg/g, ''))];
  (notes || []).forEach(n => steps.push(S(n)));
  const sc = Object.assign({}, f.fix || {}, known);
  const show = Object.entries(sc).filter(([k]) => k !== want && f.q[k]).map(([k, v]) => `${k === 'lambda' ? 'λ' : k === 'rho' ? 'ρ' : k === 'theta' ? 'θ' : k} = ${nf(v)} ${f.q[k][1] || ''}`.trim());
  steps.push(S('Known values (in SI units)', show.join(',  ')));
  // rearrange when the unknown appears linearly
  try {
    const gexp = M.parse(`(${l}) - (${r})`), d1 = M.derivative(gexp, want);
    if (M.derivative(d1, want).toString() === '0' && l.trim() !== want) {
      const rest = M.simplify(gexp, { [want]: 0 }), sol = M.simplify(M.parse(`-(${rest.toString()}) / (${d1.toString()})`));
      steps.push(S('Rearrange for ' + f.q[want][0], `${want} = ${pretty(sol).replace(/lambda/g, 'λ').replace(/rho/g, 'ρ').replace(/theta/g, 'θ')}`));
    }
  } catch (e) {}
  // numerical solve on the equation (handles squares and reciprocals)
  const gf = x => { const s2 = Object.assign({}, sc, { [want]: x }); return M.evaluate(l, s2) - M.evaluate(r, s2); };
  let ans = null;
  try { const lin = gf(0), slope = gf(1) - lin; if (Math.abs(gf(2) - (lin + 2 * slope)) < 1e-9 * (1 + Math.abs(lin))) ans = -lin / slope; } catch (e) {}
  if (ans === null || !isFinite(ans)) {
    const roots = []; let px = 1e-9, pv; try { pv = gf(px); } catch (e) { pv = NaN; }
    for (let i = 1; i <= 3000 && roots.length < 2; i++) { const x = Math.pow(10, -6 + i * 12 / 3000); let v; try { v = gf(x); } catch (e) { v = NaN; } if (isFinite(v) && isFinite(pv) && pv * v <= 0) { let a = px, b = x; for (let k = 0; k < 90; k++) { const m = (a + b) / 2; if (gf(a) * gf(m) <= 0) b = m; else a = m; } roots.push((a + b) / 2); } px = x; pv = v; }
    ans = roots[0];
  }
  if (ans === undefined || ans === null || !isFinite(ans)) return fail('Those values do not give an answer for ' + f.q[want][0] + '.');
  ans = +ans.toPrecision(9);
  steps.push(S('Substitute and calculate', `${want === 'lambda' ? 'λ' : want === 'rho' ? 'ρ' : want === 'theta' ? 'θ' : want} = ${nf(ans)} ${f.q[want][1] || ''}`.trim()));
  const unit = f.q[want][1];
  return done(PH, f.q[want][0][0].toUpperCase() + f.q[want][0].slice(1), steps, `${f.q[want][0]} = ${nf(ans)}${unit ? ' ' + unit.replace('ohm', 'Ω') : ''}`, f.topic);
}
PF.forEach(f => tool({ id: 'ph_' + f.id, subject: PH, name: f.name, topic: f.topic, formula: f,
  fields: [{ k: '_want', label: 'Find', opts: Object.keys(f.q).filter(k => !(f.fix && k in f.fix)).map(k => `${f.q[k][0]} (${k})`) }].concat(Object.keys(f.q).filter(k => !(f.fix && k in f.fix)).map(k => ({ k, label: f.q[k][0], unit: (f.q[k][1] || '').replace('ohm', 'Ω') }))),
  run: v => { const want = ((v._want || '').match(/\((\w+)\)$/) || [])[1] || Object.keys(f.q)[0]; const known = {};
    for (const k of Object.keys(f.q)) { if (k === want || (f.fix && k in f.fix)) continue; if (v[k] === '' || v[k] === undefined || isNaN(+v[k])) return fail(`Enter the ${f.q[k][0]}.`); known[k] = +v[k]; }
    return solveFormula(f, want, known); } }));

// Word problems: read the quantities with their units, work out what is asked, then pick the formula that fits.
const ASK = [['acceleration', /acceleration|deceleration|retardation/], ['final velocity', /final (velocity|speed)/], ['initial velocity', /initial (velocity|speed)/], ['distance', /distance|how far|displacement/], ['time', /how long|the time|time taken/],
  ['force', /(?:the|net|average|resultant)?\s*force/], ['weight', /weight/], ['momentum', /momentum/], ['moment', /moment|torque/], ['work done', /work done/], ['kinetic energy', /kinetic energy/], ['potential energy', /potential energy/], ['power', /power/],
  ['density', /density/], ['pressure', /pressure/], ['current', /current/], ['potential difference', /voltage|potential difference|p\.d/], ['resistance', /resistance/], ['charge', /charge/], ['energy', /energy/],
  ['wavelength', /wavelength/], ['frequency', /frequency/], ['period', /period/], ['wave speed', /speed of the wave|wave speed/], ['speed', /speed|velocity/], ['heat energy', /heat|quantity of heat/], ['extension', /extension/], ['spring constant', /spring constant|force constant/],
  ['focal length', /focal length/], ['image distance', /image distance|position of the image/], ['magnification', /magnification/], ['mass', /mass/], ['volume', /volume/], ['efficiency', /efficiency/], ['refractive index', /refractive index/], ['specific heat capacity', /specific heat capacity/]];
route('physicsWords', Q => {
  const l = Q.low; const asks = /(find|calculate|determine|what is|how (far|long|much|fast))/.test(l);
  // no question word: "density of a block of mass 600 g and volume 200 cm3" asks for the quantity it starts with
  if (!asks && !ASK.some(a => new RegExp('^(?:the\\s+)?(?:' + a[1].source + ')\\s+of\\b').test(l))) return null;
  // the quantity asked for is named after the question words
  const tail = asks ? l.split(/find|calculate|determine|what is|what was|how/).slice(1).join(' ') : l.slice(0, 40);
  // the quantity named first after the question word is the one asked for
  let asked = null, at = 1e9; for (const a of ASK) { const i = tail.search(a[1]); if (i >= 0 && i < at) { at = i; asked = a; } } if (!asked) return null;
  const found = []; const re = /(-?\d+(?:\.\d+)?(?:\s*[×x*]\s*10\^?\s*-?\d+)?)\s*(j\/kg\s*k|j\/kg\s*°c|j\/\(kg\s*k\)|j\/kg|m\/s\^?2|m\s*s\^?-2|m\/s²|m\/s|m\s*s\^?-1|km\/h|km\/hr|kmh|kg\/m\^?3|kg\/m³|g\/cm\^?3|g\/cm³|kg|g\b|grams?|n\/m\^?2|n\/m²|n\/m|nm\b|pa|kpa|kn|n\b|newtons?|kj|mj|j\b|joules?|kw|mw|w\b|watts?|kv|mv|v\b|volts?|ma|a\b|amps?|kΩ|ω|ohms?|khz|mhz|hz|cm\^?3|cm³|m\^?3|m³|cm\^?2|cm²|m\^?2|m²|km|cm|mm|m\b|metres?|ms\b|s\b|secs?|seconds?|mins?|minutes?|hours?|hrs?|h\b|°c|k\b|c\b)/gi;
  let m; while ((m = re.exec(Q.raw)) !== null) {
    const n = M.evaluate(m[1].replace(/\s*[×x*]\s*10\^?\s*/, 'e').replace(/\s/g, ''));
    let u = m[2].replace(/²/, '^2').replace(/³/, '^3');
    if (/^n$/i.test(u)) u = 'N'; if (/^kn$/i.test(u)) u = 'kN'; if (/^w$/i.test(u)) u = 'W'; if (/^kw$/i.test(u)) u = 'kW'; if (/^j$/i.test(u)) u = 'J'; if (/^kj$/i.test(u)) u = 'kJ'; if (/^v$/i.test(u)) u = 'V'; if (/^a$/i.test(u)) u = 'A'; if (/^ma$/i.test(u)) u = 'mA'; if (/^pa$/i.test(u)) u = 'Pa'; if (/^kpa$/i.test(u)) u = 'kPa'; if (/^hz$/i.test(u)) u = 'Hz'; if (/^khz$/i.test(u)) u = 'kHz'; if (/^mhz$/i.test(u)) u = 'MHz'; if (/^c$/i.test(u)) u = 'K'; if (/j\/kg\s*k|j\/kg\s*°c|j\/\(kg/i.test(u)) u = 'J/(kg K)'; else if (/^j\/kg$/i.test(u)) u = 'J/kg'; if (/^ms$/.test(u)) u = 'ms';
    const q = qty(n, u); if (q) found.push({ q, at: m.index, txt: m[0] });
  }
  const pre = (i) => l.slice(Math.max(0, i - 40), i);
  // the words that belong to a value: from the end of the value before it, up to the value itself
  const near = x => { let st = 0; found.forEach(y => { const e = y.at + (y.txt || '').length; if (y !== x && y.at < x.at && e > st) st = Math.min(e, x.at); }); return l.slice(st, x.at); };
  if (/from rest|starts? from rest|initially at rest|is dropped|falls freely|released from rest/.test(l)) found.push({ q: M.unit(0, 'm/s'), at: l.search(/rest|dropped|falls|released/), txt: 'from rest', rest: true });
  if (/(?:comes?|brought|brings?) to (?:a )?(?:rest|stop)|stops/.test(l)) found.push({ q: M.unit(0, 'm/s'), at: l.search(/rest|stop/), txt: 'to rest', stop: true });
  const notes = [];
  let best = null;
  for (const f of PF) {
    for (const want of Object.keys(f.q)) {
      if (f.q[want][0] !== asked[0] && !(asked[0] === 'speed' && /velocity|speed/.test(f.q[want][0])) && !(asked[0] === 'energy' && /energy|work/.test(f.q[want][0]))) continue;
      const need = Object.keys(f.q).filter(k => k !== want && !(f.fix && k in f.fix));
      const known = {}, used = new Set(); let ok = true;
      for (const k of need) {
        const siU = f.q[k][1]; const cand = found.filter((x, i) => !used.has(i) && (siU ? (() => { try { return x.q.equalBase(M.unit(1, siU)); } catch (e) { return false; } })() : false));
        if (!cand.length) { ok = false; break; }
        // two velocities: u is the first or the one marked initial / from rest, v the second or final
        let pick = cand[0];
        const kw = f.q[k][2], fits = kw ? cand.filter(x => kw.test(near(x))) : [];
        if (fits.length === 1 && (f.id === 'lens' || (k !== 'u' && k !== 'v'))) pick = fits[0];   // SUVAT velocities keep the rest/initial rules below
        else if (k === 'u') pick = cand.find(x => x.rest || /initial|from|starts?/.test(pre(x.at))) || (cand.find(x => x.stop) ? cand.find(x => !x.stop) : cand[0]);
        if (k === 'v' && f.q.u) pick = cand.find(x => x.stop || /final|to|reaches|attains/.test(pre(x.at))) || cand[cand.length - 1];
        const idx = found.indexOf(pick); if (used.has(idx)) { ok = false; break; } used.add(idx);
        known[k] = pick.q.toNumber(siU);
      }
      if (!ok) continue;
      const score = used.size - (found.length - used.size) * 0.5;
      if (!best || score > best.score) best = { f, want, known, score };
    }
  }
  if (!best) return null;
  found.forEach(x => { if (x.txt && !/^-?\d/.test(x.txt)) return; try { const fu = x.q.formatUnits().replace(/\s/g, ''); if (/^(km|cm|mm|g|mg|min|h|kJ|MJ|kW|mA|kPa|kN|kHz|MHz|km\/h|cm\^3|cm\^2|kohm)$/.test(fu)) notes.push(`Convert ${x.txt.trim()} to SI units`); } catch (e) {} });
  if (best.f.fix && best.f.fix.g) notes.push('Take g = 10 m/s^2');
  return solveFormula(best.f, best.want, best.known, notes);
});

// Resistors in series and in parallel
function resistors(list, par) {
  const R = par ? 1 / sum(list.map(r => 1 / r)) : sum(list);
  const steps = par ? [S('In parallel: 1/R = 1/R₁ + 1/R₂ + ...', `1/R = ${list.map(r => '1/' + nf(r)).join(' + ')} = ${nf(1 / R)}`), S('Take the reciprocal', `R = ${nf(R)} Ω`)]
                    : [S('In series: R = R₁ + R₂ + ...', `${list.map(r => nf(r)).join(' + ')} = ${nf(R)} Ω`)];
  return done(PH, `Resistors in ${par ? 'parallel' : 'series'}`, steps, `${nf(R)} Ω`, 'Current electricity');
}
route('resistors', Q => { const l = Q.low; if (!/resist/.test(l) || !/series|parallel/.test(l)) return null; const ns = nums(l).filter(x => x > 0); if (ns.length < 2) return null; return resistors(ns, /parallel/.test(l)); });
tool({ id: 'ph_res', subject: PH, name: 'Resistors in series or parallel', topic: 'Current electricity', fields: [{ k: 'list', label: 'Resistances', unit: 'Ω', ph: '4, 6, 12' }, { k: 'how', label: 'Connected in', opts: ['series', 'parallel'] }], run: v => resistors(nums(v.list), v.how === 'parallel') });
// Cost of electricity
tool({ id: 'ph_cost', subject: PH, name: 'Cost of electrical energy (kWh)', topic: 'Current electricity', fields: [{ k: 'P', label: 'Power', unit: 'W' }, { k: 'h', label: 'Hours used' }, { k: 'rate', label: 'Cost per kWh', unit: 'GH₵' }],
  run: v => { const kwh = v.P / 1000 * v.h; return done(PH, 'Cost of electricity', [S('Energy in kWh = power in kW × hours', `${v.P}/1000 × ${v.h} = ${nf(kwh)} kWh`), S('Cost = kWh × price', `${nf(kwh)} × ${v.rate} = GH₵${nf(kwh * v.rate, 2)}`)], `GH₵${nf(kwh * v.rate, 2)}`, 'Current electricity'); } });

/* ======================= CHEMISTRY ======================= */
// Relative atomic masses as used in WAEC and GES work (H = 1, C = 12, O = 16, Cl = 35.5 ...)
const EL = {};
('H Hydrogen 1 1|He Helium 2 4|Li Lithium 3 7|Be Beryllium 4 9|B Boron 5 11|C Carbon 6 12|N Nitrogen 7 14|O Oxygen 8 16|F Fluorine 9 19|Ne Neon 10 20|Na Sodium 11 23|Mg Magnesium 12 24|Al Aluminium 13 27|Si Silicon 14 28|P Phosphorus 15 31|S Sulphur 16 32|Cl Chlorine 17 35.5|Ar Argon 18 40|K Potassium 19 39|Ca Calcium 20 40|Sc Scandium 21 45|Ti Titanium 22 48|V Vanadium 23 51|Cr Chromium 24 52|Mn Manganese 25 55|Fe Iron 26 56|Co Cobalt 27 59|Ni Nickel 28 59|Cu Copper 29 63.5|Zn Zinc 30 65|Ga Gallium 31 70|Ge Germanium 32 73|As Arsenic 33 75|Se Selenium 34 79|Br Bromine 35 80|Kr Krypton 36 84|Rb Rubidium 37 85.5|Sr Strontium 38 88|Y Yttrium 39 89|Zr Zirconium 40 91|Nb Niobium 41 93|Mo Molybdenum 42 96|Tc Technetium 43 98|Ru Ruthenium 44 101|Rh Rhodium 45 103|Pd Palladium 46 106|Ag Silver 47 108|Cd Cadmium 48 112|In Indium 49 115|Sn Tin 50 119|Sb Antimony 51 122|Te Tellurium 52 128|I Iodine 53 127|Xe Xenon 54 131|Cs Caesium 55 133|Ba Barium 56 137|La Lanthanum 57 139|Ce Cerium 58 140|W Tungsten 74 184|Pt Platinum 78 195|Au Gold 79 197|Hg Mercury 80 201|Pb Lead 82 207|Bi Bismuth 83 209|Rn Radon 86 222|Ra Radium 88 226|U Uranium 92 238')
  .split('|').forEach(r => { const [s, n, z, a] = r.split(' '); EL[s] = { name: n, z: +z, ar: +a }; });
const NAMES = { water: 'H2O', 'carbon dioxide': 'CO2', 'carbon monoxide': 'CO', ammonia: 'NH3', methane: 'CH4', ethane: 'C2H6', ethene: 'C2H4', ethyne: 'C2H2', ethanol: 'C2H5OH', 'ethanoic acid': 'CH3COOH', glucose: 'C6H12O6', sucrose: 'C12H22O11',
  'sodium chloride': 'NaCl', 'sodium hydroxide': 'NaOH', 'potassium hydroxide': 'KOH', 'calcium hydroxide': 'Ca(OH)2', 'calcium carbonate': 'CaCO3', 'sodium carbonate': 'Na2CO3', 'sodium hydrogen carbonate': 'NaHCO3', 'calcium oxide': 'CaO', 'magnesium oxide': 'MgO',
  'sulphuric acid': 'H2SO4', 'sulfuric acid': 'H2SO4', 'hydrochloric acid': 'HCl', 'nitric acid': 'HNO3', 'copper(ii) sulphate': 'CuSO4', 'copper sulphate': 'CuSO4', 'potassium permanganate': 'KMnO4', 'silver nitrate': 'AgNO3', 'sodium sulphate': 'Na2SO4',
  oxygen: 'O2', hydrogen: 'H2', nitrogen: 'N2', chlorine: 'Cl2', 'hydrogen peroxide': 'H2O2', 'sulphur dioxide': 'SO2', 'nitrogen dioxide': 'NO2', 'aluminium oxide': 'Al2O3', 'iron(iii) oxide': 'Fe2O3', 'zinc oxide': 'ZnO', 'ammonium chloride': 'NH4Cl', 'ammonium nitrate': 'NH4NO3', urea: 'CO(NH2)2' };
// Parse Ca(OH)2, CuSO4·5H2O, Al2(SO4)3 into element counts.
function parseFormula(f) {
  f = f.replace(/\s+/g, '').replace(/[⁺⁻\^][\d+-]*$/, '').replace(/[₀₁₂₃₄₅₆₇₈₉]/g, d => '₀₁₂₃₄₅₆₇₈₉'.indexOf(d));
  const parts = f.split(/[·.•*]/); const tot = {};
  for (let p of parts) {
    let mult = 1; const lead = p.match(/^(\d+)(?=[A-Z(])/); if (lead) { mult = +lead[1]; p = p.slice(lead[1].length); }
    let i = 0;
    const group = () => { const c = {};
      while (i < p.length && p[i] !== ')') {
        if (p[i] === '(' || p[i] === '[') { i++; const inner = group(); i++; const n = num(); for (const k in inner) c[k] = (c[k] || 0) + inner[k] * n; }
        else { const m = p.slice(i).match(/^([A-Z][a-z]?)/); if (!m || !EL[m[1]]) throw new Error('Unknown element near "' + p.slice(i, i + 3) + '"'); i += m[1].length; const n = num(); c[m[1]] = (c[m[1]] || 0) + n; } }
      return c; };
    const num = () => { const m = p.slice(i).match(/^\d+/); if (m) { i += m[0].length; return +m[0]; } return 1; };
    const c = group(); if (i < p.length) throw new Error('Check the brackets');
    for (const k in c) tot[k] = (tot[k] || 0) + c[k] * mult;
  }
  if (!Object.keys(tot).length) throw new Error('Not a formula');
  return tot;
}
const formulaOf = s => NAMES[s.toLowerCase().trim()] || s.trim();
function molarMass(f) {
  const c = parseFormula(f); const rows = Object.entries(c).map(([e, n]) => `${e}: ${n} × ${EL[e].ar} = ${nf(n * EL[e].ar)}`);
  const M_ = sum(Object.entries(c).map(([e, n]) => n * EL[e].ar));
  return { M: M_, rows, c };
}
route('molar', Q => {
  const m = Q.raw.match(/(?:molar mass|relative molecular mass|relative formula mass|formula mass|molecular mass|r\.?m\.?m|\bmr\b|mass of one mole)\s*(?:of)?\s*([A-Za-z0-9()·.\[\] ]+?)\s*\??$/i); if (!m) return null;
  const f = formulaOf(m[1]); let r; try { r = molarMass(f); } catch (e) { return fail(e.message + '. Write the formula with capital letters, e.g. H2SO4.'); }
  return done(CH, 'Molar mass', [S(`Count the atoms in ${f} and multiply by each relative atomic mass`, r.rows.join('\n')), S('Add them up', `${nf(r.M)}`)], `${f}: ${nf(r.M)} g/mol`, 'The mole concept');
});
route('percentComp', Q => {
  const m = Q.raw.match(/percentage (?:by mass )?(?:of|composition of)\s*([A-Za-z]+)?\s*(?:in|of)\s*([A-Za-z0-9()·.]+)\s*\??$/i); if (!m) return null;
  const f = formulaOf(m[2]); let r; try { r = molarMass(f); } catch (e) { return null; }
  let el = m[1] && (EL[m[1]] ? m[1] : Object.keys(EL).find(k => EL[k].name.toLowerCase() === m[1].toLowerCase()));
  const steps = [S(`Molar mass of ${f}`, `${nf(r.M)}`)];
  const lines = Object.entries(r.c).filter(([e]) => !el || e === el).map(([e, n]) => `${EL[e].name}: ${n} × ${EL[e].ar} / ${nf(r.M)} × 100 = ${nf(n * EL[e].ar / r.M * 100, 2)}%`);
  steps.push(S('Mass of the element ÷ molar mass × 100', lines.join('\n')));
  return done(CH, 'Percentage composition', steps, lines.map(x => x.split(':')[0] + ' ' + x.split('= ').pop()).join(', '), 'The mole concept');
});
// Balance an equation by solving for whole-number coefficients that keep every element equal on both sides.
function balance(eq) {
  const [L, R] = eq.split(/\s*(?:->|→|⟶|=>|=|⇌)\s*/); if (!L || !R) throw new Error('Write it like H2 + O2 -> H2O');
  const side = s => s.split(/\s+\+\s+|\+(?=[A-Z(\d])/).map(x => x.trim().replace(/^\d+(?=[A-Z(])/, '').replace(/\((aq|s|l|g)\)$/i, '')).filter(Boolean);
  const re = side(L), pr = side(R), all = re.concat(pr);
  const comp = all.map(parseFormula), els = [...new Set(comp.flatMap(c => Object.keys(c)))];
  const A = els.map(e => all.map((s, j) => fr((comp[j][e] || 0) * (j < re.length ? 1 : -1))));
  // reduced row echelon form with exact fractions
  const rows = A.length, cols = all.length; let r = 0; const piv = [];
  for (let c = 0; c < cols && r < rows; c++) {
    let p = -1; for (let i = r; i < rows; i++) if (val(A[i][c]) !== 0) { p = i; break; } if (p < 0) continue;
    [A[r], A[p]] = [A[p], A[r]]; const pv = A[r][c]; A[r] = A[r].map(x => x.div(pv));
    for (let i = 0; i < rows; i++) if (i !== r && val(A[i][c]) !== 0) { const k = A[i][c]; A[i] = A[i].map((x, j) => x.sub(k.mul(A[r][j]))); }
    piv.push(c); r++;
  }
  const free = [...Array(cols).keys()].filter(c => !piv.includes(c));
  if (free.length !== 1) throw new Error(free.length ? 'This equation can be balanced in more than one way; split it into two reactions' : 'This equation cannot be balanced; check the formulas');
  const x = Array(cols).fill(fr(0)); x[free[0]] = fr(1);
  piv.forEach((c, i) => { x[c] = A[i][free[0]].neg(); });
  // scale to the smallest whole numbers
  const dens = x.map(v => +ft(v).split('/')[1] || 1); const L2 = dens.reduce((a, b) => a * b / gcd2(a, b), 1);
  let ints = x.map(v => Math.round(val(v) * L2)); const gg = ints.reduce((a, b) => gcd2(a, b)); ints = ints.map(v => v / gg);
  if (ints.some(v => v <= 0)) throw new Error('Check that reactants and products are on the right sides');
  const txt = (list, off) => list.map((s, i) => (ints[i + off] === 1 ? '' : ints[i + off]) + s).join(' + ');
  const out = `${txt(re, 0)} → ${txt(pr, re.length)}`;
  const count = els.map(e => `${e}: ${sum(re.map((s, i) => (comp[i][e] || 0) * ints[i]))} on the left, ${sum(pr.map((s, i) => (comp[i + re.length][e] || 0) * ints[i + re.length]))} on the right`);
  return { out, els, count, re, pr };
}
route('balance', Q => {
  if (!/(->|→|⟶|=>|⇌)|balance/i.test(Q.raw)) return null;
  const s = Q.raw.replace(/^.*?balance(?: the)?(?: chemical)?(?: equation)?\s*:?\s*/i, '').replace(/\?$/, '').trim();
  if (!/[A-Z]/.test(s) || !/(->|→|⟶|=>|=|⇌)/.test(s)) return null;
  try { const b = balance(s);
    return done(CH, 'Balancing a chemical equation', [S('Unbalanced', s.replace(/->|=>/g, '→')), S(`Elements to balance: ${b.els.join(', ')}`), S('Choose coefficients so each element has the same number of atoms on both sides', b.out), S('Check', b.count.join('\n'))], b.out, 'Chemical equations');
  } catch (e) { return fail(e.message); }
});
// Moles, mass, particles, gas volumes, concentration
const NA = 6.02e23;
route('moles', Q => {
  const raw = Q.raw, l = Q.low; let m;
  const F = s => formulaOf(s.replace(/^(of|the)\s+/i, ''));
  const getM = f => molarMass(f).M;
  try {
    if ((m = raw.match(/(?:how many|number of) moles?\b.*?(?:in|are (?:there )?in|of)\s*([\d.]+)\s*(kg|g|grams?)\s*(?:of)?\s*([A-Za-z0-9()]+(?: [a-z]+)*?)\s*\??$/i)) || (m = raw.match(/([\d.]+)\s*(kg|g|grams?)\s*(?:of)?\s*([A-Za-z0-9()]+(?: [a-z]+)*?)\s*(?:to|in|into)\s*moles?/i))) {
      const mass = +m[1] * (/kg/i.test(m[2]) ? 1000 : 1), f = F(m[3]), Mm = getM(f), n = mass / Mm;
      return done(CH, 'Number of moles', [S(`Molar mass of ${f}`, `${nf(Mm)} g/mol`), S('Moles = mass ÷ molar mass', `${nf(mass)} ÷ ${nf(Mm)} = ${nf(n)}`)], `${nf(n)} mol`, 'The mole concept');
    }
    if ((m = raw.match(/mass of\s*([\d.]+)\s*(?:mol|moles?)\s*(?:of)?\s*([A-Za-z0-9()]+(?: [a-z]+)*?)\s*\??$/i))) {
      const n = +m[1], f = F(m[2]), Mm = getM(f);
      return done(CH, 'Mass from moles', [S(`Molar mass of ${f}`, `${nf(Mm)} g/mol`), S('Mass = moles × molar mass', `${n} × ${nf(Mm)} = ${nf(n * Mm)} g`)], `${nf(n * Mm)} g`, 'The mole concept');
    }
    if ((m = l.match(/(?:number of )?(molecules|atoms|particles|ions)\s*(?:are there )?(?:in|of)\s*([\d.]+)\s*(mol|moles?|g|grams?|kg)\s*(?:of)?\s*(.*?)\s*\??$/))) {
      let n = +m[2]; const steps = [];
      if (/g|kg/.test(m[3])) { const f = F(raw.slice(raw.toLowerCase().lastIndexOf(m[4]))); const Mm = getM(f); const mass = n * (/kg/.test(m[3]) ? 1000 : 1); n = mass / Mm; steps.push(S(`Moles = mass ÷ molar mass of ${f}`, `${nf(mass)} ÷ ${nf(Mm)} = ${nf(n)} mol`)); }
      const N = n * NA; steps.push(S('Particles = moles × Avogadro constant (6.02 × 10^23)', `${nf(n)} × 6.02 × 10^23 = ${stdf(N, 3)}`));
      return done(CH, 'Number of particles', steps, `${stdf(N, 3)} ${m[1]}`, 'The mole concept');
    }
    if (/s\.?t\.?p|r\.?t\.?p|room temperature|standard temperature/.test(l) && /volume|dm3|dm\^3|dm³|litres?|cm3/.test(l)) {
      const molar = /r\.?t\.?p|room/.test(l) ? 24 : 22.4, tag = molar === 24 ? 'r.t.p.' : 's.t.p.';
      if ((m = l.match(/volume (?:occupied )?(?:of|by)\s*([\d.]+)\s*(?:mol|moles?)/))) { const n = +m[1];
        return done(CH, 'Molar volume of a gas', [S(`One mole of any gas occupies ${molar} dm³ at ${tag}`), S('Volume = moles × molar volume', `${n} × ${molar} = ${nf(n * molar)} dm³`)], `${nf(n * molar)} dm³`, 'The mole concept'); }
      if ((m = l.match(/([\d.]+)\s*(dm3|dm\^3|dm³|litres?|cm3|cm\^3|cm³)/))) { const V = +m[1] / (/cm/.test(m[2]) ? 1000 : 1);
        return done(CH, 'Molar volume of a gas', [S(`One mole of any gas occupies ${molar} dm³ at ${tag}`), S('Moles = volume ÷ molar volume', `${nf(V)} ÷ ${molar} = ${nf(V / molar)} mol`)], `${nf(V / molar)} mol`, 'The mole concept'); }
    }
    if ((m = raw.match(/([\d.]+)\s*(g|grams?|mol|moles?)\s*(?:of)?\s*([A-Za-z0-9()]+(?: [a-z]+)*?)\s*(?:is |was |are )?(?:dissolved )?in\s*([\d.]+)\s*(cm3|cm\^3|cm³|dm3|dm\^3|dm³|litres?|l\b|ml)/i))) {
      const V = +m[4] / (/cm|ml/i.test(m[5]) ? 1000 : 1); const steps = []; let n = +m[1];
      if (/^g/i.test(m[2])) { const f = F(m[3]), Mm = getM(f); steps.push(S(`Moles = mass ÷ molar mass of ${f}`, `${m[1]} ÷ ${nf(Mm)} = ${nf(n / Mm)} mol`)); n = n / Mm; }
      if (/cm|ml/i.test(m[5])) steps.push(S('Change the volume to dm³ (divide by 1000)', `${m[4]} cm³ = ${nf(V)} dm³`));
      steps.push(S('Concentration = moles ÷ volume in dm³', `${nf(n)} ÷ ${nf(V)} = ${nf(n / V)} mol/dm³`));
      return done(CH, 'Concentration of a solution', steps, `${nf(n / V)} mol/dm³`, 'Solutions and concentration');
    }
  } catch (e) { return fail(e.message); }
  return null;
});
tool({ id: 'ch_dil', subject: CH, name: 'Dilution C₁V₁ = C₂V₂', topic: 'Solutions and concentration', formula: { eq: 'C1*V1 = C2*V2', name: 'C₁V₁ = C₂V₂', topic: 'Solutions and concentration', q: { C1: ['first concentration', 'mol/dm^3'], V1: ['first volume', 'cm^3'], C2: ['new concentration', 'mol/dm^3'], V2: ['new volume', 'cm^3'] } },
  fields: [{ k: '_want', label: 'Find', opts: ['first concentration (C1)', 'first volume (V1)', 'new concentration (C2)', 'new volume (V2)'] }, { k: 'C1', label: 'C₁', unit: 'mol/dm³' }, { k: 'V1', label: 'V₁', unit: 'cm³' }, { k: 'C2', label: 'C₂', unit: 'mol/dm³' }, { k: 'V2', label: 'V₂', unit: 'cm³' }],
  run: v => { const f = TOOLSBYID.ch_dil.formula; const want = ((v._want || '').match(/\((\w+)\)$/) || [])[1] || 'C2'; const known = {}; for (const k of ['C1', 'V1', 'C2', 'V2']) if (k !== want) { if (v[k] === '' || isNaN(+v[k])) return fail('Enter ' + k + '.'); known[k] = +v[k]; }
    const r = solveFormula(f, want, known); if (r.ok) r.subject = CH; return r; } });
// Empirical formula from percentages or masses
route('empirical', Q => {
  if (!/empirical|molecular formula/i.test(Q.raw)) return null;
  const pairs = []; const re = /([A-Z][a-z]?|carbon|hydrogen|oxygen|nitrogen|sulphur|sulfur|chlorine|sodium|calcium|magnesium|potassium|iron|copper|phosphorus)\s*[=:,]?\s*([\d.]+)\s*%?|([\d.]+)\s*%?\s*(?:of\s*)?([A-Z][a-z]?|carbon|hydrogen|oxygen|nitrogen|sulphur|sulfur|chlorine)/g; let m;
  const sym = w => EL[w] ? w : Object.keys(EL).find(k => EL[k].name.toLowerCase() === w.toLowerCase().replace('sulfur', 'sulphur'));
  while ((m = re.exec(Q.raw)) !== null) { const e = sym(m[1] || m[4]), p = +(m[2] || m[3]); if (e && p > 0 && !pairs.some(x => x[0] === e)) pairs.push([e, p]); }
  if (pairs.length < 2) return null;
  const mols = pairs.map(([e, p]) => [e, p / EL[e].ar]), small = Math.min(...mols.map(x => x[1]));
  let ratio = mols.map(([e, n]) => [e, n / small]);
  let k = 1; for (const t of [1, 2, 3, 4, 5, 6]) { if (ratio.every(([, r]) => Math.abs(r * t - Math.round(r * t)) < 0.1)) { k = t; break; } }
  ratio = ratio.map(([e, r]) => [e, Math.round(r * k)]);
  const emp = ratio.map(([e, n]) => e + (n === 1 ? '' : n)).join('');
  const steps = [S('Divide each amount by its relative atomic mass', mols.map(([e, n], i) => `${e}: ${pairs[i][1]} ÷ ${EL[e].ar} = ${nf(n, 3)}`).join('\n')),
    S('Divide by the smallest', mols.map(([e, n]) => `${e}: ${nf(n / small, 2)}`).join(',  ')), ...(k > 1 ? [S(`Multiply by ${k} to make whole numbers`)] : []), S('Empirical formula', emp)];
  let ans = emp;
  const mm = Q.raw.match(/(?:relative molecular mass|molar mass|mr|molecular mass)\s*(?:of|is|=)?\s*(?:the compound )?(?:is )?([\d.]+)/i);
  if (mm) { const em = molarMass(emp).M, nn = Math.round(+mm[1] / em); const mol = ratio.map(([e, n]) => e + (n * nn === 1 ? '' : n * nn)).join('');
    steps.push(S('Molecular formula: n = molar mass ÷ empirical mass', `${mm[1]} ÷ ${nf(em)} = ${nn}`), S('Molecular formula', mol)); ans = `Empirical ${emp}, molecular ${mol}`; }
  return done(CH, 'Empirical formula', steps, ans, 'The mole concept');
});
route('ph', Q => {
  const l = Q.low; if (!/\bph\b|\[h\+\]|hydrogen ion/.test(l)) return null;
  let m;
  if ((m = l.match(/ph\s*(?:of|is|=)?\s*(\d+(?:\.\d+)?)\b(?!\s*(?:mol|m\b))/)) && /find|what is|concentration|\[h/.test(l) && !/of\s*[\d.]/.test(l.replace(/ph\s*(?:of|is|=)?\s*\d/, ''))) {
    const p = +m[1], h = Math.pow(10, -p); return done(CH, 'Hydrogen ion concentration from pH', [S('[H⁺] = 10^-pH', `10^-${p} = ${stdf(h, 3)} mol/dm³`)], `[H⁺] = ${stdf(h, 3)} mol/dm³`, 'Acids, bases and salts'); }
  const c = l.match(/(\d+(?:\.\d+)?(?:\s*[×x*]\s*10\^?\s*-?\d+)?)\s*(?:mol\/dm3|mol\/dm\^3|mol dm-3|m\b|mol)/); if (!c) return null;
  const conc = M.evaluate(c[1].replace(/\s*[×x*]\s*10\^?\s*/, 'e').replace(/\s/g, ''));
  const base = /hydroxide|naoh|koh|base|alkali/.test(l), di = /h2so4|sulphuric|sulfuric/.test(l) ? 2 : /ca\(oh\)2|ba\(oh\)2/.test(l) ? 2 : 1;
  const ion = conc * di; const steps = [];
  if (base) { const pOH = -Math.log10(ion); steps.push(S('[OH⁻] from the concentration', `${stdf(ion, 3)} mol/dm³`), S('pOH = -log[OH⁻]', nf(pOH, 2)), S('pH = 14 - pOH', nf(14 - pOH, 2)));
    return done(CH, 'pH of an alkali', steps, `pH = ${nf(14 - pOH, 2)}`, 'Acids, bases and salts'); }
  const pH = -Math.log10(ion); steps.push(S(`A strong acid ionises fully${di === 2 ? ', giving 2 H⁺ per molecule' : ''}`, `[H⁺] = ${stdf(ion, 3)} mol/dm³`), S('pH = -log[H⁺]', nf(pH, 2)));
  return done(CH, 'pH of an acid', steps, `pH = ${nf(pH, 2)}`, 'Acids, bases and salts');
});
tool({ id: 'ch_faraday', subject: CH, name: 'Electrolysis: mass deposited (m = MIt / nF)', topic: 'Electrolysis', fields: [{ k: 'el', label: 'Element', ph: 'Cu' }, { k: 'n', label: 'Charge on ion (n)', ph: '2' }, { k: 'I', label: 'Current', unit: 'A' }, { k: 't', label: 'Time', unit: 's' }],
  run: v => { const e = EL[(v.el || '').trim()]; if (!e) return fail('Enter an element symbol like Cu.'); const Q2 = v.I * v.t, m = e.ar * Q2 / (v.n * 96500);
    return done(CH, 'Electrolysis', [S('Charge Q = It', `${v.I} × ${v.t} = ${nf(Q2)} C`), S('Mass = (molar mass × Q) / (n × 96500)', `${e.ar} × ${nf(Q2)} / (${v.n} × 96500) = ${nf(m)} g`)], `${nf(m)} g of ${e.name.toLowerCase()}`, 'Electrolysis'); } });
tool({ id: 'ch_mm', subject: CH, name: 'Molar mass of a compound', topic: 'The mole concept', fields: [{ k: 'f', label: 'Formula or name', ph: 'H2SO4' }],
  run: v => { try { const f = formulaOf(v.f || ''); const r = molarMass(f); return done(CH, 'Molar mass', [S(`Atoms in ${f} × relative atomic mass`, r.rows.join('\n')), S('Total', nf(r.M))], `${f}: ${nf(r.M)} g/mol`, 'The mole concept'); } catch (e) { return fail(e.message); } } });
tool({ id: 'ch_bal', subject: CH, name: 'Balance a chemical equation', topic: 'Chemical equations', fields: [{ k: 'eq', label: 'Equation', ph: 'Fe + O2 -> Fe2O3' }],
  run: v => { try { const b = balance(v.eq || ''); return done(CH, 'Balancing a chemical equation', [S('Unbalanced', (v.eq || '').replace(/->/g, '→')), S('Balanced', b.out), S('Check', b.count.join('\n'))], b.out, 'Chemical equations'); } catch (e) { return fail(e.message); } } });
tool({ id: 'ch_el', subject: CH, name: 'Element facts (periodic table)', topic: 'Periodic table', fields: [{ k: 'e', label: 'Symbol or name', ph: 'Na' }],
  run: v => { const w = (v.e || '').trim(); const s = EL[w] ? w : Object.keys(EL).find(k => EL[k].name.toLowerCase() === w.toLowerCase()); if (!s) return fail('Not in the table.'); const e = EL[s];
    const shells = []; let left = e.z; for (const cap of [2, 8, 8, 18, 18, 32]) { if (left <= 0) break; shells.push(Math.min(cap, left)); left -= cap; }
    return done(CH, e.name, [S('Atomic number (protons)', String(e.z)), S('Relative atomic mass', String(e.ar)), ...(e.z <= 20 ? [S('Electron arrangement', shells.join(', '))] : [])], `${e.name} (${s}): Z = ${e.z}, Ar = ${e.ar}`, 'Periodic table'); } });

/* ======================= BIOLOGY ======================= */
function cross(p1, p2) {
  const genes = p1.length / 2; if (p2.length !== p1.length || ![1, 2].includes(genes)) return fail('Write each parent with two letters per gene, e.g. Tt x tt or AaBb x aabb.');
  const gam = p => genes === 1 ? [p[0], p[1]] : [p[0] + p[2], p[0] + p[3], p[1] + p[2], p[1] + p[3]];
  const g1 = gam(p1), g2 = gam(p2);
  const tidy = s => { let out = ''; for (let i = 0; i < s.length; i += 2) { const a = s[i], b = s[i + 1]; out += a === a.toUpperCase() ? a + b : b + a; } return out; };
  const kids = []; g1.forEach(a => g2.forEach(b => kids.push(tidy(genes === 1 ? a + b : a[0] + b[0] + a[1] + b[1]))));
  const gc = {}; kids.forEach(k => (gc[k] = (gc[k] || 0) + 1));
  const ph = k => { let s = ''; for (let i = 0; i < k.length; i += 2) s += k[i] === k[i].toUpperCase() ? k[i].toUpperCase() + '_' : k[i] + k[i]; return s; };
  const pc = {}; kids.forEach(k => { const p = ph(k); pc[p] = (pc[p] || 0) + 1; });
  const grid = [' ' + g2.join('  ')].concat(g1.map(a => a + ': ' + g2.map(b => tidy(genes === 1 ? a + b : a[0] + b[0] + a[1] + b[1])).join('  '))).join('\n');
  const gg = [...Object.values(gc), ...Object.values(pc)].reduce((a, b) => gcd2(a, b));
  Object.keys(gc).forEach(k => (gc[k] /= gg)); Object.keys(pc).forEach(k => (pc[k] /= gg));
  const gr = Object.entries(gc).sort().map(([k, n]) => `${k} ${n}`), pr = Object.entries(pc).sort((a, b) => b[1] - a[1]);
  const T = sum(Object.values(pc));
  return done(BI, genes === 1 ? 'Monohybrid cross' : 'Dihybrid cross', [S('Gametes', `${p1}: ${[...new Set(g1)].join(', ')};  ${p2}: ${[...new Set(g2)].join(', ')}`), S('Punnett square', grid), S('Genotype ratio', gr.join(' : ')),
    S('Phenotype ratio (capital letter = dominant)', pr.map(([k, n]) => `${k.replace(/_/g, '-')} ${n}`).join(' : '))],
    `Genotypes ${gr.join(' : ')}; phenotypes ${pr.map(([, n]) => n).join(' : ')} (${pr.map(([k, n]) => `${nf(n / T * 100)}% ${k.replace(/_/g, '-')}`).join(', ')})`, 'Genetics');
}
route('cross', Q => {
  const m = Q.raw.match(/\b([A-Za-z]{2}|[A-Za-z]{4})\s*[x×X*]\s*([A-Za-z]{2}|[A-Za-z]{4})\b/); if (!m) return null;
  const okG = s => { for (let i = 0; i < s.length; i += 2) if (s[i].toLowerCase() !== s[i + 1].toLowerCase()) return false; return true; };
  if (!okG(m[1]) || !okG(m[2]) || !/cross|offspring|punnett|ratio|genotype|phenotype|gene|parent|allele/i.test(Q.raw) && !/[A-Z][a-z]/.test(m[1] + m[2])) return null;
  return cross(m[1], m[2]);
});
tool({ id: 'bi_cross', subject: BI, name: 'Genetic cross (Punnett square)', topic: 'Genetics', fields: [{ k: 'a', label: 'Parent 1', ph: 'Tt' }, { k: 'b', label: 'Parent 2', ph: 'tt' }], run: v => cross((v.a || '').trim(), (v.b || '').trim()) });
tool({ id: 'bi_mag', subject: BI, name: 'Magnification', topic: 'The cell', fields: [{ k: '_want', label: 'Find', opts: ['magnification', 'actual size', 'image size'] }, { k: 'img', label: 'Image size', unit: 'mm' }, { k: 'act', label: 'Actual size', unit: 'mm' }, { k: 'mag', label: 'Magnification' }],
  run: v => { const w = v._want || 'magnification';
    if (w === 'magnification') return done(BI, 'Magnification', [S('Magnification = image size ÷ actual size (same units)', `${v.img} ÷ ${v.act} = ${nf(v.img / v.act)}`)], `×${nf(v.img / v.act)}`, 'The cell');
    if (w === 'actual size') return done(BI, 'Actual size', [S('Actual size = image size ÷ magnification', `${v.img} ÷ ${v.mag} = ${nf(v.img / v.mag)} mm`), S('In micrometres', `${nf(v.img / v.mag * 1000)} µm`)], `${nf(v.img / v.mag)} mm`, 'The cell');
    return done(BI, 'Image size', [S('Image size = actual size × magnification', `${v.act} × ${v.mag} = ${nf(v.act * v.mag)} mm`)], `${nf(v.act * v.mag)} mm`, 'The cell'); } });
tool({ id: 'bi_lincoln', subject: BI, name: 'Population size (capture, mark, recapture)', topic: 'Ecology', fields: [{ k: 'n1', label: 'Number caught and marked first' }, { k: 'n2', label: 'Number caught the second time' }, { k: 'm', label: 'Marked ones in the second catch' }],
  run: v => { const N = v.n1 * v.n2 / v.m; return done(BI, 'Lincoln index', [S('Population = (first catch × second catch) ÷ marked recaptured', `${v.n1} × ${v.n2} ÷ ${v.m} = ${nf(N)}`)], `About ${Math.round(N)} individuals`, 'Ecology'); } });
tool({ id: 'bi_bmi', subject: BI, name: 'Body mass index (BMI)', topic: 'Nutrition', fields: [{ k: 'm', label: 'Mass', unit: 'kg' }, { k: 'h', label: 'Height', unit: 'm' }],
  run: v => { const b = v.m / (v.h * v.h); const c = b < 18.5 ? 'underweight' : b < 25 ? 'healthy weight' : b < 30 ? 'overweight' : 'obese';
    return done(BI, 'Body mass index', [S('BMI = mass ÷ height²', `${v.m} ÷ ${v.h}² = ${nf(b, 1)}`), S('Adult ranges: below 18.5 underweight, 18.5–24.9 healthy, 25–29.9 overweight, 30+ obese')], `BMI ${nf(b, 1)} (${c} for an adult)`, 'Nutrition'); } });

const TOOLSBYID = {}; G.__SF.TOOLS.forEach(t => (TOOLSBYID[t.id] = t));
G.__SF.sci = { PF, solveFormula, balance, molarMass, parseFormula, EL, cross, NAMES };
})(typeof window !== 'undefined' ? window : globalThis);

/* Solve: Economics, Accounting, Business Management, Geography, ICT, Home Economics, Technical subjects. */
(function (G) {
'use strict';
const { M, S, nf, nums, sum, route, tool, done, fail } = G.__SF;
const EC = 'Economics', AC = 'Accounting', BM = 'Business Management', GE = 'Geography', IC = 'ICT', HE = 'Home Economics', TD = 'Technical subjects';
const num = v => +String(v === undefined ? '' : v).replace(/,/g, '');
const need = (v, ks) => { for (const k of ks) if (v[k] === '' || v[k] === undefined || isNaN(num(v[k]))) return 'Enter ' + k + '.'; return null; };

/* ---------- Economics ---------- */
function elasticity(kind, q1, q2, x1, x2) {
  const dq = (q2 - q1) / q1 * 100, dx = (x2 - x1) / x1 * 100, e = dq / dx;
  const names = { PED: ['Price elasticity of demand', 'price', 'quantity demanded'], PES: ['Price elasticity of supply', 'price', 'quantity supplied'], YED: ['Income elasticity of demand', 'income', 'quantity demanded'], XED: ['Cross elasticity of demand', 'price of the other good', 'quantity demanded'] };
  const [title, xn, qn] = names[kind];
  const a = Math.abs(e);
  const meaning = kind === 'PED' ? (a > 1 ? 'elastic (demand responds strongly to price)' : a < 1 ? 'inelastic (demand responds weakly to price)' : 'unitary') :
    kind === 'PES' ? (a > 1 ? 'elastic supply' : a < 1 ? 'inelastic supply' : 'unitary') :
    kind === 'YED' ? (e < 0 ? 'an inferior good' : e > 1 ? 'a luxury good' : 'a normal good (necessity)') : (e > 0 ? 'substitutes' : e < 0 ? 'complements' : 'unrelated goods');
  return done(EC, title, [S(`% change in ${qn}`, `(${q2} - ${q1}) / ${q1} × 100 = ${nf(dq, 2)}%`), S(`% change in ${xn}`, `(${x2} - ${x1}) / ${x1} × 100 = ${nf(dx, 2)}%`), S(`Elasticity = % change in ${qn} ÷ % change in ${xn}`, `${nf(dq, 2)} ÷ ${nf(dx, 2)} = ${nf(e, 2)}`)],
    `${kind} = ${nf(kind === 'PED' ? a : e, 2)}: ${meaning}`, 'Elasticity');
}
route('elasticity', Q => {
  const l = Q.low; if (!/elasticit/.test(l)) return null;
  const kind = /income/.test(l) ? 'YED' : /cross/.test(l) ? 'XED' : /supply/.test(l) ? 'PES' : 'PED';
  const p = l.match(/(?:price|income)[^\d]*?from\s*(?:gh[₵¢c]?|₵)?\s*([\d.]+)\s*to\s*(?:gh[₵¢c]?|₵)?\s*([\d.]+)/), q = l.match(/(?:quantity|demand|supply|sales)[^\d]*?from\s*([\d.,]+)\s*(?:units?)?\s*to\s*([\d.,]+)/);
  if (!p || !q) return null;
  return elasticity(kind, num(q[1]), num(q[2]), num(p[1]), num(p[2]));
});
tool({ id: 'ec_el', subject: EC, name: 'Elasticity (price, income, cross, supply)', topic: 'Elasticity', fields: [{ k: 'kind', label: 'Type', opts: ['PED', 'PES', 'YED', 'XED'] }, { k: 'q1', label: 'Original quantity' }, { k: 'q2', label: 'New quantity' }, { k: 'x1', label: 'Original price or income' }, { k: 'x2', label: 'New price or income' }],
  run: v => need(v, ['q1', 'q2', 'x1', 'x2']) ? fail(need(v, ['q1', 'q2', 'x1', 'x2'])) : elasticity(v.kind || 'PED', num(v.q1), num(v.q2), num(v.x1), num(v.x2)) });
tool({ id: 'ec_cost', subject: EC, name: 'Costs, revenue and profit', topic: 'Theory of the firm', fields: [{ k: 'Q', label: 'Output (units)' }, { k: 'TFC', label: 'Total fixed cost', unit: 'GH₵' }, { k: 'TVC', label: 'Total variable cost', unit: 'GH₵' }, { k: 'P', label: 'Price per unit', unit: 'GH₵' }],
  run: v => { const e = need(v, ['Q', 'TFC', 'TVC', 'P']); if (e) return fail(e); const Q2 = num(v.Q), TFC = num(v.TFC), TVC = num(v.TVC), P = num(v.P), TC = TFC + TVC, TR = P * Q2;
    return done(EC, 'Costs, revenue and profit', [S('Total cost = TFC + TVC', `${TFC} + ${TVC} = ${nf(TC)}`), S('Average cost = TC ÷ Q', `${nf(TC)} ÷ ${Q2} = ${nf(TC / Q2, 2)}`), S('AFC = TFC ÷ Q and AVC = TVC ÷ Q', `${nf(TFC / Q2, 2)} and ${nf(TVC / Q2, 2)}`), S('Total revenue = price × quantity', `${P} × ${Q2} = ${nf(TR)}`), S('Profit = TR - TC', `${nf(TR)} - ${nf(TC)} = ${nf(TR - TC)}`)],
      `${TR - TC >= 0 ? 'Profit' : 'Loss'} of GH₵${nf(Math.abs(TR - TC), 2)}`, 'Theory of the firm'); } });
tool({ id: 'ec_mult', subject: EC, name: 'The multiplier', topic: 'National income', fields: [{ k: 'mpc', label: 'Marginal propensity to consume (MPC)', ph: '0.8' }, { k: 'dI', label: 'Change in investment or spending', unit: 'GH₵' }],
  run: v => { const e = need(v, ['mpc', 'dI']); if (e) return fail(e); const mpc = num(v.mpc), k = 1 / (1 - mpc);
    return done(EC, 'The multiplier', [S('MPS = 1 - MPC', `1 - ${mpc} = ${nf(1 - mpc)}`), S('Multiplier k = 1 ÷ MPS', `1 ÷ ${nf(1 - mpc)} = ${nf(k)}`), S('Change in national income = k × change in spending', `${nf(k)} × ${num(v.dI)} = ${nf(k * num(v.dI))}`)], `k = ${nf(k)}; income rises by GH₵${nf(k * num(v.dI))}`, 'National income'); } });
tool({ id: 'ec_index', subject: EC, name: 'Price index and inflation', topic: 'Inflation', fields: [{ k: 'base', label: 'Cost in the base year', unit: 'GH₵' }, { k: 'cur', label: 'Cost in the current year', unit: 'GH₵' }],
  run: v => { const e = need(v, ['base', 'cur']); if (e) return fail(e); const I = num(v.cur) / num(v.base) * 100;
    return done(EC, 'Price index', [S('Index = current cost ÷ base cost × 100', `${num(v.cur)} ÷ ${num(v.base)} × 100 = ${nf(I, 1)}`), S('Rate of inflation since the base year', `${nf(I - 100, 1)}%`)], `Index ${nf(I, 1)}, inflation ${nf(I - 100, 1)}%`, 'Inflation'); } });

/* ---------- Accounting ---------- */
function depreciation(method, cost, res, yrs, rate) {
  if (method === 'straight line') { const d = (cost - res) / yrs; const rows = []; let nbv = cost; for (let y = 1; y <= yrs; y++) { nbv -= d; rows.push(`Year ${y}: depreciation ${nf(d, 2)}, net book value ${nf(nbv, 2)}`); }
    return done(AC, 'Straight-line depreciation', [S('Depreciation per year = (cost - residual value) ÷ useful life', `(${cost} - ${res}) ÷ ${yrs} = ${nf(d, 2)}`), S('Schedule', rows.join('\n'))], `GH₵${nf(d, 2)} per year`, 'Depreciation'); }
  const rows = []; let nbv = cost; for (let y = 1; y <= yrs; y++) { const d = nbv * rate / 100; nbv -= d; rows.push(`Year ${y}: ${rate}% × ${nf(nbv + d, 2)} = ${nf(d, 2)}, net book value ${nf(nbv, 2)}`); }
  return done(AC, 'Reducing balance depreciation', [S(`Each year take ${rate}% of the net book value at the start of the year`), S('Schedule', rows.join('\n'))], `Net book value after ${yrs} year${yrs === 1 ? '' : 's'}: GH₵${nf(nbv, 2)}`, 'Depreciation');
}
route('depr', Q => { const l = Q.low.replace(/,(\d{3})/g, '$1'); if (!/depreciat/.test(l)) return null;
  const cost = (l.match(/cost\s*(?:of|is|=)?\s*(?:gh[₵¢c]?|₵)?\s*([\d.]+)/) || [])[1], yrs = (l.match(/([\d.]+)\s*years?/) || [])[1], rate = (l.match(/([\d.]+)\s*%/) || [])[1], res = (l.match(/(?:residual|scrap|salvage)\s*value\s*(?:of|is|=)?\s*(?:gh[₵¢c]?|₵)?\s*([\d.]+)/) || [])[1] || 0;
  if (!cost || !yrs) return null; const rb = /reducing|diminishing/.test(l) && rate;
  return depreciation(rb ? 'reducing balance' : 'straight line', +cost, +res, +yrs, +rate); });
tool({ id: 'ac_dep', subject: AC, name: 'Depreciation schedule', topic: 'Depreciation', fields: [{ k: 'method', label: 'Method', opts: ['straight line', 'reducing balance'] }, { k: 'cost', label: 'Cost', unit: 'GH₵' }, { k: 'res', label: 'Residual value (straight line)', unit: 'GH₵' }, { k: 'yrs', label: 'Years' }, { k: 'rate', label: 'Rate (reducing balance)', unit: '%' }],
  run: v => depreciation(v.method || 'straight line', num(v.cost), num(v.res || 0), num(v.yrs), num(v.rate || 0)) });
tool({ id: 'ac_tr', subject: AC, name: 'Gross and net profit', topic: 'Final accounts', fields: [{ k: 'sales', label: 'Sales (net)', unit: 'GH₵' }, { k: 'os', label: 'Opening inventory', unit: 'GH₵' }, { k: 'pur', label: 'Purchases (net)', unit: 'GH₵' }, { k: 'cs', label: 'Closing inventory', unit: 'GH₵' }, { k: 'exp', label: 'Total expenses', unit: 'GH₵' }],
  run: v => { const e = need(v, ['sales', 'os', 'pur', 'cs']); if (e) return fail(e); const cos = num(v.os) + num(v.pur) - num(v.cs), gp = num(v.sales) - cos, np = gp - num(v.exp || 0);
    return done(AC, 'Trading and profit', [S('Cost of sales = opening inventory + purchases - closing inventory', `${num(v.os)} + ${num(v.pur)} - ${num(v.cs)} = ${nf(cos)}`), S('Gross profit = sales - cost of sales', `${num(v.sales)} - ${nf(cos)} = ${nf(gp)}`), S('Net profit = gross profit - expenses', `${nf(gp)} - ${num(v.exp || 0)} = ${nf(np)}`), S('Gross profit margin', `${nf(gp / num(v.sales) * 100, 2)}%`), S('Mark-up', `${nf(gp / cos * 100, 2)}%`)],
      `Gross profit GH₵${nf(gp)}, net profit GH₵${nf(np)}`, 'Final accounts'); } });
tool({ id: 'ac_ratio', subject: AC, name: 'Accounting ratios', topic: 'Interpretation of accounts', fields: [{ k: 'ca', label: 'Current assets', unit: 'GH₵' }, { k: 'cl', label: 'Current liabilities', unit: 'GH₵' }, { k: 'inv', label: 'Inventory', unit: 'GH₵' }, { k: 'cos', label: 'Cost of sales (optional)', unit: 'GH₵' }, { k: 'avg', label: 'Average inventory (optional)', unit: 'GH₵' }],
  run: v => { const e = need(v, ['ca', 'cl', 'inv']); if (e) return fail(e); const cr = num(v.ca) / num(v.cl), qr = (num(v.ca) - num(v.inv)) / num(v.cl); const steps = [S('Current ratio = current assets ÷ current liabilities', `${num(v.ca)} ÷ ${num(v.cl)} = ${nf(cr, 2)} : 1`), S('Acid test (quick) ratio = (current assets - inventory) ÷ current liabilities', `${nf(num(v.ca) - num(v.inv))} ÷ ${num(v.cl)} = ${nf(qr, 2)} : 1`)];
    if (v.cos && v.avg) steps.push(S('Rate of inventory turnover = cost of sales ÷ average inventory', `${num(v.cos)} ÷ ${num(v.avg)} = ${nf(num(v.cos) / num(v.avg), 2)} times`));
    return done(AC, 'Accounting ratios', steps, `Current ratio ${nf(cr, 2)} : 1, quick ratio ${nf(qr, 2)} : 1`, 'Interpretation of accounts'); } });
tool({ id: 'ac_mu', subject: AC, name: 'Mark-up and margin', topic: 'Final accounts', fields: [{ k: 'cost', label: 'Cost price', unit: 'GH₵' }, { k: 'sp', label: 'Selling price', unit: 'GH₵' }],
  run: v => { const e = need(v, ['cost', 'sp']); if (e) return fail(e); const c = num(v.cost), s = num(v.sp), p = s - c;
    return done(AC, 'Mark-up and margin', [S('Profit = selling price - cost price', `${s} - ${c} = ${nf(p)}`), S('Mark-up = profit ÷ cost × 100', `${nf(p / c * 100, 2)}%`), S('Margin = profit ÷ selling price × 100', `${nf(p / s * 100, 2)}%`)], `Mark-up ${nf(p / c * 100, 2)}%, margin ${nf(p / s * 100, 2)}%`, 'Final accounts'); } });

/* ---------- Business Management ---------- */
function breakEven(FC, P, VC) { const c = P - VC; if (c <= 0) return fail('The price must be more than the variable cost per unit.'); const u = FC / c;
  return done(BM, 'Break-even point', [S('Contribution per unit = price - variable cost', `${P} - ${VC} = ${nf(c)}`), S('Break-even units = fixed costs ÷ contribution', `${FC} ÷ ${nf(c)} = ${nf(u, 2)}`), S('Break-even revenue = units × price', `${nf(Math.ceil(u))} × ${P} = ${nf(Math.ceil(u) * P)}`)], `${Math.ceil(u)} units (GH₵${nf(Math.ceil(u) * P)})`, 'Costing and break-even'); }
route('breakeven', Q => { const l = Q.low.replace(/,(\d{3})/g, '$1'); if (!/break.?even/.test(l)) return null;
  const FC = (l.match(/fixed costs?\s*(?:of|is|are|=)?\s*(?:gh[₵¢c]?|₵)?\s*([\d.]+)/) || [])[1], P = (l.match(/(?:selling )?price\s*(?:per unit)?\s*(?:of|is|=)?\s*(?:gh[₵¢c]?|₵)?\s*([\d.]+)/) || [])[1], VC = (l.match(/variable costs?\s*(?:per unit)?\s*(?:of|is|=)?\s*(?:gh[₵¢c]?|₵)?\s*([\d.]+)/) || [])[1];
  if (!FC || !P || !VC) return null; return breakEven(+FC, +P, +VC); });
tool({ id: 'bm_be', subject: BM, name: 'Break-even point', topic: 'Costing and break-even', fields: [{ k: 'FC', label: 'Fixed costs', unit: 'GH₵' }, { k: 'P', label: 'Selling price per unit', unit: 'GH₵' }, { k: 'VC', label: 'Variable cost per unit', unit: 'GH₵' }],
  run: v => need(v, ['FC', 'P', 'VC']) ? fail(need(v, ['FC', 'P', 'VC'])) : breakEven(num(v.FC), num(v.P), num(v.VC)) });

/* ---------- Geography ---------- */
function mapScale(rf, mapCm, groundKm) {
  if (mapCm !== null) { const cm = mapCm * rf, km = cm / 100000;
    return done(GE, 'Map distance to ground distance', [S(`Scale 1 : ${rf} means 1 cm on the map is ${rf} cm on the ground`), S('Multiply', `${mapCm} × ${rf} = ${nf(cm)} cm`), S('Change cm to km (÷ 100 000)', `${nf(km)} km`)], `${nf(km)} km`, 'Map reading'); }
  const cm = groundKm * 100000 / rf;
  return done(GE, 'Ground distance to map distance', [S('Change km to cm (× 100 000)', `${groundKm} km = ${nf(groundKm * 100000)} cm`), S(`Divide by the scale ${rf}`, `${nf(cm)} cm`)], `${nf(cm, 2)} cm on the map`, 'Map reading');
}
route('scale', Q => { const l = Q.low.replace(/,(\d{3})/g, '$1'); const m = l.match(/1\s*:\s*([\d]+)/); if (!m || !/map|scale|distance/.test(l)) return null;
  const rf = +m[1]; const cm = l.match(/([\d.]+)\s*cm/), km = l.match(/([\d.]+)\s*km/);
  if (cm) return mapScale(rf, +cm[1], null); if (km) return mapScale(rf, null, +km[1]); return null; });
tool({ id: 'ge_scale', subject: GE, name: 'Map scale', topic: 'Map reading', fields: [{ k: 'rf', label: 'Scale 1 :', ph: '50000' }, { k: 'map', label: 'Map distance', unit: 'cm' }, { k: 'ground', label: 'or ground distance', unit: 'km' }],
  run: v => { if (!num(v.rf)) return fail('Enter the scale.'); return v.map !== '' && v.map !== undefined ? mapScale(num(v.rf), num(v.map), null) : mapScale(num(v.rf), null, num(v.ground)); } });
tool({ id: 'ge_grad', subject: GE, name: 'Gradient of a slope', topic: 'Map reading', fields: [{ k: 'vi', label: 'Vertical interval (difference in height)', unit: 'm' }, { k: 'he', label: 'Horizontal equivalent (ground distance)', unit: 'm' }],
  run: v => { const e = need(v, ['vi', 'he']); if (e) return fail(e); const g2 = num(v.he) / num(v.vi);
    return done(GE, 'Gradient', [S('Gradient = vertical interval ÷ horizontal equivalent (same units)', `${num(v.vi)} ÷ ${num(v.he)}`), S('Written as 1 in n', `n = ${num(v.he)} ÷ ${num(v.vi)} = ${nf(g2, 1)}`)], `1 in ${nf(g2, 1)}`, 'Map reading'); } });
tool({ id: 'ge_pop', subject: GE, name: 'Population density and growth', topic: 'Population', fields: [{ k: 'pop', label: 'Population' }, { k: 'area', label: 'Area', unit: 'km²' }, { k: 'old', label: 'Earlier population (optional)' }],
  run: v => { const e = need(v, ['pop', 'area']); if (e) return fail(e); const d = num(v.pop) / num(v.area); const steps = [S('Density = population ÷ area', `${num(v.pop)} ÷ ${num(v.area)} = ${nf(d, 1)} people per km²`)];
    if (v.old) steps.push(S('Growth = (new - old) ÷ old × 100', `${nf((num(v.pop) - num(v.old)) / num(v.old) * 100, 2)}%`));
    return done(GE, 'Population', steps, `${nf(d, 1)} people per km²`, 'Population'); } });
tool({ id: 'ge_time', subject: GE, name: 'Time from longitude', topic: 'The earth and time', fields: [{ k: 'deg', label: 'Difference in longitude', unit: '°' }, { k: 'dir', label: 'The other place is', opts: ['east (ahead)', 'west (behind)'] }, { k: 'time', label: 'Local time here (24-hour)', ph: '12:00' }],
  run: v => { const mins = num(v.deg) * 4, east = (v.dir || '').startsWith('east'); const [h, m] = (v.time || '12:00').split(':').map(Number); let t = h * 60 + (m || 0) + (east ? mins : -mins); t = ((t % 1440) + 1440) % 1440;
    const hh = String(Math.floor(t / 60)).padStart(2, '0'), mm = String(Math.round(t % 60)).padStart(2, '0');
    return done(GE, 'Longitude and time', [S('The earth turns 1° every 4 minutes', `${num(v.deg)}° × 4 = ${mins} minutes`), S(east ? 'East is ahead: add' : 'West is behind: subtract', `${v.time || '12:00'} ${east ? '+' : '-'} ${mins} min`)], `${hh}:${mm}`, 'The earth and time'); } });

/* ---------- ICT ---------- */
route('data', Q => { const DU = '(bits?|bytes?|kb|mb|gb|tb|kilobytes?|megabytes?|gigabytes?|terabytes?)';
  let m = Q.low.match(new RegExp('([\\d.]+)\\s*' + DU + '\\s*(?:to|in|into)\\s*' + DU));
  // "how many KB in 3 MB"
  const h = !m && Q.low.match(new RegExp('how many\\s*' + DU + '\\s*(?:are\\s*)?(?:in|make)\\s*([\\d.]+)\\s*' + DU)); if (h) m = [h[0], h[2], h[3], h[1]];
  if (!m) return null;
  const U = s => s.startsWith('bit') ? -1 : s.startsWith('byte') ? 0 : s.startsWith('k') ? 1 : s.startsWith('m') ? 2 : s.startsWith('g') ? 3 : 4;
  const a = U(m[2]), b = U(m[3]); const toBytes = x => (a === -1 ? x / 8 : x * Math.pow(1024, a)); const bytes = toBytes(+m[1]); const out = b === -1 ? bytes * 8 : bytes / Math.pow(1024, b);
  const name = k => ['bits', 'bytes', 'KB', 'MB', 'GB', 'TB'][k + 1];
  return done(IC, 'Data units', [S('8 bits = 1 byte; 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB'), S('Convert', `${m[1]} ${name(a)} = ${nf(out)} ${name(b)}`)], `${nf(out)} ${name(b)}`, 'Data representation'); });
// Truth table for an expression in A, B, C with AND, OR, NOT, NAND, NOR, XOR
function truth(expr) {
  const e = expr.toUpperCase().replace(/\bNAND\b/g, ' NAND ').replace(/\bNOR\b/g, ' NOR ');
  const vs = [...new Set((e.match(/\b[A-D]\b/g) || []))].sort(); if (!vs.length || vs.length > 4) return fail('Use inputs A, B, C (and D) with AND, OR, NOT, NAND, NOR, XOR.');
  // NAND / NOR between two terms: rewrite as not(a and b) / not(a or b)
  let js = e.replace(/\bNOT\s+/g, ' not ').replace(/([A-D)])\s+NAND\s+([A-D(]|not)/g, '$1 nand $2').replace(/([A-D)])\s+NOR\s+([A-D(]|not)/g, '$1 nor $2').replace(/\bAND\b/g, ' and ').replace(/\bOR\b/g, ' or ').replace(/\bXOR\b/g, ' xor ');
  js = js.replace(/(\w|\))\s+nand\s+(\w+|\([^)]*\))/g, 'not ($1 and $2)').replace(/(\w|\))\s+nor\s+(\w+|\([^)]*\))/g, 'not ($1 or $2)');
  const rows = []; let node; try { node = M.parse(js.replace(/\b([A-D])\b/g, 'v$1')); } catch (err) { return fail('Check the brackets in the expression.'); }
  const f = node.compile();
  for (let i = 0; i < 1 << vs.length; i++) { const sc = {}; vs.forEach((v, k) => (sc['v' + v] = !!((i >> (vs.length - 1 - k)) & 1))); rows.push(vs.map(v => +sc['v' + v]).join('  ') + '  |  ' + (+!!f.evaluate(sc))); }
  return done(IC, 'Truth table', [S('Expression', expr.toUpperCase()), S('Try every combination of inputs (0 = false, 1 = true)', vs.join('  ') + '  |  X\n' + rows.join('\n'))], `Output is 1 in ${rows.filter(r => r.endsWith('1')).length} of ${rows.length} rows`, 'Logic gates');
}
route('logic', Q => { if (!/truth table|logic gate|\b(and|or|not|nand|nor|xor)\b/i.test(Q.raw) || !/\b[A-D]\b/.test(Q.raw) || !/\b(AND|OR|NOT|NAND|NOR|XOR)\b/i.test(Q.raw)) return null;
  const e = Q.raw.replace(/truth table|logic gates?|draw|show|give|write|the|output|for|of|:/gi, ' ').replace(/\b(?:X|Q|Y)\s*=\s*/i, '').replace(/\?$/, '').trim(); return truth(e); });
tool({ id: 'ict_truth', subject: IC, name: 'Truth table (logic gates)', topic: 'Logic gates', fields: [{ k: 'e', label: 'Expression', ph: '(A AND B) OR NOT C' }], run: v => truth(v.e || '') });
tool({ id: 'ict_base', subject: IC, name: 'Number base conversion', topic: 'Data representation', fields: [{ k: 'n', label: 'Number', ph: '1011' }, { k: 'from', label: 'From base', opts: ['2', '8', '10', '16'] }, { k: 'to', label: 'To base', opts: ['10', '2', '8', '16'] }],
  run: v => G.__SF.num.baseConv(String(v.n || '').trim(), +(v.from || 2), +(v.to || 10)) || fail('That number has a digit that is not allowed in base ' + (v.from || 2) + '.') });

/* ---------- Home Economics ---------- */
tool({ id: 'he_recipe', subject: HE, name: 'Scale a recipe', topic: 'Food preparation', fields: [{ k: 'serves', label: 'Recipe serves' }, { k: 'want', label: 'People to serve' }, { k: 'list', label: 'Ingredients with amounts', ph: '500 g rice, 2 cups water, 3 tomatoes' }],
  run: v => { const k = num(v.want) / num(v.serves); if (!isFinite(k) || k <= 0) return fail('Enter both numbers of people.');
    const items = String(v.list || '').split(',').map(s => s.trim()).filter(Boolean).map(s => s.replace(/([\d.]+)/, d => nf(+d * k, 2)));
    return done(HE, 'Scaling a recipe', [S('Scale factor = people to serve ÷ recipe serves', `${num(v.want)} ÷ ${num(v.serves)} = ${nf(k, 3)}`), S('Multiply every amount by the scale factor', items.join('\n') || '(add the ingredients above)')], items.join(', ') || `× ${nf(k, 3)}`, 'Food preparation'); } });
tool({ id: 'he_budget', subject: HE, name: 'Household budget', topic: 'Management in living', fields: [{ k: 'income', label: 'Monthly income', unit: 'GH₵' }, { k: 'list', label: 'Expenses', ph: 'food 600, rent 400, transport 150' }],
  run: v => { const inc = num(v.income), items = String(v.list || '').split(',').map(s => s.trim()).filter(Boolean).map(s => [s.replace(/[\d.,]+/, '').trim() || 'item', nums(s)[0] || 0]); const tot = sum(items.map(x => x[1]));
    return done(HE, 'Budget', [S('Expenses', items.map(([n, a]) => `${n}: GH₵${nf(a)} (${nf(a / inc * 100, 1)}% of income)`).join('\n')), S('Total spending', `GH₵${nf(tot)}`), S('Left over = income - spending', `${nf(inc)} - ${nf(tot)} = ${nf(inc - tot)}`)], inc - tot >= 0 ? `Savings of GH₵${nf(inc - tot)}` : `Overspent by GH₵${nf(tot - inc)}`, 'Management in living'); } });

/* ---------- Technical subjects ---------- */
tool({ id: 'td_scale', subject: TD, name: 'Scale drawing', topic: 'Technical drawing', fields: [{ k: 'n', label: 'Scale 1 :', ph: '50' }, { k: 'draw', label: 'Drawing length', unit: 'mm' }, { k: 'real', label: 'or real length', unit: 'mm' }],
  run: v => { const n = num(v.n); if (!n) return fail('Enter the scale.'); if (v.draw !== '' && v.draw !== undefined) { const r = num(v.draw) * n; return done(TD, 'Scale drawing', [S(`1 : ${n} means real = drawing × ${n}`, `${num(v.draw)} × ${n} = ${nf(r)} mm`)], `${nf(r)} mm (${nf(r / 1000, 3)} m)`, 'Technical drawing'); }
    const d = num(v.real) / n; return done(TD, 'Scale drawing', [S(`Drawing = real ÷ ${n}`, `${num(v.real)} ÷ ${n} = ${nf(d)} mm`)], `${nf(d)} mm on the drawing`, 'Technical drawing'); } });
tool({ id: 'td_cable', subject: TD, name: 'Fuse rating for an appliance', topic: 'Applied electricity', fields: [{ k: 'P', label: 'Power', unit: 'W' }, { k: 'V', label: 'Supply voltage', unit: 'V', ph: '230' }],
  run: v => { const I = num(v.P) / num(v.V || 230); const fuses = [1, 3, 5, 10, 13, 15, 20, 30]; const f = fuses.find(x => x >= I * 1.1) || 30;
    return done(TD, 'Fuse rating', [S('Current = power ÷ voltage', `${num(v.P)} ÷ ${num(v.V || 230)} = ${nf(I, 2)} A`), S('Choose the next standard fuse above the working current')], `${nf(I, 2)} A, so use a ${f} A fuse`, 'Applied electricity'); } });
})(typeof window !== 'undefined' ? window : globalThis);

/* Solve: read a question, send it to the right solver, or find the matching syllabus topic. Public API: window.SFSolve. */
(function (G) {
'use strict';
const SF = G.__SF, { norm, ROUTES, TOOLS, fail } = SF;

// Most specific first: chemistry and named methods before general algebra and plain arithmetic.
const ORDER = ['balance', 'molar', 'percentComp', 'empirical', 'moles', 'ph', 'cross', 'logic', 'data', 'round', 'stdform', 'bases', 'stats', 'hcf', 'primes', 'isprime', 'sequence',
  'interest', 'depr', 'breakeven', 'elasticity', 'scale', 'percent', 'ratio', 'resistors', 'surd', 'rationalise', 'indices', 'log', 'trigeq', 'trigval',
  'pythag', 'diff', 'integ', 'matrix', 'factorise', 'expand', 'subject', 'mens', 'physicsWords', 'system', 'inequality', 'equation', 'units', 'arith', 'evaluate'];
const byName = n => ROUTES.find(r => r.name === n);

// What the keypad and phone keyboards type, made plain: H₂O -> H2O, x³ -> x^3, sin⁻¹ -> asin, state symbols and gas arrows
// dropped from chemical equations, GH₵ and Ω read as words the solvers know.
const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', 'ⁿ': 'n', 'ˣ': 'x' };
function tidy(t) {
  return String(t || '')
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, c => String(c.charCodeAt(0) - 0x2080))
    .replace(/\b(sin|cos|tan)\s*⁻¹/g, 'a$1').replace(/\b(sin|cos|tan)\s*\^\s*\(?-1\)?/g, 'a$1')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿˣ]+/g, r => { const v = [...r].map(c => SUP[c]).join(''); return '^' + (v.length > 1 ? '(' + v + ')' : v); })
    .replace(/([A-Za-z0-9\]])\s*\((aq|s|l|g)\)/g, '$1').replace(/[↑↓]/g, '').replace(/[−–—]/g, '-')
    .replace(/\s*Ω/g, ' ohm').replace(/GH₵\s*|₵\s*/g, 'GH₵').replace(/\|([^|]+)\|/g, 'abs($1)');
}
function prep(text) {
  const raw = tidy(text).trim().replace(/\s+/g, ' ');
  let core = raw.replace(/^(?:please\s+)?(?:can you\s+|could you\s+|help me\s+)?/i, '');
  let want = null; const fw = core.match(/(?:solve\s+for|find(?:\s+the\s+value\s+of)?)\s+([a-z])\b(?:\s*(?:if|when|given|in|from|:))?/i);
  if (fw && !/find\s+(?:a|the)\s/i.test(fw[0].slice(0, 7))) { want = fw[1]; core = core.replace(fw[0], ' '); }
  core = core.replace(/^(?:solve|find|work out|calculate|evaluate|simplify|what is|what's|whats|determine)\s*(?:the\s+(?:equation|expression|value of|following))?\s*:?\s*/i, '').replace(/\s*for\s+[a-z]\s*$/i, '').replace(/[?.]\s*$/, '').trim();
  return { raw, low: raw.toLowerCase(), core, n: norm(core), want };
}

function ask(text, opts) {
  opts = opts || {};
  const Q = prep(text); if (!Q.raw) return fail('Type a question first.');
  // A word question ("what is osmosis?", "causes of inflation") gets a written answer first
  const wordy = !/\d/.test(Q.raw) && !/[=+*^√∫→]|->/.test(Q.raw) &&
    /^(what|whats|why|how|define|definition|explain|describe|state|list|give|mention|outline|discuss|meaning|differen|distinguish|compare|name|who|when|where|which|identify|importance|advantages?|disadvantages?|causes?|effects?|types?|kinds?|features?|functions?|roles?|uses?|tell me|write)\b/i.test(Q.raw.replace(/^(please|pls|can you|could you)\s+/i, '').replace(/['’]/g, ''));
  if (wordy) { const n = kbAnswer(Q.raw, opts, 3.2); if (n) return n; }
  let lastFail = null;
  for (const name of ORDER) {
    const r = byName(name); if (!r) continue;
    let out = null; try { out = r.fn(Q); } catch (e) { out = null; }
    if (!out) continue;
    if (out.ok) { out.route = name;
      // topics to revise: same subject family only, and a clear match
      const fam = { Mathematics: /math/i, 'Additional Mathematics': /math/i, Physics: /physics|science/i, Chemistry: /chemistry|science/i, Biology: /biology|science/i, ICT: /ict|comput/i, Economics: /economics/i, Accounting: /account/i, 'Business Management': /business/i, Geography: /geography/i }[out.subject];
      out.topics = search(out.topic, opts, 6).filter(t => (!fam || fam.test(t.subject)) && t.score >= 2.2).slice(0, 2);
      // written notes on the same topic, to read after the working
      out.see = kbSearch(out.topic + ' ' + (out.title || ''), opts, 4).filter(x => x.named && x.score >= 3 && (!fam || fam.test(x.e.s))).filter((x, i, a) => i === 0 || x.score >= a[0].score * 0.8).slice(0, 2).map(x => ({ s: x.e.s, t: x.e.t }));
      return out; }
    lastFail = lastFail || out;
  }
  const n = kbAnswer(Q.raw, opts, 2.4); if (n) return n;
  const topics = search(Q.raw, opts, 6);
  const mentions = (wordy || !lastFail) ? kbSearch(Q.raw, opts, 4).map(x => ({ s: x.e.s, t: x.e.t })) : [];
  if (topics.length || mentions.length) return { ok: true, kind: 'topics', topics, related: mentions, msg: lastFail ? lastFail.msg : '' };
  if (wordy) return { ok: true, kind: 'topics', topics: [], related: [], msg: '' };
  return lastFail || fail("I couldn't work that out offline. Check how it's written, or open Calculators for a step-by-step tool.");
}

/* ---------- syllabus search ---------- */
const STOP = new Set('the a an of and or to in on for with is are was were be by at as from what how why when which who whom that this these those it its into find explain describe state give list write show calculate determine define meaning meant means do does did can could would should will shall about between their there them they you your my me i we our two three one some any all each other than then also not no yes'.split(' '));
// isotope/isotopes, charge/charged, cause/causes all end up the same
const stem = w => { w = w.replace(/(ies)$/, 'y').replace(/(ing|ed|es|s)$/, '').replace(/(ational|ation|ition)$/, 'ate'); return w.length > 4 ? w.replace(/e$/, '') : w; };
const WEAK = new Set('cause effect type kind importance important feature role factor use function characteristic advantage disadvantage method process example problem solution way part form structure stage level principle'.split(' ').flatMap(w => [w, w + 's', w + 'es'].map(x => stem(x))));
const rawt = s => String(s).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w));
const ASKW = new Set('the a an of is are was what whats does do did by meant meaning define definition explain describe how why tell me about please'.split(' '));
const toksLoose = s => String(s).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 1 && !ASKW.has(w)).map(stem);
// "what does inflation mean", "what is meant by osmosis": the asking words go, so "mean" left on its own is the average
const unask = s => String(s).toLowerCase().replace(/\bwhat (do|does) (you|we|one|they) mean by\b/g, ' ').replace(/\b(do|does|did) ([a-z' -]+?) mean\b/g, '$2');
const toks = s => unask(s).replace(/iz(e|es|ed|ing|ation|ations)\b/g, 'is$1').replace(/\bcolor/g, 'colour').replace(/(cent|fib|met|lit)er\b/g, '$1re').replace(/\banalyz/g, 'analys').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w)).map(stem);
let IDX = null, IDXSRC = null, DF = {};
function index(syl, notes) {
  if (IDX && IDXSRC === syl) return IDX; IDXSRC = syl; IDX = [];
  const subs = (syl && syl.subjects) || {};
  for (const [sub, d] of Object.entries(subs)) for (const [y, list] of Object.entries(d.y || {})) for (const t of list) {
    const note = notes && notes[sub] && notes[sub][t];
    const kw = notes && notes[sub] && notes[sub]['__kw'] && notes[sub]['__kw'][t];
    IDX.push({ subject: sub, year: +y, topic: t, words: new Set(toks(t + ' ' + (kw || ''))), subw: new Set(toks(sub + ' ' + (d.aka || []).join(' '))), note: note || '', nw: note ? new Set(toks(note)) : null });
  }
  // rare words count for more than common ones ("inflation" beats "causes")
  DF = {}; IDX.forEach(e => { new Set([...e.words, ...(e.nw || [])]).forEach(w => (DF[w] = (DF[w] || 0) + 1)); });
  return IDX;
}
function search(q, opts, k) {
  opts = opts || {}; const ix = index(opts.syllabus, opts.notes); if (!ix.length) return [];
  const qt = toks(q); if (!qt.length) return [];
  const mine = new Set((opts.subs || []).map(s => s.toLowerCase()));
  const scored = [];
  for (const e of ix) {
    let s = 0, strong = 0; for (const w of qt) { if ((e.words.has(w) || (e.nw && e.nw.has(w))) && !WEAK.has(w)) strong++; const idf = Math.log(1 + ix.length / (DF[w] || 1)) / 3 * (WEAK.has(w) ? 0.35 : 1); if (e.words.has(w)) s += 2 * idf; else if (e.nw && e.nw.has(w)) s += 0.6 * idf; if (e.subw.has(w)) s += 0.8; }
    if (!s || !strong) continue;   // a match on "causes" or "types" alone is not a match
    if (mine.has(e.subject.toLowerCase())) s += 0.7;
    scored.push({ s, e });
  }
  scored.sort((a, b) => b.s - a.s || a.e.year - b.e.year);
  const seen = new Set(), out = [];
  for (const { s, e } of scored) { const key = e.subject + '|' + e.topic; if (seen.has(key)) continue; seen.add(key); if (s < 1.6) continue; out.push({ subject: e.subject, year: e.year, topic: e.topic, note: e.note, score: s }); if (out.length >= (k || 5)) break; }
  return out;
}

/* ---------- written answers (offline notes) ----------
   opts.kb = [{ s: subject, t: title, topic, y: year, k: [other ways students ask], a: answer, p: [key points] }] */
let KBX = null, KBSRC = null, KDF = {}, VOCAB = [];
const FACT_OPTIONAL = new Set(['region', 'ghana', 'country', 'city', 'world', 'kingdom', 'empire'].map(w => stem(w)));
// Small typos ("photosynthsis") are matched to the nearest word the notes use
function near1(a, b) { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, d = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } return d + (a.length - i) + (b.length - j) <= 1; }
function fix(w) { if (KDF[w] || w.length < 5) return w; const c = VOCAB.find(v => v[0] === w[0] && v.length >= 4 && near1(w, v)); return c || w; }
const phrase = s => ' ' + toks(s).join(' ') + ' ';
function kbIndex(kb) {
  if (KBX && KBSRC === kb) return KBX; KBSRC = kb; KBX = []; KDF = {};
  (kb || []).forEach(e => {
    const tw = toks(e.t), aw = (e.k || []).map(toks).filter(x => x.length), body = new Set(toks((e.a || '') + ' ' + (e.p || []).join(' ') + ' ' + (e.topic || '')));
    const facts = (e.f || []).map(([fq, fa]) => ({ q: fq, a: fa, w: toks(fq) }));
    const raw = new Set([...rawt(e.t), ...(e.k || []).flatMap(rawt)]);
    KBX.push({ e, tw, aw, raw, trw: rawt(e.t), arw: (e.k || []).map(rawt).filter(x => x.length), tp: phrase(e.t), ap: (e.k || []).map(phrase), body, facts, all: new Set([...tw, ...aw.flat(), ...body, ...facts.flatMap(f => f.w)]) });
  });
  KBX.forEach(x => x.all.forEach(w => (KDF[w] = (KDF[w] || 0) + 1)));
  VOCAB = Object.keys(KDF);
  return KBX;
}
function kbSearch(q, opts, k) {
  const ix = kbIndex(opts.kb); if (!ix.length) return [];
  // "what is mean?": when only question words are left, keep the word that was asked about
  let qt = toks(q).map(fix); if (!qt.length) qt = toksLoose(q).map(fix); if (!qt.length) return [];
  const qs = new Set(qt), qp = ' ' + qt.join(' ') + ' ', qraw = rawt(q);
  // "what is a solution?" asks about the word itself, so a usually weak word counts in full when it's all there is
  const allWeak = qt.every(w => WEAK.has(w));
  const idf = w => Math.log(1 + ix.length / (KDF[w] || 0.5)) * (WEAK.has(w) && !allWeak ? 0.3 : 1);
  const mine = new Set((opts.subs || []).map(s => s.toLowerCase()));
  const out = [];
  for (const x of ix) {
    let s = 0;
    // the title, or one of the ways students ask, said in full
    const cover = (ws) => ws.length && ws.every(w => qs.has(w)) ? ws.reduce((a, w) => a + idf(w), 0) : 0;
    // Same stem but a different word ("weather" and "Weathering") counts for less than the word itself; plurals are the same word
    const soft = w => w.replace(/ies$/, 'y').replace(/s$/, '').replace(/e$/, '');
    const exact = rw => rw.every(a => qraw.some(b => soft(a) === soft(b))) ? 1 : 0.6;
    const tc = cover(x.tw) * exact(x.trw), ac = Math.max(0, ...x.aw.map((a, i) => cover(a) * exact(x.arw[i] || [])));
    // a short question inside a title or a way of asking ("pollution" in "air pollution", "interest" in "simple and compound interest")
    const inside = (ws) => ws.length && ws.length <= 6 && qs.size <= 3 && qt.every(w => ws.includes(w)) ? qt.reduce((a, w) => a + idf(w), 0) * Math.sqrt(qs.size / ws.length) : 0;
    const hc = tc || ac ? 0 : Math.max(inside(x.tw), ...x.aw.map(a => inside(a) * 0.85), 0);
    // A fact matches when the question has all its key words ("capital of ashanti" needs capital + ashanti, not "region")
    let fact = null, fs = 0; for (const f of x.facts) { const hit = f.w.filter(w => qs.has(w)); const sc = hit.reduce((a, w) => a + idf(w), 0);
      const key = f.w.filter(w => !FACT_OPTIONAL.has(w)), keyed = key.length > 0 && key.every(w => qs.has(w));
      if (hit.length >= 2 && (keyed || hit.length >= Math.ceil(f.w.length * 0.75)) && sc > fs) { fs = sc; fact = f; } }
    if (fact) s += 2.5 + fs * 0.8;
    // named in the title or a way of asking: counted once (a title repeated as an alias isn't twice the evidence)
    if (tc || ac) s += 2 + Math.max(tc, ac) + 0.5 * Math.min(tc, ac) + ((tc && qp.includes(x.tp)) || (ac && x.ap.some(p => qp.includes(p))) ? 1 : 0);
    // several notes list the same way of asking ("genetics"): the one with it in its title is the one about it
    if (ac && !tc && qt.every(w => x.tw.includes(w))) s += 0.6;
    if (hc) s += 1.5 + hc * 0.8;
    // the very word, not only the same stem ("weather" is in "Weather and climate", not "Weathering")
    if (tc || ac || hc) { const ex = qraw.filter(w => x.raw.has(w)).length; if (qraw.length) s += 0.9 * ex / qraw.length; }
    // words of the question found anywhere in the note (rare words count for more)
    let hit = 0, strong = 0; for (const w of qs) if (x.all.has(w)) { hit += idf(w); if (!WEAK.has(w)) strong++; }
    s += hit * 0.45;
    if (!tc && !ac && !hc && !fact && (strong < Math.min(2, qs.size) || strong / qs.size < 0.6)) continue;
    if (mine.has(String(x.e.s).toLowerCase())) s += 0.6;
    // A note may answer only if it's about what was asked: named in its title or ways of asking, a matching fact, or most of
    // a longer question's words in it. A word that is only mentioned somewhere in a note makes it a "mentions" link, not the answer.
    const about = !!(tc || ac || hc || fact) || (strong >= 2 && strong / qs.size >= 0.67);
    out.push({ score: s, e: x.e, named: !!(tc || ac), has: !!hc, about, fact });
  }
  out.sort((a, b) => b.score - a.score);
  return out.slice(0, k || 5);
}
// What kind of answer the question wants, so the matching key points come first
const INTENTS = [
  ['causes', /\b(causes?|why|reasons?|factors?)\b/, /\b(caus|because|due to|reason|factor|demand-pull|cost-push)\w*/],
  ['effects', /\b(effects?|impacts?|consequences?|results?)\b/, /\b(effect|impact|consequen|result)\w*/],
  ['prevention', /\b(prevent\w*|control\w*|solutions?|remed\w*|reduce|avoid|protect\w*|stop)\b/, /\b(prevent|control|solution|remed|reduc|avoid|protect)\w*/],
  ['types', /\b(types?|kinds?|classes|classification)\b/, /\b(type|kind|class)\w*|\b(igneous|sedimentary|metamorphic|direct|indirect|natural|artificial)\b/],
  ['importance', /\b(importance|important|advantages?|benefits?|uses?|functions?|roles?)\b/, /\b(importan|advantage|benefit|uses?\b|function|role)\w*/],
  ['problems', /\b(disadvantages?|problems?|challenges?|dangers?|limitations?)\b/, /\b(disadvantage|problem|challenge|danger|limit|risk)\w*/],
];
function intentOf(q) { const l = String(q).toLowerCase(); return INTENTS.filter(i => i[1].test(l)); }
function focusPoints(points, q) {
  const its = intentOf(q); if (!its.length || !points || points.length < 2) return { points: points || [], focus: 0 };
  const qw = new Set(toks(q));
  const score = p => { const l = p.toLowerCase(); let s = 0; its.forEach(i => { if (i[2].test(l)) s += 2; }); toks(p).forEach(w => { if (qw.has(w)) s += 0.5; }); return s; };
  const ranked = points.map((p, i) => ({ p, i, s: score(p) }));
  const best = Math.max(...ranked.map(x => x.s)); if (best < 2) return { points, focus: 0 };
  const top = ranked.filter(x => x.s >= Math.max(2, best - 0.5)), rest = ranked.filter(x => !top.includes(x));
  return { points: [...top, ...rest].map(x => x.p), focus: top.length };
}
function noteResult(e, related, q) {
  const f = q ? focusPoints(e.p, q) : { points: e.p || [], focus: 0 };
  return { ok: true, kind: 'note', subject: e.s, title: e.t, topic: e.topic || '', year: e.y || 0, answer: e.a, points: f.points, focus: f.focus, steps: [], related: related || [], more: [] };
}
function kbAnswer(q, opts, min) {
  const r = kbSearch(q, opts, 8).filter(x => x.about); if (!r.length || r[0].score < min) return null;
  const top = r[0];
  const rel = r.slice(1).filter(x => x.score >= Math.max(min, top.score * 0.55) && (x.e.s === top.e.s || ((x.named || x.has) && x.score >= top.score * 0.5)));
  const out = noteResult(top.e, rel.slice(0, 3).map(x => ({ s: x.e.s, t: x.e.t })), q);
  if (top.fact) out.fact = top.fact.a;
  // Two things asked at once ("difference between diffusion and osmosis", "explain mitosis and meiosis"): answer both
  if (/\b(and|vs\.?|versus|or)\b|differen|compare|distinguish/i.test(q)) {
    const second = r.slice(1).find(x => x.named && x.e.t !== top.e.t && x.score >= top.score * 0.5 && x.score >= min);
    if (second && top.named) { out.more = [noteResult(second.e, [], q)]; out.related = out.related.filter(x => x.t !== second.e.t); }
  }
  return out;
}
/** One note by subject and title (for "read more" links and the Topics list). */
function openNote(subject, title, opts) {
  const e = ((opts && opts.kb) || []).find(x => x.s === subject && x.t === title); if (!e) return fail('That note is not on this phone yet.');
  const same = opts.kb.filter(x => x !== e && x.s === e.s && x.topic === e.topic).slice(0, 3).map(x => ({ s: x.s, t: x.t }));
  return noteResult(e, same, '');
}
/** A few word questions students can try, from the notes of these subjects. */
function noteExamples(subjects, opts, n) {
  const kb = (opts && opts.kb) || [], want = new Set((subjects || []).map(s => String(s).toLowerCase()));
  const pool = kb.filter(e => (!want.size || want.has(String(e.s).toLowerCase())) && e.k && /^what is /.test(e.k[0]));
  const out = [], day = Math.floor(Date.now() / 864e5);
  for (let i = 0; i < pool.length && out.length < (n || 2); i++) { const e = pool[(day * 7 + i * 13) % pool.length]; const qq = e.k[0].replace(/^what is/, 'What is') + '?'; if (!out.includes(qq)) out.push(qq); }
  return out;
}
/** The notes for each syllabus topic of a subject: { topic: [titles] }. */
function notesFor(subject, opts) {
  const m = {}; ((opts && opts.kb) || []).filter(x => x.s === subject).forEach(x => { (m[x.topic] = m[x.topic] || []).push(x.t); }); return m;
}

function runTool(id, values) {
  const t = TOOLS.find(x => x.id === id); if (!t) return fail('Unknown tool.');
  try { const r = t.run(values || {}); if (r && r.ok) r.tool = id; return r || fail('Fill in the boxes above.'); } catch (e) { return fail('Check the numbers you entered.'); }
}
const EXAMPLES = ['2x + 5 = 17', 'x^2 - 5x + 6 = 0', '2x + y = 7 and x - y = 2', 'mean of 4, 8, 15, 16, 23', 'convert 45 to base 2', 'molar mass of H2SO4', 'balance Fe + O2 -> Fe2O3',
  'how many moles in 20 g of NaOH', 'a car accelerates from rest to 20 m/s in 5 s. find the acceleration', 'differentiate 3x^2 + 2x - 5', 'area of a circle radius 7', 'Tt x tt cross', 'share 120 in the ratio 2:3', 'simple interest on 500 at 5% for 3 years'];

G.SFSolve = { ask, search, kbSearch, openNote, notesFor, noteExamples, tools: TOOLS, runTool, examples: EXAMPLES, subjects: () => [...new Set(TOOLS.map(t => t.subject))], version: '1.0' };
})(typeof window !== 'undefined' ? window : globalThis);

/* Solve: what each SHS subject gets. A student's own subjects (from their programme) map to the calculators and
   example questions that fit them, so a General Arts student sees Economics and Geography tools, not Physics.
   Subjects with no calculators (English, Government, …) are shown with their GES syllabus topics by the app. */
(function (G) {
'use strict';
const API = G.SFSolve;
const ELEC = ['ph_ohm', 'ph_pIV', 'ph_pI2R', 'ph_pV2R', 'ph_QIt', 'ph_EPt', 'ph_res', 'ph_cost', 'td_cable'];
const MECH = ['ph_Fma', 'ph_Wmg', 'ph_mom_', 'ph_work', 'ph_pow', 'ph_powFv', 'ph_eff', 'ph_ma', 'ph_press', 'ph_hooke'];
const physicsAll = () => API.tools.filter(t => t.subject === 'Physics').map(t => t.id);
// Order matters: the first rule that matches a subject's name is used.
const RULES = [
  { m: /elective math|additional math|further math/i, keys: ['basic', 'algebra', 'calc', 'trig'],  tools: ['trig', 'stats', 'pyth', 'mens'],
    ex: ['differentiate 3x^2 + 2x - 5', 'integrate 6x^2 from 0 to 2', 'x^3 - 6x^2 + 11x - 6 = 0', '2x^2 + 3x - 2 > 0', 'sum of the first 10 terms of 3, 7, 11', 'inverse of [[2, 1], [5, 3]]'] },
  { m: /math/i, keys: ['basic', 'algebra', 'trig', 'stats'],  tools: ['interest', 'stats', 'pyth', 'trig', 'mens', 'ict_base'],
    ex: ['2x + 5 = 17', 'x^2 - 5x + 6 = 0', '2x + y = 7 and x - y = 2', '3/4 + 2/5', 'mean of 4, 8, 15, 16, 23', 'convert 45 to base 2', 'share 120 in the ratio 2:3', 'simple interest on 500 at 5% for 3 years', 'area of a circle radius 7'] },
  { m: /integrated science|general science|^science$/i, keys: ['basic', 'units', 'chem'], 
    tools: ['ph_speed', 'ph_dens', 'ph_press', 'ph_work', 'ph_pow', 'ph_ma', 'ph_eff', 'ph_ohm', 'ph_pIV', 'ph_cost', 'ph_heat', 'ch_mm', 'ch_bal', 'ch_el', 'bi_cross', 'bi_mag', 'bi_bmi'],
    ex: ['a car travels 120 km in 2 hours. find its speed', 'a block has a mass of 600 g and a volume of 200 cm3. find its density', 'balance H2 + O2 -> H2O', 'molar mass of CaCO3', 'Tt x tt cross', 'a 2000 W heater is used for 3 hours. find the energy'] },
  { m: /physics/i, keys: ['basic', 'units', 'trig'],  tools: null,
    ex: ['a car accelerates from rest to 20 m/s in 5 s. find the acceleration', 'a force of 20 N acts on a mass of 4 kg. find the acceleration', 'a current of 2 A flows through a 6 ohm resistor. find the voltage', 'find the kinetic energy of a 2 kg mass moving at 3 m/s', 'an object is 30 cm from a lens of focal length 10 cm. find the image distance'] },
  { m: /chemistry/i, keys: ['chem', 'basic', 'units'],  tools: ['ch_mm', 'ch_bal', 'ch_dil', 'ch_faraday', 'ch_el', 'ph_boyle', 'ph_charles', 'ph_halflife'],
    ex: ['balance Fe + O2 -> Fe2O3', 'molar mass of H2SO4', 'how many moles in 20 g of NaOH', 'percentage of nitrogen in NH4NO3', 'empirical formula of C 40%, H 6.7%, O 53.3%', 'pH of 0.01 mol/dm3 HCl'] },
  { m: /biology/i, keys: ['gen', 'basic'],  tools: ['bi_cross', 'bi_mag', 'bi_lincoln', 'bi_bmi'],
    ex: ['Tt x tt cross', 'TtRr x TtRr cross', 'Bb x Bb cross'] },
  { m: /animal husbandry/i, keys: ['gen', 'basic'],  tools: ['bi_cross', 'bi_lincoln'], ex: ['Bb x Bb cross', 'TtRr x ttrr cross'] },
  { m: /agric|crop/i, keys: ['basic', 'gen', 'money'],  tools: ['bi_cross', 'bi_lincoln', 'mens', 'interest'], ex: ['Tt x tt cross', 'area of a rectangle length 40 width 25', 'simple interest on 2000 at 10% for 2 years'] },
  { m: /cost accounting|costing/i, keys: ['basic', 'money'],  tools: ['ac_mu', 'ec_cost', 'bm_be', 'ac_dep'], ex: ['break-even: fixed costs 6000, price 15, variable cost 9', 'straight line depreciation cost 12000 residual 2000 over 5 years'] },
  { m: /accounting/i, keys: ['basic', 'money'],  tools: ['ac_dep', 'ac_tr', 'ac_ratio', 'ac_mu'], ex: ['straight line depreciation cost 12000 residual 2000 over 5 years', 'reducing balance depreciation cost 10000 at 20% for 3 years', 'cost price 80, selling price 100. find the profit percent'] },
  { m: /business/i, keys: ['basic', 'money'],  tools: ['bm_be', 'ec_cost', 'ac_mu'], ex: ['break-even: fixed costs 6000, price 15, variable cost 9', 'cost price 80, selling price 100. find the profit percent', 'increase 250 by 12%'] },
  { m: /^economics/i, keys: ['basic', 'money'],  tools: ['ec_el', 'ec_cost', 'ec_mult', 'ec_index'], ex: ['price rises from 10 to 12 and quantity falls from 100 to 80. find the elasticity', 'percentage change from 250 to 300', 'increase 500 by 15%'] },
  { m: /geography/i, keys: ['basic', 'money'],  tools: ['ge_scale', 'ge_grad', 'ge_pop', 'ge_time'], ex: ['map scale 1:50000, 4 cm on the map. find the real distance', 'percentage change from 1200 to 1500'] },
  { m: /social studies/i, keys: ['basic'],  tools: ['ge_pop'], ex: [] },
  { m: /^ict$|information and comm|computing|computer/i, keys: ['logic', 'basic'],  tools: ['ict_truth', 'ict_base'], ex: ['convert 45 to base 2', 'convert 1011 base 2 to base 10', 'A AND B truth table', 'how many KB in 3 MB'] },
  { m: /management in living/i, keys: ['basic', 'money'],  tools: ['he_budget', 'he_recipe'], ex: ['increase 250 by 12%', 'share 600 in the ratio 3:2'] },
  { m: /food and nutrition|foods? and/i, keys: ['basic', 'money'],  tools: ['he_recipe', 'bi_bmi', 'he_budget'], ex: ['share 600 in the ratio 3:2'] },
  { m: /applied electricity|electronics/i, keys: ['units', 'basic'],  tools: ELEC, ex: ['a current of 2 A flows through a 6 ohm resistor. find the voltage', 'find the power of a 240 V device that draws 5 A'] },
  { m: /auto mech/i, keys: ['units', 'basic', 'trig'],  tools: MECH, ex: ['a force of 20 N acts on a mass of 4 kg. find the acceleration', 'a car accelerates from rest to 20 m/s in 5 s. find the acceleration'] },
  { m: /technical drawing|building|woodwork|metalwork/i, keys: ['basic', 'trig', 'units'],  tools: ['td_scale', 'mens', 'pyth', 'trig'], ex: ['area of a rectangle length 40 width 25', 'volume of a cylinder radius 7 height 10'] },
];
// Keypad: groups of keys a subject needs ([label, text it types, what a screen reader says]). The text is what a
// student would write; tidy() and norm() turn it into what the solvers read.
const KEYS = {
  basic: ['Basic', [['+', ' + ', 'plus'], ['−', ' − ', 'minus'], ['×', ' × ', 'times'], ['÷', ' ÷ ', 'divided by'], ['=', ' = ', 'equals'], ['(', '(', 'open bracket'],
    [')', ')', 'close bracket'], ['x²', '²', 'squared'], ['√', '√(', 'square root'], ['π', 'π', 'pi'], ['%', '%', 'percent'], [':', ':', 'ratio']]],
  algebra: ['Algebra', [['xⁿ', '^', 'to the power of'], ['x³', '³', 'cubed'], ['∛', '∛(', 'cube root'], ['a/b', '/', 'fraction bar'], ['<', ' < ', 'less than'], ['>', ' > ', 'greater than'],
    ['≤', ' ≤ ', 'less than or equal to'], ['≥', ' ≥ ', 'greater than or equal to'], ['|x|', '|', 'absolute value bar'], ['log', 'log ', 'log base 10'], ['ln', 'ln ', 'natural log'], ['e', 'e', 'e']]],
  trig: ['Trig', [['sin', 'sin ', 'sine'], ['cos', 'cos ', 'cosine'], ['tan', 'tan ', 'tangent'], ['sin⁻¹', 'sin⁻¹(', 'inverse sine'], ['cos⁻¹', 'cos⁻¹(', 'inverse cosine'], ['tan⁻¹', 'tan⁻¹(', 'inverse tangent'],
    ['°', '°', 'degrees'], ['θ', 'θ', 'theta']]],
  calc: ['Calculus', [['d/dx', 'd/dx ', 'differentiate'], ['∫', '∫ ', 'integrate'], ['dx', ' dx', 'd x'], ['eˣ', 'e^', 'e to the power of'], ['ln', 'ln ', 'natural log'], ['a→b', ' from 0 to 1', 'limits, from 0 to 1']]],
  stats: ['Stats', [['mean', 'mean of ', 'mean'], ['median', 'median of ', 'median'], ['mode', 'mode of ', 'mode'], ['range', 'range of ', 'range'], ['SD', 'standard deviation of ', 'standard deviation'], [',', ', ', 'comma']]],
  chem: ['Chemistry', [['→', ' → ', 'gives'], ['⇌', ' ⇌ ', 'reversible arrow'], ['+', ' + ', 'plus'], ['₂', '₂', 'subscript 2'], ['₃', '₃', 'subscript 3'], ['₄', '₄', 'subscript 4'],
    ['(', '(', 'open bracket'], [')', ')', 'close bracket'], ['(aq)', '(aq)', 'aqueous'], ['(s)', '(s)', 'solid'], ['(l)', '(l)', 'liquid'], ['(g)', '(g)', 'gas']]],
  units: ['Units', [['m', ' m', 'metres'], ['s', ' s', 'seconds'], ['kg', ' kg', 'kilograms'], ['m/s', ' m/s', 'metres per second'], ['m/s²', ' m/s²', 'metres per second squared'], ['N', ' N', 'newtons'],
    ['J', ' J', 'joules'], ['W', ' W', 'watts'], ['V', ' V', 'volts'], ['A', ' A', 'amperes'], ['Ω', ' Ω', 'ohms'], ['°C', ' °C', 'degrees Celsius'],
    ['cm³', ' cm³', 'cubic centimetres'], ['Hz', ' Hz', 'hertz'], ['km/h', ' km/h', 'kilometres per hour'], ['g', ' g', 'grams'], ['cm', ' cm', 'centimetres'], ['h', ' hours', 'hours']]],
  money: ['Money', [['GH₵', 'GH₵', 'Ghana cedis'], ['%', '%', 'percent'], [':', ':', 'ratio'], [',', ', ', 'comma'], ['per year', ' per year', 'per year'], ['of', ' of ', 'of']]],
  logic: ['Logic', [['AND', ' AND ', 'and'], ['OR', ' OR ', 'or'], ['NOT', 'NOT ', 'not'], ['NAND', ' NAND ', 'NAND'], ['NOR', ' NOR ', 'NOR'], ['XOR', ' XOR ', 'XOR'],
    ['A', 'A', 'A'], ['B', 'B', 'B'], ['C', 'C', 'C'], ['table', ' truth table', 'truth table'], ['base 2', ' base 2', 'base 2'], ['base 16', ' base 16', 'base 16']]],
  gen: ['Genetics', [['T', 'T', 'capital T'], ['t', 't', 'small t'], ['R', 'R', 'capital R'], ['r', 'r', 'small r'], ['×', ' x ', 'crossed with'], ['cross', ' cross', 'cross']]],
};
const ALLKEYS = ['basic', 'algebra', 'trig', 'calc', 'stats', 'chem', 'units', 'money', 'logic'];
/** The calculators and example questions for one of the student's subjects, or null if it has none. */
function forSubject(name) {
  const r = RULES.find(x => x.m.test(String(name || '').trim()));
  if (!r) return null;
  const ids = r.tools || physicsAll();
  const tools = ids.map(id => API.tools.find(t => t.id === id)).filter(Boolean).map(t => ({ id: t.id, subject: t.subject, name: t.name, topic: t.topic || '' }));
  return tools.length || r.ex.length ? { tools, ex: r.ex.slice(), keys: r.keys.slice() } : null;
}
/** Keypad groups by id: { id, name, keys: [[label, text, spoken]] }. With no ids, every group (university students). */
function keypad(ids) { return (ids && ids.length ? ids : ALLKEYS).filter(id => KEYS[id]).map(id => ({ id, name: KEYS[id][0], keys: KEYS[id][1] })); }
API.forSubject = forSubject; API.keypad = keypad;
})(typeof window !== 'undefined' ? window : globalThis);
