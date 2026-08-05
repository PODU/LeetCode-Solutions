/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersect = function (nums1, nums2) {
  if (nums1.length > nums2.length) {
    return intersect(nums2, nums1);
  }

  const counts = new Map();
  for (const n of nums1) {
    counts.set(n, (counts.get(n) || 0) + 1);
  }

  const result = [];
  for (const n of nums2) {
    const c = counts.get(n);
    if (c > 0) {
      result.push(n);
      counts.set(n, c - 1);
    }
  }

  return result;
};
