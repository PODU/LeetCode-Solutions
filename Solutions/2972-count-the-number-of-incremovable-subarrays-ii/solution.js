// keep a strictly increasing prefix (end p) and suffix (start s). A removal
// t (t >= s, or t == n empty), boundary nums[t] > nums[i], and removal nonempty
// (t >= i+2). Two pointers over i with t monotone. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var incremovableSubarrayCount = function (nums) {
  const n = nums.length;
  let p = 0;
  while (p + 1 < n && nums[p + 1] > nums[p]) p++;
  if (p === n - 1) return (n * (n + 1)) / 2; // fully increasing
  let s = n - 1;
  while (s - 1 >= 0 && nums[s - 1] < nums[s]) s--;
  let count = 0;
  let t = s;
  for (let i = -1; i <= p; i++) {
    if (i >= 0) {
      while (t < n && nums[t] <= nums[i]) t++;
    }
    const minT = Math.max(t, i + 2);
    count += n - minT + 1; // t choices in [minT, n]; t == n means suffix empty
  }
  return count;
};
