// O(n^2) over starts, n <= 1000
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var countMajoritySubarrays = function (nums, target) {
  const n = nums.length;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = i; j < n; j++) {
      s += nums[j] === target ? 1 : -1;
      if (s > 0) ans++;
    }
  }
  return ans;
};
