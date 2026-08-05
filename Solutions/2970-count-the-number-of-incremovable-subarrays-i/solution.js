/**
 * @param {number[]} nums
 * @return {number}
 */
var incremovableSubarrayCount = function (nums) {
  const n = nums.length;
  let count = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i; j < n; j++) {
      let ok = true, prev = -Infinity;
      for (let t = 0; t < n; t++) {
        if (t >= i && t <= j) continue;
        if (nums[t] <= prev) { ok = false; break; }
        prev = nums[t];
      }
      if (ok) count++;
    }
  }
  return count;
};
