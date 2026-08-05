/**
 * @param {number[]} nums
 * @param {number} indexDiff
 * @param {number} valueDiff
 * @return {boolean}
 */
// bucketing
var containsNearbyAlmostDuplicate = function(nums, indexDiff, valueDiff) {
  if (indexDiff <= 0 || valueDiff < 0) return false;

  const width = valueDiff + 1;
  const buckets = new Map();
  const bucketOf = (x) => Math.floor(x / width);

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    const b = bucketOf(num);

    if (buckets.has(b)) return true;
    if (buckets.has(b - 1) && Math.abs(num - buckets.get(b - 1)) <= valueDiff) return true;
    if (buckets.has(b + 1) && Math.abs(num - buckets.get(b + 1)) <= valueDiff) return true;

    buckets.set(b, num);
    if (i >= indexDiff) {
      buckets.delete(bucketOf(nums[i - indexDiff]));
    }
  }
  return false;
};
