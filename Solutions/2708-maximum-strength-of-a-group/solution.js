/**
 * @param {number[]} nums
 * @return {number}
 */
var maxStrength = function (nums) {
  const n = nums.length;
  let best = -Infinity;
  for (let mask = 1; mask < (1 << n); mask++) {
    let p = 1;
    for (let i = 0; i < n; i++) if (mask & (1 << i)) p *= nums[i];
    if (p > best) best = p;
  }
  return best;
};
