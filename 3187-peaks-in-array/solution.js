// maintain a Fenwick tree of peak indicators. A type-2 update only affects the
// peak status of idx-1, idx, idx+1. A type-1 query counts peaks in (l, r), i.e.
// the range [l+1, r-1]. O((n + q) log n)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var countOfPeaks = function (nums, queries) {
  const n = nums.length;
  const bit = new Array(n + 1).fill(0);
  const add = (i, v) => { for (i++; i <= n; i += i & -i) bit[i] += v; };
  const sum = (i) => { let s = 0; for (i++; i > 0; i -= i & -i) s += bit[i]; return s; };
  const rangeSum = (l, r) => l > r ? 0 : sum(r) - (l > 0 ? sum(l - 1) : 0);
  const isPeak = (i) => (i >= 1 && i <= n - 2 && nums[i] > nums[i - 1] && nums[i] > nums[i + 1]) ? 1 : 0;
  const peak = new Array(n).fill(0);
  for (let i = 1; i <= n - 2; i++) { peak[i] = isPeak(i); if (peak[i]) add(i, 1); }
  const res = [];
  for (const q of queries) {
    if (q[0] === 1) {
      res.push(rangeSum(q[1] + 1, q[2] - 1));
    } else {
      nums[q[1]] = q[2];
      for (const i of [q[1] - 1, q[1], q[1] + 1]) {
        if (i >= 1 && i <= n - 2) {
          const np = isPeak(i);
          if (np !== peak[i]) { add(i, np - peak[i]); peak[i] = np; }
        }
      }
    }
  }
  return res;
};
