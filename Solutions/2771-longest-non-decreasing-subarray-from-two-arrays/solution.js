// from whichever previous choice keeps it non-decreasing. O(n)
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maxNonDecreasingLength = function (nums1, nums2) {
  const n = nums1.length;
  let d1 = 1, d2 = 1, best = 1;
  for (let i = 1; i < n; i++) {
    let n1 = 1, n2 = 1;
    if (nums1[i] >= nums1[i - 1]) n1 = Math.max(n1, d1 + 1);
    if (nums1[i] >= nums2[i - 1]) n1 = Math.max(n1, d2 + 1);
    if (nums2[i] >= nums1[i - 1]) n2 = Math.max(n2, d1 + 1);
    if (nums2[i] >= nums2[i - 1]) n2 = Math.max(n2, d2 + 1);
    d1 = n1; d2 = n2;
    best = Math.max(best, d1, d2);
  }
  return best;
};
