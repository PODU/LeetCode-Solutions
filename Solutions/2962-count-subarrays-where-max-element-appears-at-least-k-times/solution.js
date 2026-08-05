// two pointers on occurrences of the global max: for each r, advance l past the
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countSubarrays = function (nums, k) {
  const mx = Math.max(...nums);
  let cnt = 0, l = 0, ans = 0;
  for (let r = 0; r < nums.length; r++) {
    if (nums[r] === mx) cnt++;
    while (cnt >= k) {
      if (nums[l] === mx) cnt--;
      l++;
    }
    ans += l;
  }
  return ans;
};
