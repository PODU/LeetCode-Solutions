// counting map; centered iff the map holds the sum. O(n^2)
/**
 * @param {number[]} nums
 * @return {number}
 */
var centeredSubarrays = function (nums) {
  const n = nums.length;
  let ans = 0;
  for (let l = 0; l < n; l++) {
    const set = new Set();
    let sum = 0;
    for (let r = l; r < n; r++) {
      set.add(nums[r]);
      sum += nums[r];
      if (set.has(sum)) ans++;
    }
  }
  return ans;
};
