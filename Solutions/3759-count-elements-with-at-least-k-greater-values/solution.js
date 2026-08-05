// qualified iff value < k-th largest. Sort, count elements below sorted[n-k]
// O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countElements = function (nums, k) {
  const n = nums.length;
  if (k === 0) return n;
  const a = nums.slice().sort((x, y) => x - y);
  const thr = a[n - k];
  let c = 0;
  for (const v of a) { if (v < thr) c++; else break; }
  return c;
};
