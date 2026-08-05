/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var minSizeSubarray = function (nums, target) {
  const n = nums.length;
  const total = nums.reduce((a, b) => a + b, 0);
  const full = Math.floor(target / total) * n;
  const rem = target % total;
  if (rem === 0) return full;
  let best = Infinity, sum = 0, l = 0;
  for (let r = 0; r < 2 * n; r++) {
    sum += nums[r % n];
    while (sum > rem) { sum -= nums[l % n]; l++; }
    if (sum === rem) best = Math.min(best, r - l + 1);
  }
  return best === Infinity ? -1 : full + best;
};
