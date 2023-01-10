/**
 * @param {string} expression
 * @param {string[]} evalvars
 * @param {number[]} evalints
 * @return {string[]}
 */
var basicCalculatorIV = function(expression, evalvars, evalints) {
  const evalMap = new Map();
  for (let i = 0; i < evalvars.length; i++) {
    evalMap.set(evalvars[i], evalints[i]);
  }

  const tokens = [];
  let i = 0;
  const n = expression.length;
  while (i < n) {
    const ch = expression[i];
    if (ch === ' ') {
      i++;
    } else if (ch === '+' || ch === '-' || ch === '*' || ch === '(' || ch === ')') {
      tokens.push(ch);
      i++;
    } else if (ch >= '0' && ch <= '9') {
      let j = i;
      while (j < n && expression[j] >= '0' && expression[j] <= '9') j++;
      tokens.push({ type: 'num', value: parseInt(expression.slice(i, j), 10) });
      i = j;
    } else { // variable name (letters)
      let j = i;
      while (j < n && expression[j] !== ' ' && expression[j] !== '+' &&
             expression[j] !== '-' && expression[j] !== '*' &&
             expression[j] !== '(' && expression[j] !== ')') {
        j++;
      }
      tokens.push({ type: 'var', value: expression.slice(i, j) });
      i = j;
    }
  }

  // ---- Polynomial helpers --------------------------------------------
  const addInto = (poly, key, coeff) => {
    const cur = (poly.get(key) || 0) + coeff;
    if (cur === 0) poly.delete(key);
    else poly.set(key, cur);
  };

  const add = (a, b, sign) => {
    const res = new Map(a);
    for (const [key, coeff] of b) addInto(res, key, sign * coeff);
    return res;
  };

  const mergeKeys = (k1, k2) => {
    const vars = [];
    if (k1) for (const v of k1.split('*')) vars.push(v);
    if (k2) for (const v of k2.split('*')) vars.push(v);
    vars.sort();
    return vars.join('*');
  };

  const multiply = (a, b) => {
    const res = new Map();
    for (const [k1, c1] of a) {
      for (const [k2, c2] of b) {
        addInto(res, mergeKeys(k1, k2), c1 * c2);
      }
    }
    return res;
  };

  let pos = 0;

  const parseFactor = () => {
    const tok = tokens[pos];
    if (tok === '(') {
      pos++; // consume '('
      const inner = parseExpr();
      pos++; // consume ')'
      return inner;
    }
    pos++;
    const poly = new Map();
    if (tok.type === 'num') {
      if (tok.value !== 0) poly.set('', tok.value);
    } else { // variable
      if (evalMap.has(tok.value)) {
        const v = evalMap.get(tok.value);
        if (v !== 0) poly.set('', v);
      } else {
        poly.set(tok.value, 1);
      }
    }
    return poly;
  };

  const parseTerm = () => {
    let poly = parseFactor();
    while (pos < tokens.length && tokens[pos] === '*') {
      pos++;
      poly = multiply(poly, parseFactor());
    }
    return poly;
  };

  function parseExpr() {
    let poly = parseTerm();
    while (pos < tokens.length && (tokens[pos] === '+' || tokens[pos] === '-')) {
      const op = tokens[pos];
      pos++;
      const rhs = parseTerm();
      poly = add(poly, rhs, op === '+' ? 1 : -1);
    }
    return poly;
  }

  const result = parseExpr();

  // ---- Format output --------------------------------------------------
  const terms = [];
  for (const [key, coeff] of result) {
    if (coeff === 0) continue;
    terms.push([key, coeff]);
  }

  terms.sort((x, y) => {
    const dx = x[0] === '' ? 0 : x[0].split('*').length;
    const dy = y[0] === '' ? 0 : y[0].split('*').length;
    if (dx !== dy) return dy - dx; // higher degree first
    return x[0] < y[0] ? -1 : (x[0] > y[0] ? 1 : 0); // lexicographic
  });

  return terms.map(([key, coeff]) =>
    key === '' ? String(coeff) : coeff + '*' + key
  );
};
