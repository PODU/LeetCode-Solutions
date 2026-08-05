// odd -> -a; count subarrays with non-positive sum by O(n^2) scan
/**
 * @param {number[]} nums
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var countRatioSubarrays = function (nums, a, b) {
  const n = nums.length;
  let count = 0;
  for (let l = 0; l < n; l++) {
    let w = 0;
    for (let r = l; r < n; r++) {
      w += nums[r] % 2 === 0 ? b : -a;
      if (w <= 0) count++;
    }
  }
  return count;
};
