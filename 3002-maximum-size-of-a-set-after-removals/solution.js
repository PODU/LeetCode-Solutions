// half = n/2. Take uniques only-in-1 and only-in-2 first (cap half each),
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maximumSetSize = function (nums1, nums2) {
  const s1 = new Set(nums1), s2 = new Set(nums2);
  const half = nums1.length / 2;
  let only1 = 0, only2 = 0, both = 0;
  for (const v of s1) (s2.has(v) ? both++ : only1++);
  for (const v of s2) if (!s1.has(v)) only2++;
  const t1 = Math.min(only1, half);
  const t2 = Math.min(only2, half);
  const rem = (half - t1) + (half - t2);
  return t1 + t2 + Math.min(both, rem);
};
