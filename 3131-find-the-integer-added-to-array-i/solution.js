// every element shifts by the same x, so x = min(nums2) - min(nums1). O(n)
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var addedInteger = function (nums1, nums2) {
  return Math.min(...nums2) - Math.min(...nums1);
};
