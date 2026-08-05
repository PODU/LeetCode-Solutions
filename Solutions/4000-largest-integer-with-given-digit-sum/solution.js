/**
 * @param {number} n
 * @param {number} s
 * @return {number}
 */
var largestInteger = function (n, s) {
  if (s > 9 * n) return -1;
  let rem = s, out = '';
  for (let i = 0; i < n; i++) {
    const d = Math.min(9, rem);
    out += d;
    rem -= d;
  }
  return parseInt(out, 10);
};
