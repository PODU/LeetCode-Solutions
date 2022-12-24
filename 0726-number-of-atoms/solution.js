/**
 * @param {string} formula
 * @return {string}
 */
var countOfAtoms = function(formula) {
  const stack = [new Map()];
  let i = 0;
  const n = formula.length;

  const readNumber = () => {
    let num = 0;
    let hasDigit = false;
    while (i < n && formula[i] >= '0' && formula[i] <= '9') {
      num = num * 10 + (formula.charCodeAt(i) - 48);
      i++;
      hasDigit = true;
    }
    return hasDigit ? num : 1;
  };

  while (i < n) {
    const c = formula[i];
    if (c === '(') {
      stack.push(new Map());
      i++;
    } else if (c === ')') {
      i++;
      const mult = readNumber();
      const top = stack.pop();
      const parent = stack[stack.length - 1];
      for (const [name, cnt] of top) {
        parent.set(name, (parent.get(name) || 0) + cnt * mult);
      }
    } else {
      // uppercase letter starts an element name
      let name = c;
      i++;
      while (i < n && formula[i] >= 'a' && formula[i] <= 'z') {
        name += formula[i];
        i++;
      }
      const count = readNumber();
      const top = stack[stack.length - 1];
      top.set(name, (top.get(name) || 0) + count);
    }
  }

  const counts = stack[0];
  const names = [...counts.keys()].sort();
  let result = '';
  for (const name of names) {
    const cnt = counts.get(name);
    result += name + (cnt > 1 ? cnt : '');
  }
  return result;
};
