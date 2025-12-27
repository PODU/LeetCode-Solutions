// each query lets each covered index choose to subtract val or not, so index i can reach nums[i] iff
// nums[i] is a subset sum of the vals of queries covering i. Processing queries in order, for each
// index maintain a reachable-subset-sum boolean set and record the first query count at which nums[i]
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var minZeroArray = function (nums, queries) {
  const n = nums.length, Q = queries.length;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const target = nums[i];
    if (target === 0) continue;
    const reach = new Uint8Array(target + 1);
    reach[0] = 1;
    let found = -1;
    for (let q = 0; q < Q; q++) {
      const [l, r, val] = queries[q];
      if (i >= l && i <= r && val <= target) {
        for (let s = target; s >= val; s--) if (reach[s - val]) reach[s] = 1;
      }
      if (reach[target]) { found = q + 1; break; }
    }
    if (found === -1) return -1;
    if (found > ans) ans = found;
  }
  return ans;
};
