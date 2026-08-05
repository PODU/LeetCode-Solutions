// best subarray net gain (+1 per c, -1 per k), a Kadane max-subarray (>=0). Values are in [1,50]
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxFrequency = function (nums, k) {
  const n = nums.length;
  let kCount = 0;
  for (const v of nums) if (v === k) kCount++;
  let best = 0;
  for (let c = 1; c <= 50; c++) {
    if (c === k) continue;
    let cur = 0, mx = 0;
    for (let i = 0; i < n; i++) {
      const v = nums[i];
      cur += v === c ? 1 : (v === k ? -1 : 0);
      if (cur < 0) cur = 0;
      if (cur > mx) mx = cur;
    }
    if (mx > best) best = mx;
  }
  return kCount + best;
};
