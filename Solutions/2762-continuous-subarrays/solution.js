// sliding window with monotonic deques for the window max and min; shrink while
// max-min > 2. Each r adds (r-l+1) valid subarrays ending at r. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var continuousSubarrays = function (nums) {
  const n = nums.length;
  const maxD = [], minD = [];
  let l = 0, count = 0;
  for (let r = 0; r < n; r++) {
    while (maxD.length && nums[maxD[maxD.length - 1]] <= nums[r]) maxD.pop();
    maxD.push(r);
    while (minD.length && nums[minD[minD.length - 1]] >= nums[r]) minD.pop();
    minD.push(r);
    while (nums[maxD[0]] - nums[minD[0]] > 2) {
      l++;
      if (maxD[0] < l) maxD.shift();
      if (minD[0] < l) minD.shift();
    }
    count += r - l + 1;
  }
  return count;
};
