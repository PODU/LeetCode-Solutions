// for subarrays ending at each index, the set of distinct OR values has size
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumDifference = function (nums, k) {
  let best = Infinity;
  let prev = new Set();
  for (const x of nums) {
    const cur = new Set();
    cur.add(x);
    for (const o of prev) cur.add(o | x);
    prev = cur;
    for (const v of cur) { const d = Math.abs(v - k); if (d < best) best = d; }
  }
  return best;
};
