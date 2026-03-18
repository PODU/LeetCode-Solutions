// compute the average, start at the smallest integer strictly greater than it (and at least 1), then walk upward to
// the first value not present in nums. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var smallestAbsent = function (nums) {
  let sum = 0;
  const set = new Set(nums);
  for (const v of nums) sum += v;
  let k = Math.floor(sum / nums.length) + 1; // smallest integer strictly greater than the average
  if (k < 1) k = 1;
  while (set.has(k)) k++;
  return k;
};
