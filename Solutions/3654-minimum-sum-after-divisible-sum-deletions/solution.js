// with equal prefix-sum mod k; the elements between them can be removed leaving the array as it was at the
// best dp among earlier positions sharing prefix mod). Track the best dp per prefix-mod class. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minArraySum = function (nums, k) {
  const n = nums.length;
  const best = new Map(); // prefix mod -> min dp at a position with that mod
  best.set(0, 0);
  let pm = 0, dp = 0;
  for (let i = 0; i < n; i++) {
    pm = (pm + nums[i] % k) % k;
    dp = dp + nums[i]; // keep this element
    if (best.has(pm)) dp = Math.min(dp, best.get(pm)); // delete segment back to a matching prefix
    const cur = best.get(pm);
    if (cur === undefined || dp < cur) best.set(pm, dp);
  }
  return dp;
};
