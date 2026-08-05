// nums[j]+k}; its sum = pre[j+1]-pre[i], maximized by the minimum pre[i] over
// earlier starts with that value. Track per-value min prefix. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumSubarraySum = function (nums, k) {
  const n = nums.length;
  const minPre = new Map(); // value -> min prefix sum at a start index of that value
  let pre = 0, ans = -Infinity;
  for (let j = 0; j < n; j++) {
    for (const val of [nums[j] - k, nums[j] + k]) {
      if (minPre.has(val)) ans = Math.max(ans, pre + nums[j] - minPre.get(val));
    }
    const cur = minPre.get(nums[j]);
    if (cur === undefined || pre < cur) minPre.set(nums[j], pre);
    pre += nums[j];
  }
  return ans === -Infinity ? 0 : ans;
};
