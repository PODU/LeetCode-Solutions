// sort. For a target x we can convert any element in [x-k, x+k] to x with one operation each
// (the cntV already-equal elements need no operation, so this can exceed numOperations)
// answer is the max over both. Binary search for windows, two-pointer for the free case. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} numOperations
 * @return {number}
 */
var maxFrequency = function (nums, k, numOperations) {
  const a = nums.slice().sort((x, y) => x - y);
  const n = a.length;
  const lb = (t) => { let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < t) lo = m + 1; else hi = m; } return lo; };
  const ub = (t) => { let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] <= t) lo = m + 1; else hi = m; } return lo; };
  let ans = 0;
  let i = 0;
  while (i < n) {
    let j = i; while (j < n && a[j] === a[i]) j++;
    const cntV = j - i;
    const v = a[i];
    const w = ub(v + k) - lb(v - k);
    const res = cntV + Math.min(numOperations, w - cntV);
    if (res > ans) ans = res;
    i = j;
  }
  // free case: max elements in any window of width 2k
  let l = 0, best = 0;
  for (let r = 0; r < n; r++) {
    while (a[r] - a[l] > 2 * k) l++;
    if (r - l + 1 > best) best = r - l + 1;
  }
  const res2 = Math.min(numOperations, best);
  if (res2 > ans) ans = res2;
  return ans;
};
