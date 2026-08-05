// each zero must become >= 1, so each array's minimum achievable sum is
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minSum = function (nums1, nums2) {
  let s1 = 0, z1 = 0, s2 = 0, z2 = 0;
  for (const x of nums1) { s1 += x; if (x === 0) z1++; }
  for (const x of nums2) { s2 += x; if (x === 0) z2++; }
  const m1 = s1 + z1, m2 = s2 + z2;
  if (z1 === 0 && z2 === 0) return s1 === s2 ? s1 : -1;
  if (z1 === 0) return m2 <= s1 ? s1 : -1;
  if (z2 === 0) return m1 <= s2 ? s2 : -1;
  return Math.max(m1, m2);
};
