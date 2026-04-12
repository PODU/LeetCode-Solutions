// left[i]/right[i] = non-decreasing run lengths ending/starting at i
// replacing index i: join both sides if nums[i-1] <= nums[i+1], else extend
// one side. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function (nums) {
  const n = nums.length;
  if (n === 1) return 1;
  const left = new Int32Array(n), right = new Int32Array(n);
  left[0] = 1;
  for (let i = 1; i < n; i++) left[i] = nums[i] >= nums[i - 1] ? left[i - 1] + 1 : 1;
  right[n - 1] = 1;
  for (let i = n - 2; i >= 0; i--) right[i] = nums[i] <= nums[i + 1] ? right[i + 1] + 1 : 1;
  let ans = 0;
  for (let i = 0; i < n; i++) ans = Math.max(ans, left[i]);
  for (let i = 0; i < n; i++) {
    let cand;
    if (i === 0) cand = 1 + (n > 1 ? right[1] : 0);
    else if (i === n - 1) cand = left[n - 2] + 1;
    else if (nums[i - 1] <= nums[i + 1]) cand = left[i - 1] + 1 + right[i + 1];
    else cand = Math.max(left[i - 1] + 1, 1 + right[i + 1]);
    ans = Math.max(ans, cand);
  }
  return ans;
};
