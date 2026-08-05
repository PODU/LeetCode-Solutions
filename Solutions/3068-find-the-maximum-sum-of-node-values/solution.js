// XOR ANY even-sized subset of nodes with k. delta[i] = (nums[i]^k) - nums[i]
// take every node with positive delta; if an odd number were taken, flip parity
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} edges
 * @return {number}
 */
var maximumValueSum = function (nums, k, edges) {
  let sum = 0, cnt = 0, minAbs = Infinity;
  for (const x of nums) {
    const f = x ^ k, d = f - x;
    if (d > 0) { sum += f; cnt++; } else sum += x;
    if (Math.abs(d) < minAbs) minAbs = Math.abs(d);
  }
  return cnt % 2 === 0 ? sum : sum - minAbs;
};
