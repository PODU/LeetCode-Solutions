/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
var countValidSubarrays = function (nums, x) {
  const n = nums.length;
  let ans = 0;
  for (let l = 0; l < n; l++) {
    let s = 0;
    for (let r = l; r < n; r++) {
      s += nums[r];
      if (s % 10 === x) {
        let f = s;
        while (f >= 10) f = Math.floor(f / 10);
        if (f === x) ans++;
      }
    }
  }
  return ans;
};
