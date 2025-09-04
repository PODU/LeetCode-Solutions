// for subarrays ending at each index the distinct AND values number O(log maxVal)
// (ANDing only clears bits). Carry a map of AND-value -> count of subarrays; extend
// each by the new element, add the singleton, and tally those whose AND equals k
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countSubarrays = function (nums, k) {
  let ans = 0;
  let prev = new Map();
  for (const x of nums) {
    const cur = new Map();
    cur.set(x, (cur.get(x) || 0) + 1);
    for (const [v, c] of prev) { const nv = v & x; cur.set(nv, (cur.get(nv) || 0) + c); }
    prev = cur;
    ans += cur.get(k) || 0;
  }
  return ans;
};
