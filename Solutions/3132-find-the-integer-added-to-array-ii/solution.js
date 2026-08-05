// nums2 is nums1 (sorted) with two elements removed and x added to each. Sort
// removed before it). For each such x, greedily check nums2 is a subsequence of
// nums1 shifted by x, and take the minimum valid x. O(n log n)
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minimumAddedInteger = function (nums1, nums2) {
  nums1.sort((a, b) => a - b);
  nums2.sort((a, b) => a - b);
  let best = Infinity;
  for (let s = 0; s <= 2; s++) {
    const x = nums2[0] - nums1[s];
    let j = 0;
    for (let i = 0; i < nums1.length && j < nums2.length; i++) if (nums1[i] + x === nums2[j]) j++;
    if (j === nums2.length && x < best) best = x;
  }
  return best;
};
