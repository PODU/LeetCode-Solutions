// fixing copy[0] fixes every copy[i] = copy[0] + (original[i]-original[0]). Each bound u_i<=copy[i]<=v_i
// becomes an interval on copy[0]; the answer is the size of the intersection of those intervals
/**
 * @param {number[]} original
 * @param {number[][]} bounds
 * @return {number}
 */
var countArrays = function (original, bounds) {
  const n = original.length;
  let lo = -Infinity, hi = Infinity;
  for (let i = 0; i < n; i++) {
    const d = original[i] - original[0];
    const a = bounds[i][0] - d, b = bounds[i][1] - d;
    if (a > lo) lo = a;
    if (b < hi) hi = b;
  }
  return Math.max(0, hi - lo + 1);
};
