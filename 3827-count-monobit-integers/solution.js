// monobit = 0 or all-ones (2^k - 1). Count those <= n. O(log n)
/**
 * @param {number} n
 * @return {number}
 */
var countMonobit = function (n) {
  let ans = 1; // zero
  for (let v = 1; v <= n; v = v * 2 + 1) ans++;
  return ans;
};
