// result must be a common prefix; longest common prefix p (0 -> -1). Ops = total
// length - 3p. O(minLen)
/**
 * @param {string} s1
 * @param {string} s2
 * @param {string} s3
 * @return {number}
 */
var findMinimumOperations = function (s1, s2, s3) {
  let p = 0;
  const m = Math.min(s1.length, s2.length, s3.length);
  while (p < m && s1[p] === s2[p] && s2[p] === s3[p]) p++;
  if (p === 0) return -1;
  return s1.length + s2.length + s3.length - 3 * p;
};
