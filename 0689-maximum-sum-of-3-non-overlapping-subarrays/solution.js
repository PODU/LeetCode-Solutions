/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]} lexicographically smallest starting-index triple
 */
var maxSumOfThreeSubarrays = function(nums, k) {
  const n = nums.length;
  const numWindows = n - k + 1;
  const W = new Array(numWindows).fill(0);

  let windowSum = 0;
  for (let i = 0; i < n; i++) {
    windowSum += nums[i];
    if (i >= k) windowSum -= nums[i - k];
    if (i >= k - 1) W[i - k + 1] = windowSum;
  }

  const left = new Array(numWindows).fill(0);
  let bestLeft = 0;
  for (let i = 0; i < numWindows; i++) {
    if (W[i] > W[bestLeft]) bestLeft = i;
    left[i] = bestLeft;
  }

  const right = new Array(numWindows).fill(0);
  let bestRight = numWindows - 1;
  for (let i = numWindows - 1; i >= 0; i--) {
    if (W[i] >= W[bestRight]) bestRight = i;
    right[i] = bestRight;
  }

  let result = [-1, -1, -1];
  let maxTotal = -Infinity;
  for (let j = k; j <= numWindows - 1 - k; j++) {
    const l = left[j - k];
    const r = right[j + k];
    const total = W[l] + W[j] + W[r];
    if (total > maxTotal) {
      maxTotal = total;
      result = [l, j, r];
    }
  }
  return result;
};
