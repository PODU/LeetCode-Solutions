/**
 * @param {string} equation
 * @return {string}
 */
var solveEquation = function(equation) {
  const parse = (side, mult) => {
    let coeff = 0, konst = 0;
    let i = 0;
    const n = side.length;
    while (i < n) {
      let sign = 1;
      if (side[i] === '+') { i++; }
      else if (side[i] === '-') { sign = -1; i++; }

      let start = i;
      while (i < n && side[i] >= '0' && side[i] <= '9') i++;
      const hasNum = i > start;
      const num = hasNum ? parseInt(side.slice(start, i), 10) : 1;

      if (i < n && side[i] === 'x') {
        coeff += mult * sign * num;
        i++;
      } else {
        konst += mult * sign * num;
      }
    }
    return [coeff, konst];
  };

  const [left, right] = equation.split('=');
  const [lc, lk] = parse(left, 1);
  const [rc, rk] = parse(right, -1);

  const coeff = lc + rc; // coefficient of x on the left
  const konst = lk + rk; // constant on the left

  if (coeff === 0) {
    return konst === 0 ? 'Infinite solutions' : 'No solution';
  }
  return 'x=' + Math.trunc(-konst / coeff);
};
