// append, then v->nums2[i] and copy v->nums2[n]. Optimal v = median(a,b,c)
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minOperations = function (nums1, nums2) {
  const n = nums1.length;
  const c = nums2[n];
  let base = 0;
  for (let j = 0; j < n; j++) base += Math.abs(nums1[j] - nums2[j]);
  let bestExtra = Infinity;
  for (let i = 0; i < n; i++) {
    const a = nums1[i], b = nums2[i];
    const med = a + b + c - Math.max(a, b, c) - Math.min(a, b, c);
    const cost = Math.abs(a - med) + Math.abs(med - b) + Math.abs(med - c);
    const extra = cost - Math.abs(a - b);
    if (extra < bestExtra) bestExtra = extra;
  }
  return base + 1 + bestExtra;
};
