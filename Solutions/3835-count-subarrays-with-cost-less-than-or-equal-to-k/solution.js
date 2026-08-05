// cost = (max - min) * len grows as the window extends, so two pointers with
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countSubarrays = function (nums, k) {
  const n = nums.length;
  const maxD = new Int32Array(n), minD = new Int32Array(n);
  let maxH = 0, maxT = 0, minH = 0, minT = 0;
  let l = 0, ans = 0;
  for (let r = 0; r < n; r++) {
    while (maxT > maxH && nums[maxD[maxT - 1]] <= nums[r]) maxT--;
    maxD[maxT++] = r;
    while (minT > minH && nums[minD[minT - 1]] >= nums[r]) minT--;
    minD[minT++] = r;
    while ((nums[maxD[maxH]] - nums[minD[minH]]) * (r - l + 1) > k) {
      l++;
      if (maxD[maxH] < l) maxH++;
      if (minD[minH] < l) minH++;
    }
    ans += r - l + 1;
  }
  return ans;
};
