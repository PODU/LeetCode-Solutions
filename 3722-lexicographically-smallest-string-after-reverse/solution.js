// brute force all 2n candidates (reverse prefix k / suffix k), keep min
// O(n^2), n <= 1000
/**
 * @param {string} s
 * @return {string}
 */
var lexSmallest = function (s) {
  const n = s.length;
  let best = null;
  for (let k = 1; k <= n; k++) {
    const a = s.slice(0, k).split('').reverse().join('') + s.slice(k);
    const b = s.slice(0, n - k) + s.slice(n - k).split('').reverse().join('');
    if (best === null || a < best) best = a;
    if (b < best) best = b;
  }
  return best;
};
