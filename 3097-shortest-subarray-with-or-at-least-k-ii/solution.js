// left edge advances. Whenever the OR reaches k, record the length and shrink
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumSubarrayLength = function (nums, k) {
  const B = 31;
  const bits = new Array(B).fill(0);
  const orVal = () => { let v = 0; for (let b = 0; b < B; b++) if (bits[b]) v |= (1 << b); return v; };
  let l = 0, best = Infinity;
  for (let r = 0; r < nums.length; r++) {
    for (let b = 0; b < B; b++) if (nums[r] & (1 << b)) bits[b]++;
    while (l <= r && orVal() >= k) {
      best = Math.min(best, r - l + 1);
      for (let b = 0; b < B; b++) if (nums[l] & (1 << b)) bits[b]--;
      l++;
    }
  }
  return best === Infinity ? -1 : best;
};
