// one element each way. -1 unless every value has even total count; cost =
// sum of positive excesses in nums1. O(n)
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minCost = function (nums1, nums2) {
  const cnt1 = new Map(), tot = new Map();
  for (const v of nums1) {
    cnt1.set(v, (cnt1.get(v) || 0) + 1);
    tot.set(v, (tot.get(v) || 0) + 1);
  }
  for (const v of nums2) tot.set(v, (tot.get(v) || 0) + 1);
  let cost = 0;
  for (const [v, t] of tot) {
    if (t % 2 !== 0) return -1;
    const c1 = cnt1.get(v) || 0;
    if (c1 > t / 2) cost += c1 - t / 2;
  }
  return cost;
};
