// for each valid start (even, <= threshold), extend while parity alternates and
// values stay <= threshold. O(n) amortized
/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var longestAlternatingSubarray = function (nums, threshold) {
  const n = nums.length;
  let best = 0, l = 0;
  while (l < n) {
    if (nums[l] % 2 !== 0 || nums[l] > threshold) { l++; continue; }
    let r = l;
    while (r + 1 < n && nums[r + 1] <= threshold && nums[r + 1] % 2 !== nums[r] % 2) r++;
    if (r - l + 1 > best) best = r - l + 1;
    l = r + 1;
  }
  return best;
};
