// sets both ways; count membership. O(n + m)
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var findIntersectionValues = function (nums1, nums2) {
  const s1 = new Set(nums1), s2 = new Set(nums2);
  let a1 = 0, a2 = 0;
  for (const x of nums1) if (s2.has(x)) a1++;
  for (const x of nums2) if (s1.has(x)) a2++;
  return [a1, a2];
};
