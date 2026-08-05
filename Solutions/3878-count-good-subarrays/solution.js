// OR of a subarray is a superset of every element, so it can only "appear"
// of value v. O(n * 30)
/**
 * @param {number[]} nums
 * @return {number}
 */
var countGoodSubarrays = function (nums) {
  const n = nums.length;
  let groups = []; // [orValue, lo, hi] with lo..hi = range of l
  const last = new Map();
  let ans = 0;
  for (let r = 0; r < n; r++) {
    const v = nums[r];
    const merged = [];
    merged.push([v, r, r]);
    for (const g of groups) {
      const nv = g[0] | v;
      const top = merged[merged.length - 1];
      if (top[0] === nv) { top[1] = g[1]; }
      else merged.push([nv, g[1], g[2]]);
    }
    groups = merged;
    last.set(v, r);
    for (const g of groups) {
      const p = last.get(g[0]);
      if (p === undefined || p < g[1]) continue;
      ans += Math.min(g[2], p) - g[1] + 1;
    }
  }
  return ans;
};
