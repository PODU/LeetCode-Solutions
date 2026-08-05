// X ranges over every XOR of a subset of nums, i.e. the whole linear span (over GF(2)) of the values, and Y ranges
// answer is just the maximum XOR-subset value. Build a linear basis and greedily maximize. Values < 2^30, so plain
// 32-bit bit ops are safe. O(n * 30)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxXorSubsequences = function (nums) {
  const B = 30;
  const basis = new Array(B + 1).fill(0);
  for (let x of nums) {
    for (let b = B; b >= 0; b--) {
      if (((x >> b) & 1) === 0) continue;
      if (basis[b] === 0) { basis[b] = x; break; }
      x ^= basis[b];
    }
  }
  let ans = 0;
  for (let b = B; b >= 0; b--) if ((ans ^ basis[b]) > ans) ans ^= basis[b];
  return ans;
};
