// count pairs (i,j) with nums1[i] divisible by nums2[j]*k. Brute force. O(n*m)
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
var numberOfPairs = function (nums1, nums2, k) {
  let c = 0;
  for (const a of nums1) for (const b of nums2) if (a % (b * k) === 0) c++;
  return c;
};
