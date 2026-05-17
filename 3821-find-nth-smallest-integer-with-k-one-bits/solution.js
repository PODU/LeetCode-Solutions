// here, set the bit iff n exceeds that count. Binomials capped to avoid
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var nthSmallest = function (n, k) {
  const B = 60;
  const CAP = 4e15;
  const C = [];
  for (let i = 0; i <= B; i++) {
    C.push(new Float64Array(51));
    C[i][0] = 1;
    for (let j = 1; j <= Math.min(i, 50); j++) {
      const v = C[i - 1][j - 1] + (C[i - 1][j] || 0);
      C[i][j] = Math.min(v, CAP);
    }
  }
  let need = k, rem = n, ans = 0;
  for (let b = B - 1; b >= 0; b--) {
    if (need === 0) break;
    if (need > b + 1) { /* impossible to fit below, must set */ }
    const withZero = need <= b ? C[b][need] : 0; // numbers with this bit 0
    if (rem > withZero) {
      rem -= withZero;
      ans += Math.pow(2, b);
      need--;
    }
  }
  return ans;
};
