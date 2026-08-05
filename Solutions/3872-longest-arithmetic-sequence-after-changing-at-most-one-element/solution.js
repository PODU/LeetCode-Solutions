// its full run only when its diff matches; the join needs b - a == 2d. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function (nums) {
  const n = nums.length;
  const left = new Int32Array(n), right = new Int32Array(n);
  left[0] = 1;
  for (let i = 1; i < n; i++) {
    left[i] = (i >= 2 && nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) ? left[i - 1] + 1 : 2;
  }
  right[n - 1] = 1;
  for (let i = n - 2; i >= 0; i--) {
    right[i] = (i + 2 < n && nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1]) ? right[i + 1] + 1 : 2;
  }
  let ans = 0;
  for (let i = 0; i < n; i++) ans = Math.max(ans, left[i]);
  for (let j = 0; j < n; j++) {
    if (j === 0) { ans = Math.max(ans, 1 + right[1]); continue; }
    if (j === n - 1) { ans = Math.max(ans, left[n - 2] + 1); continue; }
    const a = nums[j - 1], b = nums[j + 1];
    const L = left[j - 1], R = right[j + 1];
    const dl = j - 1 >= 1 ? a - nums[j - 2] : null;
    const dr = j + 2 < n ? nums[j + 2] - b : null;
    // one-sided extensions
    ans = Math.max(ans, L + 1, R + 1);
    const cands = [];
    if (dl !== null) cands.push(dl);
    if (dr !== null) cands.push(dr);
    if ((b - a) % 2 === 0) cands.push((b - a) / 2);
    for (const d of cands) {
      if (b - a !== 2 * d) continue;
      // a side keeps its full run only if its diff equals d; else just the
      // adjacent element fits
      const Luse = (j - 1 === 0) ? 1 : (dl === d ? L : 1);
      const Ruse = (j + 1 === n - 1) ? 1 : (dr === d ? R : 1);
      ans = Math.max(ans, Luse + 1 + Ruse);
    }
  }
  return Math.min(ans, n);
};
