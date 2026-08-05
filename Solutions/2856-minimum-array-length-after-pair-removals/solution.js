// if the most frequent value's count exceeds n/2, that surplus (2*maxF - n) can't
// be paired; otherwise everything pairs down to n%2. O(n) on the sorted array
/**
 * @param {number[]} nums
 * @return {number}
 */
var minLengthAfterRemovals = function (nums) {
  const n = nums.length;
  let maxF = 1, cur = 1;
  for (let i = 1; i < n; i++) {
    cur = nums[i] === nums[i - 1] ? cur + 1 : 1;
    if (cur > maxF) maxF = cur;
  }
  if (maxF > Math.floor(n / 2)) return 2 * maxF - n;
  return n % 2;
};
