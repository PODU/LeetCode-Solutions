// binary search the earliest second s. Feasibility: each index must be marked
// decrements). Sweep seconds keeping `available` free (decrement) seconds; at an
// index's last occurrence, spend nums[i] of them to have zeroed it, else the
/**
 * @param {number[]} nums
 * @param {number[]} changeIndices
 * @return {number}
 */
var earliestSecondToMarkIndices = function (nums, changeIndices) {
  const n = nums.length, m = changeIndices.length;
  const check = (s) => {
    const last = new Array(n).fill(-1);
    for (let t = 0; t < s; t++) last[changeIndices[t] - 1] = t;
    for (let i = 0; i < n; i++) if (last[i] === -1) return false;
    let available = 0, marked = 0;
    for (let t = 0; t < s; t++) {
      const idx = changeIndices[t] - 1;
      if (last[idx] === t) {
        if (nums[idx] <= available) { available -= nums[idx]; marked++; }
        else available++;
      } else available++;
    }
    return marked === n;
  };
  let lo = 1, hi = m, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (check(mid)) { ans = mid; hi = mid - 1; } else lo = mid + 1;
  }
  return ans;
};
