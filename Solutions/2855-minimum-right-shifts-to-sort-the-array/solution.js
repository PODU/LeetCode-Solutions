// A rotated-sorted array has exactly one cyclic "break" (nums[i] > next). Zero
// breaks => already sorted; one break at i => n-1-i shifts; more => impossible. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumRightShifts = function (nums) {
  const n = nums.length;
  let breaks = 0, pos = -1;
  for (let i = 0; i < n; i++) if (nums[i] > nums[(i + 1) % n]) { breaks++; pos = i; }
  if (breaks === 0) return 0;
  if (breaks === 1) return n - 1 - pos;
  return -1;
};
