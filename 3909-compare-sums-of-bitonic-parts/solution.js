// peak = argmax; compare prefix and suffix sums including the peak. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var compareBitonicSums = function (nums) {
  const n = nums.length;
  let peak = 0;
  for (let i = 1; i < n; i++) if (nums[i] > nums[peak]) peak = i;
  let asc = 0, desc = 0;
  for (let i = 0; i <= peak; i++) asc += nums[i];
  for (let i = peak; i < n; i++) desc += nums[i];
  return asc > desc ? 0 : desc > asc ? 1 : -1;
};
